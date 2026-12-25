"""Ses Değişimi Motoru'nun haritasını üretir -> ses-degisimi/harita.js
Kullanım: python3 uretim/harita.py land-50m.json   (world-atlas; Natural Earth, kamu malı)
Kutupsal eşit alanlı izdüşüm, merkez 78 D 52 K"""
import json,math,sys
T=json.load(open(sys.argv[1]));sx,sy=T['transform']['scale'];tx,ty=T['transform']['translate'];ARC=[]
for a in T['arcs']:
    x=y=0;o=[]
    for dx,dy in a:x+=dx;y+=dy;o.append((x*sx+tx,y*sy+ty))
    ARC.append(o)
def halka(h):
    o=[]
    for i in h:
        a=ARC[i] if i>=0 else ARC[~i][::-1];o+=a[1:] if o else a
    return o
L0,F0=math.radians(78),math.radians(52);W,H=1200,600;R=900
def iz(lon,lat):
    l,f=math.radians(lon)-L0,math.radians(lat);c=math.sin(F0)*math.sin(f)+math.cos(F0)*math.cos(f)*math.cos(l)
    if c<-.2:return None
    k=math.sqrt(2/(1+c));return W/2+R*k*math.cos(f)*math.sin(l),H/2+35-R*k*(math.cos(F0)*math.sin(f)-math.sin(F0)*math.cos(f)*math.cos(l))
def kirp(P):
    M=40
    for ic,kes in ((lambda p:p[0]>=-M,lambda a,b:(-M,a[1]+(b[1]-a[1])*(-M-a[0])/(b[0]-a[0]))),(lambda p:p[0]<=W+M,lambda a,b:(W+M,a[1]+(b[1]-a[1])*(W+M-a[0])/(b[0]-a[0]))),(lambda p:p[1]>=-M,lambda a,b:(a[0]+(b[0]-a[0])*(-M-a[1])/(b[1]-a[1]),-M)),(lambda p:p[1]<=H+M,lambda a,b:(a[0]+(b[0]-a[0])*(H+M-a[1])/(b[1]-a[1]),H+M))):
        o=[]
        for i in range(len(P)):
            a,b=P[i-1],P[i]
            if ic(b):
                if not ic(a):o.append(kes(a,b))
                o.append(b)
            elif ic(a):o.append(kes(a,b))
        P=o
        if not P:return P
    return P
def sade(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];d=math.hypot(b[0]-a[0],b[1]-a[1]);m=0;j=0
    for i in range(1,len(P)-1):
        p=P[i];q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/d if d>1e-6 else math.hypot(p[0]-a[0],p[1]-a[1])
        if q>m:m=q;j=i
    return sade(P[:j+1],e)[:-1]+sade(P[j:],e) if m>e else [a,b]
sys.setrecursionlimit(9000);D='';n=0
for g in T['objects']['land']['geometries']:
    for pol in (g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]):
        for h in pol:
            P=halka(h);Q=[]
            for i in range(len(P)):
                a,b=P[i-1],P[i];m=max(1,int(max(abs(b[0]-a[0]),abs(b[1]-a[1]))/3))
                if m>60:m=1
                for t in range(1,m+1):
                    q=iz(a[0]+(b[0]-a[0])*t/m,a[1]+(b[1]-a[1])*t/m)
                    if q:Q.append(q)
            Q=kirp(Q) if len(Q)>2 else []
            if len(Q)<3:continue
            A=abs(sum(Q[i-1][0]*Q[i][1]-Q[i][0]*Q[i-1][1] for i in range(len(Q)))/2)
            if A<14:continue
            k=len(Q)//2;S=sade(Q[:k+1],.55)[:-1]+sade(Q[k:],.55)
            D+='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in S)+'Z';n+=1
Y={'tr':(33,39.3),'az':(48.3,40.4),'tk':(58.8,38.8),'uz':(65,41),'ug':(82.5,42),'kk':(68,48.3),'ky':(74.8,41.8),'tt':(50.5,55.6),'ba':(57,53.6),'krc':(42.8,43.6),'alt':(86.3,50.9),'kjh':(90.3,53.6),'tyv':(95,51.5),'sah':(125,63.5),'chv':(46.8,55.6),'merkez':(102.8,47.4)}
s='/* uretim/harita.py ile üretilir. Kıyılar: Natural Earth (kamu malı) */\nconst HARITA='+json.dumps({'d':D.replace('.0',''),'yer':{k:[round(v) for v in iz(*p)] for k,p in Y.items()}},separators=(',',':'))+'\n'
open('ses-degisimi/harita.js','w').write(s);print(n,len(s)//1024,'KB',s[-420:])
