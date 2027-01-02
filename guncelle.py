"""Yazı Odası kendini güncelleme (yalnız standart kütüphane).

GitHub'daki `guncelleme.json` bildirimine bakar: yeni sürüm varsa program
dosyalarını (app.py, static/ vb.) indirir, SHA-256 ile doğrular, eskileri
`.yedek/` klasörüne alır ve yerine koyar. Kullanıcı verisine (sohbet, ayar,
notlar, belgeler, konular, kullanıcı adı) HİÇ dokunmaz: yalnızca aşağıdaki
izinli program dosyaları değişebilir.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Callable

# Kaynak kod özel depoda durur; kullanıcıların güncelleyicisi yalnız bu herkese açık sürümler deposuna bakar.
REPO = os.environ.get("AI_CHAT_UPDATE_REPO", "fatihyilmazm/85-dialab-surumler")
BRANCH = os.environ.get("AI_CHAT_UPDATE_BRANCH", "main")
BASE_URL = os.environ.get(
    "AI_CHAT_UPDATE_URL", f"https://raw.githubusercontent.com/{REPO}/{BRANCH}/"
)
MANIFEST = "guncelleme.json"
NOTES_FILE = "SURUM_NOTU.txt"

# Her kurulumda bulunması gereken program dosyaları (yoksa eklenir).
CORE_FILES = ("app.py", "belge.py", "konular.py", "guncelle.py", "VERSION")
# Yalnız yerelde zaten varsa güncellenir (paketler farklı belge dosyaları taşır).
OPTIONAL_FILES = ("README.md", "OKU.md", "Baslat.command")
STATIC_SUFFIXES = {".html", ".css", ".js", ".svg", ".png", ".ico"}
# Gelecekte eklenecek yeni program modülleri (ör. yeni_modul.py) kök klasörde olabilir.
# Kullanıcı verisi (.md, .json, .txt, klasörler) bu kalıba hiçbir zaman uymaz.
NEW_MODULE = re.compile(r"[a-z][a-z0-9_]{0,30}\.py")
MAX_FILE_BYTES = 3_000_000
MAX_MANIFEST_FILES = 60
BACKUP_DIR = ".yedek"
# Güncellemenin yeni eklediği dosyalar (önceki sürüme dönülürken silinir).
NEW_LIST = "_yeni.json"
SMOKE_TIMEOUT = 30
# Konu denemesi: yeni sürüm kullanıcının konularıyla açılıyor mu? Yalnız bu YAPI dosyaları geçici klasöre kopyalanır;
# sohbet, not, belge, kart ve senaryo hiçbir zaman kopyalanmaz.
YAPI_DOSYALARI = ("konu.json", "oda.json", "kadro.json", "yol.json")
YAPI_BOYUT = 1_000_000
YAPI_EN_COK = 4000

class UpdateError(Exception):
    """Kullanıcıya olduğu gibi gösterilebilecek Türkçe hata."""


# raw.githubusercontent.com yanıtı ~5 dk (Cache-Control max-age=300) önbellekte kalır; "?t=" eki ve no-cache başlığı onu kırmaz. Manifest taze
# gelip bir dosya eski gelebilir (31 Ara: 0.128.0 güncellemesinde "VERSION doğrulanamadı"). Özet denetimi ASLA gevşemez: uyuşmayan dosya yine
# reddedilir, hiçbir şey yazılmaz; yalnız çağıran sessizce ertelenir ve önbellek süresi dolunca (~6 dk) en çok ONBELLEK_DENEME kez yeniden dener.
ONBELLEK_BEKLE = 6 * 60
ONBELLEK_DENEME = 3


class UpdateDefer(UpdateError):
    """Bir dosya beklenen özetle uyuşmadı (sunucu önbelleği eski içerik vermiş olabilir). Hiçbir şey yazılmadı; `surum` denenen sürümdür."""

    def __init__(self, message: str, surum: str = "") -> None:
        super().__init__(message)
        self.surum = surum


# ---- sürüm ---------------------------------------------------------------


def parse_version(text: str) -> tuple[int, ...]:
    parts = re.findall(r"\d+", text or "")
    return tuple(int(p) for p in parts[:4]) or (0,)


def local_version(root: Path) -> str:
    try:
        text = (root / "VERSION").read_text(encoding="utf-8").strip()
    except (OSError, UnicodeDecodeError):
        return "0"
    return text[:20] or "0"


# ---- yol güvenliği -------------------------------------------------------


def is_allowed_path(rel: object) -> bool:
    """Yalnız izinli program dosyaları; kullanıcı verisi ve üst klasörler asla."""
    if not isinstance(rel, str) or not rel or "\\" in rel or rel.startswith("/"):
        return False
    parts = rel.split("/")
    if any(part in ("", ".", "..") or part.startswith(".") for part in parts):
        return False
    if rel in CORE_FILES or rel in OPTIONAL_FILES or NEW_MODULE.fullmatch(rel):
        return True
    return (
        len(parts) == 2
        and parts[0] == "static"
        and Path(parts[1]).suffix.lower() in STATIC_SUFFIXES
    )


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


# ---- indirme -------------------------------------------------------------


def secure_url(url: str) -> bool:
    """Yalnız https; yalnız bu bilgisayardaki deneme sunucusu düz http olabilir."""
    parts = urllib.parse.urlsplit(url)
    if parts.scheme == "https" and parts.hostname:
        return True
    return parts.scheme == "http" and parts.hostname in ("127.0.0.1", "localhost")


class _SecureRedirect(urllib.request.HTTPRedirectHandler):
    """Yönlendirme düz http'ye ya da başka bir şemaya düşürülemez."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: ANN001
        if not secure_url(newurl):
            raise urllib.error.URLError("güvensiz yönlendirme reddedildi")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url: str, timeout: int = 20) -> bytes:
    """URL'yi indirir. Python'un sertifika sorunu olursa macOS'taki curl'e döner."""
    if not secure_url(url):
        raise UpdateError("Güncelleme adresi güvenli (https) değil; güncelleme yapılmadı.")
    busted = url + ("&" if "?" in url else "?") + f"t={int(time.time())}"
    try:
        request = urllib.request.Request(busted, headers={"User-Agent": "yazi-odasi-guncelleme"})
        opener = urllib.request.build_opener(_SecureRedirect)
        with opener.open(request, timeout=timeout) as response:
            data = response.read(MAX_FILE_BYTES + 1)
    except (urllib.error.URLError, OSError, ValueError):
        # curl yalnız https'e izin verir (yerel http deneme sunucusu hariç).
        proto = ["--proto", "=https", "--proto-redir", "=https"] if url.startswith("https:") else []
        try:
            data = subprocess.run(
                ["curl", "-fsSL", *proto, "--max-time", str(timeout), busted],
                capture_output=True,
                timeout=timeout + 5,
                check=True,
            ).stdout
        except (OSError, subprocess.SubprocessError) as exc:
            raise UpdateError(
                "Güncelleme sunucusuna ulaşılamadı (internet var mı?)."
            ) from exc
    if len(data) > MAX_FILE_BYTES:
        raise UpdateError("İndirilen dosya beklenenden büyük; güncelleme durduruldu.")
    return data


Fetcher = Callable[[str], bytes]


def _load_manifest(get: Fetcher) -> dict:
    try:
        manifest = json.loads(get(BASE_URL + MANIFEST).decode("utf-8"))
    except (ValueError, UnicodeDecodeError) as exc:
        raise UpdateError("Güncelleme bildirimi okunamadı.") from exc
    if not isinstance(manifest, dict):
        raise UpdateError("Güncelleme bildirimi geçersiz.")
    files = manifest.get("dosyalar")
    if not isinstance(manifest.get("surum"), str) or not isinstance(files, dict):
        raise UpdateError("Güncelleme bildirimi geçersiz.")
    if len(files) > MAX_MANIFEST_FILES:
        raise UpdateError("Güncelleme bildirimi beklenenden büyük; güncelleme durduruldu.")
    for rel, digest in files.items():
        if not is_allowed_path(rel):
            raise UpdateError(f"Güncelleme bildiriminde izin verilmeyen dosya var: {rel}")
        if not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest):
            raise UpdateError("Güncelleme bildirimindeki özetler geçersiz.")
    return manifest


def _changed_files(root: Path, manifest: dict) -> list[str]:
    changed = []
    for rel, digest in manifest["dosyalar"].items():
        target = root / rel
        if rel in OPTIONAL_FILES and not target.exists():
            continue
        try:
            same = target.is_file() and sha256(target.read_bytes()) == digest
        except OSError:
            same = False
        if not same:
            changed.append(rel)
    return changed


# ---- denetim ve uygulama -------------------------------------------------


def check(root: Path, get: Fetcher = fetch) -> dict:
    """Yeni sürüm var mı? Hiçbir şeyi değiştirmez."""
    manifest = _load_manifest(get)
    local = local_version(root)
    newer = parse_version(manifest["surum"]) > parse_version(local)
    return {
        "yerel": local,
        "uzak": manifest["surum"],
        "var": newer,
        "notlar": str(manifest.get("notlar", ""))[:500],
        "degisen": len(_changed_files(root, manifest)) if newer else 0,
    }


def apply(root: Path, get: Fetcher = fetch, veri: Path | None = None) -> dict:
    """Yeni sürümü indirir, doğrular, yedekler ve yerine koyar.

    Her şey doğrulanmadan hiçbir dosya değiştirilmez; yazma sırasında hata olursa
    eskiler geri konur. `veri` verilirse yeni sürüm, o klasördeki konuların yapı
    dosyalarının geçici bir kopyasıyla da denenir (bkz. smoke_check); açılmazsa eskisi geri konur.
    """
    manifest = _load_manifest(get)
    local = local_version(root)
    if parse_version(manifest["surum"]) <= parse_version(local):
        return {"guncellendi": False, "yerel": local, "uzak": manifest["surum"], "dosyalar": []}

    downloads: list[tuple[str, bytes]] = []
    for rel in _changed_files(root, manifest):
        data = get(BASE_URL + urllib.parse.quote(rel))
        if sha256(data) != manifest["dosyalar"][rel]:
            raise UpdateDefer(
                f"{rel} doğrulanamadı (indirme eksik ya da eski kalmış). Birkaç dakika sonra tekrar dene.", manifest["surum"]
            )
        if rel.endswith(".py"):
            try:
                compile(data.decode("utf-8"), rel, "exec")
            except (SyntaxError, UnicodeDecodeError, ValueError) as exc:
                raise UpdateError(f"{rel} çalışmaz görünüyor; güncelleme iptal edildi.") from exc
        downloads.append((rel, data))
    # VERSION en sona: yarım kalırsa sürüm eski görünür ve güncelleme yeniden denenir.
    downloads.sort(key=lambda item: item[0] == "VERSION")

    backup = root / BACKUP_DIR
    shutil.rmtree(backup, ignore_errors=True)
    done: list[str] = []
    added: list[str] = []
    try:
        for rel, data in downloads:
            target = root / rel
            if target.exists():
                saved = backup / rel
                saved.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(target, saved)
            else:
                added.append(rel)
            target.parent.mkdir(parents=True, exist_ok=True)
            temp = target.with_name(target.name + ".yeni")
            temp.write_bytes(data)
            if rel.endswith(".command") or (target.exists() and os.access(target, os.X_OK)):
                temp.chmod(0o755)
            os.replace(temp, target)
            done.append(rel)
        backup.mkdir(parents=True, exist_ok=True)
        (backup / NEW_LIST).write_text(json.dumps(added), encoding="utf-8")
        problem = smoke_check(root, veri)
        if problem:
            raise UpdateError(f"Yeni sürüm açılmadı ({problem})")
    except Exception as exc:
        _restore(root, backup, done)
        shutil.rmtree(backup, ignore_errors=True)  # yedek artık şimdiki sürümün kopyası: dönüş önerilmesin
        if isinstance(exc, UpdateError):
            raise UpdateError(f"{exc}; eski sürüm geri konuldu, hiçbir şey değişmedi.") from exc
        raise UpdateError(f"Dosyalar yazılamadı, eski sürüm geri konuldu: {exc}") from exc
    return {
        "guncellendi": True,
        "yerel": local,
        "uzak": manifest["surum"],
        "dosyalar": [rel for rel, _ in downloads],
    }


def _restore(root: Path, backup: Path, done: list[str]) -> None:
    """Yazılmış dosyaları yedekten geri koyar; yedekte olmayan (yeni eklenen) dosyaları siler."""
    for rel in done:
        saved = backup / rel
        try:
            if saved.exists():
                shutil.copy2(saved, root / rel)
            else:
                (root / rel).unlink()
        except OSError:
            pass


IMPORT_KODU = "import sys; sys.path.insert(0, sys.argv[1]); import app"
# Açılışın yaptığı iş (startup, port 0) ve ekranın ilk açılışta istediği yükler; hangisi düşerse adı söylenir.
KONU_KODU = """
import sys
sys.path.insert(0, sys.argv[1])
import app


def dene(ad, islev):
    try:
        return islev()
    except Exception as exc:
        sys.exit(f"mevcut konuların yapısı açılamadı: {ad}: {type(exc).__name__}: {exc}")


dene("startup", app.startup).server_close()
for ad in ("topics_payload", "kadro_payload", "yol_payload", "project_payload", "front_payload"):
    dene(ad, getattr(app, ad))
"""


def _yapi_kopyala(veri: Path, hedef: Path) -> int:
    """Konuların yalnız yapı dosyalarını `hedef` altına kopyalar; kaç dosya kopyalandığını döner.

    Kopyalananlar: konular/aktif.json, her konuda konu.json ve yol.json, her odada oda.json ve kadro.json.
    Sohbet, not, belge, kart, senaryo, ekran karesi kopyalanmaz. Kısayol (symlink), büyük dosya ve
    `_` ile başlayan (arşiv) klasörler atlanır. `veri` yalnız okunur.
    """
    kaynak = Path(veri) / "konular"
    sayi = 0

    def al(klasor: Path, adlar: tuple[str, ...], oradan: Path) -> None:
        nonlocal sayi
        for ad in adlar:
            dosya = klasor / ad
            try:
                if sayi >= YAPI_EN_COK or dosya.is_symlink() or not dosya.is_file() or dosya.stat().st_size > YAPI_BOYUT:
                    continue
                hedef_dosya = hedef / oradan / ad
                hedef_dosya.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(dosya, hedef_dosya)
            except OSError:
                continue
            sayi += 1

    def klasorler(taban: Path) -> list[Path]:
        try:
            return sorted(p for p in taban.iterdir() if p.is_dir() and not p.is_symlink() and not p.name.startswith("_"))
        except OSError:
            return []

    al(kaynak, ("aktif.json",), Path("konular"))
    for konu in klasorler(kaynak):
        yer = Path("konular") / konu.name
        al(konu, ("konu.json", "yol.json"), yer)
        for oda in klasorler(konu / "odalar"):
            al(oda, ("oda.json", "kadro.json"), yer / "odalar" / oda.name)
    return sayi


def _deneme(root: Path, data: str, code: str) -> str:
    """`code`'u yeni program dosyalarıyla, `data` veri klasörüyle ayrı süreçte koşar. Sorun yoksa "", varsa kısa neden."""
    env = dict(
        os.environ, AI_CHAT_DATA_DIR=data, AI_CHAT_NO_UPDATE="1", AI_CHAT_PORT="0", PYTHONDONTWRITEBYTECODE="1"
    )
    try:
        result = subprocess.run(
            [sys.executable, "-c", code, str(root)],
            cwd=data,
            env=env,
            capture_output=True,
            text=True,
            timeout=SMOKE_TIMEOUT,
        )
    except subprocess.TimeoutExpired:
        return "açılış çok uzun sürdü"
    except OSError as exc:
        return f"denenemedi: {exc}"
    if result.returncode == 0:
        return ""
    lines = [line.strip() for line in (result.stderr or "").splitlines() if line.strip()]
    return (lines[-1] if lines else f"çıkış kodu {result.returncode}")[:200]


def smoke_check(root: Path, veri: Path | None = None) -> str:
    """Yeni program dosyaları gerçekten açılıyor mu?

    1) Boş bir veri klasörüyle `import app` dener. 2) `veri` verildiyse ve içinde konu varsa, konuların YAPI
    dosyalarını geçici klasöre kopyalayıp yeni kodla açılışı (startup) ve ilk ekran yüklerini dener.
    Sunucuyu gerçekten başlatmaz, gerçek veri klasörüne hiçbir şey yazmaz, sohbet ve belgeleri kopyalamaz.
    Sorun yoksa "" döner, varsa kısa neden.
    """
    if os.environ.get("AI_CHAT_NO_SMOKE") == "1" or not (root / "app.py").is_file():
        return ""
    with tempfile.TemporaryDirectory(prefix="yazi-odasi-deneme-") as data:
        problem = _deneme(root, data, IMPORT_KODU)
    if problem or veri is None:
        return problem
    with tempfile.TemporaryDirectory(prefix="yazi-odasi-konu-denemesi-") as data:
        if not _yapi_kopyala(Path(veri), Path(data)):
            return ""
        return _deneme(root, data, KONU_KODU)


# ---- önceki sürüme dönüş -------------------------------------------------


def rollback_info(root: Path) -> dict | None:
    """Son güncellemeden önceki sürüme dönülebilir mi? Dönülebiliyorsa sürümü ve dosyaları."""
    backup = root / BACKUP_DIR
    if not (backup / "VERSION").is_file() or local_version(backup) == local_version(root):
        return None
    files = sorted(
        p.relative_to(backup).as_posix() for p in backup.rglob("*") if p.is_file()
    )
    files = [rel for rel in files if is_allowed_path(rel)]
    try:
        added = json.loads((backup / NEW_LIST).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        added = []
    added = [rel for rel in added if is_allowed_path(rel)] if isinstance(added, list) else []
    return {"surum": local_version(backup), "dosyalar": files, "yeni": added}


def rollback(root: Path) -> dict:
    """Son güncellemeyi geri alır: yedekteki program dosyalarını yerine koyar.

    Kullanıcı verisine dokunmaz. Yedek bir kez kullanılır; sonra silinir.
    """
    info = rollback_info(root)
    if not info:
        raise UpdateError("Dönülecek önceki sürüm yok (bu kurulum hiç güncellenmemiş).")
    backup = root / BACKUP_DIR
    current = local_version(root)
    restores = sorted(info["dosyalar"], key=lambda rel: rel == "VERSION")  # VERSION en sona
    for rel in restores:
        if rel.endswith(".py"):
            try:
                compile((backup / rel).read_text(encoding="utf-8"), rel, "exec")
            except (SyntaxError, UnicodeDecodeError, ValueError, OSError) as exc:
                raise UpdateError(f"Yedekteki {rel} bozuk; geri dönülmedi.") from exc
    try:
        for rel in restores:
            target = root / rel
            temp = target.with_name(target.name + ".yeni")
            shutil.copy2(backup / rel, temp)
            os.replace(temp, target)
        for rel in info["yeni"]:
            if rel not in restores and rel != "VERSION":
                (root / rel).unlink(missing_ok=True)
    except OSError as exc:
        raise UpdateError(f"Önceki sürüm yerine konamadı: {exc}") from exc
    shutil.rmtree(backup, ignore_errors=True)
    return {"geri_alindi": True, "onceki": current, "surum": info["surum"], "dosyalar": restores}


# ---- bildirim üretimi (yayıncı tarafı) -----------------------------------


def build_manifest(root: Path) -> dict:
    files: dict[str, str] = {}
    candidates = list(CORE_FILES) + list(OPTIONAL_FILES)
    static = root / "static"
    if static.is_dir():
        candidates += [f"static/{p.name}" for p in sorted(static.iterdir()) if p.is_file()]
    for rel in candidates:
        if is_allowed_path(rel) and (root / rel).is_file():
            files[rel] = sha256((root / rel).read_bytes())
    try:
        notes = (root / NOTES_FILE).read_text(encoding="utf-8").strip()
    except OSError:
        notes = ""
    return {"surum": local_version(root), "notlar": notes, "dosyalar": dict(sorted(files.items()))}


if __name__ == "__main__":
    # Uygulama hiç açılmazsa Terminal'den: python3 guncelle.py geri
    if sys.argv[1:] == ["geri"]:
        try:
            done = rollback(Path(__file__).resolve().parent)
        except UpdateError as exc:
            print(exc)
            sys.exit(1)
        print(f"Önceki sürüme dönüldü: {done['onceki']} -> {done['surum']}. Uygulamayı yeniden aç.")
    else:
        print("Kullanım: python3 guncelle.py geri   (son güncellemeyi geri alır)")
