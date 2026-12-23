/* Bir sözcüğün 1300 yılı. Aynı sesi karşılayan harfler dönemden döneme birbirine dönüşür.
   Yazıda gösterilmeyen ses komşu harfin içinden doğar, düşen ses komşusuna karışır. */
;(()=>{
const DON={kok:['Köktürk',8],kar:['Karahanlı',11],cag:['Çağatay',15],ozb:['Özbekçe',21],eat:['Eski Anadolu',14],osm:['Osmanlı',19],tt:['Türkiye Türkçesi',21]}
const KOL={bati:['kok','eat','osm','tt'],dogu:['kok','kar','cag','ozb']}
/* köşeli ayraç: açıklamada izlenen ses */
const S={
 ayak:{sira:'ADBK',vurgu:'D',oku:{kok:'a[d]aḳ',kar:'a[ḏ]aḳ',cag:'a[y]aġ',ozb:'o[y]oq',eat:'a[y]aḳ',osm:'a[y]aḳ',tt:'a[y]ak'},
  not:'Köktürkçedeki d, Karahanlıda ḏ olur, sonra iki kolda da y’ye döner. Kâşgarlı Mahmud 11. yüzyılda y’li ve z’li biçimleri de boy boy kaydeder.'},
 su:{sira:'SUB',vurgu:'B',oku:{kok:'su[b]',kar:'su[w]',cag:'su',ozb:'su[v]',eat:'ṣu',osm:'ṣu',tt:'su'},
  not:'Sondaki b önce w olur, Özbekçede v olarak yaşar, Batı kolunda düşer. İzi bugün “suyu” ve “suyun” derken araya giren y’de duyulur.'},
 tanrı:{sira:'TENRI',vurgu:'N',oku:{kok:'te[ŋ]ri',kar:'te[ŋ]ri',cag:'te[ŋ]ri',ozb:'ta[ng]ri',eat:'ta[ŋ]rı',osm:'ta[ŋ]rı',tt:'ta[n]rı'},
  not:'Orhun yazıtlarında hem gök hem Tanrı demektir. Batı kolunda ünlüler kalınlaşır, geniz n’si (ŋ) bugün n’ye dönmüştür.'},
 göz:{sira:'KOZ',vurgu:'K',oku:{kok:'[k]öz',kar:'[k]öz',cag:'[k]öz',ozb:'[k]oʻz',eat:'[g]öz',osm:'[g]öz',tt:'[g]öz'},
  not:'Batı kolunda söz başındaki k, g’ye döner. Arap harfli yazı ikisini ayırmadığı için değişim yazıda görünmez, yalnızca okunuşta kalır.'}}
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
let soz='ayak',kol='bati',t=0,oynuyor=false,ist=0,hedef=null,gosteri=''
const yol={}
function ciz(){
 let D=KOL[kol],i=3;while(i&&t<bas[i])i--
 let u=0;if(i<3&&t>son[i])u=(t-son[i])/GEC;let j=Math.min(3,i+(u>0?1:0)),x=D[i],y=D[u>0?j:Math.min(3,i+1)]
 let G=i===3&&!u?gecis(soz,D[2],D[3]):gecis(soz,x,y);if(i===3&&!u)u=1
 let var_=new Set()
 G.forEach(([id,cs])=>{let h=S[soz].sira.indexOf(id),g=.05*(S[soz].sira.length-1),v=yum(Math.min(1,Math.max(0,(u-h*.05)/(1-g)))),d=''
  for(let [p,q] of cs){d+='M';for(let k=0;k<p.length;k+=2)d+=(k?'L':'')+(p[k]+(q[k]-p[k])*v).toFixed(1)+' '+(p[k+1]+(q[k+1]-p[k+1])*v).toFixed(1);d+='Z'}
  if(!yol[id]){yol[id]=document.createElementNS(NS,'path');svg.append(yol[id])}
  yol[id].setAttribute('d',d);yol[id].setAttribute('class',id===S[soz].vurgu?'sV':'');var_.add(id)})
 G.forEach(([id])=>svg.append(yol[id]))
 let e=u>0&&u<1&&i<3?Math.sin(Math.PI*yum(u))**.8*8.5*G.guc:0;if(e>.25){bulan.setAttribute('stdDeviation',e.toFixed(2));svg.setAttribute('filter','url(#sAkis)')}else svg.removeAttribute('filter')
 for(let id in yol)if(!var_.has(id)){yol[id].remove();delete yol[id]}
 let s=u>=.5&&i<3?i+1:i,d=D[s],yy=Math.round(DON[D[i]][1]+(i<3?DON[D[i+1]][1]-DON[D[i]][1]:0)*(i<3?u:0))
 cubuk.value=t;cubuk.style.setProperty('--p',t/TOP*100+'%');$('sYuz').textContent=yy+'. yüzyıl'
 if(gosteri!==soz+d){gosteri=soz+d;$('sOku').replaceChildren(...S[soz].oku[d].split(/(\[.*?\])/).filter(Boolean).map(z=>z[0]==='['?el('b',z.slice(1,-1)):z));$('sDonem').textContent=DON[d][0]
  cubuk.setAttribute('aria-valuetext',DON[d][0]+', '+DON[d][1]+'. yüzyıl: '+S[soz].oku[d].replace(/[\[\]]/g,''));dis.setAttribute('aria-label',DON[d][0]+' yazısıyla '+soz)
  ;[...$('sDur').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===s))}
}
function kare(z){
 let dt=Math.min(.05,(z-ist)/1000);ist=z
 if(hedef!=null){let f=hedef.t-t,a=dt*hedef.h;if(Math.abs(f)<=a){t=hedef.t;let s=hedef.s;hedef=null;ciz();if(s)s()}else{t+=Math.sign(f)*a;ciz()}}
 else if(oynuyor){t=Math.min(TOP,t+dt);ciz();if(t>=TOP)dur()}
 if(hedef!=null||oynuyor)requestAnimationFrame(kare)
}
const basla=()=>requestAnimationFrame(z=>{ist=z;kare(z)})
function dugme(){$('sOyna').innerHTML=oynuyor?'<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M216 48v160a16 16 0 0 1-16 16h-40a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h40a16 16 0 0 1 16 16ZM96 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h40a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Z"/></svg>':'<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M240 128a15.7 15.7 0 0 1-7.6 13.5L88.3 229.7a16 16 0 0 1-16.2.3A15.9 15.9 0 0 1 64 216.2V39.8a15.9 15.9 0 0 1 8.1-13.8 16 16 0 0 1 16.2.3l144.1 88.2A15.7 15.7 0 0 1 240 128Z"/></svg>';$('sOyna').setAttribute('aria-label',oynuyor?'Durdur':'Oynat')}
function dur(){oynuyor=false;dugme()}
function oynat(){let calis=oynuyor||hedef!=null;if(t>=TOP)t=0;hedef=null;oynuyor=true;dugme();if(!calis)basla()}
function git(x,s,h=3.2){let calis=oynuyor||hedef!=null;dur();hedef={t:x,s,h:Math.max(h,Math.abs(x-t)/1.4)};if(!calis)basla()}
function duraklar(){$('sDur').replaceChildren(...KOL[kol].map((d,k)=>{let b=el('button');b.style.left=orta[k]/TOP*100+'%';b.append(el('strong',S[soz].oku[d].replace(/[\[\]]/g,'')),el('span',DON[d][0]),el('small',DON[d][1]===21?'bugün':DON[d][1]+'. yüzyıl'));b.onclick=()=>git(orta[k]);return b}));gosteri=''}
function sec(){for(let b of $('sSec').children)b.setAttribute('aria-pressed',b.textContent===soz);for(let b of $('sKol').children)b.setAttribute('aria-pressed',b.dataset.k===kol);$('sNot').textContent=S[soz].not;duraklar()}
Object.keys(S).forEach(k=>{let b=el('button',k);b.onclick=()=>{if(k===soz)return oynat();dur();hedef=null;dis.classList.add('sil');setTimeout(()=>{soz=k;t=0;sec();ciz();dis.classList.remove('sil');setTimeout(oynat,250)},220)};$('sSec').append(b)})
for(let b of $('sKol').children)b.onclick=()=>{if(b.dataset.k===kol)return;let yeni=()=>{kol=b.dataset.k;t=0;sec();ciz();oynat()};t>son[0]?git(0,yeni,9):yeni()}
$('sOyna').onclick=()=>oynuyor?dur():oynat()
const adim=y=>{let i=orta.findIndex(o=>Math.abs(o-t)<.12);git(y>0?orta.find(o=>o>t+.12)??TOP:[...orta].reverse().find(o=>o<t-.12)??0)}
$('sGeri').onclick=()=>adim(-1);$('sIleri').onclick=()=>adim(1)
cubuk.max=TOP;cubuk.oninput=()=>{dur();hedef=null;t=+cubuk.value;ciz()}
sec();ciz();dugme();window.sozcukGit=(s,k,x)=>{dur();hedef=null;soz=s;kol=k;t=x;sec();ciz()}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setTimeout(()=>{if(!scrollY&&t===0)oynat()},500)
})()
