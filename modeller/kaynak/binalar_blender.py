# K1 modüler binalar. Ayak izi X × Z (m), ön cephe +Z; taban merkezi (0,0,0).
# apartman_dar 6×7; apartman_genis 11×8 (balkonlarla 11.4×9.5);
# dukkanli_bina 9×7 (tenteyle 9×8.2); gokdelen 12×12 (kaide 13×13);
# ahsap_ev 7×7 (cumba/saçaklarla 8×8.4); villa 10×9 (saçaklarla 11×10).
# Katlar sırasıyla 5, 7, 4 (zemin dahil), 20, 3, 2. Kat yüksekliği 3 m;
# gökdelen 3.2 m. Çatı/parapet yüksekliği katlara eklenir.
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from k1_ortak import *

def facade(W,D,floors,cols,step=3,shop=False):
    # Pencere çerçeveleri altta açık renkte bir kutu, cam önde ince bir yüzeydir.
    for floor in range(floors):
        y=floor*step+1.7
        for zsign in (-1,1):
            for c in range(cols):
                x=(c-(cols-1)/2)*(W/cols)
                if shop and floor==0: continue
                panel('Frame',(1.35,1.65),(x,y,zsign*(D/2+.03)),'Frame')
                panel('Window',(1.12,1.4),(x,y,zsign*(D/2+.04)),'Window')
        for s in (-1,1):
            for z in (-D*.26,D*.26):
                if shop and floor==0: continue
                panel('SideFrame',(1.35,1.65),(s*(W/2+.03),y,z),'Frame','x')
                panel('SideWindow',(1.12,1.4),(s*(W/2+.04),y,z),'Window','x')

def pitched(W,D,y):
    # Çift eğimli kiremit çatı, bir kapalı prizma; ayrı mahya ve saçak.
    profile=[(-D/2,y),(D/2,y),(0,y+1.7)]
    prism('PitchedRoof',profile,W,'Roof')
    box('Eave',(W+.12,.14,D+.12),(0,y-.02,0),'Frame')
    box('Ridge',(W+.08,.13,.16),(0,y+1.68,0),'Roof')

def apartment(kind):
    wide=kind=='apartman_genis'; W,D,N=(11,8,7) if wide else (6,7,5)
    clear('binalar',{'Wall':(.69,.48,.31) if wide else (.77,.66,.47)})
    box('Wall',(W,N*3,D),(0,N*1.5,0),'Wall')
    box('Plinth',(W+.16,.32,D+.16),(0,.16,0),'Balcony')
    facade(W,D,N,4 if wide else 2)
    for f in range(1,N+1): box('Cornice',(W+.20,.16,D+.20),(0,f*3,0),'Frame')
    box('Roof',(W+.25,.24,D+.25),(0,N*3+.12,0),'Roof')
    for s in (-1,1): box('RoofParapet',(.12,.55,D),(s*(W/2),N*3+.35,0),'Wall')
    box('RoofRear',(W,.55,.12),(0,N*3+.35,-D/2),'Wall')
    if wide:
        for f in range(1,N):
            y=f*3+.08
            for x in (-3.7,3.7):
                box('BalconySlab',(2.6,.20,1.35),(x,y,D/2+.62),'Frame')
                box('BalconyRail',(2.55,.1,.08),(x,y+.95,D/2+1.25),'Balcony')
                for dx in (-1.2,1.2): box('Baluster',(.06,.85,.06),(x+dx,y+.5,D/2+1.25),'Balcony')
                for dx in (-1.2,1.2): box('BalconySide',(.06,.1,1.25),(x+dx,y+.95,D/2+.62),'Balcony')
    box('Entrance',(1.2,2.15,.06),(0,1.075,D/2+.12),'Glass')
    box('EntryCanopy',(1.8,.12,.85),(0,2.35,D/2+.3),'Balcony')
    export_model(kind)

def shop():
    W,D,N=9,7,4; clear('binalar',{'Wall':(.65,.32,.22)})
    box('Wall',(W,N*3,D),(0,N*1.5,0),'Wall'); facade(W,D,N,3,shop=True)
    for f in range(1,N+1): box('Cornice',(W+.16,.18,D+.16),(0,f*3,0),'Frame')
    for x in (-2.9,0,2.9):
        box('ShopFrame',(2.7,2.65,.12),(x,1.4,D/2+.04),'Frame')
        box('ShopGlass',(2.45,2.35,.04),(x,1.4,D/2+.12),'Glass')
        box('Mullion',(.07,2.4,.035),(x,1.4,D/2+.15),'Frame')
        box('ShopSign',(2.62,.38,.14),(x,2.85,D/2+.10),'Awning')
        # Çizgili, aşağı eğimli tente; tamamen mesh.
        for j in range(6):
            prism('AwningStripe',[(D/2,2.65),(D/2+1.2,2.25),(D/2+1.2,2.13),(D/2,2.53)],.43,'Awning' if j%2==0 else 'Frame').location.x=x+(j-2.5)*.43
    box('Roof',(W+.25,.28,D+.25),(0,12.14,0),'Roof')
    export_model('dukkanli_bina')

def tower():
    clear('binalar',{'Wall':(.24,.32,.36)})
    box('Plaza',(13,.30,13),(0,.15,0),'Wall')
    box('Core',(12,64,12),(0,32,0),'Glass')
    for f in range(1,21): box('FloorBand',(12.12,.16,12.12),(0,f*3.2,0),'Frame')
    for s in (-1,1):
        for x in (-6,-3,0,3,6): box('Mullion',(.10,64,.06),(x,32,s*6.04),'Frame')
        for z in (-3,0,3): box('Mullion',(.06,64,.10),(s*6.04,32,z),'Frame')
    box('Crown',(12.5,1.2,12.5),(0,64.6,0),'Wall')
    box('PlantRoom',(6,2.7,6),(0,66.55,0),'Balcony')
    rod('Antenna',(0,67.9,0),(0,72,0),.10,.04,'Frame',6)
    box('Entrance',(4,2.8,.08),(0,1.55,6.10),'Window')
    box('Canopy',(6,.18,2.2),(0,3.1,6.1),'Balcony')
    export_model('gokdelen')

def woodhouse():
    clear('binalar',{'Wall':(.55,.31,.17),'Frame':(.80,.68,.47)})
    W=D=7
    box('Wall',(W,8.7,D),(0,4.35,0),'Wall'); facade(W,D,3,2,step=2.9)
    # Ahşap yatay kaplama derzleri ön, arka ve yanlarda kesintisiz.
    for j in range(1,25):
        y=j*.35
        for s in (-1,1):
            panel('Cladding',(7,.035),(0,y,s*3.52),'Frame')
            panel('Cladding',(7,.035),(s*3.52,y,0),'Frame','x')
    for x in (-3.5,3.5):
        for z in (-3.5,3.5): box('CornerBoard',(.13,8.7,.13),(x,4.35,z),'Frame')
    box('Cumba',(3.4,4.8,1.15),(0,5.95,3.9),'Wall')
    for y in (4.7,7.25):
        for x in (-.88,.88):
            box('CumbaFrame',(1.35,1.7,.08),(x,y,4.51),'Frame')
            box('CumbaGlass',(1.12,1.43,.035),(x,y,4.565),'Window')
    for x in (-1.45,1.45): rod('CumbaBracket',(x,2.5,3.5),(x,3.55,4.45),.075,.075,'Frame',6)
    box('Door',(1.15,2.1,.1),(0,1.05,3.57),'Roof')
    pitched(8,8.2,8.85)
    box('Chimney',(.6,1.3,.7),(-2,9.5,-1),'Wall')
    export_model('ahsap_ev')

def villa():
    clear('binalar',{'Wall':(.88,.81,.64),'Awning':(.08,.32,.27)})
    box('Wall',(10,6,9),(0,3,0),'Wall'); facade(10,9,2,3)
    box('Plinth',(10.2,.25,9.2),(0,.125,0),'Frame')
    pitched(11,10,6.1)
    box('Door',(1.3,2.35,.08),(0,1.175,4.61),'Roof')
    for x in (-1.35,1.35): rod('PorchColumn',(x,.1,5.4),(x,2.8,5.4),.13,.11,'Frame',8)
    box('PorchRoof',(3.3,.18,1.5),(0,2.85,5.05),'Roof')
    for i in range(3): box('Step',(3.2-i*.18,.12,1.4-i*.25),(0,.06+i*.12,5.4-i*.18),'Frame')
    for x in (-3.33,0,3.33):
        for s in (-1,1):
            for y in (1.7,4.7):
                for dx in (-.84,.84): box('Shutter',(.31,1.6,.10),(x+dx,y,s*4.64),'Awning')
    box('Chimney',(.8,2.3,.8),(-3,6.9,-1.5),'Wall')
    export_model('villa')

if __name__=='__main__':
    apartment('apartman_dar'); apartment('apartman_genis'); shop(); tower(); woodhouse(); villa()
    finish('binalar')
