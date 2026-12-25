# İlerleme — öğrenci promptları ve yapılanlar

Oyun dosyası: `iva.html` (tek dosya, three.js r128). Her aşamadan önce git kayıt noktası alınır.
Geri dönmek için: `git log --oneline` → `git checkout <kod> -- iva.html`

## Prompt 1 — 1 Aralık 2026 (5. sınıf, büyük istek listesi)

Öğretmen kararları:
- Kan efekti: oyun başında yaş sorulur; 18+ ise isabet yerinden kan, altıysa otomatik kapalı (öğretmen kararı: promptta yazıldığı gibi).
- Yedekleme: yerel git deposu.

Aşamalar:
- [x] A — Temel: hatalar, mobil uyum, optimizasyon, gölgeler, yeni isim, yıl 2028, ana menü + yaş + müzik + ses ayarı, tek can, ölme efekti, susuzluk, isabet bölgesi + kan
- [x] B — Dünya: büyük şehir, gerçek mekanlar, apartman/ev içi, kapı animasyonu, AVM, spor salonu, stadyum + futbol, okul, evlendirme dairesi, banka, hapishane, tarla, parkur, tırmanma
- [x] C — Yaşam: yemek pişirme/yeme, kilo/güç, diş fırçası, mont, TV haberleri, bilgisayar, laptop, telefon kamerası + sosyal medya, ev/hizmet satın alma, meslekler, evlilik/çocuk/boşanma, karakter yaratma
- [x] D — Aksiyon: silahlar, silah satıcısı, banka soygunu, polis/teşkilat kovalaması, hapisten kaçış, uçak + paraşüt, bisiklet, araba yükseltme, Furkan / Komiser Ahmet / Başkan / kötü hocalar, fizik, görevler

## Sonraki görsel cila (E) için notlar
- Yeni ilçe binaları tek renk soluk gri; renk/doku çeşitliliği, tabelalar, pencereler.
- Işınlanma oyuncuyu kapının dibine koyuyor; kapıdan 6 m önde, binaya bakacak şekilde konumlandır.
- Daire içi çıplak ve aşırı aydınlık; mobilya detayı ve iç ışık.
- Kan parçacıkları kare/pikselli; yumuşak damla görünümü.
- Spor salonu ağırlık sehpasında karakter sehpanın altına gömülüyor (poz/konum).
- Osman'ın Dairesi duvarlarında deniz/su dokusu görünüyor — materyal önbelleği/birleştirmede yanlış eşleşme.
- [x] E — Görsel cila: renkli cepheler + gece pencereleri, eşyalı daireler, gece ışığı/ton eşleme, sehpa pozları, yumuşak kan/kıvılcım sprite'ı, menteşe sekmesi, NPC çeşitliliği. Codex limit nedeniyle yarıda kaldı; daire varışı ve bağlama göre düğmeler Claude tarafından tamamlandı.

## 3D modelleme — 7 Aralık 2026 (Blender pilotu: arabalar)
- [x] Dört araba gövdesi (sedan, suv, sports, vip) Blender'da modellendi: `modeller/kaynak/arabalar_blender.py` (yeniden üretmek için Blender'da çalıştır; önizleme `onizleme_blender.py`).
- Dışa aktarım: `modeller/araba_*.glb` (~35–40 KB, ~500 yüz) → base64 olarak `modeller/arabalar.js` (internetsiz/file:// da çalışsın diye). GLB değişirse arabalar.js yeniden üretilmeli.
- Oyunda: `loadCarModels()` + `applyCarModel(car)`; model gelince kutu gövde kalkar, tekerlek/siren/duman/spoiler kodda kalır. Model yüklenemezse eski kutu gövde ile devam eder. Malzeme adları (Paint, Glass, Trim, Light, RearLight, Chrome) oyunun malzemelerine eşlenir; boya yükseltmesi ve patlama rengi çalışmaya devam eder.
- Test: 22 aracın 21'ine uygulandı (bisiklet hariç), konsolda hata yok; dört tip ekran görüntüsüyle kontrol edildi.
- Sıradaki aday: vapur, uçak, simge binalar; en son karakterler (iskelet gerekir).

## Açık kalanlar (sonraki promptlar için)
- Yeni yumuşak kan sprite'ı ekran görüntüsünde doğrulanamadı (NPC kadraja girmedi); oyunda gözle kontrol et.
- Gerçek telefonda FPS ölçülmedi; yalnız telefon boyutunda emülasyonla test edildi.
- Menü müziği ve ses efektleri kulakla kontrol edilmedi.

## Test yardımcıları (tarayıcı konsolu)
`GAME.places()`, `GAME.teleport('stadyum')`, `GAME.testC.help()`, `GAME.testD.help()`, `GAME.give('money',5000)`, `GAME.skipDays(3)`

## Yayın — 3 Aralık 2026
- Herkese açık depo: https://github.com/aliihsanbucak/bogaz-2028 (main)
- Oyun linki (GitHub Pages): https://aliihsanbucak.github.io/bogaz-2028/
- Güncellemek için: commit → `git push` (Pages 1–2 dk içinde yenilenir)

## Prompt 2 — 8 Aralık 2026 (5. sınıf, ikinci büyük istek listesi)

Öğretmen kararları:
- "Kaçak eşya" = gümrüksüz mal (sahte saat/parfüm/elektronik) üretip satma; uyuşturucu yok. Polis yakalarsa aranma artar.
- Zaman makinesi dönemleri: 1950 – 1990 – 2028; oyun başında dönem seçilir.
- Yayın: tüm aşamalar bitince tek seferde GitHub'a gönderilecek (arada yalnız yerel test).
- "Başka bir ana karakter, adını sen koy" → Claude karar verir.

Aşamalar:
- [x] F — Kontrol ve düzeltme: aranma seviyesi kademeli, kamera hassasiyeti, başta mobil/klavye seçimi, binalar yol üstünde olmasın, dini yapılar kalksın, büyük şehrin adı Pendik, harita sonu deniz + çok açılınca ölüm, oyunu kaydetme, telefon şarjı, uzak insanlar kare görünmesin
- [x] G — Dünya: dağlık/tepelik arazi, büyük adalar, ayakkabı mağazası ve diğer dükkanlar, harita büyür
- [x] H — Etkileşim: seçenek menüleri yerine dünyada "basma taşları", satıcı diyalogları, araba kapısı aç/kapa animasyonu, soygunda silahı sırta alma ve benzeri animasyonlar, ikinci ana karakter
- [x] I — Aksiyon: en yüksek aranmada helikopterler, çatışmalı/helikopter/bisiklet görevleri, otobüs-minibüs-taksi şoförlüğü, jetpack, gümrüksüz mal, daha çok görev
- [x] J — Zaman: oyun başında dönem seçimi + zaman makinesi (1950/1990/2028)
- [x] K — 3D: 29 Blender modeli (1ba447c), G–H aşamalarında oyuna bağlandı

### Prompt 2 sonucu — 8 Aralık 2026
F–K tamam; her aşama headless Chrome'da test edildi (konsol hatası 0, tüm `GAME.testF..J.selfCheck()` geçti). Üretim Codex (sol-high), dönem araştırması Gemini, kontrol Claude.
Açık kalanlar: görevlerin hepsi baştan sona elle oynanmadı; 1950/1990 görünüm farkı bazı bölgelerde az (Taksim); gerçek telefonda FPS ölçülmedi.
Test yardımcıları: `GAME.testF` … `GAME.testJ` (her birinde help() ve selfCheck()).

## Prompt 3 — 15 Aralık 2026 (5. sınıf, üçüncü istek listesi)

Öğretmen kararları:
- 3 erkek ana karakter: Osman kalır, Defne Yıldız çıkar; yerine **Mert Aydın** (Maltepeli, eski güreşçi) ve **Yusuf Karadeniz** (Trabzonlu balıkçı). İsimleri Claude koydu.
- Sesli konuşmalar: tarayıcı sesi (Web Speech, ücretsiz, Türkçe ses cihaza göre değişir).
- Polis kuralı: 1–3 yıldızda ateş etmez, kelepçeyle yakalamaya çalışır (sonuç hapis); 4–5 yıldızda ya da oyuncu ateş ederse az hasarlı ateş. Görevlerde de aynı kural.
- Yayın: tüm aşamalar bitince tek seferde GitHub'a.

Aşamalar:
- [x] L — Kontrol, polis, zaman: mobil tuşları toparla, fare kontrolleri (sol tık vur/ateş, sağ tık nişan, tekerlek silah), 2 tuşu ile karakter değiştirme, oyun günü = gerçek 10 dk, aranma yavaş artsın, polis yavaş yetişsin + gelme süresi geri sayımı, polis önce kelepçe, daha zeki polis (son görülen yer, arama alanı, kuşatma, barikat)
- [x] M — Telefon: cepte telefon + çıkarma animasyonu, açıkken oyun durmasın, ok tuşlarıyla kontrol, saat telefonda, ara sıra arayanlar, hackleme uygulaması (hackleyince aranma), tam ekran harita (M)
- [x] N — Dünya: Maltepe ilçesi, her ilçede hapishane ve her bina türü, merkezde yüksek binalar/seyir noktaları, Trabzon renkli + İstanbul GTA 4 karamsarlığı, bina hataları
- [x] O — Karakterler: Osman + Mert + Yusuf, karaktere özel değiştirme animasyonu (çay / omuz esnetme / horon), Kadir arada kavga çıkarır, düzgün diyaloglar, sesli konuşmalar, aksesuarlar (saat, kolye, bileklik)
- [x] P — Hareket ve dövüş: motosiklet, drift, araçta birinci şahıs kamera, dağ yokuşunda süspansiyon/eğim, bisiklet/uçak/helikopter animasyonları, dövüş animasyonları + güreş, fizik tepkileri, gerçekçilik

### Prompt 3 — bitti (15 Aralık 2026)
- Tüm aşamalar (L–P) tamam; öz-kontroller F, G, H, I, J, M, N, O, P "ok".
- Yeni tuşlar: 2 = karakter (basılı tut = çark), C = güreş, M = harita, N = radyo, Boşluk + yön = drift (araçta), Shift = motosiklette şaha kalkma, V = araçta 1. şahıs.
- Motosikletler: Üsküdar, Maltepe, Kartal, Pendik, Trabzon + Mert'in kurye motoru.
- P bloğu Gemini (Neon) ile ikinci göz incelemesinden geçti; doğrulanan 9 bulgu düzeltildi.
- Bilinen küçük sorun: Kartal karasında konum etiketi "Kartal Büyükada" yazabiliyor (G'den kalma).

## Prompt 4 — 22 Aralık 2026 (5. sınıf, dördüncü istek listesi)

İstekler: hapishanede E'ye basıp kaçma hatası kalksın • grafik güçlensin, görünüş özgünleşsin (çakma durmasın) • zıplayarak gidince biraz hızlanma • çatışmada sürünme ve duvardan yana eğilerek ateş • drift para vermesin • bilgisayarda dosyalar • aramalar daha doğal • uçaktan aşağıda su görünmesin • açık/koyu tema oyuncuya sorulsun • fiziği olmayan şeyler düzelsin • Mert'in evinin kapısı çalışsın • her yerde tabela olmasın • daha çok ev, daha az yeşil, daha çok beton ve park • laptop alınca video çekip ünlü olma; çocuklar "Abi foto" desin, kabul/ret tuşu olsun.

Teşhisler: hapiste E paneli açıyor, açık panelde E ilk düğmeye ("Bir ceza günü bekle") basıyordu → ceza saniyeler içinde bitiyordu. Uçakta yakın düzlem 0,1 olduğu için derinlik hassasiyeti yetmiyor, su bazı açılarda karanın %26–43'ünü örtüyordu (ölçüldü); yakın düzlem yükseklikle büyütüldü, su alçaltıldı → 20 bakışın hepsinde %0. Mert'in kapısının önünde bank vardı, E bankı/musluğu seçiyordu.

Aşamalar:
- [x] Q — Düzeltme ve hareket: hapishane, seri zıplama, sürünme (B), yana eğilme, drift parasız, uçaktan kara, fizik, Mert'in kapısı
- [x] R — Görünüş: ışık/renk, özgün cepheler, açık/koyu tema seçimi, az tabela, çok ev, beton + park
- [x] S — Yaşam: bilgisayarda dosyalar, doğal aramalar, video çekip ünlü olma, "Abi foto" (kabul/ret)

Ölçülen sonuçlar: E'ye 40 basışta hapiste kalınıyor • seri zıplama düz koşudan %24 hızlı • 9 park, 83 yeni apartman • 42–69 FPS (AMD 610M).

Tuzaklar:
- r128 standart malzemeyi `ShaderLib.physical` ile derler; yama oraya yapılır. Renkler sRGB → doğrusal çevrimi head'deki [R] bloğunda.
- Gölgelendiricide döngü ve işlemsel gürültü D3D'de saniyelerce derlenir; gürültü `rTex` dokusundan okunur.
- Görünen nokta ışık sayısı değişirse bütün malzemeler yeniden derlenir; `rPadLights` sayıyı 4'ün katında tutar.
- `fFindPlot` pahalı; toplu yerleşimde `rFree` kullan.
- Testler: `GAME.testQ/R/S.selfCheck()`, `GAME.testS.fan()`, `GAME.testS.ring('anne')`.

## Prompt 5 (T) — 25 Aralık 2026: hız, telefon, görüntü

Karar: three.js kalır, modeller Blender'dan gelir. Unreal seçilmedi; tarayıcı çıktısı yok, oyun linkle telefonda açılmazdı.

- [x] Hız — `motor/performans.js`: açılış 18,6 → ~5 sn, çizim 440 → ~190, tema sonrası donma yok. AMD 610M'de 46–63 → 60 FPS; işlemci 4 kat yavaşlatılınca 28–47 FPS (makine o sırada %100 yüklüydü). Gerçek telefonda ölçülmedi.
- [x] Telefon — `motor/mobil.js`, `motor/mobil.css`: serbest hareket çubuğu (sonuna itince koşar), bağlama göre düğme, "⋯" çekmecesi, araç ve uçuş için ayrı düzen, tek başlangıç ekranı (yaş + dönem + tema), yan çevir uyarısı.
- [x] Görüntü — `motor/gorunum.js`: yeni gökyüzü, saatle dönen güneş, Poly Haven (CC0) asfalt/kaldırım/sıva dokusu (`modeller/doku.js`), renk derecesi. Yeni hayat 16.20'de başlar.
- [x] Yükleme — `kutuphane/` (three, GLTFLoader, Tailwind, yazı tipi) yerelde; `manifest.webmanifest` + `sw.js` ile ana ekrana eklenir, bir kez açılınca internetsiz çalışır.

Tuzaklar:
- Yeni Tailwind sınıfı eklenirse `kutuphane/tailwind.css` yeniden derlenmeli (3.4.17).
- `modeller/` veya `kutuphane/` değişirse `sw.js` içindeki `AD` sürümünü artır; yoksa eski dosya bellekten gelir.
- Işık sayısı yalnız `tIsikSabitle` ile, çizimden hemen önce ayarlanır.
- Işık, sis ve gökyüzü rengi `tKareOnce` içinde son kez yazılır; eski E/R değerleri gündüz ezilir.
- Sabit parçalar açılış sonunda birleşir; sonradan gizlenecek nesneye `userData.dynamic = true` ver.
- Dokunmatik düğme eklerken `#t-hud` içine `data-th` (basılı tut) ya da `data-tp` (tek dokunuş) yaz.
- Testler: `GAME.testT.durum()`.
