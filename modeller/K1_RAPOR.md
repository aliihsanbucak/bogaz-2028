# Boğaz 2028 — AŞAMA K1 teslim raporu

Blender 5.3.0 ile 29 model üretildi. GLB dosyaları Blender’da yeniden içe aktarılarak doğrulandı.

## Sonuç

Kontrol sonucu: **BAŞARILI**. Sınırlar: GLB başına 80.000 bayt; taşıt/ağaç/insan 1.500, bina 2.500 üçgen. Doku ve harici buffer yok. Birim metre, glTF Y yukarı, ileri +Z.

**iva.html dosyasına dokunulmadı.** Oyun entegrasyonu yapılmadı; bütün yeni dosyalar modeller/ altında. Mevcut araba dosyaları SHA-256 ile değişmemiş olarak doğrulandı.

## Model dosyaları ve gerçek ölçümler

Boyutlar **X genişlik × Y yükseklik × Z uzunluk**, metre. Üçgen sayıları içe aktarılan gerçek meshlerden hesaplanır.

| Grup | GLB | Bayt | Üçgen | Nesne / mesh | Bounding box X × Y × Z (m) |
|---|---|---:|---:|---:|---|
| tasitlar | [otobus.glb](otobus.glb) | 61,288 | 980 | 7 / 3 | 3.090 × 3.040 × 12.190 |
| tasitlar | [minibus.glb](minibus.glb) | 50,768 | 788 | 6 / 2 | 2.590 × 2.130 × 5.590 |
| tasitlar | [taksi.glb](taksi.glb) | 55,264 | 940 | 6 / 2 | 2.200 × 1.435 × 4.690 |
| tasitlar | [helikopter.glb](helikopter.glb) | 34,092 | 796 | 3 / 3 | 9.600 × 3.440 × 10.805 |
| tasitlar | [ucak.glb](ucak.glb) | 32,644 | 796 | 1 / 1 | 25.600 × 6.920 × 30.000 |
| tasitlar | [vapur.glb](vapur.glb) | 75,252 | 1360 | 1 / 1 | 8.888 × 10.750 × 40.000 |
| tasitlar | [feribot.glb](feribot.glb) | 66,228 | 1188 | 2 / 2 | 11.110 × 11.050 × 33.150 |
| binalar | [apartman_dar.glb](apartman_dar.glb) | 21,736 | 316 | 1 / 1 | 6.250 × 15.625 × 7.850 |
| binalar | [apartman_genis.glb](apartman_genis.glb) | 79,204 | 1380 | 1 / 1 | 11.250 × 21.625 × 9.420 |
| binalar | [dukkanli_bina.glb](dukkanli_bina.glb) | 34,440 | 552 | 1 / 1 | 9.250 × 12.280 × 8.325 |
| binalar | [gokdelen.glb](gokdelen.glb) | 31,104 | 524 | 1 / 1 | 13.000 × 72.000 × 13.700 |
| binalar | [ahsap_ev.glb](ahsap_ev.glb) | 31,872 | 552 | 1 / 1 | 8.120 × 10.595 × 8.742 |
| binalar | [villa.glb](villa.glb) | 32,004 | 552 | 1 / 1 | 11.120 × 8.050 × 11.160 |
| agaclar | [cinar.glb](cinar.glb) | 14,096 | 636 | 1 / 1 | 9.585 × 11.537 × 9.541 |
| agaclar | [cam.glb](cam.glb) | 8,508 | 348 | 1 / 1 | 6.434 × 12.000 × 6.368 |
| agaclar | [servi.glb](servi.glb) | 6,040 | 224 | 1 / 1 | 2.068 × 11.000 × 1.967 |
| agaclar | [palmiye.glb](palmiye.glb) | 23,768 | 526 | 1 / 1 | 7.177 × 9.737 × 7.288 |
| agaclar | [cali.glb](cali.glb) | 10,756 | 464 | 1 / 1 | 2.138 × 1.491 × 2.187 |
| insan | [bas.glb](bas.glb) | 14,096 | 608 | 1 / 1 | 0.248 × 0.280 × 0.219 |
| insan | [sac_kisa.glb](sac_kisa.glb) | 4,300 | 164 | 1 / 1 | 0.217 × 0.205 × 0.214 |
| insan | [sac_uzun.glb](sac_uzun.glb) | 9,008 | 420 | 1 / 1 | 0.252 × 0.408 × 0.220 |
| insan | [govde_erkek.glb](govde_erkek.glb) | 7,640 | 302 | 1 / 1 | 0.420 × 0.530 × 0.240 |
| insan | [govde_kadin.glb](govde_kadin.glb) | 7,644 | 302 | 1 / 1 | 0.420 × 0.530 × 0.234 |
| insan | [ust_kol.glb](ust_kol.glb) | 5,748 | 208 | 1 / 1 | 0.146 × 0.315 × 0.146 |
| insan | [alt_kol.glb](alt_kol.glb) | 3,696 | 140 | 1 / 1 | 0.104 × 0.272 × 0.104 |
| insan | [el.glb](el.glb) | 6,668 | 300 | 1 / 1 | 0.097 × 0.165 × 0.052 |
| insan | [ust_bacak.glb](ust_bacak.glb) | 3,700 | 140 | 1 / 1 | 0.186 × 0.432 × 0.186 |
| insan | [alt_bacak.glb](alt_bacak.glb) | 3,700 | 140 | 1 / 1 | 0.142 × 0.432 × 0.142 |
| insan | [ayakkabi.glb](ayakkabi.glb) | 14,832 | 320 | 1 / 1 | 0.135 × 0.135 × 0.301 |

## Nesne ve malzeme adları

Her GLB’de ana mesh model anahtarıyla aynı adı taşır. Statik alt parçalar tek meshte toplanmıştır; malzeme yuvaları korunur. Animasyon parçaları ayrı meshlerdir. Malzemeler opaktır; cam rengi koyudur ve mobilde saydam sıralama gerektirmez.

- **otobus** — nesneler: `Door_1`, `Door_2`, `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `otobus`; malzemeler: `Chrome`, `Glass`, `Light`, `Metal`, `Paint`, `RearLight`, `Trim`.
- **minibus** — nesneler: `Door_1`, `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `minibus`; malzemeler: `Chrome`, `Glass`, `Light`, `Metal`, `Paint`, `RearLight`, `Trim`.
- **taksi** — nesneler: `TaxiSign`, `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`, `taksi`; malzemeler: `Chrome`, `Glass`, `Light`, `Metal`, `Paint`, `RearLight`, `Trim`.
- **helikopter** — nesneler: `MainRotor`, `TailRotor`, `helikopter`; malzemeler: `Chrome`, `Glass`, `Metal`, `Paint`, `Trim`.
- **ucak** — nesneler: `ucak`; malzemeler: `Chrome`, `Glass`, `Metal`, `Paint`, `Trim`.
- **vapur** — nesneler: `vapur`; malzemeler: `Chrome`, `Deck`, `Glass`, `Light`, `Metal`, `Paint`, `Trim`.
- **feribot** — nesneler: `Ramp`, `feribot`; malzemeler: `Chrome`, `Deck`, `Glass`, `Light`, `Metal`, `Paint`, `Trim`.
- **apartman_dar** — nesneler: `apartman_dar`; malzemeler: `Balcony`, `Frame`, `Glass`, `Roof`, `Wall`, `Window`.
- **apartman_genis** — nesneler: `apartman_genis`; malzemeler: `Balcony`, `Frame`, `Glass`, `Roof`, `Wall`, `Window`.
- **dukkanli_bina** — nesneler: `dukkanli_bina`; malzemeler: `Awning`, `Frame`, `Glass`, `Roof`, `Wall`, `Window`.
- **gokdelen** — nesneler: `gokdelen`; malzemeler: `Balcony`, `Frame`, `Glass`, `Wall`, `Window`.
- **ahsap_ev** — nesneler: `ahsap_ev`; malzemeler: `Frame`, `Roof`, `Wall`, `Window`.
- **villa** — nesneler: `villa`; malzemeler: `Awning`, `Frame`, `Roof`, `Wall`, `Window`.
- **cinar** — nesneler: `cinar`; malzemeler: `Bark`, `Leaf`.
- **cam** — nesneler: `cam`; malzemeler: `Bark`, `Leaf`.
- **servi** — nesneler: `servi`; malzemeler: `Bark`, `Leaf`.
- **palmiye** — nesneler: `palmiye`; malzemeler: `Bark`, `Leaf`.
- **cali** — nesneler: `cali`; malzemeler: `Bark`, `Leaf`.
- **bas** — nesneler: `bas`; malzemeler: `Eye`, `Hair`, `Skin`.
- **sac_kisa** — nesneler: `sac_kisa`; malzemeler: `Hair`.
- **sac_uzun** — nesneler: `sac_uzun`; malzemeler: `Hair`.
- **govde_erkek** — nesneler: `govde_erkek`; malzemeler: `Pants`, `Shirt`.
- **govde_kadin** — nesneler: `govde_kadin`; malzemeler: `Pants`, `Shirt`.
- **ust_kol** — nesneler: `ust_kol`; malzemeler: `Shirt`, `Skin`.
- **alt_kol** — nesneler: `alt_kol`; malzemeler: `Skin`.
- **el** — nesneler: `el`; malzemeler: `Skin`.
- **ust_bacak** — nesneler: `ust_bacak`; malzemeler: `Pants`.
- **alt_bacak** — nesneler: `alt_bacak`; malzemeler: `Pants`.
- **ayakkabi** — nesneler: `ayakkabi`; malzemeler: `Shirt`, `Shoe`.

## Pivotlar ve montaj

- Karayolu taşıtları: `Wheel_FL/FR/RL/RR` yalnız Empty; tekerlek geometrisi yok. Sol/sağ sürücünün +Z yönüne bakışına göredir (sol −X). Tam konumlar k1_dogrulama.json içindedir.
- `Door_*` üst yatay menteşe merkezinde, yerel X etrafında açılır. `TaxiSign` ayrı mesh; kendi yerel kökeni geometrisinin merkezinde.
- `MainRotor` (0, 3.12, 0.20), yerel Y ekseni; `TailRotor` (0.22, 2.55, −4.98), yerel X ekseni. Nesne kökenleri dönüş merkezindedir.
- `Ramp` (0, 2.15, 12.85), yerel X ekseni; açık düz rampa yerel +Z boyunca uzanır. Rampayı yukarı kaldırmak için X açısını negatif verin.
- Binalar ve bitkiler: taban Y=0. Binaların ana ayak izi merkezi X=Z=0; balkon, saçak ve girişler bu ayak izinin dışına çıkabilir.
- İnsan: her GLB kökeni ilgili eklemde (0,0,0); kol ve bacaklar −Y yönüne uzanır. Saç baş ile aynı boyun pivotunu kullanır. Gövde kalça pivotludur ve +Y yönüne uzanır.
- 1.75 m montaj: kalça Y=.94; üst bacak .42 → diz .52; alt bacak .42 → ayak bileği .10; ayakkabı tabanı 0. Gövde boyun yüksekliği .53 → baş pivotu 1.47; baş tepesi 1.75. Omuzlar gövdeye göre (±.21,.48,0); üst kol .30, alt kol .26, el .16 m. Saç ve gövde alternatiflerinden biri seçilir.
- Uçak ve gemilerde tekerlek Empty işaretçisi yok; yalnız karayolu taşıtları tekerlek kullanır.

## Çevrimdışı paketler

| Dosya | Global değişken | Bayt |
|---|---|---:|
| [tasitlar.js](tasitlar.js) | `window.TASITLAR_GLB` | 500,980 |
| [binalar.js](binalar.js) | `window.BINALAR_GLB` | 307,417 |
| [agaclar.js](agaclar.js) | `window.AGACLAR_GLB` | 84,455 |
| [insan.js](insan.js) | `window.INSAN_GLB` | 108,372 |

Anahtarlar uzantısız model adlarıdır. Base64 içerikler GLB dosyalarıyla bayt düzeyinde karşılaştırıldı. Mevcut `ARABA_GLB` paketi aynen korunur. Paketleri script olarak yükleyip three.js r128 GLTFLoader.parse ile ArrayBuffer verin; file:// erişiminde fetch gerekmez.

```javascript
const bytes = Uint8Array.from(atob(window.TASITLAR_GLB.otobus), c => c.charCodeAt(0));
loader.parse(bytes.buffer, '', gltf => { /* gltf.scene */ }, console.error);
```

## Kaynaklar ve önizlemeler

Her grup betiği kendi başına çalışır, GLB’leri ve JS paketini yeniden üretir, GLB’lerden 1280×720 önizleme render eder. `k1_ortak.py` ortak geometri/dışa aktarım kütüphanesidir. `dogrula_blender.py` raporu yeniden üretir. Preview .blend sahnelerinde modeller yalnız sunum için farklı ölçeklerde yerleştirilir; asıl GLB ölçekleri metredir.

```powershell
$blender = 'C:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
& $blender -b --factory-startup -t 4 -P kaynak\tasitlar_blender.py
& $blender -b --factory-startup -t 4 -P kaynak\binalar_blender.py
& $blender -b --factory-startup -t 4 -P kaynak\agaclar_blender.py
& $blender -b --factory-startup -t 4 -P kaynak\insan_blender.py
& $blender -b --factory-startup -P kaynak\dogrula_blender.py
```

### Destek dosyaları

| Dosya | Bayt |
|---|---:|
| [k1_dogrulama.json](k1_dogrulama.json) | 24,255 |
| [kaynak/agaclar_blender.py](kaynak/agaclar_blender.py) | 3,124 |
| [kaynak/binalar_blender.py](kaynak/binalar_blender.py) | 6,211 |
| [kaynak/dogrula_blender.py](kaynak/dogrula_blender.py) | 11,123 |
| [kaynak/insan_blender.py](kaynak/insan_blender.py) | 5,047 |
| [kaynak/k1_mevcut_dosyalar.json](kaynak/k1_mevcut_dosyalar.json) | 650 |
| [kaynak/k1_ortak.py](kaynak/k1_ortak.py) | 13,875 |
| [kaynak/tasitlar_blender.py](kaynak/tasitlar_blender.py) | 11,160 |
| [onizleme/agaclar.blend](onizleme/agaclar.blend) | 144,989 |
| [onizleme/agaclar.png](onizleme/agaclar.png) | 935,916 |
| [onizleme/binalar.blend](onizleme/binalar.blend) | 197,216 |
| [onizleme/binalar.png](onizleme/binalar.png) | 1,009,808 |
| [onizleme/insan.blend](onizleme/insan.blend) | 155,503 |
| [onizleme/insan.png](onizleme/insan.png) | 924,487 |
| [onizleme/tasitlar.blend](onizleme/tasitlar.blend) | 274,557 |
| [onizleme/tasitlar.png](onizleme/tasitlar.png) | 931,174 |

## Sınırlar / yapılamayanlar

- İstenen model, kaynak betik, paket ve önizlemelerin tamamı üretildi. Model üretimi kapsamında eksik yok.
- Oyun içine yükleme, animasyon ve üç boyutlu çarpışma testi bu aşamanın dışında; iva.html değiştirilmedi.
- Bunlar düşük poligon, stilize modellerdir; iç mekân, fizik meshleri, iskelet ve doku içermezler.
