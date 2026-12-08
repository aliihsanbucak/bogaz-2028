# K1 taşıtlar — metre; glTF Y-yukarı, +Z ileri. Tekerlek geometrisi yok.
# Şasi pivotu (0,0,0). Karayolu taşıtlarında Wheel_FL/FR/RL/RR = tekerlek merkezi.
# Rotorlar: MainRotor yerel Y; TailRotor yerel X etrafında döner (glTF).
# Door_* ve Ramp: yerel X menteşe ekseni (glTF); kapılar dışa katlanabilir.
# Boylar: otobüs 12, dolmuş 5.4, taksi 4.5, uçak 30, vapur 40, feribot 32 m.
import sys, math
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from k1_ortak import *

def road(kind):
    bus=kind=='otobus'; taxi=kind=='taksi'
    W,L,H=(2.5,12,3.2) if bus else ((1.85,4.5,1.5) if taxi else (2.0,5.4,2.45))
    clear('tasitlar',{'Paint':(1,.63,.025) if taxi else ((.035,.40,.39) if bus else (.15,.43,.69))})
    front=L/2; rear=-front; wb=4.1 if bus else (1.42 if taxi else 1.7)
    ride=.42 if taxi else .54
    # Şasi, pahlanmış kaporta ve kavisli camlı kabin.
    if taxi:
        prism('Body',[(rear,.3),(front,.3),(front,.72),(front-.5,.85),(-1.65,.85),(rear,.7)],W,'Paint')
        prism('Cabin',[(-1.3,.85),(1.15,.85),(.52,1.47),(-.74,1.47)],W*.86,'Glass')
        box('Roof',(1.35,.065,1.27),(0,1.49,-.12),'Paint',.02)
        for s in (-1,1):
            box('Pillar',(.06,.52,.075),(s*.79,1.14,-.25),'Paint')
            box('Sill',(.035,.07,2.3),(s*.936,.91,-.1),'Chrome')
            box('Mirror',(.20,.12,.24),(s*1.0,1.04,.7),'Paint',.025)
            for z in (-.8,.57): box('Handle',(.025,.04,.18),(s*.935,.86,z),'Chrome')
        sign=box('TaxiSign',(.58,.19,.28),(0,1.64,-.08),'Light',.03)
        pivot(sign,(0,1.64,-.08))
        # Siyah damalı kuşak, yazı/doku gerektirmez.
        for s in (-1,1):
            for i in range(8): box('Checker',(.018,.09,.16),(s*.93,.71,-.75+i*.21),'Trim')
        special=('TaxiSign',)
    else:
        box('Body',(W,H-.75,L),(0,(H+.75)/2,0),'Paint',.11)
        box('LowerSill',(W+.025,.2,L-.15),(0,.67,0),'Trim',.04)
        box('Roof',(W*.96,.13,L-.2),(0,H+.025,0),'Paint',.055)
        panel('Windscreen',(W*.87,1.12 if bus else .85),(0,H-.72,front+.007),'Glass')
        panel('RearWindow',(W*.85,.88),(0,H-.72,rear-.007),'Glass')
        n=10 if bus else 4; pane=(L-.85)/n
        for s in (-1,1):
            for i in range(n):
                z=rear+.43+(i+.5)*pane
                if bus and s==1 and (z>3.9 or -1.8<z<-.1): continue
                panel('SideWindow',(pane-.10,1.02 if bus else .72),(s*(W/2+.006),H-.7,z),'Glass','x')
            box('MirrorArm',(.25,.06,.07),(s*(W/2+.10),H-.7,front-.2),'Metal')
            box('Mirror',(.15,.28,.18),(s*(W/2+.22),H-.7,front-.15),'Trim',.025)
            box('Stripe',(.018,.09,L-.3),(s*(W/2+.013),1.58 if bus else 1.15,0),'Chrome')
        doors=[]
        for i,z in enumerate([4.65,-.9] if bus else [1.0]):
            before=set(bpy.data.objects)
            box('DoorFrame',(.055,2.22 if bus else 1.8,1.10),(W/2+.03,1.75 if bus else 1.5,z),'Trim')
            for dz in (-.26,.26):
                box('DoorGlass',(.065,1.14 if bus else .9,.45),(W/2+.04,2.17 if bus else 1.8,z+dz),'Glass')
                box('DoorPanel',(.065,.83 if bus else .65,.45),(W/2+.04,1.13 if bus else 1.0,z+dz),'Paint')
            doors.append(join('Door_'+str(i+1),[o for o in bpy.data.objects if o not in before],(W/2,2.86 if bus else 2.4,z)))
        special=tuple(o.name for o in doors)
        if bus:
            box('Destination',(.95,.25,.04),(0,H-.08,front+.03),'Trim')
            for i in range(6): box('DisplayPixel',(.08,.07,.008),(-.29+i*.115,H-.08,front+.055),'Light')
            box('AirConditioner',(1.35,.20,2.3),(0,H+.15,-1.6),'Metal',.07)
        else: box('RouteSign',(.70,.18,.05),(0,H-.07,front+.03),'Light',.02)
    for z,ma in [(front,'Light'),(rear,'RearLight')]:
        for s in (-1,1): box('Lamp',(.30,.16,.06),(s*W*.35,.84,z),'%s'%ma,.02)
        box('Bumper',(W*.96,.16,.15),(0,.49,z),'Trim',.03)
        box('Plate',(.43,.11,.02),(0,.64,z+(.085 if z>0 else -.085)),'Chrome')
    box('Grille',(W*.35,.18,.035),(0,.87,front+.03),'Metal')
    # Kivágott kerékjáratok. Csak kaportán; a marker Empty marad.
    body=bpy.data.objects.get('Body')
    if body:
        for s in (-1,1):
            for z in (wb,-wb):
                cutter=rod('Cut',(s*(W/2-.32),ride,z),(s*(W/2+.4),ride,z),.49 if bus else .39,.49 if bus else .39,'Trim',12)
                mod=body.modifiers.new('WheelArch','BOOLEAN'); mod.object=cutter
                available={p.identifier for p in mod.bl_rna.properties['operation'].enum_items}
                mod.operation=next(x for x in available if x=='DIFFERENCE')
                bpy.context.view_layer.objects.active=body
                bpy.ops.object.modifier_apply(modifier=mod.name)
                bpy.data.objects.remove(cutter,do_unlink=True)
    wheels(W*.96,wb,-wb,ride)
    export_model(kind,special)

def helicopter():
    clear('tasitlar',{'Paint':(.86,.12,.06)})
    ellipsoid('Fuselage',(0,1.55,.6),(1.05,.91,2.0),'Paint',12,7)
    ellipsoid('Cockpit',(0,1.75,1.75),(.89,.65,1.02),'Glass',10,5)
    box('CockpitBar',(.075,1.02,.08),(0,1.8,2.6),'Paint',.02)
    rod('TailBoom',(0,1.55,-.7),(0,2.3,-5),.43,.12,'Paint',10)
    fin=prism('TailFin',[(-5.1,1.9),(-5.55,3.4),(-4.85,3.6),(-4.4,2.2)],.1,'Paint')
    box('Stabilizer',(2.4,.07,.5),(0,2.23,-4.2),'Metal',.02)
    for s in (-1,1):
        rod('Skid',(s*.95,.23,-1.8),(s*.95,.23,2.15),.07,.07,'Metal')
        for z in (-.7,1): rod('SkidStrut',(s*.65,1,z),(s*.95,.27,z),.045,.045,'Chrome',6)
        box('DoorSeam',(.025,.78,.045),(s*.99,1.55,.05),'Trim')
        box('DoorHandle',(.03,.04,.23),(s*1.02,1.6,.35),'Chrome')
    rod('Mast',(0,2.15,.2),(0,3.05,.2),.11,.11,'Metal')
    before=set(bpy.data.objects)
    for angle in (0,math.pi/2):
        blade=box('Blade',(9.6,.055,.23),(0,3.12,.2),'Trim',.02)
        pivot(blade,(0,3.12,.2)); blade.rotation_euler.z=angle
    ellipsoid('Hub',(0,3.12,.2),(.23,.13,.23),'Metal',8,4)
    main=join('MainRotor',[o for o in bpy.data.objects if o not in before],(0,3.12,.2))
    before=set(bpy.data.objects)
    for size in [(.07,1.65,.13),(.07,.13,1.65)]: box('TailBlade',size,(.22,2.55,-4.98),'Trim',.02)
    join('TailRotor',[o for o in bpy.data.objects if o not in before],(.22,2.55,-4.98))
    export_model('helikopter',('MainRotor','TailRotor'))

def airplane():
    clear('tasitlar')
    # Dairesel boyuna kesit; uzunluk tam 30 m.
    stations=[(-15,.08,2.7),(-12,.9,2.3),(-8,1.45,2.1),(7,1.45,2.1),(11,1.25,2.1),(13.5,.65,2.05),(15,.04,1.95)]
    vs=[]; seg=12
    for z,r,y in stations:
        for i in range(seg): vs.append((r*math.cos(i*math.tau/seg),y+r*math.sin(i*math.tau/seg),z))
    fs=[tuple(range(seg-1,-1,-1)),tuple(range((len(stations)-1)*seg,len(stations)*seg))]
    for j in range(len(stations)-1):
        for i in range(seg): fs.append((j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i))
    mesh('Fuselage',vs,fs,'Paint',True)
    for s in (-1,1):
        # Kanatlar: geriye süpürülmüş, kalınlığı olan prizma.
        wing=[(s*1.0,1.8,3.3),(s*12.8,2,-2.6),(s*12.8,2,-3.7),(s*1.0,1.8,-1.8)]
        vs=wing+[(x,y-.14,z) for x,y,z in wing]
        mesh('Wing',vs,[(0,1,2,3),(7,6,5,4),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],'Metal')
        mesh('Winglet',[(s*12.8,2,-2.6),(s*12.8,3.05,-3.1),(s*12.8,3.05,-3.7),(s*12.8,2,-3.7)],[(0,1,2,3)],'Paint')
        rod('Engine',(s*4.1,1.05,-.2),(s*4.1,1.05,2.1),.67,.63,'Paint',12)
        rod('Intake',(s*4.1,1.05,2.11),(s*4.1,1.05,2.14),.49,.49,'Trim',12)
        box('Pylon',(.2,.7,.8),(s*4.1,1.63,.6),'Metal')
        mesh('TailWing',[(s*.8,2.8,-10),(s*4.9,3,-12.5),(s*4.9,3,-13.4),(s*.8,2.8,-12.8)],[(0,1,2,3)],'Metal')
        for i in range(23): panel('Window',(.26,.22),(s*1.441,2.55,-7.8+i*.75),'Glass','x')
        for z in (-8.6,10): box('Exit',(.025,.7,.42),(s*1.40,2.05,z),'Chrome',.04)
        box('Livery',(.025,.13,17),(s*1.45,1.68,.6),'Metal')
    prism('VerticalTail',[(-14.1,2.4),(-13.8,7.3),(-12,7.3),(-9.1,2.8)],.17,'Paint')
    for s in (-1,1): ellipsoid('Cockpit',(s*.55,2.6,12.7),(.52,.33,.64),'Glass',8,4)
    export_model('ucak')

def boat(kind):
    ferry=kind=='feribot'; clear('tasitlar')
    L=32 if ferry else 40; W=11 if ferry else 8.8; f=L/2; r=-f
    hull('Hull',[(r,.7,.1,1.8),(r+3,W*.46,0,2),(f-5,W*.5,0,2),(f,1.1,.6,2.35)],'Paint')
    hull('Waterline',[(r,.71,.13,.45),(r+3,W*.465,.08,.5),(f-5,W*.505,.08,.5),(f,1.12,.61,.9)],'Metal')
    box('Deck',(W*.9,.12,L-4),(0,2.08,-.3),'Deck',.06)
    if ferry:
        # Açık araç güvertesi ve yan destekler, kapalı yolcu salonu üstte.
        for s in (-1,1):
            for z in (-10,-5,0,5,10): box('Column',(.28,2.4,.28),(s*4.45,3.2,z),'Paint')
            box('SideBeam',(.42,.45,26),(s*4.45,4.5,0),'Paint')
        box('PassengerDeck',(9.7,.22,22),(0,4.72,-1),'Paint',.08)
        box('Salon',(8.5,1.75,17),(0,5.7,-1.8),'Paint',.12)
        box('Roof',(9.1,.18,18),(0,6.68,-1.8),'Paint',.08)
        for x in (-3,-1,1,3): box('Lane',(.08,.012,25),(x,2.15,0),'Light')
        ramp=box('Ramp',(7.2,.22,4.3),(0,2.15,f-1),'Metal',.035)
        # Ramp geriye uzanan yerel -Z: X etrafında kaldırılır; menteşe (0,2.15,12.85).
        pivot(ramp,(0,2.15,f-3.15))
        special=('Ramp',)
    else:
        box('LowerSalon',(6.7,2.1,27),(0,3.18,-.5),'Paint',.14)
        box('Promenade',(8.0,.17,30),(0,4.3,-.5),'Paint',.07)
        box('UpperSalon',(6.0,1.95,23),(0,5.34,-1.0),'Paint',.12)
        box('UpperRoof',(7,.19,26),(0,6.4,-1),'Paint',.07)
        for s in (-1,1):
            for z in range(-14,14,3): box('Pillar',(.11,1.95,.11),(s*3.75,3.25,z),'Paint')
        special=()
    for y,side,span,mid in ([(3.2,3.37,25,-.5),(5.3,3.02,21,-1)] if not ferry else [(5.7,4.27,15,-1.8)]):
        for s in (-1,1):
            for i in range(int(span/1.6)):
                panel('SalonWindow',(1.14,1.1),(s*side,y,mid-span/2+.8+i*1.6),'Glass','x')
    bridgeY=7.55 if ferry else 7.25; bridgeZ=7 if ferry else 9.0
    box('Bridge',(5.8,1.6,3.7),(0,bridgeY,bridgeZ),'Paint',.10)
    box('BridgeFront',(5.3,.75,.05),(0,bridgeY+.15,bridgeZ+1.87),'Glass',.03)
    for s in (-1,1): box('BridgeSide',(.05,.75,2.9),(s*2.91,bridgeY+.15,bridgeZ),'Glass',.03)
    box('BridgeRoof',(6.3,.17,4.2),(0,bridgeY+.9,bridgeZ),'Paint',.04)
    stackY=7.7 if ferry else 7.4
    box('Funnel',(1.6,2.4,2),(0,stackY,-4),'Light',.12)
    box('FunnelCap',(1.8,.35,2.15),(0,stackY+1.12,-4),'Trim',.05)
    for z in (-7,-2):
        for s in (-1,1): ellipsoid('Lifeboat',(s*(4.25 if ferry else 3.45),6.9 if ferry else 6.65,z),(.5,.35,1.45),'Light',8,4)
    # İnce korkuluklar: poligon bütçesi için direkler seyrek.
    railY=2.85
    for s in (-1,1):
        x=s*(W*.45)
        box('Rail',(.06,.06,L-7),(x,railY,-.5),'Chrome')
        for z in range(int(r+4),int(f-4),6): box('RailPost',(.05,.72,.05),(x,railY-.35,z),'Chrome')
    rod('Mast',(0,bridgeY+.9,bridgeZ),(0,bridgeY+3.5,bridgeZ),.07,.045,'Metal',6)
    box('Radar',(2,.12,.14),(0,bridgeY+3.1,bridgeZ),'Chrome',.025)
    export_model(kind,special)

if __name__=='__main__':
    for kind in ('otobus','minibus','taksi'): road(kind)
    helicopter(); airplane(); boat('vapur'); boat('feribot')
    finish('tasitlar')
