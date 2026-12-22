#!/bin/bash
# 85 Dialab (eski adları 85 Consensus Lab, 85 Konsens Lab ve Yazı Odası) başlatıcısı: çift tıkla. Kapatmak için bu pencerede Control-C bas ya da pencereyi kapat.
cd "$(dirname "$0")" || exit 1
PORT="${AI_CHAT_PORT:-8765}"
URL="http://127.0.0.1:${PORT}"

if ! python3 -c "import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)" >/dev/null 2>&1; then
  echo "Python 3.9 veya daha yenisi gerekli."
  echo "macOS 'komut satırı araçlarını yükle' penceresi açtıysa Yükle'ye bas, bitince bu dosyayı tekrar çalıştır."
  read -r -p "Kapatmak için Enter'a bas..." _
  exit 1
fi

if curl -fsS --max-time 1 "${URL}/api/health" 2>/dev/null | grep -q '"yazi-odasi"'; then
  echo "85 Dialab zaten çalışıyor, sayfa açılıyor."
  open "${URL}"
  exit 0
fi

if [ ! -s kullanici_adi.txt ]; then
  printf "Sohbette adın nasıl görünsün? (boş bırakırsan 'Yazar'): "
  read -r ad
  [ -z "${ad}" ] && ad="Yazar"
  printf '%s\n' "${ad}" > kullanici_adi.txt
fi

echo "85 Dialab modelleri (hesabına giriş yapılmış olanlar çalışır):"
for arac in claude codex agy; do
  if command -v "${arac}" >/dev/null 2>&1 || [ -x "${HOME}/.local/bin/${arac}" ]; then
    echo "  ✓ ${arac}"
  else
    if [ "${arac}" = "agy" ]; then echo "  - Gemini aracı (agy) yok: isteğe bağlı, gerekirse Ayarlar › Yapay zekâ bağlantıları › Bağla"; else echo "  - ${arac} bulunamadı (o model atlanır; Ayarlar › Yapay zekâ bağlantıları › Bağla)"; fi
  fi
done
echo
echo "Başlıyor: ${URL}"
( sleep 2; open "${URL}" ) &
exec python3 app.py
