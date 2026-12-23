/* Ters Dizin · sıralama ve ek arama motoru. Sayfadan bağımsızdır, Node ile sınanabilir. */
(function(root){
'use strict'
const ABC=[...'abcçdefgğhıijklmnoöpqrsştuüvwxyz'],SIRA=new Map(ABC.map((c,i)=>[c,i]))
const lower=s=>s.normalize('NFC').toLocaleLowerCase('tr')
const OZEL={'ə':'e','ŋ':'n','ɣ':'g','χ':'h','ø':'ö','ʒ':'j','ʃ':'ş','ß':'s','æ':'e','ŭ':'u','đ':'d','ẟ':'d'}
const bellek=new Map()
/* çeviri yazı harfini alfabedeki asıl harfine indirger: ḳ→k, ḫ→h, ǖ→ü, ā→a */
function asil(g){
 if(SIRA.has(g))return g
 if(bellek.has(g))return bellek.get(g)
 let d=[...g.normalize('NFD')],b=OZEL[d[0]]||OZEL[g]||d[0]
 for(let m of d.slice(1)){let t=(b+m).normalize('NFC');if(SIRA.has(t))b=t}
 b=SIRA.has(b)?b:'';bellek.set(g,b);return b
}
const harfler=w=>lower(w).match(/\p{L}\p{M}*/gu)||[]
const taban=w=>harfler(w).map(asil).join('')
/* anahtar: sondan başa harf sırası. Eşitlikte işaretsiz harf önce gelir. */
function anahtar(w,ayri){
 let h=harfler(w).filter(asil).reverse(),a='',b=''
 for(let g of h){let i=SIRA.get(asil(g)),f=g===asil(g)?0:1+[...g.normalize('NFD')].reduce((x,c)=>(x*31+c.codePointAt(0))%997,7);if(ayri)a+=String.fromCharCode(200+i*1000+f);else{a+=String.fromCharCode(200+i);b+=String.fromCharCode(200+f)}}
 return a+'\u0001'+b
}
const TOK=/[\p{L}ʿʾ][\p{L}\p{M}ʿʾ]*(?:[-'’][\p{L}\p{M}ʿʾ]+)*-?(?![\p{L}])/gu
function listeMi(t){let L=t.split(/\r?\n/).filter(x=>x.trim());return L.length>1&&L.filter(x=>x.trim().split(/\s+/).length<=3).length/L.length>.8}
/* girdi: metin | tur: 'metin' | 'liste' ; dönen: [{w,n}] */
function oku(t,o){
 let m=new Map(),ek=(w,n=1)=>{if(taban(w))m.set(w,(m.get(w)||0)+n)}
 if(o.tur==='liste'){
  for(let l of t.replace(/\r\n?/g,'\n').split('\n')){l=l.normalize('NFC').trim();if(!l)continue
   let s=l.match(/^(.*?)(?:\s*[;\t]\s*|\s+\()(\d+)\)?$/u);if(s)ek(s[1].trim(),+s[2]);else ek(l.split(/[;\t]/)[0].trim())}
 }else{
  let s=t.normalize('NFC').replace(/(\p{L})[-‐\u00ad]\n(\p{Ll})/gu,'$1$2')
  for(let x of s.matchAll(TOK)){let w=x[0];if(/-$/.test(w)&&/^\s/.test(s.slice(x.index+w.length))===false&&/^[\p{L}\d]/u.test(s[x.index+w.length]||''))w=w.slice(0,-1);if(o.kesme)w=w.split(/['’]/)[0];ek(lower(w))}
 }
 return [...m].map(([w,n])=>({w,n}))
}
function sirala(L,ayri){for(let e of L){e.k=anahtar(e.w,ayri);e.t=taban(e.w)}return L.sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:a.w<b.w?-1:a.w>b.w?1:0)}
/* ek kalıbı: A=a/e  I=ı/i/u/ü  U=u/ü  D=d/t  C=c/ç  G=g/ğ/k  K=k/g/ğ  ( )=düşebilir  *=herhangi */
const UST={A:'[ae]',I:'[ıiuü]',U:'[uü]',D:'[dt]',C:'[cç]',G:'[gğk]',K:'[kgğ]',Ü:'[bcçdfgğhjklmnpqrsştvwxyz]',V:'[aeıioöuü]'}
function kalip(q){
 q=q.normalize('NFC').replace(/[\s{}]/g,'').replace(/^-+|-+$/g,'');if(!q)return null
 let r=''
 for(let g of q.match(/[()*?]|\p{L}\p{M}*/gu)||[])r+=g==='('?'(?:':g===')'?')?':g==='*'?'.*':g==='?'?'.':UST[g]||asil(lower(g))
 try{return new RegExp(r+'$','u')}catch{return null}
}
function sonlar(L,n){let m=new Map();for(let e of L){let h=[...e.t];if(h.length<n)continue;let s=h.slice(-n).join(''),x=m.get(s)||[0,0];x[0]++;x[1]+=e.n;m.set(s,x)}return [...m].sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]||(a[0]<b[0]?-1:1))}
const ortak=(a,b)=>{let i=0;a=[...a];b=[...b];while(i<a.length&&i<b.length&&a.at(-1-i)===b.at(-1-i))i++;return i}
const API={ABC,asil,taban,anahtar,listeMi,oku,sirala,kalip,sonlar,ortak,harfler}
if(typeof module!=='undefined')module.exports=API;else root.Ters=API
})(this)
