# 85 Dialab

(Eski adları: 85 Consensus Lab, 85 Konsens Lab, Yazı Odası. Klasör ve dosya adları aynı kaldı; güncelleme eskisi gibi çalışır.)

Mac'te çalışan yerel bir yazı odası: sen bir fikir ya da sahne yazarsın, yapay zekâlar aynı ortak sohbette sırayla konuşur ve bir **ortak karara** varır. En sade hâlinde **GPT** ilk taslağı yazar, **Claude** eleştirip yeniden yazar; **senaryo odası** kadrosunda ise Esin, Yapı Uzmanı, Karakter Uzmanı, Diyalog Yazarı, Karşı Ses ve Baş Yazar birlikte çalışır. Senaryo, hikâye, metin yazmak için.

Her şey kendi bilgisayarında kalır. Uygulama senin bilgisayarındaki Claude ve Codex (istersen Gemini) komut satırı araçlarını **senin kendi hesaplarınla** çağırır; sana bu paketi verenin hesabı ya da kredisi kullanılmaz.

## Gerekenler

- Mac ve Python 3.9+ (yoksa ilk açılışta macOS kurmayı önerir).
- Aşağıdaki araçlardan **en az biri** kurulu ve hesabına giriş yapılmış olmalı. Eksik olan model atlanır:
  - Claude Code (`claude`): Claude aboneliği (Pro ya da üstü) gerekir
  - Codex CLI (`codex`): ChatGPT hesabıyla
  - Antigravity CLI (`agy`): Gemini için, isteğe bağlı. **Üyelik gerekmez**, ücretsiz Google hesabı yeter (haftalık ücretsiz kota, küçük modeller)

**Bağlamanın kolay yolu:** **Ayarlar › Yapay zekâ bağlantıları** (sol altta adına tıkla › Ayarlar). Her yapay zekânın yanında "hazır", "giriş gerekli" ya da "kurulu değil" yazar; bakmak kredi harcamaz. Eksikse **Bağla**'ya bas: Terminal açılır, araç yoksa resmi kurulumu yapar, sonra tarayıcıda hesabınla girmeni ister. Bitince sayfada kendiliğinden "hazır" yazar.

Not: Google 18 Haziran 2026'da eski Gemini CLI'ı (`gemini`) ücretsiz hesaplara kapattı. Uygulama artık Gemini'yi Google'ın yeni aracı `agy` ile çağırır.

## Açmak

1. Zip'i aç, **Yazi_Odasi** klasörünü istediğin yere koy (Belgeler gibi).
2. **Baslat.command** dosyasına çift tıkla. macOS "doğrulanamadı" derse dosyaya sağ tıkla, **Aç**'a bas, bir kez onayla.
3. İlk seferde adın sorulur (sohbette böyle görünür). Sonra tarayıcıda http://127.0.0.1:8765 açılır.
4. Kapatmak için açılan Terminal penceresinde Control-C bas ya da pencereyi kapat.

Terminal'den de açabilirsin: klasöre gidip `python3 app.py`.

## Kullanmak

- Alttaki kutuya bir fikir ya da sahne yaz, **Enter** ile gönder (yeni satır için **Shift + Enter**). Varsayılan olarak GPT, Claude sırayla yanıtlar, sonra söz sende. Üstteki **Oda ayarları**'ndan (⚙) her yapay zekâyı açıp kapatabilir, ona hazır bir rol seçebilirsin.
- `@claude`, `@gpt` ya da `@gemini` yazarsan yalnız o model bir kez yanıtlar. Birden fazla yazarsan yazdığın sırayla hepsi birer kez yanıtlar.
- Oda ayarları'ndan aynı yapay zekâyı farklı bir adla ve rolle **ek katılımcı** olarak ekleyebilirsin (ör. "Diyalog ustası" olarak Claude; en çok 8). Hangi role hangi yapay zekânın (GPT, Claude, Gemini) bakacağını her kişinin yanındaki listeden sen seçersin. Onu tek başına çağırmak için `@diyalogustasi` yaz.
- Üstteki düğme çubuğu sayfa kayarken ekranın üstünde sabit kalır. **Ayarlar › Görünüm › Üst çubuk**'tan sabit kalıp kalmayacağını ve hangi düğmelerin görüneceğini seçersin (Ayarlar hep görünür).
- Sağ üstteki **Oda ayarları**'ndan (⚙) rolleri ve tur sayısını değiştirirsin. Tur arttıkça kredi hızlı biter; 1 tur 3, 2 tur 5 model çağrısıdır.
- **📎 Belge ekle** ile PDF, Word (.docx), altyazı (.srt, .vtt), Excel, PowerPoint, TXT, Markdown ya da Fountain gibi belgeleri yükleyebilirsin (en çok 20 MB). Dosyayı seçmek yerine pencereye sürükleyip de bırakabilirsin (birden çok dosya bırakırsan hepsi eklenir; belgeler sohbette birlikte durur, en çok 6, × her birini ayrı çıkarır). Eski .doc ve Pages dosyalarını önce PDF ya da DOCX olarak kaydet. Modellere belgenin tamamı değil, içindekiler ve mesajına göre seçilen bölümler gider. "sahne 12" ya da "sayfa 40" yazarak istediğin bölümü seçersin. Taranmış (metin katmanı olmayan) PDF okunamaz; senaryo programından `.fountain` ya da `.txt` olarak dışa aktar.
- Karakterlerin, tonun gibi hep akılda kalmasını istediklerini konunun `notlar.md` dosyasına yaz (`konular/<konu>/notlar.md`, elle oluşturursun); o konunun her çağrısına eklenir.
- Her şey `konular` klasöründe tutulur. Yeni bir sohbet için yeni bir oda aç.

## Konular ve odalar

Ekran Claude'un proje ekranı gibi üç sütundur: **solda konular**, **ortada bulunduğun oda**, **sağda odalar paneli** (dar pencerede soldakini ☰, sağdakini ▥ açar).

- **Sol liste:** üstte **Sabitlenmiş** konular, altında **Son kullanılanlar** (en son açtığın ya da yazılan en üstte). Bir konunun üstüne gelince ○ ile sabitlersin (◉ sabitlemeyi kaldırır). **Konularda ara** kutusu adla süzer.
- **Sağ panel** üç sekmedir. **Odalar:** konunun bütün odaları; ana oda en üstte, öbürleri **Devam eden** (toplantı sürüyor ya da sırada), **Boşta** ve **Çözülmüş** gruplarında. Her satırda odanın adı, tek satır son durumu (son rapor ya da son söz) ve ne zaman yazıldığı durur. Satırın üstüne gelince ✓ ile **çözüldü say**, ↺ ile yeniden aç, ＋ ile altına oda aç, ✎ ile adını değiştir, ⌫ ile arşivle. Çözülmüş bir odaya yeniden yazılırsa kendiliğinden Boşta'ya döner. **Akış:** genel akış ve geri oynatma. **Bağlam:** konunun belgesi, kartları, bu odanın temiz metni ve proje yolu.
- Yeni sürüm çıkınca **Güncelle** düğmesi sol altta, adının hemen üstünde görünür (dar pencerede ☰ üstünde yeşil nokta çıkar).
- Hemen altında **Yapay zekâ bağlantıları** satırı var: Claude, ChatGPT, Gemini yanında yeşil nokta bağlı, kırmızı bağlı değil (o odada kullanılıyorsa), boş halka kullanılmıyor demek. Tıklayınca Ayarlar'daki bağlantılar açılır, eksikse **Bağla**.
- **Sol alttaki adına** tıklayınca **Ayarlar**, **Hata bildir** ve **Ne değişti** menüsü açılır. **Ayarlar** uygulamanın genel ayarlarıdır, Claude'daki gibi solda bölümler: **Profil** (yapay zekâlar sana nasıl hitap etsin, işin, profil rengi), **Kişiselleştirme** (seni ne bilsinler, neye dikkat etsinler, yanıt uzunluğu; her çağrıya kısa not olarak eklenir, çağrı sayısı değişmez, istersen kapatırsın), **Görünüm** (yazı boyutu, mesaj aralığı, sağ panel, üst çubuk), **Ses** (sesli konuşma kiminle başlasın, susunca gönderme süresi, okuma hızı ve sesi), **Bildirimler**, **Yapay zekâ bağlantıları**, **Kullanım**, **Gizlilik ve veriler**, **Güncelleme ve sürüm**. Üstte arama kutusu var. Odaya özel ayarlar (roller, tur, çalışma şekli, yönetici, ek katılımcılar) üstteki **Oda ayarları**'nda (⚙).
- Ortadaki başlıkta konunun adı ve altında oda yolu (◆ Ana oda › Fikir › Menü) durur; yoldaki bir adı tıklayınca o odaya dönersin.

- **Konu** bir iştir, ör. bir senaryo. **Oda** o işin içindeki ayrı bir sohbettir, ör. "Açılış sahnesi", "Diyaloglar".
- Her odanın **kendi sohbet geçmişi** var; modellere yalnız o odanın geçmişi gider.
- **Notlar ve yüklenen belge konuya aittir**: aynı konunun bütün odalarında ortaktır, başka konuya geçince değişir.
- Soldaki **✎ Yeni konu** ile konu, sağ paneldeki **＋** ile oda eklersin. ✎ adı değiştirir, ⌫ arşivler. Arşivleme hiçbir şeyi silmez, dosyaları `konular/_arsiv` altına taşır.
- Roller ve tur sayısı her yerde aynıdır; bir odanın kendi ayarı olsun istersen Oda ayarları'nda **Bu oda için ayrı ayarlar kullan** kutusunu işaretle (sağ panelde odanın altında "Kendi ayarı var" yazar).
- Model yanıtlarken de odalar arasında gezebilirsin; o sırada yalnız arşivleme ve oda taşıma kilitlidir.

## Ana oda, alt odalar ve harita

Yeni açtığın her konu **moderatörlü** kurulur (eski konular aynen kalır; istersen sağ paneldeki **⇪ Moderatörlü yapıya geç** ile geçirirsin, hiçbir şey silinmez).

- **Ana oda** en üsttedir: sen, **Moderatör** (Claude) ve **Ortak** (ChatGPT). Sen moderatörle konuşursun; o sana kısa yanıt verir ve işi alt odalara dağıtır.
- Ortada bulunduğun odanın sohbeti durur. Sağ panelin **Odalar** sekmesinde bütün odalar ve durumları, **Akış** sekmesinde **genel akış** (bütün odalarda kim ne yazdı, kim kime görev verdi, hangi rapor geldi; canlı akar) görünür. Odaya ya da akıştaki satıra tıklayınca o odaya geçersin.
- **Her odanın kendi moderatörü ve ekibi** var. Odalar iç içe olabilir, derinlik sınırı yok: sağ panelde bir odanın üstüne gelip **＋** ile altına oda açarsın (paneldeki üst **＋** bulunduğun odanın altına açar).
- **İş aşağı, sonuç yukarı:** moderatör bir alt odaya görev verir, o odanın ekibi konuşur, toparlayan kişi en sona **KARARLAR / AÇIK SORULAR / KİM NE KATTI** yazar. Kararlar kendiliğinden üst odaya rapor olarak düşer. Bunun için ek çağrı yapılmaz.
- **Söz alma (canlı toplantı):** toplantı sürerken istediğin odaya gir ve yaz. Mesajın hemen o odaya düşer; sırası gelmemiş konuşanlar onu duyar. Oda o an çalışmıyorsa mesaj sıraya girer, iş bitince orada başlar.
- **Çağrı sınırı bütün zincir için geçerlidir** (ana odada varsayılan 12). Bir alt odaya görev sınırı aşacaksa önce sorar. Odalar arası sonuç geçişi "sorarak" ise "Fikir odasına geçireyim mi?" diye sorar.
- **🕸 Harita:** odaların ve kişilerin kutu-ok hâli. Kurallar basit: **ok = çıktısı oraya gider**; bir kişi, kendisine ok gelen herkes bitince konuşur; **yan yana** duranlar birbirini görmeden düşünür; **çok ok alan toparlar**; oka sözcük yazarsan o ok yalnız mesajda o sözcük geçince açılır; **döngü olmaz**, her iş biter. Moderatörden oklarla ulaşılamayan kişi konuşmaz. Kutunun sağındaki noktadan sürükleyip başka kutuya bırakarak ok çizersin; **Haritayı kaydet** deyince o odada bu harita geçerli olur, **Otomatiğe dön** eski çalışma şekline döndürür. Proje sekmesinde odaları başka bir odanın altına taşır, odalar arasına "sorarak" ya da "otomatik" sonuç oku çizersin.
- **Okun ayarları (oka tıkla):** hiçbiri ek çağrı harcamaz.
  - **Oktan ne gitsin:** "Metni ve onun gördükleri" (varsayılan), "Yalnız metni" (uzun zincirde öncekiler taşınmaz, metin şişmez) ya da "Yalnız kararları" (kısa karar listesi).
  - **Sözcük nerede aransın:** senin mesajında ya da öncekinin yazdığında. İkincisinde, örneğin "video" yazılı okta, toparlayan video demezse Higgsfield Uzmanı hiç konuşmaz; çağrı harcanmaz.
  - **Önce bana sor (✋):** o kişi çalışmadan önce akış durur, "Devam et" ya da "Bu adımı atla" dersin. Atlarsan yalnız ona bağlı olanlar da konuşmaz.
- **📝 Notlar kutusu:** buna ok bağlanan kişinin kararları konunun notlarına yazılır. Her oda için tek blok olur, her toplantıda yenilenir. Notlar her çağrıya gittiği için sonraki toplantılarda bütün odalar bunu görür.
- **Aynı sütundakiler aynı anda çalışır:** birbirini görmeyen kişiler sırayı beklemez. Kredi aynı kalır, süre kısalır.
- **Ortam kur** bunları kendiliğinden kullanır: araç uzmanına toparlayanın yalnız metni gider ve uzman yalnız toparlayan aracın konusunu yazınca konuşur; "Az" kredide önce sana sorulur; "Sürekli yürüyen iş"te son odanın kararları notlara yazılır.
- **Ne istiyorsun? kutusu (haritanın sağında):** odanın nasıl çalışmasını istediğini yaz ya da bir prompt yapıştır. **Seçenek üret** (1 çağrı) moderatörden 3 farklı harita ister; gerekirse yeni kişi ekler ya da birini çıkarır. **Hazır şekiller** ücretsizdir (sırayla, bağımsız düşün sonra toparla, önce taslak sonra paralel eleştiri, yalın). Her seçenekte bir mesajın kaç çağrı tutacağı yazar. **Önizle** haritayı değiştirir ama kaydetmez; beğenirsen **Haritayı kaydet**, yeni kişiler o zaman odaya eklenir, çıkarılanlar silinmez, kapanır.
- **📊 Verim:** her toplantıda her kişinin kartı: **Yeni** (söylediklerinin ne kadarı daha önce söylenmemişti), **Karara** (ne kadarı toparlayanın metnine girdi), **Temize** (ne kadarı kabul ettiğin temiz metinde), süresi ve toparlayanın yazdığı "kattığı". Odada çağrı ve karar sayısı, karar başına çağrı. Sözcük izinden kabaca ölçülür, model çağırmaz. Sıralama ve kazanan yoktur.
- **⏵ Geri oynat:** genel akışta geçmiş bir toplantıyı seçip baştan, hızlandırarak izlersin.

## Şef (tek muhatabın)

Şef tek muhatabındır: solda en üstte, kendi düğmesinde (**◆ Şef**) durur. İlk açılışta (ya da ne yapacağını bilmiyorsan) onunla başlarsın: ne yapmak istediğini yaz, örneğin "Kliniğim için 10 Reels lazım" ya da "Senaryoyu bir toplantıda konuşalım". Şef anlar, bilmediğini en çok iki soruyla sorar, sonra işi uygulamanın içinde yapar: projeyi açar ve paketine göre odaları ve ekibi kurar, toplantı toplar ve seni oraya götürür, seni bir odaya ya da ekrana (Bağlantılar, Ayarlar, Harita…) götürür. Her mesajın 1 çağrıdır. Projelerin gidişatını sorarsan söyler; **Şirket** ekranında ortada (Ağaç görünümünde tepede) görünür.

- **Ekibe iş vermek kredi harcar**, o yüzden Şef önce bir kart çıkarır: "Başlat · en çok N çağrı". Sen başlatmadan ekip çalışmaz ve kredi harcamaz. Basınca ekip çalışır, sonuç Şef sohbetine tek ses olarak döner; ayrıntı için **Git →**.
- **İstersen kendisi başlatır:** Şef'e "ekipleri kendin başlat" yaz ve çıkan karta bir kez dokun (kapalı gelir). Küçük işleri kendisi başlatır: iş başı en çok 30, günde en çok 100 çağrı; büyüğü yine kartta bekler.
- **Kendin kurmak istersen** altta **Kendim kurarım: paket ya da toplantı seç** var: Reels, reklam, film, belgesel, sosyal medya, yazılım, kendi işin, inşaat… Paket seçince proje açılır ve kurulum ekranı o pakete hazır gelir (ücretsiz). İstediğin an Şef'e dönersin.
- **Hata görürse** (ya da sen "çalışmıyor" dersen) teknik eleman hemen bakar (ücretsiz): bozuk ayarı düzeltir, kurulu olmayan yapay zekâyı kapatır, takılan toplantıyı çözer. Düzeltemediğini Geliştirme odasına yazar (çağrısız) ve **Teknik ekibe gönder** kartı açar; rapor gitmeden önce metni görürsün, sohbetin ve belgelerin girmez. "Geliştirme odası konuşsun" kartı ekibi o sorun üstünde konuşturur (kredi harcar, sorar).
- Şef projeleri, odaları ve kişileri görür; bir odanın mesajları ona yalnız sen sorarsan gider.

## Toplantı ekranı

Bir odada üstteki **🎥 Toplantı** düğmesi o odayı görüntülü arama gibi gösterir: herkesin yüzü bir kutu, konuşanın kutusu yanıp söner, herkesin son sözü altında yazar. Moderatör kurduysa toplantı türü (fikir, senaryo, kampanya, araştırma, çekim, kurgu, plan, karar…) ve gündem üstte yazar; kişileri o seçer, son sözü toparlayan söyler. **＋ Kişi ekle** ile rol kütüphanesinden birini eklersin (en çok 8 ek kişi), kutunun köşesindeki **×** ile çıkarırsın. **✋ Söz al** ve **🎙 Konuş** yazı kutusuna götürür; toplantı sürerken yazdığın hemen odaya düşer. Her konuşma 1 çağrıdır.

Zoom benzeri araçlar (0.18.0, hepsi ücretsiz; kredi yalnız konuşmalara ve rapora gider):

- **Süre sayacı, konuşan / galeri:** üstte toplantının süresi akar; **Konuşan** konuşanı büyük gösterir, **Galeri** herkesi eşit.
- **Söz sırası:** moderatör her mesajda yalnız gerekeni konuşturur (basit soruda kimseyi, "@ad" yazarsan yalnız onu); sırası gelenler "söz verildi" diye görünür, konuşan yanıp söner. Kutunun üstüne gelince **@** ile o kişiye söz verir, **🔊** sesle dinletir, **🔇** susturur (toplantıda kalır, konuşmaz), **×** çıkarır. Susturulan yeniden konuşabilir.
- **Sesle dinle:** tarayıcının sesiyle kişilerin sözü okunur (kişi başına ayrı ton).
- **Kameram:** yalnız sende görünür, hiçbir yere gitmez. **Tepkiler** (👍 👏 ❤️ ❓ ✋) yalnız ekranında uçar.
- **Ekran paylaş:** ekran yalnız kendi tarayıcında görünür. **Toplantıya göster** dersen o anki kare bir sonraki mesajda Claude ve ChatGPT'ye gider (Gemini görmez); her konuşmacıya yaklaşık 1.500 token ekler, sonraki mesajlarda kare gitmez. Görüntü alamayan araç ya da hata olursa konuşmacı yalnız yazıyla yanıtlar (bir ek çağrı sayılabilir) ve bunu söyler.
- **Toplantıyı bitir:** **Yalnız bitir** ücretsiz özet verir (kim ne dedi, toparlayanın kararları; model çağrılmaz). **Raporla bitir** moderatörü 1 çağrıyla çalıştırır: NE KONUŞULDU / KARARLAR / YAPILACAKLAR / AÇIK SORULAR. Rapor odaya "Toplantı raporu" olarak yazılır, oda çözülmüş olur. **Tutanak** düğmesi tüm yazışmayı `toplanti-tutanagi.md` olarak indirir. **Yeniden aç** süreyi sıfırlar.

## Yanıt uzunluğu

Yapay zekâlar kısa yazar: en çok 80 kelime ya da 5 madde, ilk cümle sonucun ya da önerin olur, giriş ve tekrar yok. Moderatör bir mesaja en çok üç kişiyi konuşturur (sen herkesi istersen hepsini). Uzun mesajlar katlanır, **Devamını göster** ile açılır. Tam bir metin istersen (sahne, senaryo, liste, prompt) yine yazarlar. **Ayarlar › Yanıt uzunluğu**'ndan **Orta** (250 kelime) ya da **Serbest** seçebilirsin.

## Proje yolu (yeni işe başlarken)

Yeni bir konu açınca önce işin türünü seçersin: **Senaryo / film**, **Reels / kampanya** ya da **Ortam kur**. İlk ikisinde **üç kısa soru** gelir: ne üreteceksin, elinde ne var, nerede yayınlanacak. Cevaplarına göre iş aşamalara bölünür: araştırma ve brief, fikir fırtınası, senaryo, eleştiri, çekim hazırlığı, yapay zekâ ile üretim. Hangi aşamaların olacağını işaretleyerek seçersin; her birinin yanında ekibi ve mesaj başına çağrı sayısı yazar. **Yolu kur** deyince her aşama hazır ekibiyle ayrı bir oda olur. Bu ekran model çağırmaz, ücretsizdir. Sonradan üstteki **🧭 Yol** düğmesinden açarsın.

- Her aşama odasının üstünde **şu an / sıradaki** şeridi durur. Beğendiğin sonucu **↳ Temiz metne al**; o zaman sistem "sıradakine geçelim mi?" diye sorar. Geçince o aşamanın temiz metni sonraki aşamaların ekibine gider; ekip onu kabul edilmiş karar sayar ve üstüne kurar.
- Çalışma şekli kendiliğinden seçilir: fikir ve eleştiride önce herkes bağımsız düşünür, senaryoda sırayla konuşulur, çekim ve üretimde iş elden ele ilerler. Mesajında "adım adım" gibi açık bir istek varsa o geçerli olur.
- **Bilgilerimi getir** ikinci sorunun hemen altında hep durur (önce bir şey seçmen gerekmez). Gelen bilgi bütün aşamalara gider; ekip onun üstüne çalışır, fikrini sürdürür, yerine bambaşka bir şey koymaz. Yeni ve farklı bir seçeneği yalnız **Sıradışı** getirir.
- Kendin kurmak istersen **Kendim kurarım** de; kadro ekranı açılır.
- **Ortam kur** (uygulama ya da yazılım, sosyal medya yönetimi, kendi işin ya da sistemin, inşaat ve mühendislik, başka bir iş): alanını seç, işini kısaca yaz, kullandığın araçları işaretle (listede yoksa virgülle yaz), işin tek seferlik mi sürekli mi olduğunu ve krediyi (**Az**, **Dengeli**, **Geniş**) seç. **Bana en uygun ortamı öner** (1 çağrı) moderatöre ortamı sıfırdan tasarlatır; **Hazır başlangıç** ücretsizdir. Önerilen ortamda odalar, her odanın ekibi ve haritası (**∥ Birbirini görmeden** ya da **→ Üst üste**; tıklayınca değişir), odalar arası geçiş (sorarak ya da kendiliğinden) ve önerilen çalışma şekli görünür. İstemediğini çıkarır, **Ortamı kur** dersin: odalar haritalarıyla ana odanın altına kurulur, mesaj başına çağrı sınırı krediye göre ayarlanır, moderatör ana odaya "nasıl çalışalım" mesajını yazar.
- **🔧 Araç uzmanları:** seçtiğin her araç (ör. Higgsfield, CapCut, GitHub, Excel metraj, Primavera) için ilgili odaya bir uzman gelir. Aracı kendisi çalıştırmaz, internete çıkmaz: ekibin sonucunu o araca hazır hale getirir (yapıştırılacak prompt, tablo, liste, tahmini kredi). Yalnız adı geçince ya da moderatör çağırınca konuşur; haritada toparlayanın ardında durur.

## Geliştirme odası

Solda her zaman bir **Geliştirme odası** konusu durur (silsen de bir sonraki açılışta yeniden kurulur). Burada uygulamanın kendisini konuşursun: neyi değiştirmek, eklemek ya da düzeltmek istediğini yaz; moderatör gerekirse **Öneri masası**na verir (Ürün Tasarımcısı, Karşı Ses, Öneri Yazarı), çıkan öneri ÖNERİ / NE / NEDEN / NASIL GÖRÜNÜR / KREDİ / RİSK başlıklarıyla yazılır. Beğendiğin cevabın altındaki **↑ Öneri olarak gönder** metni Hata bildir / Öneri formuna taşır; gitmeden önce görür, düzeltirsin. Öneriler adınla teknik ekibe gider; onaylananlar güncellemeyle gelir. Bu konudaki sohbetin dışında hiçbir şey gönderilmez.

## Dikte ve sesli okuma

Yazı kutusunun sağında, Gönder'in yanında iki düğme var:

- **Mikrofon (dikte):** bas ve konuş, söylediğin kutuya yazılır; yeniden basınca durur. "nokta", "virgül", "soru işareti", "ünlem", "yeni satır" dersen işaret koyar. Kredi harcamaz.
- **Dalga (sesli konuşma):** Claude'daki gibi. Basınca önce **Kimle konuşmak istersin?** diye sorar: Moderatör (ya da odadaki ekip), Claude, ChatGPT, Gemini. Seçince dinlemeye başlar; konuşursun, susunca (yaklaşık 2 saniye) kendiliğinden gönderir, yanıtı sesli okur, sonra yine dinler. Bir yapay zekâyı seçersen yalnız o yanıtlar (o odada kapalı olsa da), kısa ve konuşur gibi; **her konuşma 1 çağrı**. Moderatörü seçersen normal mesaj gibi çalışır. Ortadaki daire: dinlerken duraklatır, konuşurken sözünü keser. Kapatmak için × ya da Esc.
- **Opera'da (ya da Brave'de):** bu tarayıcılarda tarayıcının ses tanıması yok. İki yol var. **1) Yerel ses tanıma (önerilen, eller serbest):** Ayarlar › Ses'te ya da sesli konuşma panelinde **Yerel ses tanımayı kur**'a bas. Bir kez kurulur, kredi ve internet gerekmez: mikrofonu tarayıcın alır, tanımayı Mac'in kendi Konuşma Tanıması yapar (Opera'da da çalışır), söylediğin cümle konuşurken anlık yazılır, susunca gönderir, yanıtı okur, yine dinler. Kurulum için Mac'te **Xcode komut satırı araçları** gerekir (yoksa düğme önce onu kurdurur, yaklaşık 1–2 GB, Apple'ın kendi aracı) ve çıkan pencerede **Konuşma Tanıma izni** verirsin. İzin penceresi çıkmazsa 85 Dialab'ı kapatıp **Baslat.command**'a çift tıklayarak aç ve yeniden dene. **2) Mac diktesi (kurmadan):** kutuya tıkla, **🌐 (Fn) tuşuna iki kez** bas ve konuş; susunca uygulama gönderir. Dikte açılmıyorsa: Sistem Ayarları › Klavye › Dikte'yi aç, dili Türkçe seç. İstersen paneldeki **Safari'de aç** ya da **Chrome'da aç** düğmesine de basabilirsin.

**🔊 Oku** her cevabı sesli okur. Dinleme ve okuma kredi harcamaz. Safari'de çalışması için Sistem Ayarları › Klavye › Dikte açık olmalı; Chrome'da konuşma Google'ın sunucusuna gider.

## Toplantı kadrosu

Yeni bir odaya girince **kadro ekranı** açılır: odanın amacını yaz, hangi yapay zekâların hangi görevde olacağını seç (hazır öneriler ücretsiz, "Yapay zekâ önersin" 1 çağrı harcar). Başlığın altındaki şeritte kimlerin odada olduğunu görürsün; birine tıklarsan mesaja `@adı` eklenir, yalnız o yanıtlar. Üstteki **Kadro** düğmesinden her zaman değiştirebilirsin.

### Senaryo odası (tam kadro)

Kadro ekranında **Senaryo odası (tam kadro)** türünü seçersen odada şu kişiler olur:

- **Esin**: sezgi ve ilham; işin ruhunu, duygusunu ve atmosferini besler.
- **Yapı Uzmanı**: perdeler, vuruşlar, tempo.
- **Karakter Uzmanı**: kim ne istiyor, neden.
- **Diyalog Yazarı**: konuşmalar, alt metin.
- **Sıradışı**: ekibin yönünden bağımsız, sıfırdan farklı bir seçenek getirir ("SIRADIŞI SEÇENEK:" diye başlar). Ana yön senin fikrin kalır; seçenek yalnız bir öneridir. Rol kütüphanesinden (Yazım) her odaya eklenebilir; Fikir fırtınası ve Reels kadrolarında, proje yolunun Fikir aşamasında ve genel ekibin Fikir odasında hazır gelir. Senaryo odasında hazır gelmez (yazım odası senin metninin üstüne çalışır); istersen kütüphaneden eklersin.
- **Karşı Ses**: her fikre itiraz eder, en zayıf noktayı söyler.
- **Baş Yazar**: en sonda bir kez konuşur; ortak kararı, kimin neye itiraz ettiğini ve sıradaki adımı yazar.
- **Yapımcı**: yalnız bütçe, mekân ya da takvim konusu geçince konuşur.

Akış: sen fikri ya da sahneyi yazarsın, herkes kendi açısından kısa yorum yapar, Karşı Ses itiraz eder, Baş Yazar ortak kararı toparlar. Beğendiysen Baş Yazar'ın metnini **↳ Temiz metne al** ile sakla (onay için ayrıca mesaj yazmana gerek yok, yazarsan herkes yeniden konuşur). Beğenmediysen **bir daha konuşun** yaz ya da neyin değişmesini istediğini söyle.

Kredi: bu kadroda bir mesaj **6 çağrıdır** (bütçe konusu geçip Yapımcı da konuşursa 7). Tek kişiye sormak için adına tıkla ya da `@karsises`, `@esin`, `@basyazar` gibi yaz: 1 çağrı. Az krediyle çalışmak için **Hızlı taslak (2 kişi)** türünü seç.

### Öbür hazır kadrolar

- **Reels / ajans kampanyası**: amaca brief'i yaz (müşteri, konu, kaç Reels, kanal, süre). Fikir Üreticisi fikirleri, Kanca ve Ritim Uzmanı ilk saniyeleri yazar, Sıradışı ayrı bir seçenek getirir, Müşteri Gözü onayda takılacak yeri söyler, Kreatif Direktör seçilenleri toparlar. 5 çağrı.
- **Araştırma masası (marka analizi)**: markanın elindeki bilgiyi ver (site metni, son paylaşımlar, yorumlar; yapıştır ya da belge olarak yükle). Analistler artıları, eksileri ve insanların ne istediğini çıkarır, Strateji Uzmanı içerik ekibine gidecek brief'i yazar. 3 çağrı. **İnternete bakamazlar**; veri yoksa senden isterler, uydurmazlar.
- **Çekim hazırlığı**: Yönetmen ve Görüntü Yönetmeni nasıl çekileceğini konuşur, Yardımcı Yönetmen çekim listesini çıkarır. 3 çağrı.
- **Yapay zekâ ile üretim**: görsel ve video prompt'ları yazılır, Üretim Yönetmeni iş sırasını, hazır prompt'ları ve yardımcıya verilecek talimatı toparlar. 3 çağrı. Araçları kendileri çalıştıramaz; sen uygularsın.

### Rol kütüphanesi ve "konusu geçince konuşan" kişiler

Kadro ekranında **Rol kütüphanesinden ekle** listesinde bir filmin başından sonuna herkes var: yönetmen, yapımcı, yardımcı yönetmen, mekân araştırmacısı (reki), görüntü yönetmeni, sanat yönetmeni, kostüm, araştırmacı (görsel referans), kurgucu, renk, ses, müzik, yapay zekâ üretim ekibi (Higgsfield ve Blender uzmanı dahil; başka aracın için "Araç Uzmanı"nı ekleyip adını değiştir), Reels ve ajans ekibi, araştırma ve analiz ekibi. Bir odada en çok 8 kişi olur.

Kütüphaneden eklenen uzmanlar **yalnız konusu geçince** konuşur: sanat yönetmeni "dekor" ya da "renk paleti" deyince, kurgucu "kurgu" deyince gibi. Böylece kalabalık kadro her mesajda kredi harcamaz. Kimin konuşacağı ve kimin beklediği yazı kutusunun altında yazar; bekleyen birini `@adı` ile her zaman çağırabilirsin. Sözcükleri kişinin "Görevi" bölümünden değiştirir, silersen o kişi her mesajda konuşur.

**Dosyadan uzmanlık (skill) yükle**: bir kişinin görevini elindeki bir `.md` ya da `.txt` dosyasından doldurur (dosya bilgisayarından çıkmaz). Beğendiğin hazır bir skill'i böyle bir role verebilirsin.

### Tür ve çalışma şekli

Kadro ekranında **Tür / stil** (dram, gerilim, komedi, korku, belgesel, reklam, tanıtım, Reels) seçersen o türün kısa kuralları herkese söylenir.

**Çalışma şekli**nde çağrı sayısı hep aynıdır; yeni odalarda **Otomatik** seçilidir:

- **Otomatik (mesaja göre)**: fikir ya da seçenek isteyince önce bağımsız, adım adım üretimde devir, öbür durumlarda sırayla çalışılır. Yönetici açıksa seçimi o yapar. Hangisinin seçileceği yazı kutusunun altında yazar. Eski odalarında da istersen Kadro'dan bir kez Otomatik'i seç.
- **Sırayla konuşma**: herkes kendinden önce konuşanı görür ve üstüne koyar.
- **Önce bağımsız, sonra ortak karar**: herkes öbürlerini görmeden kendi görüşünü yazar, en sonda konuşan hepsini birleştirir. Herkesin aynı fikre kaymasını önler.
- **Adım adım devir**: iş elden ele ilerler (fikir, kanca, metin gibi).

## Uzman bilgisi

Odadaki her yapay zekâ kendi alanının genel ilkelerini bilerek çalışır. Senaryo üyeleri senaryo zanaatını (yapı, sahne, karakter, diyalog, biçim, süreç); Renk, Kurgucu, Sosyal Medya, Görüntü Yönetmeni (çekim), yapay zekâ üretimi ve strateji üyeleri kendi alanlarının kısa çekirdeğini alır. Çekirdek her çağrıya girer; ayrıca 94 konu kartından yalnız mesajınla ilgili olanlar (en çok 3) o çağrıya eklenir. Başka alanın kartından en çok 1 tane gelir, yani Reels üyesi renk kartlarıyla dolmaz. **Ek çağrı yapılmaz**; kartlar yalnız o üyenin isteğine girer. Bir üyenin alanı adından anlaşılır ("Kolorist", "Kurgucu" gibi); adı farklıysa rol cümlesinin başı ("Kurgucusun. ...") bakılır. Hangi kartların gideceği yazı kutusunun altında yazar. Senin talimatın, notların ve kartların her zaman bunlardan önce gelir. **Ayarlar › Uzman bilgisi**'nden "yalnız çekirdek" ya da "kapalı" yapabilirsin (oda için ayrı da ayarlanır).

**Öğrenilenler** (Ayarlar › Öğrenilenler): yeni bulunan bilgi kart olarak buraya düşer ve önce **onayını bekler**; onayladığın kart uzman bilgisine eklenir ve unutulmaz. Kartları kendin de yapıştırabilirsin ("Kart biçimini kopyala" bir yapay zekâya verilecek istemi verir; ekleme çağrı harcamaz). **Haftalık takibi kur** dersen "Haftalık Takip" konusu açılır: her akşam 20:00'den sonra (uygulama açıkken) iki GPT tarayıcı canlı internetle senaryo, sosyal medya (Reels), kurgu, renk, çekim ve yapay zekâ üretim araçlarındaki yenilikleri arar. İlk iki gün derin tarama, sonra haftada bir tur; tur başına 2 GPT çağrısı, Claude kullanılmaz. İnternet araması yalnız bu turlarda açıktır ve o turlara kişiselleştirme notun, sohbetlerin, belgelerin gitmez. Sosyal medya siteleri taranmaz; kaynaktan cümle alınmaz, kart kendi cümleyle yazılır. Sosyal medya ve araç kartları çabuk eskir: 45–60 gün sonra isteme girmez. Durumu ve kapatma düğmesi Zamanlı turlar'dadır.

## Karakter ve dünya kartları

Üstteki **Kartlar** düğmesi: karakterlerini, yerleri ve yazı kurallarını (ton, dil) bir kez yaz. Kartlar o konunun bütün odalarında geçerli. Varsayılan olarak bir kart yalnız adı sohbette geçince yapay zekâlara gider (kredi harcamasın diye); "Hep gönder" dersen her çağrıya girer. Kartlar kısa olsun.

## Film Yapım

Üstteki **🎬 Film Yapım** düğmesi, film yapmak isteyenin yeri. İlk sekme **Film** sana tek şey sorar: **Ne yapmak istiyorsun?** Kendi cümlenle yaz ve/ya dokun (fikir bulmak, senaryo yazmak, çekim planı çıkarmak, yapay zekâ ile üretmek…); birden çok seçebilirsin, hiçbiri şart değil. **Başla** dersen seçtiklerin için hazır ekipli odalar kurulur (oda kurmak çağrı harcamaz). Sonra **Şimdi şuradan başla** sana hangi odadan devam edeceğini gösterir; altında **Odalar ve sohbetler** listesinden odaları açar, bitti işaretler, yenisini ekler ya da projendeki var olan bir odayı filme bağlarsın. Senaryon zaten varsa **Senaryo** sekmesine yapıştır, sonra **Senaryodan öner (1 çağrı)** de: senaryoda ne gerekiyorsa (odalar, ekip, araç uzmanı) önerilir; işaretleyip **Seçilenleri kur** dersen kurulur, demeden hiçbir şey kurulmaz.

## Senaryo (Film Yapım içinde)

**Senaryo** sekmesi: senaryon burada durur (yaz, yapıştır, temiz metinden ya da yüklediğin belgeden al). **Çekim listesi** sekmesi not defteri gibidir: her çekime sahne, plan, ne görünüyor, mekân ve not yazarsın; her çekimin altına **sonraki çekime nasıl geçildiğini** (kesme, solma, ses köprüsü…) eklersin. **Ağaç** sekmesinde senaryon dal dal görünür (senaryo, sahneler, çekimler, notlar) ve yanında sahnelerin birbirine nasıl geçtiği ok olarak çizilir. Ekran kredi harcamaz; yalnız **Çekim öner** (1 çağrı) seçtiğin sahne için taslak çekim listesi yazdırır, sen beğendiklerini eklersin.

## Çağrı sayacı ve temiz metin

- Yazı kutusunun altında, göndermeden önce bu mesajın kaç yapay zekâ çağrısı yapacağı görünür. Kredin sınırlıysa buna bak.
- Her kişinin yanındaki **Model** kutusu: Güçlü (en iyisi, aboneliği en hızlı harcar), Dengeli, Hızlı (en az harcar) ya da Otomatik. Seçtiğin model hesabında yoksa o kişi kendi modeliyle yanıtlar ve bunu söyler.
- **Yönetici** açıksa her mesajda kimin konuşacağını o seçer (1 çağrı ekler); gerekirse sana soru sorar. Kadro ekranından açılır.
- **Mesaj başına çağrı sınırı** koyarsan, bir mesaj daha çok çağrı isteyince başlamadan önce sorar: hepsi konuşsun, sınıra indir ya da vazgeç.
- **📋 Bilgilerimi getir**: başka bir yapay zekâdaki eski çalışmandan bilgileri çıkaran prompt'u kopyalar (ücretsiz). Yanıtı yapıştırıp **Belge olarak ekle** de; ekip onun üstüne çalışır, fikrini sürdürür (reddettiğin fikirleri geri getirmez).
- **Ayarlar › Kullanım** kimin hangi modelle kaç çağrı yaptığını gösterir. İş bitince Mac bildirimi gelir (sayfaya bakarken gelmez; Ayarlar › Bildirimler'den kapatılır).
- Üstteki **Temiz metin** düğmesi: beğendiğin cevabın başlığındaki **↳ Temiz metne al**'a bas, metin oraya geçer; elle düzeltebilir, kopyalayabilir, TXT / Fountain / Word olarak indirebilirsin.

## Güncelleme

Uygulama yeni sürüme kendisi bakar ve **kendiliğinden kurar**: sen 5 dakikadır bir şey yapmıyorken ve hiçbir toplantı sürmüyorken. Sayfa kendini yeniler, yarım yazdığın mesaj kaybolmaz; Moderatör "yeni sürüm kuruldu" diye yazar. Yeni sürüm açılmazsa eskisi kendiliğinden geri gelir. Bunu istemezsen **Ayarlar › Güncelleme ve sürüm › Güncellemeleri kendiliğinden kur** kutusunu kapat; o zaman sol altta, adının üstünde yeşil kart çıkar, **Güncelle**'ye basarsın. Sohbetlerine, notlarına, belgelerine ve ayarlarına dokunmaz. İnternet gerekir. (Ayarlar › Güncelleme ve sürüm'deki "Güncellemeyi kontrol et" ile elle de bakabilirsin.)

## Hata bildir ve Ne değişti

Üstteki **🐞 Hata bildir** düğmesi:

- **1 · Teknik eleman bakıyor:** ayarlar bozuk mu, yapay zekâ araçları kurulu ve girişli mi, takılan toplantı var mı, yeni sürüm bekliyor mu, veri klasörüne yazılabiliyor mu diye bakar. Model çağırmaz, ücretsizdir. Düzeltebileceği bir şey bulursa yanında düğmesi çıkar (ör. **Varsayılana döndür**: bozuk ayar dosyası silinmez, `ayarlar.bozuk-…json` adıyla yedeklenir). Sohbetine, belgelerine ve konularına dokunmaz.
- **2 · Ne oldu?** **Hata** (bir şey bozuk) ya da **Öneri** (şöyle olsa güzel olur) seç, kısaca yaz. Adın, kabul edilirse **Ne değişti** listesinde katkı olarak görünür.
- **3 · Gönder:** gidecek metnin tamamını görürsün, istemediğin satırı silersin. İçine yalnız yazdığın, sürüm, sistem, araçların durumu ve son hata satırları girer; sohbet, belge, kart ve not asla girmez. **GitHub'da aç ve gönder** hazır doldurulmuş bir hata kaydı açar, orada **Create**'e basarsın. Kayıt herkese açık depoda görünür. GitHub hesabın yoksa **Kopyala** de, uygulamayı sana verene gönder.

Kayıtlara günde iki kez bakılır. Hata düzeltilir, testlerden geçerse güncelleme olarak gelir. Öneri mantıklıysa uygulanır; çok önemli bir şeyse (veri, gizlilik, kredi, büyük değişiklik) önce uygulamanın sahibine sorulur. Yapılan her şey **Ne değişti** listesine yazılır ve sahibine bildirilir.

**Ne değişti** (aynı panelde ya da Ayarlar › Güncelleme ve sürüm'de): her sürümün ve düzeltmenin kısa özeti, kimin katkısıyla geldiği ve hangi hata kaydını çözdüğü.

**Önceki sürüme dön:** son güncelleme bir şeyi bozduysa **Ne değişti** sekmesinden tek tıkla bir önceki sürüme dönersin; verine dokunulmaz. Uygulama hiç açılmıyorsa Terminal'de program klasöründe `python3 guncelle.py geri` yaz (Mac uygulamasında program klasörü `~/Library/Application Support/Yazı Odası/program`). Ayrıca güncelleme, yeni sürüm açılmazsa onu hiç bırakmaz: eski sürüm kendiliğinden yerine konur.

## Gizlilik ve güvenlik

- Sohbetlerin, belgelerin, notların ve kartların yalnız bu bilgisayarda durur; uygulamanın hesabı ya da sunucusu yok.
- Yapay zekâ çağrıları senin kendi `claude`/`codex` hesaplarınla yapılır; yazdıkların o şirketlere gider. Dikte kullanırsan Chrome sesi Google'a, Safari Apple'a gönderir.
- Uygulama yalnız bu bilgisayardan açılır (başka cihazlar erişemez). Yüklediğin belgenin içindeki yazılar uygulamayı ya da dosyalarını ele geçirmez; modeller senin dosyalarının olduğu klasörde çalışmaz.
- Güncelleme GitHub'dan gelir ve doğrulanır. Hiç istemezsen Terminal'de `AI_CHAT_NO_UPDATE=1 python3 app.py` ile aç.

## Sorun olursa

- **Hiçbir model yanıtlamıyor ya da biri "bulunamadı" diyor:** **Ayarlar › Yapay zekâ bağlantıları**'na bak; "hazır" yazmayanın yanındaki **Bağla**'ya bas. Diğerleri çalışmaya devam eder.
- **Terminal açılmadı:** Bağlantılar bölümünde çıkan satırı kopyala, Terminal'i kendin açıp yapıştır.
- **Gemini "kota" diyor:** ücretsiz haftalık kota dolmuştur; haftaya yenilenir. O sırada Claude ve ChatGPT çalışır.
- **Başka bir sorun:** üstteki **🐞 Hata bildir**'e bas; teknik eleman bilinen sorunları bulup düzeltir, bulamazsa hata kaydı hazırlar.
- **"Adres kullanımda" hatası:** Başka bir şey 8765 portunu kullanıyor. `AI_CHAT_PORT=9000 python3 app.py` dene.
