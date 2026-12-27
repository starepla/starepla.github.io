/* Sağlama: bir dizini kendi içinde ve kaynak metinle karşılaştırarak denetler.
   Dizinin düzeni (genel satır, bağlam satırı, sayfa ve şiir numarası) verinin kendisinden öğrenilir;
   çoğunluğun uyduğu düzenden ayrılan satırlar bulgu sayılır. */
const Saglama=(()=>{
const OGE=/^\(?\s*(\d+\s?[abrvAB]?\s?\/\s?[\dabIVXL][\dIVXLabrv.\-–_…]*|\d+[abrv][\/\-–]?\s?\d*|\d+[\dIVXLabrv\/.\-–_…]*)\s*\)?(?:\s*[×x]\s*(\d+))?$/u
const TAM=/^\d+[abrv]?\/(?:\d+|b)(?:-(?:[IVXL]+\.)?(?:\d+|b)|\.[IVXL]+-\d+|(?:__|…)\d+)?$/u
const BASLIK=/^\d+(?:\.\d+)*\.\s+[\p{Lu}\s,’'-]+$|^\p{Lu}(?:\s*\([^)]*\))?$|^[\p{Lu}\s-]*D[İI]Z[İI]N[\p{Lu}\s-]*$/u
const duz=s=>s.replace(/\s+/g,'').replace(/–/g,'-').replace(/\.\.\./g,'…')
const sayi=x=>/^[IVXL]+$/.test(x)?[...x].reduce((t,c,i,a)=>{let D={I:1,V:5,X:10,L:50},v=D[c],n=D[a[i+1]]||0;return t+(v<n?-v:v)},0):x==='b'?0:parseInt(x)||0
const parca=r=>(r.match(/\d+[abrv](?=[\/\-]|$)|\d+|[IVXL]+|b/g)||[]).map(x=>/^\d+[abrv]$/.test(x)?parseInt(x)+('bv'.includes(x.at(-1))?.5:0):sayi(x))
function sirala(a,b){let x=parca(a),y=parca(b);for(let i=0;i<Math.max(x.length,y.length);i++){let d=(x[i]??0)-(y[i]??0);if(d)return d}return 0}
/* "biçim göndermeler [=n]" satırını çözer; satır gönderme listesi taşımıyorsa null döner */
function satirCoz(s){
 let m=s.match(/^(.*?)(?:^|[\s:—(])\s*(\d+\s?[abrv]?\s?[\/]\s?(?:[\dbIVXL].*)?)$/u)||s.match(/^(.*?)(?:^|[\s:—(])\s*(\d+[abrv]\s?[\/\-]?\s?\d+.*)$/u);if(!m)return null
 let bas=m[1].trim(),son=m[2],bildirilen=null,k=son.match(/\s*\[\s*=\s*(\d+)\s*\]\s*\.?$/);if(k){bildirilen=+k[1];son=son.slice(0,k.index)}
 let g=[],bozuk=[]
 for(let o of son.split(/\s*[,;]\s*/)){o=o.trim().replace(/[.)]+$/,'');if(!o)continue;let e=o.match(OGE);if(!e){bozuk.push(o);continue}let r=duz(e[1]);for(let i=0;i<Math.min(+e[2]||1,99);i++)g.push(r);if(!TAM.test(r)&&!/^\d+[abrv][\/\-]\d+$/.test(r))bozuk.push(r)}
 if(!g.length&&!(bozuk.length===1&&/^\d+[abrv]?\/$/.test(bozuk[0]))||bozuk.length>Math.max(1,g.length/3))return null
 bas=bas.replace(/\s*[—:]\s*$/,'');let p=bas.match(/\s*\((\d+)\)$/);if(p&&bildirilen==null){bildirilen=+p[1];bas=bas.slice(0,p.index)}
 return {bicim:bas,g,bozuk,bildirilen}
}
const kisaltma=s=>/^[(\[\-…]*\S{1,4}\[…\]\.|^[-…(\[]*[\p{L}\p{M}ʿʾᶜᵓ]{1,4}(?:\{g)?\.(?=$|[\s\-+(\[)…,])/u.test(s)
/* metni maddelere ayırır: madde > biçim satırları; kısaltmayla başlayan göndermesiz satır alt maddedir */
function oku(metin){
 let M=[],m=null,alt=null
 metin.split(/\r\n?|\n/).forEach((ham,i)=>{
  let s=ham.replace(/\u00a0/g,' ').trim();if(!s||BASLIK.test(s))return
  let c=satirCoz(s),k=kisaltma(s)
  if(c){
   c.no=i+1;c.ham=s
   /* tek satırlık madde: "bar- (f.) var- 12a/4" */
   if(!m||(!k&&/\s\([^)]*\)\s|\s—\s/.test(c.bicim+' ')&&!/^[-…]/.test(s))){let bas=c.bicim.match(/^(.*?)\s+(?:\(|—)/)?.[1]||c.bicim;m={bas,no:i+1,ham:s,satir:[]};M.push(m);alt=null}
   c.alt=alt;m.satir.push(c)
  }else if(k&&m){alt={ham:s,no:i+1};if(!m.altlar)m.altlar=[];m.altlar.push(alt)}
  else if(m&&/^\d+\.\s/.test(s)){alt=null;m.anlam=(m.anlam||1)+1;m.satir.push({ayrac:true,no:i+1,ham:s})}
  else if(/\p{L}/u.test(s)){let bas=s.match(/^(.*?)\s*(?:\(|—|:|$)/u)[1].trim()||s;m={bas,no:i+1,ham:s,satir:[]};M.push(m);alt=null}
 })
 return M
}
const sayac=a=>{let m=new Map();for(let x of a)m.set(x,(m.get(x)||0)+1);return m}
const eksik=(a,b)=>{let B=sayac(b),o=[];for(let x of a){let n=B.get(x)||0;if(n)B.set(x,n-1);else o.push(x)}return o}
/* 1. aşama: dizinin kendi içindeki tutarlılığı */
function ic(M,kucuk){
 let B=[],ekle=(tur,m,s,not,ek={})=>B.push({tur,madde:m.bas,no:s.no,satir:s.ham,not,...ek}),tum=[]
 for(let m of M)for(let s of m.satir)if(s.g)for(let r of s.g)tum.push([r,m,s])
 /* bildirilen sayı */
 for(let m of M)for(let s of m.satir){if(!s.g)continue
  if(s.bildirilen!=null&&s.bildirilen!==s.g.length)ekle('sayi',m,s,s.bildirilen+' yazılmış, '+s.g.length+' gönderme var.')
  for(let b of s.bozuk)ekle('yazim',m,s,'“'+b+'” göndermesi eksik ya da hatalı yazılmış.',{g:b})
  for(let i=1;i<s.g.length;i++)if(sirala(s.g[i-1],s.g[i])>0){ekle('sira',m,s,s.g[i]+' göndermesi '+s.g[i-1]+' göndermesinden sonra geliyor.',{g:s.g[i]});break}
 }
 let gos=M.flatMap(m=>m.satir).filter(s=>s.g&&s.g.length>1),bildiren=gos.filter(s=>s.bildirilen!=null)
 if(bildiren.length>gos.length*.8)for(let m of M)for(let s of m.satir)if(s.g&&s.g.length>1&&s.bildirilen==null)ekle('sayi',m,s,s.g.length+' gönderme var, sayısı yazılmamış.')
 for(let m of M)if(!m.satir.some(s=>s.g)&&/\([^)]*\)|—/.test(m.ham))ekle('bos',m,m,'Maddenin altında gönderme yok.')
 yerler(tum,ekle);kume(M,ekle,kucuk)
 /* aynı başlık, aynı açıklama */
 let H=new Map();for(let m of M){let k=m.ham;if(!m.satir.length||satirCoz(k))continue;if(H.has(k))ekle('tekrar',m,m,'Aynı madde '+H.get(k)+'. satırda da var.');else H.set(k,m.no)}
 return B
}
/* bir şiirin bir beyti tek sayfadadır: sayfası çoğunluktan ayrılan gönderme yanlış yazılmış olabilir */
function yerler(tum,ekle){
 let S=new Map(),Y=new Map(),coz=r=>{let i=r.indexOf('/');return i<0?null:[r.slice(0,i),r.slice(i+1)]}
 for(let [r] of tum){let c=coz(r);if(!c||/[abrv]$/.test(c[0]))continue;if(!Y.has(c[1]))Y.set(c[1],new Map());let y=Y.get(c[1]);y.set(c[0],(y.get(c[0])||0)+1)
  let u=/^(\d+)(?:-|\.)/.exec(c[1])?.[1];if(u){if(!S.has(u))S.set(u,new Map());let s=S.get(u);s.set(c[0],(s.get(c[0])||0)+1)}}
 let gor=new Set(),aralik=new Set(tum.map(x=>x[0]).filter(r=>/(?:__|…)\d+$/.test(r)).map(r=>r.slice(0,r.indexOf('/')))),imza=tum.filter(x=>/__\d+$/.test(x[0])).length>=tum.filter(x=>/…\d+$/.test(x[0])).length?'__':'…'
 for(let [r,m,s] of tum){let c=coz(r);if(!c)continue;let y=Y.get(c[1]);if(!y)continue;let n=y.get(c[0]),T=0,en=null;for(let [p,k] of y){T+=k;if(!en||k>en[1])en=[p,k]}
  let u=/^(\d+)(?:-|\.)/.exec(c[1])?.[1],oneri=null,neden=''
  if(en[0]!==c[0]&&T>=4&&en[1]/T>=.7&&n<=en[1]*.2){oneri=en[0]+'/'+c[1];neden='Bu yere giden '+T+' göndermenin '+en[1]+' tanesi '+en[0]+'. sayfayı gösteriyor.'}
  else if(u&&T<=3){let P=S.get(u),t=0,top=0;for(let [p,k] of P){t+=k;if(Math.abs(p-c[0])<=1&&p!==c[0])top+=k}
   if(t>=15&&P.get(c[0])<=2&&P.get(c[0])/t<.03){let a=[...P].sort((x,y)=>y[1]-x[1])[0][0];neden=u+' numaralı şiire giden '+t+' göndermede '+c[0]+'. sayfa yalnızca '+P.get(c[0])+' kez geçiyor; şiir '+a+'. sayfada görünüyor.'}
   else if(T===1&&t>=40&&/-\d+$/.test(c[1])){neden='Bu beyte bütün dizinde yalnızca bir gönderme var; numara yanlış olabilir.'}}
  if(neden){let ar=/^(\d+)-(\d+)$/.exec(c[1]);if(ar&&aralik.has(c[0])&&+ar[2]===+ar[1]+1){let d=c[0]+'/'+ar[1]+imza+ar[2];neden=c[0]+'. sayfanın '+ar[1]+' ve '+ar[2]+'. satırları kastedilmişse '+d+' yazılmalı.'+(oneri?' Beyit kastedilmişse sayfa '+oneri.split('/')[0]+' olmalı.':'');oneri=oneri?d+' ya da '+oneri:d}
   let k=r+'|'+s.no;if(gor.has(k))continue;gor.add(k);ekle('yer',m,s,neden,{g:r,oneri})}}
}
/* genel satır ile alt satırlar: dizinin çoğunda geçerli olan düzen aranır, uymayanlar listelenir */
function kume(M,ekle,kucuk){
 let fiil=[],bag=[],altm=[],yalin=s=>/^\S{1,8}$/u.test(s.bicim)&&!/[+(]|\.\[?-./.test(s.bicim),kac=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 for(let m of M){let G=[[]];for(let s of m.satir)s.ayrac?G.push([]):G.at(-1).push(s)
  for(let L of G){let t=L[0],R=L.slice(1);if(!t||t.alt||!yalin(t)||!R.length)continue
   if(/-$/.test(m.bas)){let A=R.filter(s=>!s.alt);if(R.some(s=>/\.\[?-|-./.test(s.bicim)))fiil.push([m,t,A.flatMap(s=>s.g),R.flatMap(s=>s.g)])}
   else{let q=kac(t.bicim),bagRe=new RegExp('^'+q+'\\s*\\('),altRe=new RegExp('^'+q+' \\S'),cekim=new RegExp('^\\S+$')
    for(let s of R){if(!s.alt||bagRe.test(s.bicim)){if(bagRe.test(s.bicim)&&!s.alt)bag.push([m,t,s])}else if(altRe.test(s.alt.ham)&&cekim.test(s.bicim)&&!/^\S*\+/.test(s.bicim))altm.push([m,t,s])}}
  }}
 let oran=(L,f)=>L.length?L.filter(f).length/L.length:0,F=i=>x=>!eksik(x[1].g,x[i]).length&&!eksik(x[i],x[1].g).length,I=([,t,s])=>!eksik(s.g,t.g).length
 let o2=oran(fiil,F(2)),o3=oran(fiil,F(3)),v=o3>=o2?3:2,yaz=a=>a.slice(0,6).join(', ')+(a.length>6?' ve '+(a.length-6)+' gönderme daha':'')
 kume.oran={fiil:[Math.max(o2,o3),fiil.length],bag:[oran(bag,I),bag.length],alt:[oran(altm,I),altm.length]}
 if(kucuk||kume.oran.fiil[0]>.6)for(let x of fiil)if(!F(v)(x)){let [m,t]=x,g=x[v],a=[...new Set(eksik(t.g,g))],b=[...new Set(eksik(g,t.g))];ekle('genel',m,t,[a.length&&'Genel satırda var, çekimli biçimlerde yok: '+yaz(a)+'.',b.length&&'Çekimli biçimlerde var, genel satırda yok: '+yaz(b)+'.'].filter(Boolean).join(' '))}
 for(let [L,o] of [[bag,kume.oran.bag],[altm,kume.oran.alt]]){if(!kucuk&&o[0]<=.7)continue
  let D=new Map();for(let x of L){let k=x[1];if(!D.has(k))D.set(k,[]);D.get(k).push(x)}
  for(let [t,X] of D){let Y=X.filter(x=>!I(x));if(!Y.length)continue
   /* bir maddede alt satırların çoğu dışarıda kalıyorsa bu bir hata değil, o maddeye özgü bir tercih olabilir */
   if(X.length>=5&&Y.length>X.length/2){ekle('genel',X[0][0],t,Y.length+' alt satırın göndermeleri genel satırda yok. Bu maddede bilinçli bir tercih olabilir.');continue}
   for(let [m,,s] of Y)ekle('genel',m,s,yaz([...new Set(eksik(s.g,t.g))])+' maddenin genel satırında yok.')}}
}
/* bütün tez yüklendiyse yalnızca dizin bölümünü bulur */
function ayikla(metin){
 let L=metin.split(/\r\n?|\n/),R=L.map(s=>satirCoz(s.trim())?1:0),en=[0,0,0],b=-1,son=-99,n=0
 R.forEach((x,i)=>{if(!x)return;if(i-son>60){b=i;n=0}n++;son=i;if(n>en[2])en=[b,i,n]})
 if(!en[2])return {metin,bas:0};let [x,y,t]=en,bas=x;while(bas>0&&x-bas<3&&L[bas-1].trim()&&L[bas-1].length<200)bas--
 let kalan=0;for(let i=y;i>=bas;i--){kalan+=R[i];if(BASLIK.test(L[i].trim())&&/D[İI]Z[İI]N/.test(L[i])&&kalan>=t*.7){bas=i+1;break}}
 return {metin:L.slice(bas,y+1).join('\n'),bas}
}
/* 2. aşama: dizin ile metin */
const sade=s=>s.normalize('NFD').replace(/\u0131/g,'i').replace(/[^\p{L}]/gu,'').toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/\p{M}/gu,''),ozenli=s=>s.normalize('NFC').toLocaleLowerCase('tr').replace(/[^\p{L}\p{M}ʿʾ]/gu,'')
function metinOku(t){
 let S=new Map(),varak=null,sat=0,no=0,X=[]
 for(let ham of t.split(/\r\n?|\n/)){no++;let s=ham.replace(/\u00a0/g,' ').trim();if(!s)continue
  let v=s.match(/^[\[(]?\s*(\d+[abrv]?)\s*[\])]?$/);if(v){varak=v[1];sat=0;continue}
  let m=s.match(/^[\[(]?\s*(\d+[abrv]?\s?\/\s?(?:\d+|b)(?:-(?:[IVXL]+\.)?(?:\d+|b)|\.[IVXL]+-\d+)?)\s*[\])]?\s*[:.]?\s+(.*)$/u),yer,govde
  if(m){yer=duz(m[1]);govde=m[2]}else{sat++;yer=varak?varak+'/'+sat:String(no);govde=s}
  let W=[...govde.matchAll(/[\p{L}ʿʾᶜᵓ][\p{L}\p{M}ʿʾᶜᵓ]*(?:[-'’][\p{L}\p{M}ʿʾᶜᵓ]+)*/gu)].map(x=>({w:x[0],o:ozenli(x[0]),s:sade(x[0]),i:x.index}))
  if(S.has(yer))S.get(yer).W.push(...W),S.get(yer).govde+=' '+govde;else{let q={yer,govde,W};S.set(yer,q);X.push(q)}}
 return {S,X}
}
/* kısaltılmış biçimi açar: b.+dın > baġ+dın, k[…].-ıp > ḳıl+ıp */
function ac(m,b){
 let k=m.bas.replace(/-$/,''),x=b.replace(/\s*\([^)]*\)?\s*$/,'').trim(),e=x.match(/^[-…(\[]*[\p{L}\p{M}ʿʾᶜᵓ]{1,4}(?:\[…\])?\.(.*)$/u)
 if(!e)return {bicim:x,yalin:sade(x)===sade(k),kok:k}
 let ek=e[1].replace(/[\[\]ø]/g,'');return {bicim:k+ek.replace(/^[-+]+/,'').replace(/^\s+/,' '),yalin:!ek.trim(),kok:k,kisa:true}
}
function metinle(M,metin){
 let {S,X}=metinOku(metin),B=[],kul=new Map(),nerede=new Map(),tur0=0,top=0,ekle=(tur,m,s,not,ek={})=>B.push({tur,madde:m?m.bas:'',no:s?s.no:0,satir:s?s.ham:'',not,...ek})
 for(let q of X)for(let w of q.W){if(!nerede.has(w.s))nerede.set(w.s,[]);nerede.get(w.s).push(q.yer)}
 let isaretle=(w,n)=>kul.set(w,(kul.get(w)||0)+n)
 for(let m of M)for(let s of m.satir){if(!s.g)continue;let a=ac(m,s.bicim),parcalar=a.bicim.split(/\s+/).filter(Boolean),h=sade(parcalar[0]||a.kok),k=sade(a.kok),topl=a.yalin&&/-$/.test(m.bas)
  for(let [r,n] of sayac(s.g)){top++;if(/\/$/.test(r))continue;let q=S.get(r),ar=/^(.*\/)(\d+)(?:__|…)(\d+)$/.exec(r)
   if(!q&&ar){let x=S.get(ar[1]+ar[2]),y=S.get(ar[1]+ar[3]);if(x||y)q={yer:r,govde:[x,y].filter(Boolean).map(z=>z.govde).join(' / '),W:[...(x?.W||[]),...(y?.W||[])]}}
   if(!q){let y=(nerede.get(h)||[]).map(z=>[z,uzak(z,r)]).sort((p,z)=>p[1]-z[1])[0];ekle('yeryok',m,s,'Metinde '+r+' diye bir yer yok.'+(y?' “'+a.bicim+'” '+y[0]+' satırında geçiyor.':''),{g:r,oneri:y&&y[1]<=2?y[0]:null});continue}
   let tam=q.W.filter(w=>w.s===h||w.w.includes('-')&&w.w.split('-').some(p=>sade(p)===h)),bas=q.W.filter(w=>w.s.startsWith(k)||w.w.includes('-')&&w.w.split('-').some(p=>sade(p).startsWith(k)))
   if(tam.length&&!topl){tam.forEach((w,i)=>{if(i<n)isaretle(w,1)});if(n>tam.length)ekle('fazla',m,s,r+' '+n+' kez yazılmış, “'+a.bicim+'” o satırda '+tam.length+' kez geçiyor.',{g:r,metin:q.govde});continue}
   if(topl&&bas.length){bas.forEach(w=>w.gen=true);if(n>bas.length)ekle('fazla',m,s,r+' '+n+' kez yazılmış, sözcük o satırda '+bas.length+' kez geçiyor.',{g:r,metin:q.govde});continue}
   if(bas.length){bas.forEach(w=>isaretle(w,1));ekle('bicim',m,s,'“'+a.bicim+'” yerine metinde “'+bas[0].w+'” yazıyor.',{g:r,metin:q.govde});continue}
   let y=(nerede.get(h)||[]).filter(z=>z!==r).map(z=>[z,uzak(z,r)]).sort((p,z)=>p[1]-z[1])[0];ekle('bulunamadi',m,s,'“'+a.bicim+'” bu satırda yok.'+(y?' En yakın geçiş: '+y[0]+'.':''),{g:r,oneri:y&&y[1]<=2?y[0]:null,metin:q.govde})}}
 /* metinde olup dizine girmeyenler */
 let D=new Map(),dizinde=new Set();for(let m of M){dizinde.add(sade(m.bas));for(let s of m.satir)if(s.g)dizinde.add(sade(ac(m,s.bicim).bicim.split(/\s+/)[0]||''))}
 let N=0;for(let q of X)for(let w of q.W){N++;if(kul.has(w)||w.gen)continue;if(!D.has(w.s))D.set(w.s,{w:w.w,y:[],q:q.govde});D.get(w.s).y.push(q.yer)}
 for(let [k,d] of [...D].sort((a,b)=>b[1].y.length-a[1].y.length)){let v=dizinde.has(k);ekle(v?'eksik':'hic',null,null,(v?'Dizinde var, ama şu geçişleri yazılmamış: ':'Dizinde yok. Geçtiği yerler: ')+d.y.slice(0,12).join(', ')+(d.y.length>12?' ve '+(d.y.length-12)+' yer daha':'')+'.',{madde:d.w,adet:d.y.length,g:d.y[0],metin:d.y.length===1?d.q:''})}
 return {B,yer:X.length,sozcuk:N,denetlenen:top}
}
/* iki gönderme arasındaki yazım farkı: yanlış basılan rakamı önermek için */
function uzak(a,b){let T=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)T[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){T[i][j]=Math.min(T[i-1][j]+1,T[i][j-1]+1,T[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])T[i][j]=Math.min(T[i][j],T[i-2][j-2]+1)}return T[a.length][b.length]}
return {oku,ic,metinle,metinOku,ayikla,satirCoz,sirala,kume,parca,sade}
})()
if(typeof module!=='undefined')module.exports=Saglama
