# Yeni Dîvân: söz adayı sayacı. Girdi geçici dosya; çıktı yalnızca söz, sayı ve kişi sayısı.
import json,re,collections,logging,itertools,sys
logging.disable(50)
import zeyrek
A=zeyrek.MorphAnalyzer()
def kucuk(s): return s.replace('I','ı').replace('İ','i').lower()
HARF='a-zçğıöşüâîûA-ZÇĞİÖŞÜÂÎÛ'
TEMIZ=re.compile(r'https?://\S+|www\.\S+|\S+\.(?:com|net|org|tr|social)\S*|[@#][\w.\-]+')
SOZ=re.compile(rf"[{HARF}]+(?:['’][{HARF}]+)?")
bel={}
def bilinir(w):
    if w not in bel:
        try: r=A.analyze(w); bel[w]=bool(r and r[0] and r[0][0].pos!='Unk')
        except Exception: bel[w]=False
    return bel[w]
ES={'c':'cç','g':'gğ','i':'iı','o':'oö','s':'sş','u':'uü','ı':'ıi'}
def yazim(w):
    """Türkçe harfsiz yazım, uzatma, konuşma dili ya da tek harf yanlışı mı?"""
    k=re.sub(r'(.)\1{1,}',r'\1',w)
    if k!=w and bilinir(k): return True
    yer=[i for i,c in enumerate(w) if c in ES][:9]
    for sec in itertools.product(*[ES[w[i]] for i in yer]):
        l=list(w)
        for i,c in zip(yer,sec): l[i]=c
        if ''.join(l)!=w and bilinir(''.join(l)): return True
    for a,b in ((r'(ıyo|iyo|uyo|üyo)$',r'\1r'),(r'(yo)(m|n|z|sun|lar|ler)$',r'\1r\2'),(r'yom$','yorum'),(r'yon$','yorsun'),(r'yoz$','yoruz'),(r'(c[ae])m$',r'\1ğim'),(r'ıcam$','acağım'),(r'icem$','eceğim'),(r'(m[ıiuü])$',''),(r'(d[ae])$',''),(r'ki$','')):
        y=re.sub(a,b,w)
        if y!=w and len(y)>1 and bilinir(y): return True
    return False
