# K1 insan — 1.75 m referans; iskelet yok. Y yukarı; yüz/ayak ucu +Z.
# Parçaların tamamı eklem pivotu (0,0,0) ile dışa aktarılır.
# bas: boyun pivotu, Y=0..0.28 m. sac_* aynı boyun pivotuna takılır.
# govde_*: kalça pivotu, Y=0..0.53 m; omuz Y=0.48 m, X=±0.21 m.
# ust_kol: omuz pivotu, aşağı 0.30 m; alt_kol: dirsek pivotu, aşağı 0.26 m.
# el: bilek pivotu, aşağı 0.16 m. ust_bacak: kalça pivotu, aşağı 0.42 m.
# alt_bacak: diz pivotu, aşağı 0.42 m; ayakkabi: ayak bileği pivotu,
# Y=-0.10..0.035, Z=-0.085..0.215 m. GLB mesh originleri sıfırdır.
# Montaj: kalça Y=.94; diz=.52; ayak bileği=.10; boyun=1.47; baş üstü=1.75.
# Saç alternatifleri birlikte kullanılmaz; iki gövde de ayrı seçenektir.
import sys, math
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from k1_ortak import *

def rounded_profile(name, profile, material, seg=12):
    # [(Y, X yarıçapı, Z yarıçapı, Z merkez)] yumuşak, düşük poligon halkalar.
    vs=[]
    for y,rx,rz,cz in profile:
        for i in range(seg):
            t=i*math.tau/seg
            vs.append((rx*math.cos(t),y,cz+rz*math.sin(t)))
    fs=[tuple(range(seg-1,-1,-1)),tuple(range((len(profile)-1)*seg,len(profile)*seg))]
    for j in range(len(profile)-1):
        for i in range(seg): fs.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i))
    return mesh(name,vs,fs,material,True)

def head():
    clear('insan')
    ellipsoid('Head',(0,.14,0),(.103,.14,.098),'Skin',12,9)
    rod('Neck',(0,0,0),(0,.055,0),.052,.055,'Skin',10)
    for s in (-1,1):
        ellipsoid('Ear',(s*.104,.14,0),(.021,.035,.019),'Skin',8,5)
        ellipsoid('Eye',(s*.037,.174,.090),(.014,.017,.009),'Eye',8,5)
        # Kaş ve gözler; yüz +Z'ye bakar.
        rod('Brow',(s*.023,.205,.087),(s*.052,.20,.084),.004,.004,'Hair',6)
    ellipsoid('Nose',(0,.137,.099),(.017,.024,.025),'Skin',8,5)
    rod('Mouth',(-.023,.095,.09),(.023,.095,.09),.004,.004,'Eye',6)
    export_model('bas')

def hair(long):
    clear('insan'); seg=12; vs=[(0,.288,0)]; rows=4
    # Saç başın üst yarısını sarar; ön saç çizgisi gözlerin üstünde kalır.
    for j in range(1,rows+1):
        for i in range(seg):
            a=i*math.tau/seg; front=math.sin(a)>0
            maxphi=1.28 if front else 1.95
            phi=maxphi*j/rows
            vs.append((.111*math.sin(phi)*math.cos(a),.14+.148*math.cos(phi),.106*math.sin(phi)*math.sin(a)))
    fs=[(0,1+i,1+(i+1)%seg) for i in range(seg)]
    for j in range(rows-1):
        for i in range(seg):
            a=1+j*seg+i;b=1+j*seg+(i+1)%seg
            fs.append((a,b,b+seg,a+seg))
    mesh('HairCap',vs,fs,'Hair',True)
    if long:
        # Başın yan ve arka tarafında omuza kadar uzanan hacim; yüz açık.
        for s in (-1,1): ellipsoid('SideLocks',(s*.092,.055,-.022),(.036,.145,.072),'Hair',9,7)
        ellipsoid('BackHair',(0,.04,-.075),(.10,.16,.047),'Hair',10,7)
    else:
        ellipsoid('Forelock',(-.026,.255,.061),(.078,.035,.053),'Hair',10,5)
    export_model('sac_uzun' if long else 'sac_kisa')

def torso(female):
    clear('insan',{'Shirt':(.62,.17,.20) if female else (.06,.35,.44)})
    profile=[(0,.145,.090,0),(.045,.17,.095,0),(.20,.145 if female else .18,.105,0),(.37,.20 if female else .21,.12,.008 if female else 0),(.46,.21,.10,0),(.51,.145,.08,0),(.53,.065,.055,0)]
    rounded_profile('Torso',profile,'Shirt',14)
    # Yakadaki iki kısa kumaş kanadı ve düğmeler; gövde tek GLB parçası.
    for s in (-1,1):
        mesh('Collar',[(s*.02,.525,.052),(s*.095,.49,.08),(s*.055,.44,.107)],[(0,1,2)],'Shirt')
    for y in (.38,.30,.22): ellipsoid('Button',(0,y,.119),(.009,.009,.005),'Pants',6,4)
    export_model('govde_kadin' if female else 'govde_erkek')

def limb(kind,length,rad,mat):
    clear('insan')
    rounded_profile(kind,[(.012,.35*rad,.35*rad,0),(0,.75*rad,.75*rad,0),(-.045,rad,rad,0),(-length*.45,rad*.89,rad*.91,0),(-length+.03,rad*.65,rad*.66,0),(-length,rad*.32,rad*.32,0)],mat,12)
    if kind=='ust_kol':
        # Tişört kısa kolu omuzdan .11 m aşağı iner.
        rounded_profile('Sleeve',[(.015,rad*.6,rad*.6,0),(-.025,rad*1.12,rad*1.12,0),(-.11,rad*1.03,rad*1.03,0)],'Shirt',12)
    export_model(kind)

def hand():
    clear('insan')
    ellipsoid('Palm',(0,-.065,.007),(.040,.070,.024),'Skin',10,7)
    ellipsoid('Fingers',(0,-.128,.009),(.032,.032,.021),'Skin',10,6)
    ellipsoid('Thumb',(.040,-.062,.018),(.018,.043,.019),'Skin',8,6)
    export_model('el')

def shoe():
    clear('insan')
    box('Sole',(.135,.028,.30),(0,-.086,.065),'Shoe',.012)
    ellipsoid('Upper',(0,-.030,.06),(.067,.065,.15),'Shoe',12,7)
    for z in (.025,.055,.085): box('Lace',(.07,.006,.008),(0,.024,z),'Shirt',.002)
    export_model('ayakkabi')

if __name__=='__main__':
    head(); hair(False); hair(True); torso(False); torso(True)
    for spec in [('ust_kol',.30,.065,'Skin'),('alt_kol',.26,.052,'Skin'),('ust_bacak',.42,.093,'Pants'),('alt_bacak',.42,.071,'Pants')]: limb(*spec)
    hand(); shoe(); finish('insan')
