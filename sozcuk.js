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

/* --- biçim dönüştürme --- */
const alan=c=>{let a=0,n=c.length;for(let i=0;i<n;i+=2){let j=(i+2)%n;a+=c[i]*c[j+1]-c[j]*c[i+1]}return a/2}
const orta2=c=>{let x=0,y=0,n=c.length/2;for(let i=0;i<c.length;i+=2){x+=c[i];y+=c[i+1]}return [x/n,y/n]}
function boylam(c){let n=c.length/2,t=new Float64Array(n+1);for(let i=0;i<n;i++){let j=(i+1)%n;t[i+1]=t[i]+Math.hypot(c[2*j]-c[2*i],c[2*j+1]-c[2*i+1])}let L=t[n]||1;for(let i=0;i<=n;i++)t[i]/=L;return t}
function nokta(c,t,u){u-=Math.floor(u);let a=0,b=t.length-1;while(b-a>1){let m=a+b>>1;t[m]<=u?a=m:b=m}let n=c.length/2,j=(a+1)%n,k=(u-t[a])/((t[a+1]-t[a])||1);return [c[2*a]+(c[2*j]-c[2*a])*k,c[2*a+1]+(c[2*j+1]-c[2*a+1])*k]}
/* iki kapalı çizgiyi en az burkulacak başlangıçtan eşler; iki uçta da asıl köşeler korunur */
function esle(p,q){
 let tp=boylam(p),tq=boylam(q),N=60,A=[],B=[],ca=orta2(p),cb=orta2(q),sa=1e-6,sb=1e-6
 for(let i=0;i<N;i++){let a=nokta(p,tp,i/N),b=nokta(q,tq,i/N);a=[a[0]-ca[0],a[1]-ca[1]];b=[b[0]-cb[0],b[1]-cb[1]];A.push(a);B.push(b);sa+=a[0]**2+a[1]**2;sb+=b[0]**2+b[1]**2}
 let k=Math.sqrt(sa/sb),en=1/0,s=0;for(let o=0;o<N;o++){let e=0;for(let i=0;i<N;i++){let b=B[(i+o)%N];e+=(A[i][0]-b[0]*k)**2+(A[i][1]-b[1]*k)**2}if(e<en){en=e;s=o/N}}
 let u=[];for(let i=0;i<tp.length-1;i++)u.push(tp[i]);for(let i=0;i<tq.length-1;i++)u.push((tq[i]-s+1)%1);u.sort((a,b)=>a-b)
 let P=[],Q=[],on=-1;for(let t of u){if(t-on<1e-4)continue;on=t;P.push(...nokta(p,tp,t));Q.push(...nokta(q,tq,t+s))}return [P,Q]
}
const kutu=c=>{let a=[1/0,1/0,-1/0,-1/0];for(let i=0;i<c.length;i+=2){a[0]=Math.min(a[0],c[i]);a[1]=Math.min(a[1],c[i+1]);a[2]=Math.max(a[2],c[i]);a[3]=Math.max(a[3],c[i+1])}return a}
/* eşi olmayan parça, karşı biçimin üzerindeki denk noktaya büzülür */
function buzul(c,kendi,karsi){let [x,y]=orta2(c),a=kutu(kendi),b=kutu(karsi),hx=b[0]+(x-a[0])/((a[2]-a[0])||1)*(b[2]-b[0]),hy=b[1]+(y-a[1])/((a[3]-a[1])||1)*(b[3]-b[1]),en=1/0,n=[hx,hy];for(let i=0;i<karsi.length;i+=2){let d=(karsi[i]-hx)**2+(karsi[i+1]-hy)**2;if(d<en){en=d;n=[karsi[i],karsi[i+1]]}}let o=[];for(let i=0;i<c.length;i+=2)o.push(alan(c)<0?hx:n[0],alan(c)<0?hy:n[1]);return o}
function harf(a,b){
 let R=[],B=(x,y)=>Math.abs(alan(y))-Math.abs(alan(x)),da=a.filter(c=>alan(c)>0).sort(B),db=b.filter(c=>alan(c)>0).sort(B),ga=da[0],gb=db[0]
 for(let [x,y] of [[da,db],[a.filter(c=>alan(c)<0).sort(B),b.filter(c=>alan(c)<0).sort(B)]]){
  y=y.slice();for(let c of x){let d=c===ga&&y[0]===gb?0:-1;if(d<0&&y.length){let m=orta2(c),en=1/0;y.forEach((e,i)=>{if(e===gb&&c!==ga)return;let n=orta2(e),v=Math.hypot(m[0]-n[0],m[1]-n[1]);if(v<en){en=v;d=i}})}
   if(d<0)R.push([c,buzul(c,ga,gb)]);else R.push(esle(c,y.splice(d,1)[0]))}
  for(let e of y)R.push([buzul(e,gb,ga),e])
 }return R
}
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
