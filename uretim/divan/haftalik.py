#!/usr/bin/env python3
"""Yeni Dîvân, haftalık sayım.
Son çalışmadan bu yana yazılmış Türkçe Steam incelemelerini okur, İngilizce kökten türemiş
-la-/-le- fiillerini sayar. Diske yalnızca söz, sayı, gün ve oyun yazılır; metin ve kullanıcı
bilgisi yazılmaz. Adayların kısa bağlamı, anlamı denetlemek için yalnızca ekrana basılır.
Kullanım: python3 haftalik.py [--deneme GÜN]   (deneme: sayim.json değişmez)"""
import collections,hashlib,json,os,re,sys,time
from steam import al,OYUN
from ortak import SOZ,TEMIZ,bilinir,kucuk,yazim
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'sayim.json')
E=r"(?:m[ae]k\w*|d[ıi](?:m|n|k|g\w*|ğ\w*|lar|ler)?|m[ıi]ş\w*|yan\w*|yen\w*|y[ıi]p|y[ıi]nc[ae]|nd[ıi]\w*|nm[ıi]ş\w*|n[ıi]yor\w*|nm[ae]\w*|nan\w*|nen\w*|yal[ıi]m|yel[ıi]m|yaca\w*|yece\w*|y[ıi]n(?:[ıi]z)?|may[ıi]n\w*|mey[ıi]n\w*|m[ae]y[ae]\w*|m[ae]d[ae]n|m[ıi]yor\w*|rs[ae]n\w*|t\w*yor\w*)"
FIIL=re.compile(rf"^([a-zçğıöşü]{{3,}}?)['’]?(?:l[ae]{E}|l[ıiuü]yo\w*)$")
gun=lambda t:time.strftime('%Y-%m-%d',time.gmtime(t+10800))
def topla(sinir):
    tuz=os.urandom(16);t0=time.time()
    for a in OYUN:
        c='*'
        for _ in range(80):
            if time.time()-t0>1500: print('UYARI: süre doldu, bazı oyunlar eksik');return
            r=al(a,c);v=r.get('reviews') or []
            for x in v:
                if x['timestamp_created']>=sinir and x.get('review'):
                    yield hashlib.sha256(tuz+x['author']['steamid'].encode()).hexdigest()[:12],x['review'],a,x['timestamp_updated']
            if not v or v[-1]['timestamp_created']<sinir or r.get('cursor') in (None,c): break
            c=r['cursor'];time.sleep(.3)
def main():
    s=json.load(open(D,encoding='utf-8'));den='--deneme' in sys.argv;simdi=int(time.time())
    sinir=simdi-int(sys.argv[sys.argv.index('--deneme')+1])*86400 if den else s['son']
    n=0;ki=set();oy=collections.Counter();K=collections.defaultdict(set);B=collections.defaultdict(collections.Counter);I={};C=collections.defaultdict(list)
    for k,m,a,u in topla(sinir):
        n+=1;ki.add(k);oy[OYUN[a]]+=1;t=kucuk(m)
        for w in set(SOZ.findall(TEMIZ.sub(' ',m))):
            q=kucuk(w);x=FIIL.match(q)
            if not x: continue
            f=x[1]
            if f not in s['fiil'] and (f.endswith(('abi','ebi')) or bilinir(q) or yazim(q)): continue
            K[f].add(k);B[f][q]+=1
            if f not in I or u<I[f][0]: I[f]=(u,OYUN[a])
            if len(C[f])<3: i=t.find(q);C[f].append(f"[{gun(u)}, {OYUN[a]}] …{t[max(0,i-60):i+len(q)+60]}…".replace('\n',' '))
    aday=s.setdefault('aday',{})
    h={'gun':gun(simdi),'baslangic':gun(sinir),'inceleme':n,'kisi':len(ki),'fiil':{}}
    for f,k in K.items():
        if f in s['fiil']: h['fiil'][f]=len(k);s['fiil'][f]['kisi']+=len(k)
        else:
            y=aday.setdefault(f,{'kisi':0,'ilk':gun(I[f][0]),'oyun':I[f][1],'bicim':[]});y['kisi']+=len(k)
            y['bicim']=list(dict.fromkeys(y['bicim']+[w for w,_ in B[f].most_common(3)]))[:4]
    s['haftalar'].append(h);s['son']=simdi
    print(f"{h['baslangic']} - {h['gun']}: {n} inceleme, {len(ki)} kişi, {len(oy)} oyun");print('oyunlar:',dict(oy.most_common()))
    print('\nBİLİNEN FİİLLER:',dict(sorted(h['fiil'].items(),key=lambda x:-x[1])))
    print('\nYENİ ADAYLAR (birikimli kişi sayısına göre)')
    for f in sorted((f for f in K if f in aday),key=lambda f:-aday[f]['kisi'])[:40]:
        print(f"\n{f}: birikimli {aday[f]['kisi']} kişi, {aday[f]['bicim']}");[print('   ',c) for c in C[f]]
    if not den: json.dump(s,open(D,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
main()
