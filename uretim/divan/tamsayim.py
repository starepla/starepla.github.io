#!/usr/bin/env python3
"""Yeni Dîvân, geçmişin tam sayımı: 20 oyunun bütün Türkçe incelemeleri, dönemlere bölünerek okunur.
Metinler yalnızca bellekte işlenir. Çıktı: söz, kişi sayısı, en eski gün, oyun, yıllara göre sayı."""
import collections,hashlib,json,os,pickle,sys,threading,queue,time
from steam import al,OYUN
from ortak import SOZ,TEMIZ,bilinir,kucuk,yazim
import importlib.util,re
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'haftalik.py'),encoding='utf-8').read()
exec(src[src.index('E=r"'):src.index('gun=lambda')])
gun=lambda t:time.strftime('%Y-%m-%d',time.gmtime(t+10800))
CIK=sys.argv[1];BIT=int(time.time());TUZ=os.urandom(16)
Q=queue.Queue();y=lambda a:int(time.mktime((a,1,1,0,0,0,0,0,0)))
for a in OYUN:
    s=[2010,2016,2018,2020,2021,2022,2023,2024,2025,2026,2027] if a==730 else [2010,2019,2022,2024,2027] if a in(578080,252490,271590,359550) else [2010,2027]
    for b,c in zip(s,s[1:]): Q.put((a,y(b),min(y(c)-1,BIT)))
KL=threading.Lock();V=collections.defaultdict(lambda:{'k':set(),'b':collections.Counter(),'ilk':None,'oyun':collections.Counter(),'yil':collections.Counter(),'c':[]})
N=collections.Counter();YIL=collections.Counter();KISI=set();HATA=[]
def isci():
    while True:
        try:a,b,c=Q.get_nowait()
        except queue.Empty:return
        cur='*'
        while True:
            try:r=al(a,cur,date_range_start=b,date_range_end=c)
            except BaseException as e:HATA.append((OYUN[a],b,str(e)[:60]));break
            v=r.get('reviews') or []
            for x in v:
                if not x.get('review'):continue
                k=hashlib.blake2b(TUZ+x['author']['steamid'].encode(),digest_size=6).digest();u=x['timestamp_updated'];t=kucuk(x['review'])
                with KL:
                    N[a]+=1;YIL[gun(u)[:4]]+=1;KISI.add(k)
                    for w in set(SOZ.findall(TEMIZ.sub(' ',t))):
                        m=FIIL.match(w)
                        if not m:continue
                        z=V[m[1]];z['k'].add(k);z['b'][w]+=1;z['oyun'][OYUN[a]]+=1;z['yil'][gun(u)[:4]]+=1
                        i=t.find(w);g=(u,OYUN[a],w,t[max(0,i-60):i+len(w)+50].replace('\n',' '))
                        z['c'].append(g);z['c'].sort();del z['c'][3:]
            if not v or r.get('cursor') in(None,cur):break
            cur=r['cursor']
def kaydet():
    with KL: pickle.dump(({k:{**v,'k':len(v['k'])} for k,v in V.items()},dict(N),dict(YIL),len(KISI),list(HATA),Q.qsize()),open(CIK+'.y','wb'));os.replace(CIK+'.y',CIK)
T=[threading.Thread(target=isci,daemon=True) for _ in range(5)]
[t.start() for t in T]
while any(t.is_alive() for t in T): time.sleep(30);kaydet();print(time.strftime('%H:%M:%S'),sum(N.values()),'kalan parça',Q.qsize(),'hata',len(HATA),flush=True)
kaydet();print('BİTTİ',flush=True)
