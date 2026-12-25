"""Açılıştaki sözcük yolculuğunun harf çizimlerini üretir -> sozcuk-veri.js
Her dönemdeki yazılış, seslere göre harf harf işaretlenir; aynı ses kimliği dönemler arasında birbirine dönüşür.
Kullanım: python3 uretim/sozcuk-veri.py ESKI_TURK.woff2 ESKI_UYGUR.woff2 AMIRI.woff2 SOURCE_SERIF.woff2 [SERIF_EXT.woff2]
Gerekenler: fonttools brotli uharfbuzz skia-pathops"""
import sys,io,json
import uharfbuzz as hb, pathops
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
# yazılış: [(harf dizisi, ses kimliği)...]
W={
# alp + er: iki sözcük zamanla tek ada dönüşür
'Alper':dict(kok=[('𐰞','L'),('𐰯','P'),('\u205a','P'),('𐰼','R')],
  kar=[('ا','A'),('َ','A'),('ل','L'),('ْ','L'),('ب','P'),('ْ','P'),(' ','P'),('ا','R'),('َ','R'),('ر','R'),('ْ','R')],
  cag=[('ا','A'),('ل','L'),('پ','P'),(' ','P'),('ا','R'),('ی','R'),('ر','R')],ozb=[('a','A'),('l','L'),('p','P'),(' ','P'),('er','R')],
  eat=[('ا','A'),('َ','A'),('ل','L'),('ب','P'),(' ','P'),('ا','R'),('َ','R'),('ر','R')],osm=[('ا','A'),('ل','L'),('پ','P'),(' ','P'),('ا','R'),('ر','R')],
  tt=[('A','A'),('l','L'),('p','P'),('er','R')]),
# Orhun yazıtlarında geçmediği için Eski Uygur yazısıyla başlar: y w l t w z
'Yıldız':dict(uyg=[('\U00010F76','Y'),('\U00010F73','U'),('\U00010F81','L'),('\U00010F80','D'),('\U00010F73','V'),('\U00010F74','Z')],
  kar=[('ي','Y'),('ُ','U'),('ل','L'),('ْ','L'),('د','D'),('ُ','V'),('ز','Z'),('ْ','Z')],cag=[('ی','Y'),('و','U'),('ل','L'),('د','D'),('و','V'),('ز','Z')],
  ozb=[('y','Y'),('u','U'),('l','L'),('d','D'),('u','V'),('z','Z')],eat=[('ی','Y'),('ل','L'),('د','D'),('و','V'),('ز','Z')],
  osm=[('ی','Y'),('ل','L'),('د','D'),('ز','Z')],tt=[('Y','Y'),('ı','U'),('l','L'),('d','D'),('ı','V'),('z','Z')]),
'dil':dict(kok=[('𐱅','D'),('𐰃','I'),('𐰠','L')],kar=[('ت','D'),('ِ','I'),('ل','L'),('ْ','L')],cag=[('ت','D'),('ی','I'),('ل','L')],
  ozb=[('t','D'),('i','I'),('l','L')],eat=[('د','D'),('ِ','I'),('ل','L')],osm=[('د','D'),('ل','L')],tt=[('d','D'),('i','I'),('l','L')])}
def yukle(p,**ax):
    f=TTFont(p);f.flavor=None
    if ax:f=instantiateVariableFont(f,ax)
    b=io.BytesIO();f.save(b);f=TTFont(io.BytesIO(b.getvalue()));return dict(tt=f,gs=f.getGlyphSet(),cm=f.getBestCmap(),hb=hb.Font(hb.Face(b.getvalue())),upm=f['head'].unitsPerEm)
GOK,UYG,ARAP=(yukle(p) for p in sys.argv[1:4]);LAT=[yukle(p,wght=600) for p in sys.argv[4:]]
class Duz(BasePen):
    """eğrileri kısa doğru parçalarına böler"""
    def __init__(s,gs,dx,dy,k):super().__init__(gs);s.o=[];s.d=(dx,dy,k)
    def P(s,p):return ((p[0]+s.d[0])*s.d[2],-(p[1]+s.d[1])*s.d[2])
    def _moveTo(s,p):s.o.append([s.P(p)])
    def _lineTo(s,p):s.o[-1].append(s.P(p))
    def _curveToOne(s,a,b,c):
        p0=s._getCurrentPoint()
        L=sum(((q[0]-r[0])**2+(q[1]-r[1])**2)**.5 for q,r in ((p0,a),(a,b),(b,c)))*s.d[2];n=max(3,min(14,int(L/9)))
        for i in range(1,n+1):
            t=i/n;u=1-t;s.o[-1].append(s.P(tuple(u**3*p0[j]+3*u*u*t*a[j]+3*u*t*t*b[j]+t**3*c[j] for j in (0,1))))
    def _closePath(s):pass
    def _endPath(s):pass
alan=lambda c:sum(c[i-1][0]*c[i][1]-c[i][0]*c[i-1][1] for i in range(len(c)))/2
def ciz(tok,don):
    txt=''.join(t for t,_ in tok);kim=[k for t,k in tok for _ in t]
    F=GOK if don=='kok' else UYG if don=='uyg' else LAT[0] if don in('ozb','tt') else ARAP
    if F is LAT[0]:F=next(f for f in LAT if all(ord(c) in f['cm'] for c in txt))
    b=hb.Buffer();b.add_str(txt);b.guess_segment_properties();b.direction,b.script=('rtl','Ougr') if don=='uyg' else (b.direction,b.script);b.cluster_level=hb.BufferClusterLevel.CHARACTERS
    hb.shape(F['hb'],b,{'kern':True,'liga':False,'dlig':False,'calt':F is not ARAP,'clig':False})
    x=0;L=[]
    for g,p in zip(b.glyph_infos,b.glyph_positions):
        L.append((kim[g.cluster],F['tt'].getGlyphName(g.codepoint),x+p.x_offset,p.y_offset));x+=p.x_advance
    em={'kok':330,'ozb':330,'tt':330}.get(don,330)*(1.12 if F is ARAP else 1);k=em/F['upm'];S={}
    for id_,gn,dx,dy in L:
        path=pathops.Path();F['gs'][gn].draw(path.getPen(glyphSet=F['gs']));path.simplify(fix_winding=True,keep_starting_points=False)
        pen=Duz(None,dx,dy,k);path.draw(pen)
        for c in pen.o:
            if len(c)>1 and abs(c[0][0]-c[-1][0])+abs(c[0][1]-c[-1][1])<.01:c.pop()
            if len(c)>2 and abs(alan(c))>1:S.setdefault(id_,[]).append(c)
    P=[p for v in S.values() for c in v for p in c];X=[p[0] for p in P];Y=[p[1] for p in P];w,h=max(X)-min(X),max(Y)-min(Y)
    q=min(1,900/w,400/h);cx,cy=(max(X)+min(X))/2,(max(Y)+min(Y))/2
    # dış çizgiler artı, delikler eksi yönlü olsun
    for v in S.values():
        yon=1 if alan(max(v,key=lambda c:abs(alan(c))))>0 else -1
        for i,c in enumerate(v):
            c=[(round((a-cx)*q,1),round((b_-cy)*q,1)) for a,b_ in c];v[i]=c if yon>0 else c[::-1]
    print(don,txt,list(S),[g for _,g,_,_ in L],round(w),round(h),file=sys.stderr)
    return {i:[[n for p in c for n in p] for c in v] for i,v in S.items()}
D={w:{d:ciz(t,d) for d,t in v.items()} for w,v in W.items()}
s=json.dumps(D,ensure_ascii=False,separators=(',',':')).replace('.0,',',').replace('.0]',']')
open('sozcuk-veri.js','w',encoding='utf-8').write('/* uretim/sozcuk-veri.py ile üretilir. Çizimler: Noto Sans Old Turkic, Noto Serif Old Uyghur, Amiri, Source Serif (OFL) */\nconst SOZ_VERI='+s+'\n')
print(len(s)//1024,'KB',file=sys.stderr)
