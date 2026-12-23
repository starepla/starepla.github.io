"""Açılıştaki sözcük yolculuğunun harf çizimlerini üretir -> sozcuk-veri.js
Her dönemdeki yazılış, seslere göre harf harf işaretlenir; aynı ses kimliği dönemler arasında birbirine dönüşür.
Kullanım: python3 uretim/sozcuk-veri.py ESKI_TURK.woff2 AMIRI.woff2 SOURCE_SERIF.woff2 [SERIF_EXT.woff2]
Gerekenler: fonttools brotli uharfbuzz skia-pathops"""
import sys,io,json
import uharfbuzz as hb, pathops
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.basePen import BasePen
# yazılış: [(harf dizisi, ses kimliği)...]
W={
'ayak':dict(kok=[('𐰑','D'),('𐰴','K')],kar=[('ا','A'),('َ','A'),('ذ','D'),('َ','B'),('ق','K'),('ْ','K')],cag=[('ا','A'),('ی','D'),('ا','B'),('غ','K')],ozb=[('o','A'),('y','D'),('o','B'),('q','K')],
  eat=[('ا','A'),('ی','D'),('ا','B'),('ق','K')],osm=[('آ','A'),('ی','D'),('ا','B'),('ق','K')],tt=[('a','A'),('y','D'),('a','B'),('k','K')]),
'su':dict(kok=[('𐰽','S'),('𐰆','U'),('𐰉','B')],kar=[('س','S'),('ُ','U'),('ڤ','B'),('ْ','B')],cag=[('س','S'),('و','U')],ozb=[('s','S'),('u','U'),('v','B')],
  eat=[('ص','S'),('و','U')],osm=[('ص','S'),('و','U')],tt=[('s','S'),('u','U')]),
'tanrı':dict(kok=[('𐱅','T'),('𐰭','N'),('𐰼','R'),('𐰃','I')],kar=[('ت','T'),('َ','E'),('ن','N'),('ْ','N'),('ك','N'),('ْ','N'),('ر','R'),('ی','I')],cag=[('ت','T'),('ی','E'),('ن','N'),('گ','N'),('ر','R'),('ی','I')],
  ozb=[('t','T'),('a','E'),('n','N'),('g','N'),('r','R'),('i','I')],eat=[('ت','T'),('ك','N'),('ر','R'),('ی','I')],osm=[('ت','T'),('ڭ','N'),('ر','R'),('ی','I')],tt=[('t','T'),('a','E'),('n','N'),('r','R'),('ı','I')]),
'göz':dict(kok=[('𐰚','K'),('𐰇','O'),('𐰔','Z')],kar=[('ك','K'),('ُ','O'),('و','O'),('ز','Z'),('ْ','Z')],cag=[('ك','K'),('و','O'),('ز','Z')],ozb=[('k','K'),('o','O'),('ʻ','O'),('z','Z')],
  eat=[('ك','K'),('و','O'),('ز','Z')],osm=[('ك','K'),('و','O'),('ز','Z')],tt=[('g','K'),('ö','O'),('z','Z')])}
def yukle(p,**ax):
    f=TTFont(p);f.flavor=None
    if ax:f=instantiateVariableFont(f,ax)
    b=io.BytesIO();f.save(b);f=TTFont(io.BytesIO(b.getvalue()));return dict(tt=f,gs=f.getGlyphSet(),cm=f.getBestCmap(),hb=hb.Font(hb.Face(b.getvalue())),upm=f['head'].unitsPerEm)
GOK,ARAP=yukle(sys.argv[1]),yukle(sys.argv[2]);LAT=[yukle(p,wght=600) for p in sys.argv[3:]]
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
    F=GOK if don=='kok' else LAT[0] if don in('ozb','tt') else ARAP
    if F is LAT[0]:F=next(f for f in LAT if all(ord(c) in f['cm'] for c in txt))
    b=hb.Buffer();b.add_str(txt);b.guess_segment_properties();b.cluster_level=hb.BufferClusterLevel.CHARACTERS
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
open('sozcuk-veri.js','w',encoding='utf-8').write('/* uretim/sozcuk-veri.py ile üretilir. Çizimler: Noto Sans Old Turkic, Amiri, Source Serif (OFL) */\nconst SOZ_VERI='+s+'\n')
print(len(s)//1024,'KB',file=sys.stderr)
