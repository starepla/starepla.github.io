/* Bir sözcüğün 1300 yılı. Aynı sesi karşılayan harfler dönemden döneme birbirine dönüşür.
   Yazıda gösterilmeyen ses komşu harfin içinden doğar, düşen ses komşusuna karışır. */
;(()=>{
const DON={uyg:['Eski Uygur',10],kok:['Köktürk',8],kar:['Karahanlı',11],cag:['Çağatay',15],ozb:['Özbekçe',21],eat:['Eski Anadolu',14],osm:['Osmanlı',19],tt:['Türkiye Türkçesi',21]}
const KOL={bati:['kok','eat','osm','tt'],dogu:['kok','kar','cag','ozb']}
/* köşeli ayraç: açıklamada izlenen ses */
const S={
 Alper:{sira:'ALPR',vurgu:'R',oku:{kok:'alp [er]',kar:'alp [er]',cag:'alp [er]',ozb:'alp [er]',eat:'alp [er]',osm:'alp [er]',tt:'Alp[er]'}},
 Yıldız:{ilk:'uyg',sira:'YULDVZ',vurgu:'D',oku:{uyg:'yul[t]uz',kar:'yul[d]uz',cag:'yul[d]uz',ozb:'yul[d]uz',eat:'yıl[d]uz',osm:'yıl[d]ız',tt:'Yıl[d]ız'}},
 dil:{sira:'DIL',vurgu:'D',oku:{kok:'[t]il',kar:'[t]il',cag:'[t]il',ozb:'[t]il',eat:'[d]il',osm:'[d]il',tt:'[d]il'}}}
/* yazıtlarda geçmeyen sözcük kendi en eski yazısıyla başlar */
const ilkDon=w=>S[w].ilk||'kok',donemler=(w,k)=>[ilkDon(w),...KOL[k].slice(1)]
const UC=1.5,DUR=1,GEC=1.8,TOP=2*UC+2*DUR+3*GEC
const bas=[0,UC+GEC,UC+2*GEC+DUR,UC+3*GEC+2*DUR],son=[UC,UC+GEC+DUR,UC+2*GEC+2*DUR,TOP],orta=bas.map((b,i)=>(b+son[i])/2)
const el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
const NS='http://www.w3.org/2000/svg',svg=$('sGrup'),dis=$('sSvg'),bulan=$('sBulan'),cubuk=$('sCubuk')

const {harf}=Morf
const onbellek=new Map()
function gecis(soz,x,y){
 let k=soz+x+y;if(onbellek.has(k))return onbellek.get(k)
 let a=SOZ_VERI[soz][x],b=SOZ_VERI[soz][y],ids=[...S[soz].sira],kom=(o,i)=>{let p=ids.indexOf(i);for(let d=1;d<ids.length;d++)for(let q of [p-d,p+d])if(o[ids[q]])return ids[q]}
 let G=ids.filter(i=>a[i]||b[i]).map(i=>[i,harf(a[i]||a[kom(a,i)],b[i]||b[kom(b,i)])]);
 /* yazıda karşılığı olmayan ses, içinden doğduğu harfin altında çizilir */
 G.sort((p,q)=>(a[q[0]]&&b[q[0]]?0:1)-(a[p[0]]&&b[p[0]]?0:1));let yol_=0,say=0;for(let [,cs] of G)for(let [p,q] of cs)for(let i=0;i<p.length;i+=2){yol_+=Math.hypot(p[i]-q[i],p[i+1]-q[i+1]);say++}G.guc=Math.min(1,yol_/say/45)
 onbellek.set(k,G);return G
}
const yum=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2
/* --- oynatıcı --- */
/* döngü: ileri oynar, bugünden en eski yazıya geri sarar, orada sıradaki sözcüğe dönüşüp yeniden başlar */
const GERI=3.4,ARA=1.7
let soz='Alper',kol='bati',t=0,oynuyor=false,ist=0,hedef=null,gosteri='',evre='ileri',e_=0,yeni=null,serbest=true,suruyor=false,gorunur=true,cizili=''
const yol={}
function ciz(){
 let D=donemler(soz,kol),i=3;while(i&&t<bas[i])i--
 let u=0;if(i<3&&t>son[i])u=(t-son[i])/GEC;let j=Math.min(3,i+(u>0?1:0)),x=D[i],y=D[u>0?j:Math.min(3,i+1)]
 let G=i===3&&!u?gecis(soz,D[2],D[3]):gecis(soz,x,y);if(i===3&&!u)u=1
 cubuk.value=t;cubuk.style.setProperty('--p',t/TOP*100+'%')
 let im=soz+x+y+u;if(im===cizili)return;cizili=im
 let var_=new Set()
 G.forEach(([id,cs])=>{let h=S[soz].sira.indexOf(id),g=.05*(S[soz].sira.length-1),v=yum(Math.min(1,Math.max(0,(u-h*.05)/(1-g)))),d=''
  for(let [p,q] of cs){d+='M';for(let k=0;k<p.length;k+=2)d+=(k?'L':'')+(p[k]+(q[k]-p[k])*v).toFixed(1)+' '+(p[k+1]+(q[k+1]-p[k+1])*v).toFixed(1);d+='Z'}
  if(!yol[id]){yol[id]=document.createElementNS(NS,'path');svg.append(yol[id])}
  yol[id].setAttribute('d',d);yol[id].setAttribute('class',id===S[soz].vurgu?'sV':'');var_.add(id)})
 G.forEach(([id])=>svg.append(yol[id]))
 let e=u>0&&u<1&&i<3?Math.sin(Math.PI*yum(u))**.8*8.5*G.guc:0;if(e>.25){bulan.setAttribute('stdDeviation',e.toFixed(2));svg.setAttribute('filter','url(#sAkis)')}else svg.removeAttribute('filter')
 for(let id in yol)if(!var_.has(id)){yol[id].remove();delete yol[id]}
 let s=u>=.5&&i<3?i+1:i,d=D[s]
 yazi(soz,d)
}
/* iki ayrı sözcüğün en eski harfleri sırayla birbirine dönüşür */
const eslem=new Map()
function sozGecisi(a,b,u){
 let k=a+'>'+b,G=eslem.get(k)
 if(!G){let A=SOZ_VERI[a][ilkDon(a)],B=SOZ_VERI[b][ilkDon(b)],p=[...S[a].sira].filter(i=>A[i]),q=[...S[b].sira].filter(i=>B[i]),n=Math.max(p.length,q.length),sec_=(l,i)=>l[Math.min(l.length-1,Math.floor(i*l.length/n))]
  G=Array.from({length:n},(_,i)=>{let x=sec_(p,i),y=sec_(q,i);return [harf(A[x],B[y]),x===S[a].vurgu?1:0,y===S[b].vurgu?1:0]});eslem.set(k,G)}
 let v=yum(u);svg.replaceChildren(...G.map(([cs,c0,c1])=>{let d='';for(let [p,q] of cs){d+='M';for(let k=0;k<p.length;k+=2)d+=(k?'L':'')+(p[k]+(q[k]-p[k])*v).toFixed(1)+' '+(p[k+1]+(q[k+1]-p[k+1])*v).toFixed(1);d+='Z'}
  let c=c0+(c1-c0)*v,y=document.createElementNS(NS,'path');y.setAttribute('d',d);y.style.fill=`rgb(255 ${Math.round(255-100*c)} ${Math.round(255-127*c)})`;return y}))
 for(let id in yol)delete yol[id];cizili=''
 let e=Math.sin(Math.PI*v)**.8*9;if(e>.25){bulan.setAttribute('stdDeviation',e.toFixed(2));svg.setAttribute('filter','url(#sAkis)')}else svg.removeAttribute('filter')
 $('sOku').parentNode.style.opacity=Math.abs(2*u-1);if(u>=.5)yazi(b,ilkDon(b))
}
function yazi(w,d){if(gosteri===w+d)return;gosteri=w+d;$('sOku').replaceChildren(...S[w].oku[d].split(/(\[.*?\])/).filter(Boolean).map(z=>z[0]==='['?el('b',z.slice(1,-1)):z));$('sDonem').textContent=DON[d][0]+(DON[d][1]===21?'':', '+DON[d][1]+'. yüzyıl')
 cubuk.setAttribute('aria-valuetext',DON[d][0]+', '+DON[d][1]+'. yüzyıl: '+S[w].oku[d].replace(/[\[\]]/g,''));dis.setAttribute('aria-label',DON[d][0]+' yazısıyla '+w)}
/* yarım kalan geri sarma ya da sözcük geçişi kapatılır */
function topla(){if(evre==='sozcuk'){svg.replaceChildren();soz=yeni;t=0;sec();$('sOku').parentNode.style.opacity=1}evre='ileri';e_=0}
function ilerle(dt){
 if(evre==='ileri'){t=Math.min(TOP,t+dt);ciz();if(t>=TOP){evre='geri';e_=0}}
 else if(evre==='geri'){e_=Math.min(1,e_+dt/GERI);t=TOP*(1-(e_-Math.sin(2*Math.PI*e_)/(2*Math.PI)));ciz();if(e_>=1){t=0;ciz();e_=0;let l=Object.keys(S);yeni=l[(l.indexOf(soz)+1)%l.length];evre=serbest?'sozcuk':'ileri'}}
 else{e_=Math.min(1,e_+dt/ARA);sozGecisi(soz,yeni,e_);if(e_>=1){topla();ciz()}}
}
function kare(z){
 let dt=Math.min(.05,(z-ist)/1000);ist=z
 if(hedef!=null){let f=hedef.t-t,a=dt*hedef.h;if(Math.abs(f)<=a){t=hedef.t;let s=hedef.s;hedef=null;ciz();if(s)s()}else{t+=Math.sign(f)*a;ciz()}}
 else if(oynuyor)ilerle(dt)
 suruyor=gorunur&&(hedef!=null||oynuyor);if(suruyor)requestAnimationFrame(kare)
}
const basla=()=>{if(suruyor||!gorunur)return;suruyor=true;requestAnimationFrame(z=>{ist=z;kare(z)})}
function dugme(){$('sOyna').innerHTML=oynuyor?'<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M216 48v160a16 16 0 0 1-16 16h-40a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h40a16 16 0 0 1 16 16ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Z"/></svg>':'<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M240 128a15.7 15.7 0 0 1-7.6 13.5L88.3 229.7a16 16 0 0 1-16.2.3A15.9 15.9 0 0 1 64 216.2V39.8a15.9 15.9 0 0 1 8.1-13.8 16 16 0 0 1 16.2.3l144.1 88.2A15.7 15.7 0 0 1 240 128Z"/></svg>';$('sOyna').setAttribute('aria-label',oynuyor?'Durdur':'Oynat')}
function dur(){oynuyor=false;dugme()}
function oynat(){if(evre==='geri')evre='ileri';if(t>=TOP){evre='geri';e_=0}hedef=null;oynuyor=true;dugme();basla()}
function git(x,s,h=3.2){dur();topla();hedef={t:x,s,h:Math.max(h,Math.abs(x-t)/1.4)};basla()}
function duraklar(){$('sDur').replaceChildren(...KOL[kol].map((d,k)=>{let b=el('i');b.style.left=orta[k]/TOP*100+'%';return b}));gosteri=''}
function sec(){for(let b of $('sSec').children)b.setAttribute('aria-pressed',b.textContent===soz);for(let b of $('sKol').children)b.setAttribute('aria-pressed',b.dataset.k===kol);duraklar()}
Object.keys(S).forEach(k=>{let b=el('button',k);b.onclick=()=>{serbest=false;topla();if(k===soz)return oynat();dur();hedef=null;dis.classList.add('sil');setTimeout(()=>{soz=k;t=0;sec();ciz();dis.classList.remove('sil');setTimeout(oynat,250)},220)};$('sSec').append(b)})
for(let b of $('sKol').children)b.onclick=()=>{if(b.dataset.k===kol)return;let yeni=()=>{kol=b.dataset.k;t=0;sec();ciz();oynat()};topla();t>son[0]?git(0,yeni,9):yeni()}
$('sOyna').onclick=()=>oynuyor?dur():oynat()
const adim=y=>{let i=orta.findIndex(o=>Math.abs(o-t)<.12);git(y>0?orta.find(o=>o>t+.12)??TOP:[...orta].reverse().find(o=>o<t-.12)??0)}
$('sGeri').onclick=()=>adim(-1);$('sIleri').onclick=()=>adim(1)
cubuk.max=TOP;cubuk.oninput=()=>{let v=+cubuk.value;dur();topla();hedef=null;cubuk.value=v;t=+cubuk.value;ciz()}
/* kontroller: farede üzerine gelince, dokunmatikte dokununca görünür */
const kap=$('soz');let sakla=0
const ac=(v,sn)=>{clearTimeout(sakla);kap.classList.toggle('acik',v);if(v&&sn)sakla=setTimeout(()=>oynuyor?ac(false):ac(true,sn),sn*1000)}
kap.onpointerenter=e=>{if(e.pointerType==='mouse')ac(true)};kap.onpointerleave=e=>{if(e.pointerType==='mouse'&&!e.buttons)ac(false)}
let fare=true;kap.addEventListener('pointerdown',e=>{fare=e.pointerType==='mouse'})
addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&!kap.contains(e.target))ac(false)})
kap.onclick=e=>{let ic=e.composedPath().some(x=>x.classList?.contains('sOynatici'));if(fare){if(!ic)oynuyor?dur():oynat()}else ac(ic?true:!kap.classList.contains('acik'),4)}
document.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!kap.contains(e.target))ac(false)})
sec();ciz();dugme();window.sozcukGit=(s,k,x)=>{dur();topla();hedef=null;soz=s;kol=k;t=x;sec();ciz()}
/* ekranda görünürken döner; hareket azaltma açıksa kendiliğinden başlamaz */
let ilk=!matchMedia('(prefers-reduced-motion:reduce)').matches
new IntersectionObserver(g=>{gorunur=g[g.length-1].isIntersecting;if(!gorunur)return;if(ilk){ilk=false;setTimeout(()=>{if(t===0&&!oynuyor&&hedef==null)oynat()},500)}else if(oynuyor||hedef!=null)basla()},{threshold:.35}).observe(dis)
})()
