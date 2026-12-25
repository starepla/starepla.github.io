"""Adını Yaz aracının harf çizimlerini üretir -> adini-yaz/harf-veri.js
Kullanım: python3 uretim/harf-veri.py ESKI_TURK.woff2 ESKI_UYGUR.woff2 SERIF.woff2 SERIF_EXT.woff2
Ölçü: 1000 birimlik kare, y aşağı doğru. Dış çizgi artı, delik eksi yönlüdür."""
import sys,io,json
import uharfbuzz as hb,pathops
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
def yukle(p,**ax):
    f=TTFont(p);f.flavor=None
    if ax:f=instantiateVariableFont(f,ax)
    b=io.BytesIO();f.save(b);f=TTFont(io.BytesIO(b.getvalue()));return dict(tt=f,gs=f.getGlyphSet(),cm=f.getBestCmap(),hb=hb.Font(hb.Face(b.getvalue())),k=1000/f['head'].unitsPerEm)
class Duz(BasePen):
    def __init__(s,gs,k):super().__init__(gs);s.o=[];s.k=k
    def P(s,p):return (p[0]*s.k,-p[1]*s.k)
    def _moveTo(s,p):s.o.append([s.P(p)])
    def _lineTo(s,p):s.o[-1].append(s.P(p))
    def _curveToOne(s,a,b,c):
        p0=s._getCurrentPoint();L=sum(((q[0]-r[0])**2+(q[1]-r[1])**2)**.5 for q,r in ((p0,a),(a,b),(b,c)))*s.k;n=max(3,min(10,int(L/32)))
        for i in range(1,n+1):
            t=i/n;u=1-t;s.o[-1].append(s.P(tuple(u**3*p0[j]+3*u*u*t*a[j]+3*u*t*t*b[j]+t**3*c[j] for j in (0,1))))
    def _closePath(s):pass
    def _endPath(s):pass
alan=lambda c:sum(c[i-1][0]*c[i][1]-c[i][0]*c[i-1][1] for i in range(len(c)))/2
def cizgi(F,gn):
    path=pathops.Path();F['gs'][gn].draw(path.getPen(glyphSet=F['gs']));path.simplify(fix_winding=True,keep_starting_points=False);p=Duz(None,F['k']);path.draw(p);R=[]
    for c in p.o:
        if len(c)>1 and abs(c[0][0]-c[-1][0])+abs(c[0][1]-c[-1][1])<.01:c.pop()
        if len(c)>2 and abs(alan(c))>8:R.append(c)
    if R and alan(max(R,key=lambda c:abs(alan(c))))<0:R=[c[::-1] for c in R]
    return [[round(n) for q in c for n in q] for c in R]
def kayit(F,gn):return [round(F['tt']['hmtx'][gn][0]*F['k']),cizgi(F,gn)]
def sek(F,t,yon=None,yazi=None,**o):
    b=hb.Buffer();b.add_str(t);b.guess_segment_properties()
    if yon:b.direction,b.script=yon,yazi
    b.cluster_level=hb.BufferClusterLevel.CHARACTERS;hb.shape(F['hb'],b,{'liga':False,'clig':False,'dlig':False,**o})
    return [(i.cluster,F['tt'].getGlyphName(i.codepoint),p.x_advance*F['k'],p.x_offset,p.y_offset) for i,p in zip(b.glyph_infos,b.glyph_positions)]
KOK,UYG=yukle(sys.argv[1]),yukle(sys.argv[2]);LAT=[yukle(p,wght=600) for p in sys.argv[3:]]
D={'lat':{},'kern':{},'kok':{},'uyg':{},'ayri':[]}
L="abcçdefgğhıijklmnoöpqrsştuüvwxyzâîûABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZÂÎÛ"
yeri={c:next(F for F in LAT if ord(c) in F['cm']) for c in L}
for c in L:D['lat'][c]=kayit(yeri[c],yeri[c]['cm'][ord(c)])
for a in L:
    for b in L:
        if yeri[a] is yeri[b] and not (a.islower() and b.isupper()):
            r=sek(yeri[a],a+b);k=round(r[0][2]-D['lat'][a][0])
            if len(r)==2 and abs(k)>=14:D['kern'][a+b]=k
for x in [*range(0x10c00,0x10c49),0x205a]:D['kok'][chr(x)]=kayit(KOK,KOK['cm'][x])
H=[chr(x) for x in range(0x10f70,0x10f82)];kap=dict(rlig=False)
def bic(t):return {c:(g,dx,dy) for c,g,_,dx,dy in sek(UYG,t,'rtl','Ougr',**kap)}
son=lambda g:g.split('.')[1] if '.' in g else 'isol'
for h in H:
    D['uyg'][h]={}
    M=H[9]
    for ad,t,i in (('isol',h,0),('init',h+M,0),('medi',M+h+M,1),('fina',M+h,1)):
        g=bic(t)[i][0];D['uyg'][h][ad]=kayit(UYG,g)
    if son(bic(h+M)[0][0]) =='isol':D['ayri'].append(h)
# beklenen biçimle uyuşmayan komşuluklar
from collections import Counter
fark=Counter();kay=0
for a in H:
    for b in H:
        for c in H:
            r=bic(a+b+c)
            for i,(g,dx,dy) in r.items():
                h=(a,b,c)[i];on=i>0 and (a,b,c)[i-1] not in D['ayri'];ar=i<2 and h not in D['ayri']
                bek='medi' if on and ar else 'fina' if on else 'init' if ar else 'isol'
                bg=UYG['tt'].getBestCmap()[ord(h)]
                if son(g)!=bek or dx or dy:fark[((a,b,c)[i-1] if i else '-',h,bek,g,dx,dy)]+=1
print('ayrı',[hex(ord(x)) for x in D['ayri']]);print(len(fark),[(k[0]!='-' and hex(ord(k[0])),hex(ord(k[1])),*k[2:],n) for k,n in fark.most_common(24)])
s=json.dumps(D,ensure_ascii=False,separators=(',',':'))
open('adini-yaz/harf-veri.js','w',encoding='utf-8').write('/* uretim/harf-veri.py ile üretilir. Çizimler: Noto Sans Old Turkic, Noto Serif Old Uyghur, Source Serif (OFL) */\nconst HARF_VERI='+s+'\n');print(len(s.encode())//1024,'KB',len(D['kern']))

# Ses Değişimi Motoru için çeviri yazı harfleri; yazı tipinde bulunmayan uzun ünlüler harf ile çizgiden kurulur
import unicodedata
X={}
for c in "abcçdefgğhıijklmnoöpqrsştuüvwxyzəŋśźăĕāēīōūȫǖȳǟäéʻ":
    F=next((F for F in LAT if ord(c) in F['cm']),None)
    if F:X[c]=kayit(F,F['cm'][ord(c)]);continue
    t={'ȳ':'ı'}.get(c) or unicodedata.normalize('NFD',c)[0:-1] and unicodedata.normalize('NFC',unicodedata.normalize('NFD',c)[:-1])
    g=next(F for F in LAT if ord(t) in F['cm']);k=kayit(g,g['cm'][ord(t)]);ust=min(v for q in k[1] for v in q[1::2]);w=k[0]
    X[c]=[w,k[1]+[[round(w*.2),ust-110,round(w*.8),ust-110,round(w*.8),ust-52,round(w*.2),ust-52]]];print('kuruldu',c,t)
s=json.dumps(X,ensure_ascii=False,separators=(',',':'))
open('ses-degisimi/harf-veri.js','w',encoding='utf-8').write('/* uretim/harf-veri.py ile üretilir. Çizimler: Source Serif (OFL) */\nconst LATIN_VERI='+s+'\n');print(len(s)//1024,'KB')
