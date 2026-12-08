# Blender ile gerçek GLB yeniden içe aktarım + glTF/JS paket sözleşmesi kontrolü.
# Çalıştır: blender -b --factory-startup -P kaynak/dogrula_blender.py
import sys, struct, json, base64, hashlib, math
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from k1_ortak import *

REQUIRED = {'otobus':['Door_1','Door_2'],'minibus':['Door_1'],'taksi':['TaxiSign'],'helikopter':['MainRotor','TailRotor'],'feribot':['Ramp']}
EXPECTED_PIVOTS = {'helikopter': {'MainRotor':(0,3.12,.2),'TailRotor':(.22,2.55,-4.98)}, 'feribot':{'Ramp':(0,2.15,12.85)}, 'taksi':{'TaxiSign':(0,1.64,-.08)}, 'otobus':{'Door_1':(1.25,2.86,4.65),'Door_2':(1.25,2.86,-.9)}, 'minibus':{'Door_1':(1,2.4,1)}}

def read_glb(path):
    buf=path.read_bytes(); magic,ver,total=struct.unpack_from('<III',buf)
    assert magic==0x46546c67 and ver==2 and total==len(buf)
    size,typ=struct.unpack_from('<II',buf,12); assert typ==0x4e4f534a
    return json.loads(buf[20:20+size].decode('utf-8'))

def validate(group,kind):
    clear(); path=ROOT/(kind+'.glb'); doc=read_glb(path)
    bpy.ops.import_scene.gltf(filepath=str(path))
    obs=list(bpy.context.scene.objects); meshes=[o for o in obs if o.type=='MESH']
    pts=[o.matrix_world@v.co for o in meshes for v in o.data.vertices]
    lo=[min(game(p)[i] for p in pts) for i in range(3)]
    hi=[max(game(p)[i] for p in pts) for i in range(3)]
    dims=[hi[i]-lo[i] for i in range(3)]
    tris=0
    for o in meshes: o.data.calc_loop_triangles(); tris+=len(o.data.loop_triangles)
    names=sorted(o.name for o in obs)
    materials=sorted({m.name for o in meshes for m in o.data.materials})
    nodes={n.get('name'):n for n in doc.get('nodes',[])}
    errors=[]
    def check(ok,text):
        if not ok: errors.append(text)
    check(path.stat().st_size<=80000,'80 KB sınırı aşıldı (ondalık 80.000 bayt)')
    check(tris<=(2500 if group=='binalar' else 1500),'Üçgen sınırı aşıldı')
    check(not doc.get('images') and not doc.get('textures'),'Doku içeriyor')
    check(all('uri' not in b for b in doc.get('buffers',[])),'Harici buffer içeriyor')
    check(set(materials)<=set(PALETTES[group]),'Beklenmeyen malzeme adı')
    check(not any(o.type=='ARMATURE' for o in obs),'İskelet bulundu')
    check(all(math.isfinite(x) for p in pts for x in p),'Geçersiz koordinat')
    for name in REQUIRED.get(kind,[]): check(name in names,'Eksik animasyon nesnesi: '+name)
    for name,pos in EXPECTED_PIVOTS.get(kind,{}).items():
        o=bpy.data.objects.get(name)
        check(o is not None and (o.matrix_world.translation-g(pos)).length<1e-4,'Hatalı pivot: '+name)
    if kind in ('otobus','minibus','taksi'):
        for name in ('Wheel_FL','Wheel_FR','Wheel_RL','Wheel_RR'):
            o=bpy.data.objects.get(name); check(o is not None and o.type=='EMPTY','Eksik/mesh tekerlek işaretçisi: '+name)
        check(all('Wheel' not in o.name for o in meshes),'Tekerlek geometrisi bulundu')
    if group in ('agaclar','binalar'): check(abs(lo[1])<1e-4,'Taban Y=0 değil')
    if group=='insan':
        check(all(o.matrix_world.translation.length<1e-5 for o in meshes),'İnsan parçası pivotu sıfır değil')
    result={'group':group,'model':kind,'bytes':path.stat().st_size,'triangles':tris,'objects':len(obs),'meshes':len(meshes),'bbox_min':[round(x,4) for x in lo],'bbox_max':[round(x,4) for x in hi],'bbox_size':[round(x,4) for x in dims],'object_names':names,'materials':materials,'pivots_game':{o.name:[round(v,4) for v in game(o.matrix_world.translation)] for o in obs},'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'errors':errors}
    print('K1_CHECK '+json.dumps(result,ensure_ascii=False))
    return result

def report(results,package_errors):
    errors=[f"{r['model']}: {e}" for r in results for e in r['errors']]+package_errors
    full={'blender':bpy.app.version_string,'coordinate_system':'metre, Y yukarı, +Z ileri','glb_limit_bytes':80000,'models':results,'errors':errors}
    (ROOT/'k1_dogrulama.json').write_text(json.dumps(full,ensure_ascii=False,indent=2),encoding='utf-8')
    lines=['# Boğaz 2028 — AŞAMA K1 teslim raporu','',f"Blender {bpy.app.version_string} ile 29 model üretildi. GLB dosyaları Blender’da yeniden içe aktarılarak doğrulandı.",'', '## Sonuç','',f"Kontrol sonucu: **{'BAŞARILI' if not errors else 'HATA VAR'}**. Sınırlar: GLB başına 80.000 bayt; taşıt/ağaç/insan 1.500, bina 2.500 üçgen. Doku ve harici buffer yok. Birim metre, glTF Y yukarı, ileri +Z.",'','**iva.html dosyasına dokunulmadı.** Oyun entegrasyonu yapılmadı; bütün yeni dosyalar modeller/ altında. Mevcut araba dosyaları SHA-256 ile değişmemiş olarak doğrulandı.','', '## Model dosyaları ve gerçek ölçümler','', 'Boyutlar **X genişlik × Y yükseklik × Z uzunluk**, metre. Üçgen sayıları içe aktarılan gerçek meshlerden hesaplanır.','', '| Grup | GLB | Bayt | Üçgen | Nesne / mesh | Bounding box X × Y × Z (m) |','|---|---|---:|---:|---:|---|']
    for r in results:
        dims=' × '.join(f'{v:.3f}' for v in r['bbox_size'])
        lines.append(f"| {r['group']} | [{r['model']}.glb]({r['model']}.glb) | {r['bytes']:,} | {r['triangles']} | {r['objects']} / {r['meshes']} | {dims} |")
    lines+=['','## Nesne ve malzeme adları','', 'Her GLB’de ana mesh model anahtarıyla aynı adı taşır. Statik alt parçalar tek meshte toplanmıştır; malzeme yuvaları korunur. Animasyon parçaları ayrı meshlerdir. Malzemeler opaktır; cam rengi koyudur ve mobilde saydam sıralama gerektirmez.','']
    for r in results: lines.append(f"- **{r['model']}** — nesneler: {', '.join('`'+x+'`' for x in r['object_names'])}; malzemeler: {', '.join('`'+x+'`' for x in r['materials'])}.")
    lines+=['','## Pivotlar ve montaj','', '- Karayolu taşıtları: `Wheel_FL/FR/RL/RR` yalnız Empty; tekerlek geometrisi yok. Sol/sağ sürücünün +Z yönüne bakışına göredir (sol −X). Tam konumlar k1_dogrulama.json içindedir.', '- `Door_*` üst yatay menteşe merkezinde, yerel X etrafında açılır. `TaxiSign` ayrı mesh; kendi yerel kökeni geometrisinin merkezinde.', '- `MainRotor` (0, 3.12, 0.20), yerel Y ekseni; `TailRotor` (0.22, 2.55, −4.98), yerel X ekseni. Nesne kökenleri dönüş merkezindedir.', '- `Ramp` (0, 2.15, 12.85), yerel X ekseni; açık düz rampa yerel +Z boyunca uzanır. Rampayı yukarı kaldırmak için X açısını negatif verin.', '- Binalar ve bitkiler: taban Y=0. Binaların ana ayak izi merkezi X=Z=0; balkon, saçak ve girişler bu ayak izinin dışına çıkabilir.', '- İnsan: her GLB kökeni ilgili eklemde (0,0,0); kol ve bacaklar −Y yönüne uzanır. Saç baş ile aynı boyun pivotunu kullanır. Gövde kalça pivotludur ve +Y yönüne uzanır.', '- 1.75 m montaj: kalça Y=.94; üst bacak .42 → diz .52; alt bacak .42 → ayak bileği .10; ayakkabı tabanı 0. Gövde boyun yüksekliği .53 → baş pivotu 1.47; baş tepesi 1.75. Omuzlar gövdeye göre (±.21,.48,0); üst kol .30, alt kol .26, el .16 m. Saç ve gövde alternatiflerinden biri seçilir.', '- Uçak ve gemilerde tekerlek Empty işaretçisi yok; yalnız karayolu taşıtları tekerlek kullanır.','', '## Çevrimdışı paketler','', '| Dosya | Global değişken | Bayt |','|---|---|---:|']
    for group in GROUPS: lines.append(f"| [{group}.js]({group}.js) | `window.{group.upper()}_GLB` | {(ROOT/(group+'.js')).stat().st_size:,} |")
    lines+=['', 'Anahtarlar uzantısız model adlarıdır. Base64 içerikler GLB dosyalarıyla bayt düzeyinde karşılaştırıldı. Mevcut `ARABA_GLB` paketi aynen korunur. Paketleri script olarak yükleyip three.js r128 GLTFLoader.parse ile ArrayBuffer verin; file:// erişiminde fetch gerekmez.','', '```javascript',"const bytes = Uint8Array.from(atob(window.TASITLAR_GLB.otobus), c => c.charCodeAt(0));","loader.parse(bytes.buffer, '', gltf => { /* gltf.scene */ }, console.error);",'```','', '## Kaynaklar ve önizlemeler','', 'Her grup betiği kendi başına çalışır, GLB’leri ve JS paketini yeniden üretir, GLB’lerden 1280×720 önizleme render eder. `k1_ortak.py` ortak geometri/dışa aktarım kütüphanesidir. `dogrula_blender.py` raporu yeniden üretir. Preview .blend sahnelerinde modeller yalnız sunum için farklı ölçeklerde yerleştirilir; asıl GLB ölçekleri metredir.','', '```powershell', "$blender = 'C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe'", "& $blender -b --factory-startup -t 4 -P kaynak\\tasitlar_blender.py", "& $blender -b --factory-startup -t 4 -P kaynak\\binalar_blender.py", "& $blender -b --factory-startup -t 4 -P kaynak\\agaclar_blender.py", "& $blender -b --factory-startup -t 4 -P kaynak\\insan_blender.py", "& $blender -b --factory-startup -P kaynak\\dogrula_blender.py",'```','', '### Destek dosyaları','', '| Dosya | Bayt |','|---|---:|']
    paths=[p for p in (ROOT/'kaynak').glob('*.py') if p.name not in ('arabalar_blender.py','onizleme_blender.py')]+list((ROOT/'onizleme').glob('*'))+[ROOT/'k1_dogrulama.json',ROOT/'kaynak'/'k1_mevcut_dosyalar.json']
    for p in sorted(paths):
        if p.is_file() and p.suffix in ('.py','.png','.blend','.json'): lines.append(f'| [{p.relative_to(ROOT).as_posix()}]({p.relative_to(ROOT).as_posix()}) | {p.stat().st_size:,} |')
    lines+=['', '## Sınırlar / yapılamayanlar','']
    lines+=['- '+e for e in errors] if errors else ['- İstenen model, kaynak betik, paket ve önizlemelerin tamamı üretildi. Model üretimi kapsamında eksik yok.', '- Oyun içine yükleme, animasyon ve üç boyutlu çarpışma testi bu aşamanın dışında; iva.html değiştirilmedi.', '- Bunlar düşük poligon, stilize modellerdir; iç mekân, fizik meshleri, iskelet ve doku içermezler.']
    (ROOT/'K1_RAPOR.md').write_text('\n'.join(lines)+'\n',encoding='utf-8')
    return errors

if __name__=='__main__':
    results=[]; package_errors=[]
    for group,kinds in GROUPS.items():
        for kind in kinds: results.append(validate(group,kind))
        js=(ROOT/(group+'.js')).read_text(encoding='utf-8')
        prefix='window.'+group.upper()+'_GLB='
        packed=json.loads(js.split(prefix,1)[1].strip().rstrip(';'))
        if set(packed)!=set(kinds): package_errors.append(group+': JS anahtarları hatalı')
        for kind in kinds:
            if base64.b64decode(packed[kind])!=(ROOT/(kind+'.glb')).read_bytes(): package_errors.append(kind+': JS/GLB uyuşmazlığı')
        image=ROOT/'onizleme'/(group+'.png')
        if not image.exists(): package_errors.append(group+': PNG eksik')
        elif struct.unpack_from('>II',image.read_bytes(),16)!=(1280,720): package_errors.append(group+': PNG boyutu hatalı')
    baseline=json.loads((ROOT/'kaynak'/'k1_mevcut_dosyalar.json').read_text(encoding='utf-8'))
    for relative,digest in baseline.items():
        if hashlib.sha256((ROOT/relative).read_bytes()).hexdigest()!=digest: package_errors.append('Mevcut dosya değişti: '+relative)
    errors=report(results,package_errors)
    print('K1_VALIDATION',json.dumps({'models':len(results),'errors':errors},ensure_ascii=False))
    if errors: raise RuntimeError('K1 doğrulaması başarısız: '+str(errors))
