# 85 Dialab

> Eski adları **85 Consensus Lab**, **85 Konsens Lab** ve **Yazı Odası**. Yalnız görünen ad değişti: depo adı, klasör ve dosya adları ve veri yolu (`~/Library/Application Support/Yazı Odası`) aynıdır; eski kopyalar güncellenmeye devam eder (0.27.1'den beri güncelleme bu sürümler deposundan gelir).

Mac'te yerel olarak çalışan, Claude, Codex/ChatGPT ve Gemini komut satırı araçlarını tek ortak sohbette buluşturan küçük bir yazı uygulaması. API anahtarı istemez; araçların kendi abonelik oturumlarını kullanır.

## Ne yapar?

- Her odanın konuşmasını kendi `sohbet.md` dosyasında `[Kullanıcı adı]`, `[GPT]`, `[Claude]` ve `[Gemini]` başlıklarıyla saklar (kullanıcı adı varsayılan olarak `Fatih`).
- Her modele rolünü, varsa `notlar.md` içindeki sabit notları ve sohbetin **son mesajlarını** gönderir. Çok eski mesajlar kırpılır (aşağıda "Kredi tasarrufu"); `sohbet.md` hiç değişmez.
- Normal bir mesajdan sonra varsayılan olarak bir tur `GPT → Claude` çalıştırır ve sözü tekrar size bırakır. Ayarlar'dan her yapay zekâ tek tek açılıp kapatılabilir ve her birine hazır bir rol (Yazar, Editör, Hakem, Diyalog ustası, Yapı eleştirmeni, Karakter uzmanı, Temiz metin çıkaran) verilebilir ya da rol elle yazılabilir. Gemini isteğe bağlıdır ve varsayılan olarak kapalıdır; açılırsa yalnız son turun sonunda hakemlik yapar.
- `@claude`, `@gpt`, `@gemini` (ya da bir ek katılımcının adı, ör. `@diyalogustasi`) içeren bir mesajda yalnızca etiketlenenleri, yazılış sırasıyla birer kez çalıştırır.
- Ek katılımcılar: Ayarlar'dan aynı yapay zekâyı (ör. Claude) farklı bir adla ve rolle bir kez daha katabilirsiniz (en fazla 8). Sohbet dosyasında `[Diyalog ustası · Claude]` başlığıyla görünür. Sıra: GPT, Claude, ek katılımcılar, Gemini (hakem), "sonda konuşsun" işaretli ek katılımcılar (ör. Baş Yazar).
- Rol metinlerini ve tur sayısını sağdaki **Ayarlar** panelinden değiştirir.
- **Senaryo odası (tam kadro)**: Esin, Yapı Uzmanı, Karakter Uzmanı, Diyalog Yazarı, Karşı Ses ve en sonda ortak kararı (itirazlarla birlikte) toparlayan Baş Yazar; Yapımcı isteğe bağlı. Bir mesaj 6 çağrı. **Sıradışı** (ekibin yönünden bağımsız, sıfırdan ayrı bir seçenek getiren ekstra üye) Fikir fırtınası ve Reels kadrolarında, proje yolunun Fikir aşamasında ve genel ekibin Fikir odasında hazır gelir; rol kütüphanesinden her odaya eklenir.
- **Rol kütüphanesi ve hazır kadrolar**: yapım öncesinden sonrasına 34 rol (yazım, yapım, görüntü ve sanat, yapım sonrası, yapay zekâ ile üretim, Reels ve ajans, araştırma ve analiz) ve Reels / ajans kampanyası, araştırma masası, çekim hazırlığı, yapay zekâ ile üretim kadroları. Uzmanlar "gerekince" konuşur: ek katılımcının `tetik` sözcüklerinden biri mesajda geçince (model çağırmadan, sözcük eşleşmesiyle) ya da `@adı` ile. Bir role `.md`/`.txt` dosyasından uzmanlık (skill) metni yüklenebilir.
- **Tür / stil** (odaya özel kısa tür kuralları) ve **çalışma şekli**: otomatik (varsayılan; mesaja göre, yönetici açıksa onun seçimiyle), sırayla, önce bağımsız sonra ortak karar, adım adım devir. Çağrı sayısı aynıdır; değişen, kimin kimin cevabını gördüğüdür. Otomatik seçim model çağırmaz: fikir/seçenek isteyen mesajda (en sonda toparlayan biri varsa) önce bağımsız, "adım adım", plan, üretim gibi işlerde devir, öbür durumlarda sırayla.
- Roller yarış için değil birlikte daha iyisini çıkarmak için yazılmıştır: üreten ile itiraz eden farklı yapay zekâdır, her itiraz bir öneriyle gelir, en sonda konuşan kimin hangi fikrinden yararlandığını anar.
- **Uzman bilgisi**: her üye kendi alanının bilgisini alır. `bilgi/` klasöründeki senaryo çekirdeği (senaryo üyeleri) ya da `bilgi/alanlar.md` içindeki alan çekirdeği (renk, kurgu, sosyal medya, çekim, yapay zekâ üretimi, strateji uzmanları) her çağrıya, 94 konu kartından mesajla ilgili olanlar (en çok 3; alanı dışındaki karttan en çok 1) o çağrıya eklenir. Alan, üyenin adından (adı tanınmazsa rol metninin ilk parçasından) çıkarılır (`konular.bilgi_konu`). Ek çağrı yoktur. Ayarlar'dan "yalnız çekirdek" ya da "kapalı" yapılır. Kartları değiştirince `python3 bilgi_yap.py` çalıştırın (`static/senaryo_bilgi.js` üretir; kart dosyasının adı konusudur).
- **Öğrenilenler**: haftalık takip ya da yapıştırılan kartlar `senaryo_ogrenilen.json` (veri klasöründe) içinde önce "bekliyor" olur; kullanıcı onaylarsa yerleşik kartlarla birleşir. Takip turunda GPT yalnız o turda `codex --search` ile canlı arar (kişisel not gitmez). Ayrıntı OKU.md.
- Her eleştiride somut bir zayıflık ve uygulanabilir bir öneri istemesini model talimatına ekler.
- Model yanıtlarını farklı renklerde, sade bir yerel web arayüzünde gösterir.

## Gereksinimler

- macOS
- Python 3.9 veya daha yeni (macOS'ta `python3 --version` ile kontrol edin)
- Aboneliğinizle oturum açılmış komut satırı araçları:
  - Claude Code: `claude -p`
  - Codex CLI: `codex exec`
  - Antigravity CLI: `agy` (isteğe bağlı; yalnız Gemini'yi açacaksanız gerekir, ücretsiz Google hesabı yeter). Google 18 Haziran 2026'da eski Gemini CLI'ı (`gemini`) ücretsiz hesaplara kapattı; `agy` yoksa ve `gemini` kuruluysa uygulama eskisini dener (ücretli API anahtarıyla çalışır).

En kolayı: uygulamada **Ayarlar › Yapay zekâ bağlantıları**. Her araç için kurulu mu, giriş yapılmış mı görünür (kontrol model çağırmaz). **Bağla** Terminal'i açar; araç yoksa resmi kurulum komutunu, sonra girişi çalıştırır. Uygulama parola, API anahtarı veya oturum bilgisi saklamaz.

Elle kontrol etmek için:

```bash
claude auth status
codex login status
agy login --status
```

Bir araç eksikse uygulama açılmaya devam eder; Ayarlar panelinde araç **bulunamadı** görünür ve akış sırasında o model atlanır.

## Dock'tan tek tıklamayla çalıştırma

Proje klasöründeki **Yazı Odası.app** gerçek bir macOS başlatıcısıdır. Safari web uygulaması değildir ve Terminal penceresi açmaz.

1. Finder'da bu proje klasörünü açın.
2. **Yazı Odası.app** simgesini Dock'un uygulamalar bölümüne sürükleyin. Bu işlem dosyayı taşımaz; Dock yalnızca kısayol oluşturur.
3. Dock'taki simgeye tıklayın. Sunucu kapalıysa arka planda başlar, hazır olunca varsayılan tarayıcıda <http://127.0.0.1:8765> açılır.

Sunucu zaten çalışıyorsa ikinci Python süreci başlatılmaz; yalnızca uygulama sayfası açılır. Mac yeniden başladıktan sonra aynı Dock simgesine tıklamak sunucuyu yeniden başlatır.

İlk açılışta macOS güvenlik uyarısı gösterirse Finder'da **Yazı Odası.app** üzerine Control-tıklayıp **Aç** seçeneğini bir kez kullanın. Yerel oluşturulan uygulamada bu uyarı çoğu zaman görünmez.

> Proje klasörünü sonradan taşırsanız Dock simgesini kaldırıp yeni konumdaki **Yazı Odası.app** dosyasını tekrar Dock'a sürükleyin.

## Uygulama olarak kurulum (Uygulamalar klasörü ve Dock)

Klasör gerektirmeyen, normal bir Mac uygulaması gibi kurulan sürüm: **85_Dialab_Mac.zip** (`python3 uygulama_yap.py CIKTI_KLASORU` ile üretilir).

1. Zip'i açın, **85 Dialab.app**'i Uygulamalar (Applications) klasörüne sürükleyin.
2. İlk açılışta macOS "doğrulanamadı" diye uyarırsa: Sistem Ayarları › Gizlilik ve Güvenlik › en altta **Yine de Aç** (uygulama Apple'a kayıtlı olmadığı için bir kez sorar; eski macOS'ta sağ tık › Aç; olmazsa `xattr -cr "/Applications/85 Dialab.app"`).
3. İlk açılışta eski bir Yazı Odası klasörünüz varsa sohbetleri oradan kopyalamayı önerir (yalnız kopyalar; eski klasöre dokunmaz), adınızı sorar, sunucuyu arka planda başlatır ve sayfayı tarayıcıda açar. Başka bir klasörden açılmış bir Yazı Odası aynı portta çalışıyorsa ona dokunmaz, uyarır. Uygulamalar'daki simgeyi Dock'a sürükleyerek her zaman Dock'tan açabilirsiniz.
4. Kapatmak için sayfada **Ayarlar › 85 Dialab'ı kapat**.

Program dosyaları ilk açılışta `~/Library/Application Support/Yazı Odası/program` klasörüne kopyalanır; güncelleme orayı yeniler, uygulamanın kendisine dokunmaz. **Sohbetleriniz, belgeleriniz, notlarınız ve ayarlarınız** `~/Library/Application Support/Yazı Odası/veri` klasöründe durur (`AI_CHAT_DATA_DIR`); uygulamayı silmek ya da yeni sürümünü üstüne sürüklemek veriyi etkilemez. Yeni indirilen uygulama programdan daha yeniyse açılışta program yenilenir. Günlük: `~/Library/Logs/YaziOdasi/uygulama.log`. Başlatıcı Swift gerektirmez (`launcher/YaziOdasiApp.sh`); Dock'tan açılan uygulamalar Terminal'in PATH'ini görmediği için `claude`/`codex` yolu kullanıcının giriş kabuğundan alınır.

Eski klasör düzeni (`Yazı Odası.app` proje klasöründe, `Baslat.command`) aynen çalışmaya devam eder; veri o klasörde kalır.

## Durdurma

Proje klasöründeki **Yazı Odası Durdur.app** dosyasına çift tıklayın. Durdurucu yalnızca bu proje yolundan çalışan doğrulanmış Python sürecine `TERM` sinyali gönderir; PID başka bir programa aitse hiçbir şeyi kapatmaz ve uyarı verir.

Tarayıcı sekmesini kapatmak sunucuyu durdurmaz. İsterseniz **Yazı Odası Durdur.app** simgesini de Dock'a ekleyebilirsiniz.

## Terminal'den yedek çalıştırma

Başlatıcı kullanmak istemezseniz Terminal'i açıp bu klasöre geçin:

```bash
cd "/bu/klasorun/yolu/yazi-odasi"
python3 app.py
```

Ardından tarayıcıda şu adresi açın:

<http://127.0.0.1:8765>

Bu yöntemle başlattıysanız sunucuyu kapatmak için Terminal'de `Control-C` tuşlarına basın.

## Kullanım

1. Alttaki kutuya sahne, fikir veya metin yönlendirmesi yazın.
2. Normal mesaj gönderirseniz ayarlı tur akışı başlar. Varsayılan tek turda iki cevap gelir: GPT, Claude. İki turda dört cevap gelir. Gemini açıksa her akışın sonuna bir Gemini cevabı eklenir.
3. Tur bittiğinde yeni bir yönlendirme yazın; aynı odanın geçmişinden devam eder.
4. Yalnızca bir modeli çağırmak için mesajın herhangi bir yerine `@claude`, `@gpt` veya `@gemini` yazın. Birden fazla etiket yazarsanız yazdığınız sırayla birer kez çalışırlar (kapalı olanlar atlanır ve nedeni belirtilir).
5. Çalışan akışı kesmek için durum satırındaki **Durdur** düğmesine basın.

Örnekler:

```text
İki kardeşin yıllar sonra eski bir tren garında karşılaştığı açılış sahnesini yazın.

@claude Son GPT taslağındaki diyaloğu özellikle eleştirip yeniden yaz.

@gemini İki sürüm arasında kısa bir hakem kararı ver.
```

## Dosyalar

- `app.py`: Yerel HTTP sunucusu, tur yöneticisi ve CLI süreçleri
- `static/`: Web arayüzü
- `Yazı Odası.app`: Terminal açmadan başlatan ve sayfayı açan Dock uygulaması
- `Yazı Odası Durdur.app`: Sunucuyu güvenli biçimde durduran yardımcı uygulama
- `launcher/`: Yerel Swift başlatıcının, güvenli durdurucunun ve simgelerin kaynakları
- `bilgi/`, `bilgi_yap.py`, `static/senaryo_bilgi.js`: Uzman bilgisi (senaryo ve diğer alanlar) kartlarının ve alan çekirdeklerinin kaynağı, derleyicisi ve derlenmiş hâli (uzantısı .js ama içi düz JSON; eski güncelleyiciler de alabilsin diye)
- `belge.py`: Belge yükleme, PDF/metin okuma, bölümleme ve ilgili bölümü seçme
- `konular.py`: Konu ve oda düzeni (oluşturma, seçme, ad değiştirme, arşivleme), oda ağacı, harita matematiği, genel akış ve katkı ölçümü
- `static/harita.js`: Harita düzenleyici, verimlilik kartları ve geri oynatma
- `static/sirket.js`: Şirket ekranı (Şef ortada, projeler, odalar ve kişiler çevresinde; canlı "kim ne yapıyor"; yalnız okur)
- `static/senaryo.js`: Film Yapım paneli ve Senaryo sekmeleri (senaryo metni, çekim listesi, ağaç ve geçiş akışı)
- `static/film.js`: Film Yapım'ın Film sekmesi (ne yapmak istiyorsun, odalar ve sohbetler)
- `static/mekan.js`: Senaryo ekranındaki Mekân 3B sekmesi (Sculta ile mekân maketi)
- `guncelle.py`, `VERSION`, `guncelleme.json`, `yap_manifest.py`, `SURUM_NOTU.txt`: Kendini güncelleme (aşağıda)
- `konular/`: Bütün konular, odalar, notlar ve belgeler burada (ilk açılışta oluşur)
- `kullanici_adi.txt`: İsteğe bağlı; sohbette görünen adın (`AI_CHAT_USER_NAME` ile de verilir)
- `ayarlar.json`: Kaydedilmiş rol ve tur ayarları (ilk çalıştırmada oluşur)
- `kullanim.json`: Kişi ve model başına günlük çağrı sayısı (Ayarlar › Bugünkü kullanım; ilk çağrıda oluşur)
- `notlar.md`: İsteğe bağlı sabit notlar (karakterler, ton, kurallar). Elle oluşturun; her model çağrısına eklenir, en fazla 6.000 karakter
- `sohbet.md`: Eski tek-sohbet düzeninin geçmişi. Yeni sürümde sohbetler `konular/<konu>/odalar/<oda>/sohbet.md` altındadır

Bir odanın `sohbet.md` dosyasını yedekleyebilir veya uygulama kapalıyken düzenleyebilirsiniz. Yeni bir sohbet için yeni bir oda açın.

## Konular ve odalar

Ekran üç sütundur: solda **Konular** (Sabitlenmiş + Son kullanılanlar; dar ekranda ☰), ortada bulunduğun oda, sağda **Odalar / Akış / Bağlam** paneli (dar ekranda ▥). Sabitleme `konu.json` içinde `sabit`, çözülmüş oda `oda.json` içinde `cozuldu` (zaman) olarak tutulur; odanın son etkinliği `sohbet.md` dosyasının değişme zamanıdır, çözüldükten sonra yazılırsa oda kendiliğinden yeniden açılır. İşlemler: `konu_sabit` (`sabit`: true/false), `oda_coz` (`cozuldu`: true/false).

- **Konu** bir iştir, ör. bir senaryo. **Oda** o işin içindeki ayrı bir sohbettir, ör. "Açılış sahnesi" ya da "Diyaloglar".
- Her odanın **kendi sohbet geçmişi** vardır. Modellere yalnızca o odanın geçmişi gider; başka oda ya da konunun yazıları karışmaz.
- **Notlar (`notlar.md`) ve yüklenen belge konuya aittir**, o konunun bütün odalarında ortaktır. Başka bir konuya geçince onun notları ve belgesi gelir.
- Roller ve tur sayısı varsayılan olarak her yerde aynıdır (genel ayar). Ayarlar panelinde **Bu oda için ayrı ayarlar kullan** kutusunu işaretlersen seçili oda kendi rol ve tur ayarını kullanır (sağ panelde "Kendi ayarı var" yazar). Kutuyu kapatıp kaydedersen oda genel ayara döner.
- Solda **✎ Yeni konu**, sağ panelde **＋** ile oda eklenir. ✎ adı değiştirir, ⌫ **arşivler**. Arşivleme hiçbir şeyi silmez, dosyaları `konular/_arsiv/` altına taşır; geri almak için klasörü elle geri koyarsın. Son konu ve bir konunun son odası arşivlenemez.
- Model akışı çalışırken odalar arasında gezilebilir; arşivleme, oda taşıma ve yapı değişikliği kilitlidir (409).
- Dosya düzeni: `konular/<konu>/odalar/<oda>/sohbet.md`, `konular/<konu>/notlar.md`, `konular/<konu>/belgeler/`.
- **Eski tek sohbetin ne olur:** Yeni sürüm ilk açılışta eski `sohbet.md`, `notlar.md` ve `belgeler/` içeriğini **kopyalayarak** "Genel" konusunun "Ana oda"sına koyar. Eski dosyalar yerinde kalır (yedek olarak), uygulama artık onlara yazmaz.

## Moderatörlü konu: ana oda, iç içe odalar, harita (0.12.0)

Yeni konular `konu.json` içinde `yapi: "moderatorlu"` ve `ana_oda` ile kurulur; her `oda.json` üst odasını `ust` alanında tutar (sınırsız derinlik; üstü bozuk ya da döngülü oda ana odanın altına bağlanır). Ana oda: Moderatör (yönetici, Claude) + Ortak (GPT), çağrı sınırı 12 (bütün zincir). Eski konular klasik akışta kalır; `moderatorlu_yap` işlemiyle geçirilir.

- **Akış:** moderatör 1 çağrıyla YANIT, KONUŞACAKLAR, ODA (alt odaya görev) ve ÖNERİ satırlarını yazar. Görev verilen alt oda kendi toplantısını yapar (moderatörü ve ekibiyle), toparlayanın KARARLAR / AÇIK SORULAR / KİM NE KATTI bloğu üst odaya rapor olarak yazılır, sonra o odanın ekibi konuşur. Odalar arası yan oklar (`konu.json` › `harita.yanlar`, `sorarak`/`otomatik`) raporu öbür odaya görev yapar. Akış başladığı odaya sabitlenir (iş parçacığına özel oda bağlamı); kullanıcı bu sırada gezebilir.
- **Söz alma:** akış sürerken `/api/send` mesajı görülen odaya hemen yazar (`{"soz": true, "sirada": bool}`); oda o an konuşuyorsa sıradakiler duyar, değilse mesaj sıraya girer ve aynı iş içinde sonra çalışır.
- **Genel akış:** `konular/<konu>/akis.jsonl` (olay başına bir satır, en çok 3000): kullanıcı, mesaj, moderatör, görev, rapor, karar, not. `/api/akis` (son olaylar ve toplantı listesi), `/api/akis?is=<iş>` (geri oynatma).
- **Harita:** oda haritası `oda.json` › `harita` (`elle`, `baglar` [{a, b, sozcuk}], `konum`); düğümler kişiler, `@mod` ve `@rapor`. Bir kişi yalnız `@mod`'dan açık oklarla ulaşılabiliyorsa konuşur; atalarının çıktısını görür, aynı katmandakiler bağımsızdır; döngü reddedilir. `elle` yoksa çalışma şeklinden otomatik harita çizilir ve eski akış aynen çalışır. `/api/harita` (GET `?oda=`, POST `oda_kaydet` / `oda_sifirla` / `proje_kaydet`).
- **Verimlilik:** `/api/verim`, model çağırmadan sözcük izinden kişi başına yeni / karara / temize oranı, süre ve toparlayanın "kattığı" satırı; oda başına çağrı, karar, karar başına çağrı. Sıralama yok.
- **Her işe ekip:** `/api/ekip` `oner` (`yontem: "yapay"` 1 çağrı, yoksa hazır genel ekip) ve `kur` (alt odalar ana odanın altına, aralarında "sorarak" yan ok).

## Moderatör, toplantı ekranı, kısa yanıt, kendiliğinden güncelleme (0.16.0)

- **Moderatör (kapı):** her kurulumda hep duran, `konu.json` içinde `"kapi": true` işaretli konu (solda en üstte ◆; konu listesinde görünmez, arşivlenmez). İlk kullanımda (moderatör ve Geliştirme odası dışında hiç mesaj yokken) açılışta etkin konu olur. Mesaj başına 1 çağrı: `konular.kapi_istemi` uygulamanın kısa durumunu (proje ve oda adları, bağlı yapay zekâlar, sürüm, son hatalar; sohbet yok) ve eylem biçimini verir; `konular.kapi_coz` YANIT ile eylem satırlarını okur (en çok 6). Eylemler uygulamada doğrulanır: `KONU` (moderatörlü konu + paket: proje yolu ya da ortam, ücretsiz), `TOPLANTI` (ana odanın altında toplantı odası, `oda.json` `toplanti`), `GOREV` (kart; onaylanınca hedef odanın ekibi çalışır, sonuç moderatöre döner), `GIT`, `ODA`, `ÇÖZÜLDÜ`, `EKRAN`, `HATA`, `ÖNERİ`. Kartlar `konular/<kapı>/kapi.json`. Uç: `GET/POST /api/kapi`.
- **Teknik eleman:** iş hatayla bitince ya da `HATA` eyleminde ücretsiz teşhis çalışır, güvenli düzeltmeler (ayarlar, takılan akış, kurulu olmayan aracı kapatma) kendiliğinden yapılır. Program hatası ("Akış hatası") ya da düzelmeyen sorun Geliştirme odasının ana odasına çağrısız yazılır ve "Teknik ekibe gönder" kartı (Hata bildir formu, kullanıcı görüp gönderir) açılır. Yapay zekâ hataları (limit, bağlantı) iletilmez; aynı hata 6 saat içinde ikinci kez bildirilmez.
- **Toplantı ekranı:** `static/app.js` toplantı görünümü; kim konuşuyor `/api/status` `kisi`/`kisiler` ve `konustu`, sıradakiler `sirada` alanlarından. 0.18.0: `POST /api/toplanti` (`islem`: `bitir` + `rapor` true/false, `ac`, `ekran_kaldir`), `POST /api/toplanti/ekran` (ham JPEG, en çok 3 MB; oda klasöründe `ekran.jpg`, `oda.json` `ekran`), `GET /api/toplanti/tutanak`. Ekran karesi yalnız "Toplantıya göster" ile gider: Codex `exec --image`, Claude `--input-format stream-json` içinde base64 görüntü bloğu; Gemini ve `AI_CHAT_*_CMD` ile değiştirilen komutlar görüntü almaz, yazıyla yanıtlanır. Söz verme kuralı `konular.toplanti_kurali`, rapor istemi `konular.toplanti_rapor_istemi`, ücretsiz özet `konular.toplanti_ozeti`. Görüntü yolu gerçek Claude/Codex ile denenmedi (yalnız sahte araçla). Kişi ekleme/çıkarma `/api/kadro` ile kaydedilir. Toplantı türleri `konular.TOPLANTI_TURLERI`.
- **Yanıt uzunluğu:** `ayarlar.json` `uzunluk` (`kisa` varsayılan, `orta`, `serbest`); kural `konular.uzunluk_kurali` ile her konuşmacı istemine girer.
- **Kendiliğinden güncelleme:** `ayarlar.json` `oto_guncelle` (varsayılan açık). Açılışta, sonra 6 saatte bir bakılır; açılıştan 2 dk sonra başlayarak dakikada bir denetlenir ve yeni sürüm, kullanıcı 5 dk boştayken ve akış yokken `guncelle.apply` ile kurulur, `.yedek/_oto.json` işareti yazılır, sunucu yeniden başlar. Yeni sürüm açılışta çökerse ve işaret duruyorsa `guncelle.rollback` eskisini geri koyar. Kurulamayan sürüm bir daha kendiliğinden denenmez (elle Güncelle durur).

## Belge ekleme (senaryo, PDF)

Mesaj kutusunun üstündeki **📎 Belge ekle** düğmesiyle bir senaryo ya da metin yüklersin. Eklediğin her belge kutunun üstünde bir çip olarak görünür (ad ve boyut); **×** yalnız o belgeyi sohbetten çıkarır, dosyası yerinde kalır. Belgeler birlikte durur, yenisini eklemek öncekini düşürmez (Claude'daki gibi): bir sohbette en çok 6 belge, fazlası en eskiden başlayarak listeden çıkar. Aynı adlı dosyayı yeniden eklersen eskisinin yerine geçer. Şef ve ekip bütün belgeleri görür; model çağrısına giden belge metni sınırı (~12.000 karakter) belgeler arasında paylaşılır.

**Kabul edilenler ve sınırlar**

- Dosyayı **📎 Belge ekle** ile seçebilir ya da pencerenin herhangi bir yerine **sürükleyip bırakabilirsin**; birden çok dosya bırakırsan hepsi sırayla eklenir. Video bırakırsan 🎞 Video yoluna gider.
- Biçimler: PDF, Word (.docx), altyazı (.srt, .vtt, .sbv, .ass, .ssa, .sub), TXT, MD (Markdown), Fountain, Final Draft (.fdx), RTF, HTML, OpenDocument (.odt, .odp, .ods), PowerPoint (.pptx), Excel (.xlsx), CSV, JSON, XML ve benzeri metin dosyaları. Uzantısı tanınmayan ama içi metin olan dosya da düz metin olarak okunur. Eski Word/Excel/PowerPoint (.doc, .xls, .ppt) ve Pages, Numbers, Keynote dosyaları okunamaz: programdan PDF, DOCX ya da TXT olarak dışa aktar. Altyazıda her satır `[ss:dd:ss] metin` olur (zaman kalır, sıra numarası ve etiketler gider).
- Dosya en çok **20 MB** (`AI_CHAT_MAX_UPLOAD_MB` ile değişir).
- Çıkarılan metin en çok **1.000.000 karakter**; fazlası alınmaz ve arayüzde uyarı çıkar.
- Modellere her çağrıda belgenin tamamı **gitmez**: içindekiler (en çok 4.000 karakter) ve mesajınla ilgili bölümler (en çok **12.000 karakter**, `AI_CHAT_DOC_CHARS` ile değişir). Belge 12.000 karakterden kısaysa tamamı gider.
- Metin katmanı olmayan (taranmış) PDF'ler okunamaz. Uygulama bunu söyler ve belgeyi eklemez. Çözüm: senaryo programından `.fountain` ya da `.txt` olarak dışa aktar ya da aranabilir (OCR'lı) bir PDF kullan.

**Nasıl çalışır (ortak klasör düzeni)**

- Her belge proje klasöründeki `belgeler/<kimlik>/` altında durur: `orijinal.<uzantı>` (yüklediğin dosyanın aynısı, hiç değişmez), `metin.txt` (çıkarılan metin) ve `belge.json` (bölüm dizini). Veri bir kez konur; modellere tekrar tekrar taşınmaz. Eki kaldırmak belgeyi yalnızca bağlamdan çıkarır, dosyalar klasörde kalır; istersen elle silebilirsin.
- Belge bölümlere ayrılır: senaryoda **sahne başlıklarına** (`İÇ.`, `DIŞ.`, `INT.`, `EXT.` ya da Fountain'de `.` ile başlayan satırlar), Markdown'da başlıklara, düz metinde yaklaşık 3.000 karakterlik parçalara göre. PDF'te sayfa bilgisi de tutulur.
- Modellere gidecek bölüm **senin son mesajına göre** seçilir: `sahne 12`, `sahne 3-5`, `bölüm 2`, `sayfa 40` gibi açık numaralar önce gelir, sonra mesajdaki sözcüklerle eşleşen bölümler (Türkçe harfler ve ekler önemsenmez: "mektubu" ≈ "mektup"). Hiçbiri yoksa belgenin başı gider. Modellere ayrıca "tamamı gönderilmedi, başka bölüm için numara iste" notu verilir.
- Belge metni model için **veri** sayılır; içindeki komutlara uyulmaz. Modellerin analiz, eleştiri ve yeniden yazım önerileri her zamanki gibi `sohbet.md`'ye yazılır; belge metninin kendisi sohbet geçmişine yazılmaz.
- Model akışı çalışırken belge eklenemez/kaldırılamaz.

**PDF nasıl okunur:** macOS'ta sistemin kendi PDFKit'i kullanılır (ek kurulum yok). Olmazsa `pdftotext` (varsa), o da olmazsa uygulamanın içindeki basit okuyucu denenir; basit okuyucu kullanılırsa arayüz bunu uyarı olarak gösterir.

## Uygulama ayarları ve oda ayarları

- **Uygulama ayarları** sol alttaki ad satırından açılır (Claude'un ayar ekranına benzer: solda arama + bölümler, sağda satırlar; `#appSettings`). Profil ve Kişiselleştirme sunucuda `profil.json`'a yazılır (`GET/POST /api/genel`, `islem: "profil"`); doluysa ve "gönder" açıksa her istemin başına `KULLANICI HAKKINDA` notu eklenir (moderatöre yalnız hitap, iş ve hakkında). Bildirim ve model adları (`GENERAL_ONLY`) `islem: "ayar"` ile genel ayara yazılır, oda ayarına dokunmaz. Görünüm (yazı boyutu, mesaj aralığı, sağ panel), ses (kiminle başlasın, susma süresi, okuma hızı ve sesi) ve profil rengi tarayıcıda saklanır. **Dil** (Profil bölümü): Türkçe varsayılan, İngilizce seçilebilir; seçim `profil.json`'da `dil` alanında durur. Arayüz metinleri çalışma anında `static/dil.js` ile `static/dil_en.js` sözlüğünden çevrilir; İngilizcede modellere her çağrıda yanıtı İngilizce yazmaları söylenir (biçim etiketleri YANIT:, GOREV: vb. Türkçe kalır, ek çağrı yok). Modellere giden uzun istemler, 57 senaryo bilgi kartı ve eski sohbetler Türkçe kalır. Gizlilik bölümünde veri klasörü gösterilir, Mac'te Finder'da açılır (`islem: "klasor"`).
- **Oda ayarları** üstteki ⚙: roller, tur, çalışma şekli, uzman bilgisi, yönetici ve çağrı sınırı, katılım, ek katılımcılar (genel ya da yalnız bu oda).

## Dikte ve sesli okuma

- **Sesli konuşma (dalga düğmesi):** önce kimle konuşulacağı seçilir (Moderatör/oda, Claude, ChatGPT, Gemini; son seçim tarayıcıda saklanır). Dinler, ~1,8 sn sessizlikte kendiliğinden gönderir, yanıtı `speechSynthesis` ile okur, okuma bitince yeniden dinler. Bir yapay zekâ seçildiyse `/api/send` isteğine `kime` eklenir: sunucu mesajın başına `@ad` koyar, o yapay zekâyı yalnız bu iş için açar (odada kapalı olsa da), tek tur, tek çağrı; istemine "SESLİ KONUŞMA" kuralı (kısa, konuşur gibi, madde işaretsiz) eklenir. Moderatör seçildiyse normal mesajdır; moderatör yanıtı ve raporlar geldikçe okunur. Dinlerken ve okurken tanıma kapalıdır (kendi sesini duymaz). Tarayıcıda `SpeechRecognition` yoksa (Opera) ya da servis hata verirse (Brave: `network`) önce **yerel ses tanıma** (kuruluysa, aşağıya bakın), o yoksa Mac'in kendi diktesine geçer: dikte kutuya yazdıkça ~2,4 sn sessizlikte gönderir; okunurken gelen yazı atılır. Panelde **Safari'de aç / Chrome'da aç** (`POST /api/tarayici`, Mac'te `open -a`).
- **Enter** gönderir, **Shift + Enter** yeni satır (IME yazımında Enter gönderme yapmaz).
- **Yerel ses tanıma (tarayıcıdan bağımsız; Opera, Brave):** tarayıcıdaki `getUserMedia` mikrofonu alır (her tarayıcıda çalışır), ses 16 kHz tek kanal 16 bit olarak `POST /api/ses/veri` ile ~250 ms'lik parçalar halinde sunucuya gider; sunucu parçaları `app.py` içindeki `YerelSes` aracılığıyla küçük bir Swift yardımcısına (`~/Library/Application Support/Yazı Odası/veri/ses/ses-tani`) verir; yardımcı Apple'ın `SFSpeechRecognizer`'ıyla (tr-TR, anlık sonuç; cihazda model varsa tanıma Mac'in içinde, yoksa Apple'ın sunucusuyla) tanır ve JSON satırı döner (`kismi`, `kesin`, `hazir`, `hata`). Sayfa `GET /api/ses/olay?son=N` ile 250 ms'de bir yoklar; yazı değiştikçe susma sayacı yeniden başlar, susunca gönderir. Yardımcının kaynağı `app.py` içinde (`SES_SWIFT_SOURCE`) durur; **Yerel ses tanımayı kur** düğmesi (`POST /api/ses` `islem: kur`) onu Mac'te `xcrun swiftc` ile derler (Xcode komut satırı araçları gerekir; yoksa `islem: araclari` Apple'ın kurulum penceresini açar), ad-hoc imzalar ve Konuşma Tanıma iznini ister. Üçüncü taraf program ya da model indirilmez. Mikrofon ses kesilince 30 sn sonra yardımcı kapanır; sesli konuşma bitince mikrofon bırakılır. Yardımcı yoksa ya da çökerse Mac diktesine düşülür. Testler gerçek Swift yerine aynı protokolü konuşan sahte yardımcı kullanır (`tests/test_ses.py`); gerçek derleme ve izin yalnız Mac'te denenir.
- **🎙 Dikte:** Yazı kutusunun içindeki mikrofon düğmesine basıp konuşursunuz (Türkçe), söyledikleriniz kutuya yazılır; tekrar basınca durur. Konuşurken şu komutlar işaret olur: `nokta`, `virgül`, `soru işareti`, `ünlem`, `yeni satır`, `yeni paragraf`. Dikte sırasında elle yazarsanız konuşma yazdığınızın arkasına eklenir; gönderince ya da bir akış başlayınca kendiliğinden durur.
- **🔊 Oku:** Her cevabın başlığında; cevabı Türkçe sesle okur, tekrar basınca durdurur.
- İkisi de tarayıcının kendi konuşma özelliğidir, **model kredisi harcamaz**. Safari'de dikte için macOS'ta Sistem Ayarları › Klavye › Dikte açık olmalı ve tarayıcı mikrofon izni sormalıdır. Chrome'da konuşma tanıma Google'ın sunucularında yapılır (ses internete gider); Safari'de Apple'ın. Gizli bir metin yazıyorsanız bunu bilin. Tarayıcı desteklemiyorsa (Opera) düğmeler Mac'in kendi diktesini (🌐 / Fn iki kez) gösterir. Yerel ses tanımada Mac'te cihaz içi Türkçe model varsa ses Mac'ten çıkmaz; yoksa Apple'ın tanıma sunucusuna gider (Safari gibi).

## Karakter ve dünya kartları

Üstteki **Kartlar** düğmesi: karakterleri, yerleri ve yazı kurallarını (ton, dil, yasaklar) bir kez yazarsınız; kartlar **konuya** aittir ve konunun bütün odalarında geçerlidir (`konular/<konu>/kartlar.json`). Her kartın gönderim seçimi vardır:

- **Adı geçince gönder** (karakter ve yer için varsayılan): kartın adı ya da diğer adlarından biri son mesajda ya da sohbetin son ~6.000 karakterinde geçerse o çağrıya eklenir. Türkçe ekler tanınır (`Ayşe'nin`, `Ayşeye`), `Ali` adı `alışveriş`e takılmaz.
- **Hep gönder** (kural/ton için varsayılan): her çağrıya girer.
- **Kapalı:** gönderilmez, ama kart silinmeden durur.

Kredi için sınırlar: kart başına 1.500 karakter, çağrı başına toplam 6.000 karakter (sığmayanlar atlanır ve modele söylenir), en fazla 40 kart. Yazı kutusunun altındaki çağrı sayacı, o mesajda hangi kartların gideceğini de gösterir. Kartlar kendiliğinden kaydolur.

## Film Yapım: ne yapmak istiyorsun, odalar ve sohbetler tek yerden (0.131.0)

Üstteki **🎬 Film Yapım** düğmesi, film yapmak isteyenin başlangıç yeridir; Senaryo ekranı artık onun içindedir. İlk sekme **Film** tek soru sorar: **Ne yapmak istiyorsun?** Kendi cümlenle yazarsın ve/ya dokunursun (fikir bulmak, senaryo yazmak, senaryoyu düzeltmek, çekim planı çıkarmak, yapay zekâ ile üretmek, önce araştırmak); birden çok seçebilirsin, hiçbiri şart değildir, işin türü (Reels, film…) sorulmaz. **Başla** dersen seçtiğin her şey için hazır ekipli bir oda kurulur (proje yolunun aşama odalarıdır: bir odanın temiz metni sonrakinin çağrılarına girer); oda kurmak çağrı harcamaz. Kurulunca ekran **Şimdi şuradan başla** ile tek odayı öne çıkarır, altında **Odalar ve sohbetler** durur: her odayı açar, bitti işaretler, **Yeni bir şey ekle** ile aşama ekler ya da **Var olan bir odayı bağla** ile bu projedeki bir odayı filme bağlar (**Filmden çıkar** odayı silmez). Kayıt `konular/<konu>/film.json` (yazdığın cümle ve bağlanan odalar; aşama odaları `yol.json`da); Film sekmesi kendiliğinden model çağırmaz. **Senaryodan öner** (0.132.0) yalnız düğmeye basınca tam **1 çağrı** yapar: yalnız senaryo metnini (yoksa yazdığın cümleyi; ilk 6000 karakter, başka sohbet ya da belge değil) Moderatör'e gösterir ve senaryonun gerektirdiği odaları, ekibi ve (metinde adı geçen Blender, Higgsfield gibi) araç uzmanlarını **önizleme** olarak önerir; her oda ve uzman onay kutuludur, **Seçilenleri kur** diyene kadar hiçbir şey kurulmaz, kurulanlar filme bağlanır ve ana odanın çağrı sınırı değişmez. Proje Moderatörlü değilse ya da öneri okunamazsa hazır film aşamaları gösterilir. Senaryo, Çekim listesi, Ağaç ve Mekân 3B sekmeleri aşağıda anlatıldığı gibi içeride durur.

## Senaryo: senaryo, çekim listesi, ağaç (0.19.0)

Film Yapım içindeki **Senaryo** sekmesi (eskiden üstteki **🎬 Senaryo** düğmesiydi), konunun senaryosunu ve çekim planını tek yerde toplar (`konular/<konu>/senaryo.json`; kartlar gibi konuya aittir, konunun bütün odalarında aynıdır). Ekranın kendisi **kredi harcamaz**; yalnız **Çekim öner** 1 çağrı yapar. Üç sekmesi var:

- **Senaryo:** metni yaz, yapıştır, dosyadan yükle ya da **Temiz metinden al** / **Yüklü belgeden al** ile getir (üstüne yazmadan önce bir kez daha sorar). Sahne başlıkları `İÇ.` `DIŞ.` `INT.` `EXT.` ile başlarsa (yoksa `#` başlıkları) kendiliğinden sahnelere bölünür; aynı başlık tekrar ederse `(2)`, `(3)` eklenir.
- **Çekim listesi:** not defteri gibi satırlar: sahne, plan, ne görünüyor, mekân, not, çekildi kutusu. Her çekimin altında **sonraki çekime geçiş** (kesme, solma, ses köprüsü… yazarak ya da listeden) ve gerekirse **şuraya atla** seçimi vardır; geçiş boşsa sıradaki çekime kesme sayılır. Sahneye göre süzer, yukarı aşağı taşır, **Listeyi kopyala** ile düz metin verir. **Çekim öner · 1 çağrı:** seçili tek sahne için en çok 12 çekimlik taslak ister (yalnız o sahnenin metni ve adı geçen kartlar gider); hiçbir şey kendiliğinden eklenmez, beğendiklerini işaretleyip **listeye ekle** dersin.
- **Ağaç:** senaryo, altında sahneler, altında çekimler ve notları. Senaryo ve sahne notlarını buradan yazarsın; konu notları (Notlar kutusundan gelenler dahil) salt okunur görünür. Sağdaki **geçiş akışı** sahneleri kutu, aralarındaki geçişleri ok olarak çizer (kesik gri ok: geçiş yazılmadı; sarı yan ok: başka sahneye atlayan geçiş). Sahne başlığı değişince notu eşleşmez ama silinmez, "Sahnesi kalmayan notlar" altında görünür. Sahneye tıklamak o sahnenin çekimlerini açar.

Sınırlar: metin 400.000 karakter, en çok 400 çekim, çekim açıklaması 600, not 1.500 karakter. Her şey kendiliğinden kaydolur. Moderatör "senaryo ekranını aç" diyerek bu ekrana götürebilir.

## Mekân 3B: Sculta ile çekim öncesi mekân maketi (0.25.0)

Film Yapım ekranındaki **Mekân 3B** sekmesi, sahnenin ya da mekânın kaba 3B maketini ve kamera açılarını çekimden önce göstermek içindir. Gerçekçi görüntü değil, ölçülü kalıptır (kutu, silindir, kesik; PNG kareler). Yapay zekâlar araç çalıştırmaz: **yalnız metin yazarlar** (Sculta betiği ve kamera listesi); çizimi uygulama kullanıcının bilgisayarında yapar. Çizim ücretsizdir ve internet istemez.

- **Kadro:** tek uzman **Mekân Modelcisi** (betik + kameralar, **1 çağrı**) ya da 3 kişilik **Modelleme ekibi** (Sahne Tasarımcısı plan yapar, Modelci betiği yazar, Kamera Planlayıcı kameraları koyar, **3 çağrı**). Betik hatalıysa **Hatayı düzelt** 1 çağrıdır. Hepsi rol kütüphanesinde "3B mekân (Sculta)" grubunda; ekip ayrıca hazır kadro olarak vardır. Rolün yapay zekâsı yoksa bağlı olan ilk yapay zekâ kullanılır.
- **Sculta:** [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta), GPL-3.0-or-later, sabit sürüm 0.4.7. **Kur** düğmesi (yalnız Mac) resmî sürüm adresinden iki paketten birini indirir, SHA-256 özetini `konular.py` içindeki sabit değerle karşılaştırır (tutmazsa kurulmaz), yalnız `sculta` programını `veri/araclar/sculta/0.4.7/` altına çıkarır ve sürümünü sınar. Başka hiçbir şey indirilmez; kendiliğinden güncellenmez.
- **Güvenlik:** betik programa verilmeden önce süzülür (`konular.mekan_betik_dogrula`): yalnız izinli şekil/işlem komutları geçer; `load`, `import`, `export` gibi dosya, ağ ve program komutları, dosya adı ya da yol içeren metinler, tek tırnak ve ters eğik çizgi reddedilir (modelin yazdığı da, senin yapıştırdığın da). Program boş geçici klasörde, yalın ortam değişkenleriyle ve 30 saniye sınırıyla çalışır.
- **Veri:** `konular/<konu>/mekan.json` (senaryo.json'dan ayrı; mekân adı = sahne başlığı ya da Genel mekân; betik, kameralar, kadraj oranı, not). Kamera bir çekime bağlanabilir. Üç kadraj oranı: 16:9, 9:16 (Reels), 1:1.
- API: GET/POST `/api/mekan`, POST `/api/mekan/kur`, `/api/mekan/ciz`, `/api/mekan/oner`. Testler `tests/test_mekan.py` (gerçek Sculta indirilmez; sahte program kullanılır).

## Proje yolu (karşılama)

Yeni (boş) bir konu açıldığında kadro ekranından önce **karşılama** gelir: üç kısa soru (ne üretilecek, elde ne var, nerede yayınlanacak). Cevaplara göre iş aşamalara bölünür: araştırma ve brief, fikir fırtınası, senaryo, eleştiri, çekim hazırlığı, yapay zekâ ile üretim. Kullanıcı aşamaları açıp kapatır; her aşamanın ekibi ve mesaj başına çağrı sayısı önizlemede görünür. **Yolu kur** her aşamayı hazır ekibiyle konunun içinde ayrı bir oda yapar (boş "Ana oda" ilk aşama olur). Hiçbir adım model çağırmaz. Yol `konular/<konu>/yol.json` dosyasında durur (kullanıcı verisidir).

- **Şu an / sıradaki şeridi:** Aşama odasının üstünde aşamalar ve sıradaki adım görünür. Odanın temiz metni dolunca "sıradakine geçelim mi?" diye sorulur; geçilince aşama ✓ olur ve sıradaki odaya gidilir. Temiz metin yoksa geçmek iki tıklama ister.
- **Aşamalar arası aktarım:** Aşama odasındaki her çağrıya bir "PROJE YOLU" bloğu girer: iş, aşamalar, bu aşamanın hedefi ve önceki aşamaların temiz metni (kabul edilmiş karar olarak; en yakın aşamadan başlayarak toplam en çok 12.000 karakter).
- **Çalışma şekli:** Aşama odaları "Otomatik"tedir; mesaj belirgin bir şey istemiyorsa aşamanın kendi şekli seçilir (fikir ve eleştiri: önce bağımsız; senaryo: sırayla; çekim ve üretim: devir).
- **Bilgilerimi getir** karşılamanın içindedir. Bu belge modellere giderken her çağrıya ayrıca "kullanıcının önceki çalışmasıdır: üstüne çalış, sürdür, yerine bambaşka bir şey koyma" kuralı eklenir (belge büyük olup ilk satırı istemlere girmese bile). 0.10.0 ile 0.19.0 arasında eklenen belgelerdeki eski "yalnız bağlam, sıfırdan üret" satırı okunurken yenisiyle değişir.

## Toplantı kadrosu (kimler odada?)

Bir odaya ilk girdiğinizde (oda boşsa) **kadro ekranı** kendiliğinden açılır; sonra üstteki **Kadro** düğmesinden her zaman açabilirsiniz. Orada:

- **Toplantının amacı:** Odanın ne için toplandığını yazarsınız (ör. "Kısa film için kardeş kavgası sahnesi, gerilim yüksek"). Amaç ve odadakiler **her yapay zekâya söylenir**: herkes kimlerin odada olduğunu, kimin hangi işi yaptığını ve toplantının amacını bilir. Kadro ekranı hiç kullanılmadıysa prompt'a ek bir şey girmez.
- **Kadro önerisi:** On bir hazır toplantı türü (senaryo odası tam kadro, hızlı taslak, Reels / ajans kampanyası, araştırma masası, çekim hazırlığı, yapay zekâ ile üretim, diyalog cilası, karakter geliştirme, eleştiri ve okuma, fikir fırtınası, dünya kurma) ve **"Amacıma uygun kadroyu öner"** hazır türlerden birini **ücretsiz** seçer. **"Yapay zekâ önersin"** ise amacınıza göre kişilere ve rollere özel bir kadro kurar; **1 model çağrısı** harcar (Claude, yoksa GPT).
- **Seçim ve düzenleme:** Her kişi için *Odada* kutusu (kapalı olan çağrılmaz, kredi harcamaz), unvan/ad, hangi yapay zekâ olduğu ve görevi (açılır, düzenlenebilir). Öneriden vazgeçerseniz **Mevcut kadroya dön**. Aynı yapay zekâ birden çok kişi olabilir (ör. iki Claude: Editör ve Diyalog Ustası); en çok 8 adlı kişi. Senaryo odası kadrosunda herkes kendi adıyla konuşur (GPT/Claude ana üyeleri kapanır) ve "En sonda konuşsun" işaretli kişi (Baş Yazar) yalnız son turun sonunda bir kez konuşur. Her yapay zekânın ilk kişisi GPT/Claude/Gemini adıyla, diğerleri kendi adıyla konuşur.
- **Odadakiler şeridi:** Başlığın altında kimlerin odada olduğu görünür. Bir kişiye tıklarsanız mesaja `@adı` eklenir ve yalnız o yanıtlar (kullanıcı yönlendirir).

Kadro odanın ayarına yazılır (Ayarlar'da da görünür); amaç `kadro.json` dosyasındadır. Kadro ekranı yalnız yapay zekâ kadrosunu kapsar; başka insanları davet etme bu sürümde yok (uygulama bilerek yalnız bu bilgisayardan açılır).

## Model seviyesi, yönetici ve çağrı sınırı

- **Model seviyesi:** Kadro ekranında ve Ayarlar'da her kişinin yanında **Model** kutusu var: *Güçlü* (en yetenekli; abonelik sınırını en hızlı doldurur), *Dengeli*, *Hızlı* (en az harcar) ya da *Otomatik*. Otomatik'te yönetici açıksa seviyeyi o seçer, kapalıysa aracın kendi varsayılan modeli çalışır (model adı gönderilmez). Seviyeler araca `--model AD` olarak gider; hazır adlar (Aralık 2026): Claude `opus` / `sonnet` / `haiku`, Codex `gpt-6.3-astra` / `gpt-6.2-sol` / `gpt-6-luna`. Gemini için hazır ad yoktur. **Ayarlar › Model adları** tablosundan kendi adlarınızı yazabilirsiniz (bütün odalarda aynıdır). Seçilen model hesabınızda yoksa araç bir kez daha, kendi modeliyle çalıştırılır ve durum satırında not düşülür; bu ikinci deneme de çağrı sayılır.
- **Yönetici:** Açıksa her mesajda önce yönetici (varsayılan Claude, Güçlü) çalışır: içerik yazmaz, mesaja göre odadan gereken kişileri ve seviyelerini seçer, gerekirse size **soru** ya da **görev** bırakır; kararı sohbette kesik çizgili bir kutuda görünür. Her mesajda 1 çağrı ekler, basit mesajlarda toplamı azaltır. Yöneticinin yanıtı okunamazsa herkes her zamanki gibi sırayla konuşur. `@` ile kişi seçerseniz yönetici çalışmaz.
- **Mesaj başına çağrı sınırı:** 0 = sınır yok. Bir mesaj sınırdan çok çağrı isteyecekse hiçbir model çalışmadan önce yazı kutusunun üstünde sorulur: **Hepsi konuşsun**, **Sınıra indir** (tek tur; baştakiler ve en sonda toparlayan kişi kalır) ya da **Vazgeç**. `@` ile seçtiğiniz kişiler sınıra takılmaz.
- **Kullanım:** Ayarlar › **Bugünkü kullanım** tablosu kimin, hangi yapay zekâ ve modelle kaç çağrı yaptığını, kaç karakter gidip geldiğini ve son 7 günün toplamını gösterir (`kullanim.json`, en çok 60 gün; kullanıcı verisidir, depoya ve paketlere girmez). Aboneliğinizde ne kaldığını uygulama göremez.
- **Bilgilerimi getir:** Yazı kutusunun üstündeki düğme, başka bir yapay zekâdaki (ChatGPT, Claude…) eski çalışmanızdan bilgileri ve brief'i maddeli çıkaran hazır bir prompt'u kopyalar; model çağırmaz. Gelen yanıtı yapıştırıp **Belge olarak ekle** dersiniz, konunun belgesi olur. Belgenin başında "kullanıcının önceki çalışmasıdır, üstüne çalış, sürdür" kuralı durur; geçerli fikir ve metinler olduğu gibi, reddedilenler tek satırda gelir.
- **Mac bildirimi:** İş bitince, çağrı sınırı için onay beklerken ve yönetici size soru bıraktığında macOS bildirimi çıkar; sayfaya bakıyorsanız çıkmaz. Ayarlar'dan kapatılır.

## Çağrı sayacı ve temiz metin

- **Çağrı sayacı:** Yazı kutusunun altında, göndermeden önce bu mesajın kaç model çağrısı yapacağı ve sırası görünür (ör. `GPT → Claude · 2 çağrı`), yanında bu açılıştan beri yapılan toplam çağrı. Ayarlar, @etiketler, kapalı yapay zekâlar ve ek katılımcılar hesaba katılır; 5 ve üstü çağrı sarı görünür. Sayaç tahmindir ve hiçbir model çağırmaz.
- **Temiz metin:** Üstteki **Temiz metin** düğmesi, odanın kabul edilmiş güncel metnini açar. Her cevabın başlığındaki **↳ Temiz metne al** ile cevabı oraya alır, elle düzeltirsiniz (kendiliğinden kaydolur, **Geri al** bir adım geri döner). **Kopyala**, **TXT**, **Fountain** ve **Word (.docx)** olarak indirilir. Metin odanın klasöründe `temiz.md` olarak durur; kredi harcamaz.

## Güncelleme

Uygulama açılırken GitHub'daki `guncelleme.json` bildirimine bakar (arka planda, sessizce). Yeni sürüm varsa sol altta, kullanıcı adının üstünde yeşil bir kart çıkar (dar ekranda ☰ üstünde nokta); **Güncelle**'ye basınca program dosyaları indirilir, SHA-256 ile doğrulanır, eskiler `.yedek/` klasörüne alınır ve uygulama kendini yeniden başlatır. Ayarlar'daki **Güncellemeyi kontrol et** düğmesi elle de bakar.

- Yalnız program dosyaları (`app.py`, `belge.py`, `konular.py`, `guncelle.py`, `VERSION`, `static/`, belge dosyaları) değişir. Sohbet, ayar, notlar, belgeler, konular ve kullanıcı adı **hiç** değişmez; bildirimde başka dosya yolu olursa güncelleme reddedilir.
- Bir model akışı çalışırken güncellenmez. Doğrulama ya da yazma başarısız olursa hiçbir dosya değişmez (ya da eskiler geri konur).
- Kapatmak için: `AI_CHAT_NO_UPDATE=1 python3 app.py`. Başka bir depo için: `AI_CHAT_UPDATE_REPO=sahip/depo` (varsayılan: `fatihyilmazm/85-dialab-surumler`).
- Mac uygulaması zip'i de program dosyalarını içerir; yeni sürümden sonra `python3 uygulama_yap.py CIKTI_KLASORU` ile yenileyin (uygulamayı açan kullanıcıda program, uygulamadaki sürüm daha yeniyse kendiliğinden yenilenir).
- Yayıncı için: `VERSION` numarasını artırın, `SURUM_NOTU.txt`'ye kısa not yazın, `python3 yap_manifest.py` çalıştırıp `guncelleme.json` ile birlikte kod deposuna gönderin, sonra `python3 yap_manifest.py --kopyala <sürümler deposu klonu>` ile hazır dosyaları herkese açık sürümler deposuna koyun. Sürüm numarası büyümezse kimse güncelleme görmez. Testler (`tests/test_guncelle.py`) `guncelleme.json` eskiyse başarısız olur.
- Güncellemeler herkese açık sürümler deposundan gelir (giriş gerekmez); kaynak kod özel depoda durur. Güncelleme adresi özel bir depoya çevrilirse güncelleme çalışmaz.
- **Açılış denemesi (0.13.0):** dosyalar yazıldıktan sonra yeni `app.py` boş, geçici bir veri klasörüyle bir kez içe aktarılır (`guncelle.smoke_check`, sunucu başlamaz). Açılmazsa eski dosyalar geri konur, yeni eklenenler silinir ve güncelleme hiç olmamış gibi kalır.
- **Önceki sürüme dönüş (0.13.0):** `.yedek/` son güncellemeden önceki dosyaları ve `_yeni.json` (yeni eklenenler) listesini tutar. **Hata bildir › Ne değişti › Önceki sürüme dön** ya da `python3 guncelle.py geri` onları yerine koyar, yenileri siler; yedek bir kez kullanılır.
- **Ne değişti:** `static/degisiklikler.js` her sürümün ve düzeltmenin kısa özetini, katkı verenin adını ve hata kaydı numarasını tutar. Her yayında en üste satır eklenir (`tests/test_destek.py` ilk satırın `VERSION` ile aynı olmasını ister).
- **Hata bildir:** uygulama GitHub'da önceden doldurulmuş bir hata kaydı açar (`hata` ya da `oneri` etiketi). Kayıtları kim, nasıl işler: `TEKNIK_ELEMAN.md`.

## Kredi tasarrufu

- Her model çağrısı yalnızca sohbetin son ~30.000 karakterini alır. Kullanıcının **son mesajı** sınıra bakılmadan her zaman tam gider; atlanan eski mesajların yerine "kırpıldı" notu konur. Sınırı değiştirmek için `AI_CHAT_HISTORY_CHARS=50000 python3 app.py`; `0` sınırsız demektir.
- Kırpılan eski bilgiyi (karakterler, ton, önceki kararlar) kaybetmemek için `notlar.md` dosyasına kısa notlar yazın.
- Gemini isteğe bağlıdır, varsayılan kapalıdır ve açıksa yalnız son turun sonunda çalışır. 1 tur 2 çağrı (Gemini açıksa 3), 2 tur 4 çağrı (açıksa 5) eder. Kullanmadığınız yapay zekâyı Ayarlar'dan kapatın; kapalı olan çağrılmaz. Her açık ek katılımcı her turda ayrı bir çağrıdır.
- Claude `claude -p --no-session-persistence --tools "" --disable-slash-commands --strict-mcp-config` ile çağrılır: araç, oturum kaydı, skill ve MCP yüklenmez. Eski bir Claude Code sürümü bu seçenekleri tanımazsa eski çağrıya dönmek için `AI_CHAT_CLAUDE_CMD="claude -p" python3 app.py` kullanın.

## Güvenlik ve davranış

- Sunucu yalnızca `127.0.0.1` adresini dinler; yerel ağdan erişime açılmaz.
- Sunucu yalnızca kendi sayfasından gelen istekleri kabul eder: `Host` başlığı `127.0.0.1` ya da `localhost` değilse, ya da bir tarayıcı isteğinin `Origin` başlığı başka bir siteyi gösteriyorsa 403 verir. Böylece açık başka bir web sayfası bu uygulamaya mesaj ya da dosya gönderemez.
- Sayfa sıkı bir içerik politikasıyla (Content-Security-Policy) sunulur: yalnız kendi betiği çalışır; satır içi kod, yabancı betik, çerçeve ve eklenti çalışmaz. Bir model cevabına ya da yüklenen belgeye `<script>` yazılsa bile tarayıcıda çalışmaz (cevaplar düz yazı olarak gösterilir).
- Komutlar kabuk (`shell=True`) üzerinden çalıştırılmaz. Sohbet geçmişi stdin ile aktarılır.
- Modeller uygulama klasöründe değil, **boş bir geçici klasörde** başlar (iş bitince silinir). Yüklediğiniz bir belgenin içindeki bir yönerge, modeli sohbet, ayar ve belge dosyalarınızı okumaya yöneltemez.
- Codex, bu uygulamada `--sandbox read-only` ve `--ephemeral` seçenekleriyle çağrılır; Claude araçsız çalışır. Gemini'yi açarsanız Antigravity CLI (`agy`) baskısız (headless) çalışır; onay isteyen araç adımları kendiliğinden reddedilir, öbür ayarları `agy`'nin kendi ayarlarıdır.
- **Bağla** düğmesi yalnız sabit bir tablodaki resmi kurulum ve giriş komutlarını içeren bir `.command` betiği yazıp Terminal'de açar; istekten gelen hiçbir metin komuta girmez.
- Yüklenen dosyalar yalnız `belgeler/<rastgele-kimlik>/` altına yazılır; dosya adı yol olarak kullanılmaz. Yüklemede tür (okunabilir belge ya da metin; program, resim, ses ve video değil) ve boyut (20 MB) sınırı vardır; Office dosyalarında açılmış boyut da sınırlıdır; istek gövdeleri 1 MB ile sınırlıdır.
- Güncelleme adresi yalnız `https` olabilir (yönlendirmeyle `http`'ye düşürülemez); indirilen her dosya bildirimdeki SHA-256 ile doğrulanır, yalnız izinli program dosyaları yazılır, sürüm numarası geriye gidemez.
- Aynı anda yalnızca bir model akışı çalışabilir.
- Başlatıcı, eşzamanlı tıklamalarda bir kilit kullanır ve `/api/health` ile doğru sunucuyu doğrular.
- Sunucu yerel Swift Dock uygulamasının alt süreci olarak yönetilir; Terminal'e bağlı kalmaz. Dock simgesine yeniden tıklamak sayfayı tekrar açar.
- `8765` portu başka bir uygulamadaysa o sürece dokunmaz; hata penceresi gösterir.
- Bir model hata verirse hata arayüzde görünür; sıradaki model çalışmaya devam eder.
- Her CLI çağrısının varsayılan zaman aşımı 10 dakikadır. Değiştirmek için örneğin `AI_CHAT_TIMEOUT=900 python3 app.py` kullanabilirsiniz.

### Gizlilik: nereye ne gider?

- **Sohbet, belge, not ve kartlar** bilgisayarınızda kalır. Uygulama bir hesap, sunucu ya da kullanım ölçümü kullanmaz.
- **Model çağrıları** sizin kendi `claude`, `codex` (ve açtıysanız `gemini`) hesaplarınızla yapılır; o çağrının metni ilgili şirkete gider. Kartlar ve yüklediğiniz belgenin ilgili parçaları da bu metne girer.
- **Güncelleme:** açılışta GitHub'dan yalnız `guncelleme.json` okunur; kimliğinizi ya da içeriğinizi göndermez. `AI_CHAT_NO_UPDATE=1` ile kapatılır.
- **Dikte:** tarayıcıya bağlıdır; Chrome'da ses Google'a, Safari'de Apple'a gider (yukarıya bakın).

### Güvenlik açığı bildirimi

Bir güvenlik sorunu bulursanız lütfen ayrıntısını herkese açık bir konu (issue) olarak yazmayın; önce depo sahibine özel olarak ulaşın (depoda **Security** sekmesinde özel bildirim açıksa oradan).

### Kendi güvenliğiniz için

Güncellemeler, depoya yazabilen herkesin yayınladığı dosyaları sizin bilgisayarınızda çalıştırır. Depo sahibi GitHub hesabında iki adımlı doğrulamayı (2FA) açık tutmalıdır. Güncellemeyi hiç istemezseniz `AI_CHAT_NO_UPDATE=1` ile kapatıp dosyaları elle yenileyebilirsiniz.

Farklı bir port gerekirse:

```bash
AI_CHAT_PORT=9000 python3 app.py
```

Başlatıcı günlükleri hata ayıklama için şurada tutulur:

```text
~/Library/Logs/YaziOdasi/launcher.log
~/Library/Logs/YaziOdasi/server.log
```

## Testler

Testler gerçek modellere istek göndermez:

```bash
python3 -m unittest discover -s tests -v
```

## Sonraki aşama

- Kabul et / geri al sürümleri (bir cevabı kabul edince odanın temiz metni sürüm olarak saklansın)
- Yeni sohbet + özet (uzayan odayı özetleyip temiz bir odada sürdürme)
- Ekip arkadaşını odaya davet etme (ağdan erişim güvenlik tasarımı ister)
- Her model için farklı macOS sesiyle yanıtları okutma

## Lisans

[GNU Genel Kamu Lisansı v3.0 (GPL-3.0)](LICENSE). Kullanabilir, değiştirebilir ve paylaşabilirsiniz; değiştirilmiş sürümleri paylaşırsanız aynı lisansla ve kaynak koduyla paylaşmanız gerekir.
