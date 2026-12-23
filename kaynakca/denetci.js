/* Kaynakça Denetçisi · çözümleme motoru. Sayfadan bağımsızdır, Node ile sınanabilir. */
(function(root){
'use strict'
const lower=s=>s.normalize('NFC').toLocaleLowerCase('tr')
const key=s=>lower(s).replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').trim()
const fold=s=>lower(s).replace(/ı/g,'i').replace(/ŋ/g,'n').normalize('NFD').replace(/\p{M}/gu,'').replace(/[ʿʾʼʽ'’‘`´\-‐–.]/g,'').replace(/\s+/g,' ').trim()
const YIL='(?:(?:1[0-9]{3}|20[0-9]{2})(?:\\s?[a-hj-z](?![\\p{L}]))?|t\\.\\s?y\\.?|n\\.\\s?d\\.?|tarihsiz|baskıda|basımda|yayımda)(?:\\s?-\\s?[a-z](?![\\p{L}]))?'
const yilRe=()=>new RegExp('(?<![\\p{L}\\d])'+YIL+'(?!\\d)','giu')
const normYil=y=>{y=lower(y).replace(/\s/g,'');if(/^(t\.?y|n\.?d|tarihsiz)/.test(y))return {b:'t.y.',h:(y.match(/-([a-z])$/)||[])[1]||''};if(/^(baskıda|basımda|yayımda)/.test(y))return {b:'baskıda',h:(y.match(/-([a-z])$/)||[])[1]||''};let m=y.match(/^(\d{4})-?([a-z])?$/);return {b:m?m[1]:y,h:m&&m[2]||''}}
const yaz=y=>y.b+(y.h?(/\d/.test(y.b)?'':'-')+y.h:'')
const VD='(?:vd\\.?|v\\.d\\.|ve\\s+diğerleri|ve\\s+diğ\\.?|ve\\s+ark\\.|ve\\s+arkadaşları|et\\s+al\\.?)'
const bas=t=>/^(?:\p{Lu}\p{M}*[\p{Ll}]?\p{M}*\.[\s\-‐]*)+(?:(?:v|d|de|von|van)\.?)?$/u.test(t.trim())
function uzaklik(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}

/* 1. Metni gövde ve kaynakça olarak ayır */
function bol(text){
 let L=text.replace(/\r\n?/g,'\n').split('\n'),at=-1
 L.forEach((l,i)=>{if(l.length<60&&/^(?:\d+[.)]*|[ivx]+[.)])?\s*(?:kaynakca|kaynaklar|bibliyografya|yararlanilan kaynaklar|references|bibliography|kaynakca \/ references|kaynaklar \/ references)\s*:?$/.test(fold(l.replace(/^(\s*(?:\d+|[IVX]+))\./,'$1 ')))&&L.slice(i+1,i+12).some(x=>yilRe().test(x)))at=i})
 if(at<0)return null
 let end=L.length
 for(let i=at+2;i<L.length;i++)if(L[i].length<60&&/^(?:ek(?:ler)?\s*[:\d-]*|ek\s?\d+.*|extended abstract|summary|genis ozet|genisletilmis ozet|ozgecmis|dipnotlar)$/.test(fold(L[i]))){end=i;break}
 return {govde:L.slice(0,at).concat(L.slice(end)).join('\n'),kaynakca:L.slice(at+1,end).join('\n')}
}

/* 2. Kaynakça */
const kisiBas=/^\p{Lu}[\p{L}\p{M}'’ʿʾ\-‐ ]{0,40},\s*\p{Lu}/u
function kayitlar(text){
 let out=[],bos=true
 for(let l of text.replace(/\r\n?/g,'\n').split('\n')){
  let t=l.replace(/^\s*(?:[•·▪*]|\[\d+\]|\d{1,3}[.)])\s+/,'').trim()
  if(!t){bos=true;continue}
  let prev=out.at(-1),yeni=bos||!prev||kisiBas.test(t)||new RegExp('^\\p{Lu}[^()]{1,200}(?:\\([^()\\d]*\\)\\.?\\s*)?\\(\\s*'+YIL,'iu').test(t)
  if(!yeni&&prev&&/[.\/\d]$/.test(prev)&&yilRe().test(prev)&&/^\p{Lu}/u.test(t)&&yilRe().test(t))yeni=true
  if(yeni)out.push(t);else out[out.length-1]=prev.replace(/(\p{L})-$/u,'$1')+(/(\p{L})-$/u.test(prev)?'':' ')+t
  bos=false
 }
 return out
}
function yazarlar(head){
 let alias=[],ed=false
 head=head.replace(/\[([^\]]+)\]/g,(_,a)=>{alias.push(a.trim());return ' '}).replace(/\(([^()]*)\)\.?/g,(_,a)=>{if(/^\p{Lu}[\p{L}]{1,9}$/u.test(a)&&!/^(Ed|Eds|Haz|Çev|Der)$/.test(a))alias.push(a);else ed=true;return ' '}).replace(/\s+/g,' ').replace(/[\s,;:]+$/,'').replace(/(?<!(?:^|[\s.\-])\p{Lu}\p{M}*\p{Ll}?)\.$/u,'').trim()
 let h=head.replace(/[…]|\.\.\./g,',')
 const vd=new RegExp('[,\\s]+'+VD+'\\s*$','iu').test(h);h=h.replace(new RegExp('[,\\s]+'+VD+'\\s*$','iu'),'')
 let list=[],tam=false
 if(/,\s*\p{Lu}\p{M}*\p{Ll}?\p{M}*\.(?:[\s,\-‐&;]|$|\p{Lu})/u.test(h+' ')){
  for(let t of h.replace(/\s+(?:ve|and)\s+|\s*&\s*|\s*;\s*/gu,', ').split(',')){t=t.trim();if(!t)continue;if(bas(t)||/^\p{Lu}$/u.test(t)){if(list.length)list.at(-1).ad=(list.at(-1).ad||'')+t}else if(list.length&&!list.at(-1).ad&&/^\p{Lu}[\p{L}\p{M}. ]+$/u.test(t)){list.at(-1).ad=t;tam=true}else list.push({s:t,ad:''})}
 }else if(h.includes(',')){
  let ps=h.split(/\s+(?:ve|and)\s+|\s*&\s*|\s*;\s*/u)
  if(ps.every(p=>/^\p{Lu}[\p{L}\p{M}'’ʿʾ\-‐ ]{1,30},\s*\p{Lu}[\p{L}\p{M}]+(?:\s+\p{Lu}[\p{L}\p{M}.]*){0,2}$/u.test(p.trim()))){tam=true;list=ps.map(p=>{let [s,a]=p.split(',');return {s:s.trim(),ad:a.trim()}})}
 }
 return {list,vd,tam,alias,ed,kurum:list.length?'':h.replace(/[.,;:\s]+$/,'')}
}
function kayit(raw,no){
 let m=raw.match(new RegExp('\\(\\s*(?:\\d{4}\\s*/\\s*)?('+YIL+')\\s*(?:,[^()]*)?\\)','iu')),e={no,raw,sorun:[]},head
 if(m){head=raw.slice(0,m.index);e.y=normYil(m[1]);e.baslik=raw.slice(m.index+m[0].length).replace(/^[\s.]+/,'')}
 else{
  let ys=[...raw.matchAll(yilRe())].filter(x=>/^\d/.test(x[0])&&!/[-–\/:]\s*$/.test(raw.slice(0,x.index)))
  if(ys.length){let y=ys.at(-1);if(ys[0].index<90&&/^[^.]*,\s*(?:\p{Lu}[\p{L}]?\.\s*)+[,\s]*$/u.test(raw.slice(0,ys[0].index)))y=ys[0];e.y=normYil(y[0]);e.sorun.push(['bicim','Yayın yılı parantez içinde ve yazardan hemen sonra değil.'])}
  else{e.y=null;e.sorun.push(['bicim','Yayın yılı bulunamadı. Tarih yoksa (t.y.) yazılır.'])}
  let p=raw.match(/^\p{Lu}[\p{L}\p{M}'’\-‐ ]+,\s*(?:(?:\p{Lu}\p{M}*\p{Ll}?\.\s*-?)+|\p{Lu}[\p{L}\p{M}]+(?:\s+\p{Lu}[\p{L}\p{M}]*)?)/u);head=p?p[0]:raw.split(/[.,(]/)[0];e.baslik=raw.slice(head.length)
 }
 Object.assign(e,yazarlar(head));if(e.vd&&!e.list.length)e.vd=false
 let k=e.kurum.split(/\s+/).filter(w=>/^\p{Lu}/u.test(w));if(!e.list.length&&k.length>1)e.alias.push(k.map(w=>[...w][0]).join(''))
 e.ad=(e.list.length?(e.list.length===1?e.list[0].s:e.list.length===2?e.list[0].s+' ve '+e.list[1].s:e.list[0].s+' vd.'):e.kurum||'(yazar bulunamadı)')+(e.y?', '+yaz(e.y):'')
 e.sira=(e.list.length?e.list.map(a=>a.s+' '+a.ad.replace(/[.\s-]+/g,' ').trim()).join('  '):e.kurum)
 e.atif=0
 if(e.tam)e.sorun.push(['bicim','Yazar adı açık yazılmış. APA 7’de adın baş harfi kullanılır.'])
 if(/\bdoi:\s*10\.|dx\.doi\.org|(?<![\/\d.])10\.\d{4,}\/\S/i.test(raw.replace(/https?:\/\/doi\.org\/10\./gi,'')))e.sorun.push(['bicim','DOI bağlantı biçiminde yazılır: https://doi.org/10…'])
 if(/(?:^|[.)]\s+)\p{Lu}[\p{L}]{2,15}(?:[-\/ ]\p{Lu}[\p{L}]{2,15})?:\s*\p{Lu}[^.:]{2,70}\.?$/u.test(raw.replace(/\s*https?:\S+$/,'')))e.sorun.push(['bicim','APA 7’de yayın yeri yazılmaz, yalnızca yayınevi verilir.'])
 return e
}

/* 3. Metin içi atıflar */
const onek=/^(?:(?:ayrıca|ayrıntı için|bk|bkz|bknz|bakınız|krş|karş|örn|ör|örneğin|mesela|söz gelimi|see|cf|e\.g)\.?[:,]?\s+)+/iu
const degil=/(?:^|\s)(?:ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık|yüzyıl|yy\.?|yılı|yılında|tarihinde|tarihli|hicri|miladi|tablo|şekil|grafik|resim|toplam|n\s*=)(?:\s|$|,)/iu
function yerSil(p){return p.replace(/,?\s*(?<!\p{L})(?:s\.\s?s|ss?|pp?|para|böl|c|vr|yk|st|b|md)\.\s*\d+[abr]?(?:\s*[-–\/]\s*\d+[abr]?)?(?:\s*,\s*\d{1,3}[ab]?(?!\d))*/giu,'').replace(/(\d[a-z]?)\s*:\s*\d+[ab]?(?:\s*[-–\/]\s*\d+)?(?:\s*,\s*\d{1,3}(?!\d)(?:\s*[-–]\s*\d+)?)*/gu,'$1')}
function adlar(s){
 let alias=[];s=s.replace(/\[([^\]]+)\]/g,(_,a)=>{alias.push(a.trim());return ''}).trim()
 let vd=new RegExp('(?:^|[,\\s]+)'+VD+'$','iu').test(s);s=s.replace(new RegExp('[,\\s]*'+VD+'$','iu'),'').replace(/[,\s]+$/,'')
 let a=s.split(/\s*,\s*(?:ve\s+|&\s*)?|\s+(?:ve|ile|and)\s+|\s*&\s*/u).map(x=>x.replace(/^(?:\p{Lu}\p{Ll}?\.\s*-?)+(?=\p{Lu})/u,'').trim()).filter(x=>x&&!bas(x))
 return {tam:s,a,vd,alias}
}
function baglam(t,i,n){let a=Math.max(0,i-70),b=Math.min(t.length,i+n+45);return {sol:(a?'…':'')+t.slice(a,i).replace(/\s+/g,' '),hedef:t.slice(i,i+n).replace(/\s+/g,' '),sag:t.slice(i+n,b).replace(/\s+/g,' ')+(b<t.length?'…':'')}}
const KEL="(?:\\p{Lu}\\.|\\p{Lu}[\\p{L}\\p{M}ʿʾ\\-‐]*(?:['’](?=\\p{Lu})[\\p{L}]+)?)"
const kuyruk=new RegExp('(?:'+KEL+')(?:(?:\\s+(?:ve|ile|and|&)\\s+|,\\s+|\\s+)'+KEL+'){0,7}$','u')
function atiflar(T){
 let out=[],tanimsiz=new Map()
 for(let m of T.matchAll(/\(([^()]{2,400})\)/g)){
  let c=m[1].trim(),i=m.index
  if(!yilRe().test(c)){let k=c.match(/^(?:bk\.\s*)?(\p{Lu}[\p{L}]{0,3}\p{Lu}[\p{L}]{0,2}|\p{Lu}{2,6})(?:[\s.,:\/-]+(?:[IVX]+|\d+)[\dIVXab\s.,:\/–-]*)$/u);if(k)tanimsiz.set(k[1],(tanimsiz.get(k[1])||0)+1);continue}
  if(/^(?:ö|öl|d|doğ|hük|hk|slt|salt|m|h|mö|ms|m\.ö|m\.s|yak)\.?\s*:?\s*\d/iu.test(c)||/^\d{3,4}\s*[-–—\/]\s*(?:ö\.\s*)?\d{0,4}\??$/u.test(c))continue
  let ctx=baglam(T,i,m[0].length),son=null,ilk=true
  for(let p of c.split(';')){
   let ikincil=null,ak=p.split(/,?\s*(?:akt\.|aktaran:?|nakleden:?|nkl\.|as cited in)\s*:?\s*/iu);if(ak.length>1){ikincil=ak[0].trim();p=ak.at(-1)}
   p=yerSil(p.trim().replace(onek,''));let y0=yilRe().exec(p);if(!y0){ilk=false;continue}
   let ad=p.slice(0,y0.index),virgul=/,\s*$/.test(ad);ad=ad.replace(/[\s,:]+$/,'').replace(/(?<!vd|al|ark|diğ)\.$/iu,'').trim()
   let ys=[...p.slice(y0.index).matchAll(yilRe())].map(x=>normYil(x[0])),anlati=false
   for(let x of p.slice(y0.index).matchAll(/(\d{4})([a-z])((?:\s*,\s*[a-z](?![\p{L}]))+)/gu))for(let h of x[3].match(/[a-z]/g))ys.push({b:x[1],h})
   if(!/\p{Lu}/u.test(ad)){
    if(son&&!ad)ad=son
    else if(ilk&&!ad){
     let b=T.slice(Math.max(0,i-160),i).replace(/\s+/g,' ').trimEnd(),v=''
     b=b.replace(/\s+(?:göre|ise|da|de|tarafından|ait)$/u,'')
     let vm=b.match(new RegExp('\\s+('+VD+')(?:[’\']?\\p{Ll}{1,6})?$','iu'));if(vm){v=' vd.';b=b.slice(0,vm.index)}
     b=b.replace(/(?<=\p{L})['’]\p{Ll}+$/u,'')
     let k=b.match(kuyruk);if(!k){ilk=false;continue}
     ad=k[0]+v;anlati=true;if(degil.test(k[0])&&!v){ilk=false;continue}
    }else{ilk=false;continue}
   }
   if(!anlati&&(degil.test(ad)||ad.split(/\s+/).length>14)){ilk=false;continue}
   ilk=false;son=ad
   for(let y of ys)out.push({...adlar(ad),ad,y,anlati,virgul,ikincil,ctx,i})
  }
 }
 return {atif:out,tanimsiz}
}

/* 4. Eşleştirme */
function denetle(govde,kaynakca,kisaltma){
 let E=kayitlar(kaynakca).map((r,i)=>kayit(r,i+1)),{atif,tanimsiz}=atiflar(govde)
 let R={kayit:E,atif,eksik:new Map(),uyusmaz:[],bicim:[],eslesen:0,kisaltma:[]}
 const kur=e=>[e.kurum,...e.alias].filter(Boolean)
 function yazarBul(c){
  let tamF=fold(c.tam),al=[c.tam,...c.alias].map(fold),hit=E.filter(e=>!e.list.length&&kur(e).some(k=>al.includes(fold(k))||c.anlati&&fold(k).length>2&&tamF.endsWith(' '+fold(k))))
  if(hit.length)return {hit,n:1,kurum:true}
  for(let k=0;k<(c.anlati?c.a.length:1);k++){let f=fold(c.a[k]||'');if(!f)continue
   hit=E.filter(e=>e.list.length&&(s=>s===f||(c.anlati||k===0)&&f.endsWith(' '+s))(fold(e.list[0].s)));if(hit.length)return {hit,n:c.a.length-k,k}}
  return null
 }
 const ekle=(c,ek)=>{let k=fold(c.anlati?c.ad:c.tam)+'|'+yaz(c.y),o=R.eksik.get(k);if(o)o.ctx.push(c.ctx);else R.eksik.set(k,{ad:(c.anlati?c.ad:c.ad)+', '+yaz(c.y),ctx:[c.ctx],...ek})}
 const uy=(tur,c,e,msg)=>{let k=tur+'|'+fold(c.ad)+'|'+yaz(c.y)+'|'+(e?e.no:''),o=R.uyusmaz.find(x=>x.k===k);if(o)o.ctx.push(c.ctx);else R.uyusmaz.push({k,tur,ad:c.ad+', '+yaz(c.y),e,msg,ctx:[c.ctx]})}
 for(let c of atif){
  let b=yazarBul(c)
  if(!b){
   if(c.anlati&&+c.y.b<1850)continue
   let f=fold(c.anlati?(c.a[0]||'').split(' ').at(-1):c.a[0]||c.tam),yak=E.filter(e=>e.y&&e.y.b===c.y.b&&f.length>3&&uzaklik(f,fold(e.list.length?e.list[0].s:e.kurum))<=(f.length>6?2:1))[0]
   if(yak){yak.atif++;R.eslesen++;uy('yazim',c,yak,'Kaynakçada bu ad yok. Yazım hatası olabilir, en yakın kayıt: '+yak.ad)}else ekle(c)
   continue
  }
  let ay=b.hit.filter(e=>e.y&&e.y.b===c.y.b)
  if(!ay.length){let ys=[...new Set(b.hit.map(e=>e.y?yaz(e.y):'yılsız'))];if(c.anlati&&b.n<c.a.length&&!b.kurum){ekle(c);continue}
   uy('yil',c,b.hit[0],'Kaynakçada bu yazarın '+yaz(c.y)+' tarihli yayını yok. Kaynakçadaki yıllar: '+ys.join(', '));if(b.hit.length===1)b.hit[0].olasi=true;continue}
  const puan=e=>{let n=e.vd?9:e.list.length||1,p=0;if(e.y.h!==c.y.h)p+=4;if(n>=3?!c.vd:c.vd)p+=2;if(n===2&&b.n!==2&&!c.vd)p+=2;if(n===1&&b.n>1)p+=2;if(n>=2&&b.n>1&&fold(c.a[(b.k||0)+1]||'')!==fold(e.list[1]?.s||''))p+=3;return p}
  ay.sort((x,y)=>puan(x)-puan(y));let e=ay[0],n=e.vd?9:e.list.length||1;e.atif++;R.eslesen++
  if(!c.y.h&&e.y.h)ay.forEach(x=>x.belirsiz=true)
  if(e.y.h!==c.y.h)uy('harf',c,e,c.y.h?'Atıfta “'+c.y.h+'” harfi var, kaynakçada '+(e.y.h?'“'+e.y.h+'” yazıyor.':'yok.'):'Kaynakçada bu yıl harfle ayrılmış ('+ay.map(x=>yaz(x.y)).join(', ')+'). Hangisi olduğunu belirtin.')
  let kay=e.list.length?e.list[0].s:e.kurum,gor=e.list.length?(c.a[b.k||0]||''):c.tam
  if(e.list.length&&!key(gor).endsWith(key(kay))&&fold(gor).endsWith(fold(kay)))uy('yazim',c,e,'Yazım farkı: metinde “'+gor.split(' ').slice(-kay.split(' ').length).join(' ')+'”, kaynakçada “'+kay+'”.')
  if(b.kurum)continue
  if(n>=3&&!c.vd)uy('yazar',c,e,'Üç ve daha çok yazarlı kaynakta APA 7 ilk atıftan itibaren “'+kay+' vd.” ister.')
  else if(n===2&&c.vd)uy('yazar',c,e,'İki yazarlı kaynakta her atıfta iki ad da yazılır: '+e.ad)
  else if(n===2&&b.n<2)uy('yazar',c,e,'İkinci yazar eksik: '+e.ad)
  else if(n===2&&fold(c.a[(b.k||0)+1]||'')!==fold(e.list[1].s)&&!fold(c.a[(b.k||0)+1]||'').endsWith(' '+fold(e.list[1].s)))uy('yazar',c,e,'İkinci yazar kaynakçadakiyle aynı değil: '+e.ad)
  else if(n===1&&(b.n>1||c.vd))uy('yazar',c,e,'Kaynakçada bu kayıt tek yazarlı: '+e.ad)
 }
 /* eser kısaltmaları */
 for(let l of (kisaltma||'').split('\n')){
  let m=l.match(/^\s*([^=:→]{1,20}?)\s*[=:→]\s*(.+)$/);if(!m)continue
  let [,k,h]=m,say=[...govde.matchAll(new RegExp('(?<![\\p{L}])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','gu'))].length
  tanimsiz.delete(k);let y=yilRe().exec(h),e
  if(y){let c={...adlar(h.slice(0,y.index).replace(/[\s,(]+$/,'')),anlati:false},b=yazarBul(c),ny=normYil(y[0]);e=b&&b.hit.find(x=>x.y&&yaz(x.y)===yaz(ny))}
  if(!e)e=E.find(x=>fold(x.raw).includes(fold(h)))
  if(e)e.atif+=say
  R.kisaltma.push({k,h,say,e})
 }
 R.tanimsiz=[...tanimsiz]
 /* kaynakça listesinin kendisi */
 const col=new Intl.Collator('tr',{ignorePunctuation:true,sensitivity:'base'}),cmp=(a,b)=>col.compare(a.sira,b.sira)||(a.y&&b.y?(a.y.b==='t.y.'?-1:b.y.b==='t.y.'?1:col.compare(yaz(a.y),yaz(b.y))):0)
 let n=E.length,len=Array(n).fill(1),pr=Array(n).fill(-1),best=0
 for(let i=0;i<n;i++){for(let j=0;j<i;j++)if(cmp(E[j],E[i])<=0&&len[j]+1>len[i]){len[i]=len[j]+1;pr[i]=j}if(len[i]>len[best])best=i}
 let ok=new Set();for(let i=n?best:-1;i>=0;i=pr[i])ok.add(i)
 E.forEach((e,i)=>{if(!ok.has(i)){let sirali=E.filter((x,j)=>ok.has(j)&&cmp(x,e)<=0).at(-1);e.sorun.push(['sira','Alfabetik sırada yeri yanlış. '+(sirali?'“'+sirali.ad+'” kaydından sonra gelmeli.':'Listenin başında olmalı.')])}})
 let grup=new Map();for(let e of E){if(!e.y)continue;let k=fold(e.sira)+'|'+yaz(e.y);(grup.get(k)||grup.set(k,[]).get(k)).push(e)}
 for(let g of grup.values())if(g.length>1){let t=x=>fold(x.baslik).replace(/[^\p{L}\d]/gu,'').slice(0,40);g.forEach((e,i)=>{let es=g.find((x,j)=>j<i&&t(x)===t(e));if(es)e.sorun.push(['yinelenen','Bu kayıt '+es.no+'. kayıtla aynı görünüyor.']);else if(e.y.b!=='baskıda'&&!g.some((x,j)=>j>i&&t(x)===t(e)))e.sorun.push(['bicim','Aynı yazarın aynı yılda birden çok yayını var. Yıllar harfle ayrılır: '+e.y.b+'a, '+e.y.b+'b.'])})}
 let amp=E.filter(e=>/&/.test(e.raw.slice(0,e.raw.search(/\d{4}/)))).length,ve=E.filter(e=>e.list.length>1&&/\sve\s/.test(e.raw.slice(0,Math.max(0,e.raw.search(/\d{4}/))))).length
 R.genel=[];if(amp&&ve)R.genel.push('Kaynakçada yazar adları '+amp+' kayıtta “&”, '+ve+' kayıtta “ve” ile bağlanmış. Birini seçin.')
 let par=atif.filter(c=>!c.anlati&&!c.ikincil),v=par.filter(c=>c.virgul).length;if(v&&v<par.length)R.genel.push('Yazar ile yıl arasında '+v+' atıfta virgül var, '+(par.length-v)+' atıfta yok. (Ergin, 1993) ve (Ergin 1993) düzenlerinden birini seçin.')
 R.bicim=E.filter(e=>e.sorun.length);R.atifsiz=E.filter(e=>!e.atif&&!e.belirsiz&&!e.sorun.some(x=>x[0]==='yinelenen'));R.eksik=[...R.eksik.values()]
 return R
}
const API={bol,denetle,kayitlar,kayit,atiflar,fold}
if(typeof module!=='undefined')module.exports=API;else root.Denetci=API
})(this)
