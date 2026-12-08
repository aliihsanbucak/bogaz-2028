# K1 bitkiler. Metre; gövde/taban pivotu (0,0,0); glTF Y yukarı.
# Yaklaşık boylar: çınar 11.5, çam 12, servi 11, palmiye 9.7, çalı 1.5 m.
import sys, math
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from k1_ortak import *

def plane_tree():
    clear('agaclar',{'Leaf':(.21,.43,.12),'Bark':(.42,.32,.20)})
    rod('Trunk',(0,0,0),(.18,6.8,0),.45,.17,'Bark',9)
    for i in range(5):
        a=i*math.tau/5; end=(math.cos(a)*2.8,6.5+(i%2)*1.4,math.sin(a)*2.8)
        rod('Branch',(.1,3.8,0),end,.20,.065,'Bark',6)
        ellipsoid('Crown',end,(2.45,2.35,2.25),'Leaf',9,5)
    ellipsoid('Crown',(.1,8.9,0),(2.8,2.6,2.6),'Leaf',10,5)
    for i in range(4):
        a=i*math.tau/4; rod('Root',(math.cos(a)*.85,.03,math.sin(a)*.85),(0,.7,0),.09,.2,'Bark',5)
    export_model('cinar')

def pine():
    clear('agaclar',{'Leaf':(.075,.27,.14)})
    rod('Trunk',(0,0,0),(0,10,0),.32,.06,'Bark',8)
    for y,r,h in [(2.0,3.25,4.2),(4.4,2.7,4),(6.8,2.1,3.5),(8.8,1.35,3.2)]:
        # İki konik kesit: uçları dışarı sarkan katmanlı iğne yaprak silueti.
        rod('NeedleSkirt',(0,y,0),(0,y+.35,0),r*.78,r,'Leaf',11)
        rod('NeedleTier',(0,y+.35,0),(0,y+h,0),r,.025,'Leaf',11)
    export_model('cam')

def cypress():
    clear('agaclar',{'Leaf':(.07,.23,.11)})
    rod('Trunk',(0,0,0),(0,7.7,0),.22,.06,'Bark',8)
    ellipsoid('Crown',(0,5.6,0),(1.05,4.3,1.05),'Leaf',10,9)
    rod('Tip',(0,8.1,0),(0,11,0),.72,.01,'Leaf',10)
    export_model('servi')

def palm():
    clear('agaclar',{'Leaf':(.16,.43,.12),'Bark':(.43,.29,.14)})
    for j in range(10):
        y=j*.85; x=.18*math.sin(j*.18)
        rod('TrunkRing',(x,y,0),(x+.025,y+.86,0),.23-j*.009,.21-j*.009,'Bark',8)
    top=(.2,8.6,0)
    ellipsoid('CrownHeart',top,(.42,.48,.42),'Leaf',8,4)
    for i in range(9):
        a=i*math.tau/9; dx,dz=math.cos(a),math.sin(a)
        # Her palmiye yaprağı 5 noktalı kıvrımlı şerit ve sivri yaprakçıklar.
        path=[(0,8.65,.03),(.9,9.6,.30),(2,9.65,.44),(3.05,9.0,.32),(3.7,7.75,0)]
        vs=[]
        for r,y,w in path:
            vs.extend([(.2+dx*r-dz*w,y,dz*r+dx*w),(.2+dx*r,y+.08,dz*r),(.2+dx*r+dz*w,y,dz*r-dx*w)])
        faces=[]
        for j in range(4): faces.extend([(j*3,j*3+1,(j+1)*3+1,(j+1)*3),(j*3+1,j*3+2,(j+1)*3+2,(j+1)*3+1)])
        leaf=mesh('Frond',vs,faces,'Leaf')
        # İki yüzlü malzeme GLB'de backface culling kapalıdır.
        for r,y,w in path[1:4]:
            for s in (-1,1):
                p=(.2+dx*r,y+.02,dz*r)
                mesh('Leaflet',[p,(p[0]-dz*s*.75+dx*.15,y-.2,p[2]+dx*s*.75+dz*.15),(p[0]+dx*.5,y-.10,p[2]+dz*.5)],[(0,1,2)],'Leaf')
    export_model('palmiye')

def shrub():
    clear('agaclar',{'Leaf':(.24,.43,.095)})
    for i in range(5):
        a=i*math.tau/5; x,z=math.cos(a)*.53,math.sin(a)*.53
        rod('Twig',(0,0,0),(x,.65,z),.035,.012,'Bark',5)
        ellipsoid('Bush',(x,.65,z),(.62,.65,.62),'Leaf',8,5)
    ellipsoid('Bush',(0,.82,0),(.65,.65,.65),'Leaf',8,5)
    export_model('cali')

if __name__=='__main__':
    plane_tree(); pine(); cypress(); palm(); shrub(); finish('agaclar')
