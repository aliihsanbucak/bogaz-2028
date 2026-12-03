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
