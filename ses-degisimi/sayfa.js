;(()=>{
const {$,kopyala}=Site,NS='http://www.w3.org/2000/svg',{harf}=Morf,D=Ses.D,L=Object.keys(D),sade=matchMedia('(prefers-reduced-motion:reduce)').matches
const RENK={Oğuz:'#ff9b80',Karluk:'#f2c14e','Kıpçak':'#8fd6de',Sibirya:'#c3b1f5',Ogur:'#9fdc9a'}
/* etiketin noktaya göre yeri */
const YER={tr:[0,-20,'middle'],az:[0,38,'middle'],tk:[-6,38,'middle'],uz:[14,-16,'middle'],ug:[18,36,'middle'],kk:[0,-20,'middle'],ky:[16,-18,'start'],tt:[4,-24,'middle'],ba:[18,20,'start'],krc:[2,-20,'middle'],alt:[-16,30,'end'],kjh:[-6,-22,'end'],tyv:[18,16,'start'],sah:[0,44,'middle'],chv:[-18,2,'end']}
const el=(t,o={},m)=>{let e=document.createElementNS(NS,t);for(let k in o)e.setAttribute(k,o[k]);if(m!=null)e.textContent=m;return e},h=(t,c,m)=>{let e=document.createElement(t);if(c)e.className=c;if(m!=null)e.textContent=m;return e}
const HAZIR=['adak','tāg','yulduz','yōl','köz','tāş','sekiz','kudruk','kulgak'],goster=s=>s.replace(/O/g,'oʻ')
let eski='adak',dil='kjh',ornek=null,sonuc={},kural=null,oyna=0,oy=null
/* harita */
const har=$('harita');har.append(el('path',{d:HARITA.d,class:'kara'}));const halka=el('circle',{class:'halka',cx:HARITA.yer.merkez[0],cy:HARITA.yer.merkez[1],r:0});har.append(halka)
const N={};for(let l of L){let [x,y]=HARITA.yer[l],[dx,dy,a]=YER[l],g=el('g',{class:'dil',tabindex:0,role:'button',style:'--r:'+RENK[D[l].kol]});g.append(el('circle',{cx:x,cy:y,r:30,class:'alan'}),el('circle',{cx:x,cy:y,r:7,class:'nokta'}),el('text',{x:x+dx,y:y+dy,'text-anchor':a}));N[l]=g;har.append(g);g.onclick=()=>sec(l);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sec(l)}}}
for(let k in RENK){let s=h('span','',k);s.style.setProperty('--r',RENK[k]);$('kollar').append(s)}
function gercek(l){return ornek?ornek.g[l]:undefined}
function hesapla(){
 ornek=ORNEK.find(o=>o.eski===eski)||null;sonuc={};let m=HARITA.yer.merkez
 for(let l of L){let r=Ses.uygula(eski,l),g=gercek(l);sonuc[l]=r;r.uyum=g?Ses.ayni(l,r.son,[g[0]]):null
  let G=N[l],t=G.querySelector('text');t.textContent=g?g[0]:'*'+r.son;G.classList.toggle('ayrik',r.uyum===false);G.classList.toggle('yok',ornek&&!g);G.setAttribute('aria-label',D[l].ad+': '+(g?g[0]:'beklenen '+r.son))
  if(!sade){let u=Math.hypot(HARITA.yer[l][0]-m[0],HARITA.yer[l][1]-m[1]);G.animate([{opacity:0},{opacity:0,offset:.01},{opacity:1}],{duration:420,delay:u*1.5,fill:'backwards'})}}
 if(!sade)halka.animate([{r:0,opacity:.9},{r:820,opacity:0}],{duration:1500,easing:'linear'})
 tablo();ses()
}
/* büyük sözcük */
const grup=$('hHarf'),bulan=$('hBulan')
function hizala(a,b){
 let n=a.length,m=b.length,V='aeıioöuüäəéăĕāēīōūȫǖȳǟ',c=(x,y)=>x===y?0:V.includes(x)===V.includes(y)?1:2.4,T=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i?j?0:i*1.1:j*1.1))
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)T[i][j]=Math.min(T[i-1][j-1]+c(a[i-1],b[j-1]),T[i-1][j]+1.1,T[i][j-1]+1.1)
 let o=[],i=n,j=m;while(i||j){if(i&&j&&Math.abs(T[i][j]-T[i-1][j-1]-c(a[i-1],b[j-1]))<1e-9)o.unshift([--i,--j]);else if(i&&Math.abs(T[i][j]-T[i-1][j]-1.1)<1e-9)o.unshift([--i,-1]);else o.unshift([-1,--j])}return o
}
function diz(s){let x=0,P=[];for(let c of s){let k=LATIN_VERI[c];if(!k){P.push(null);continue}P.push([k[1],x]);x+=k[0]}let q=Math.min(.3,560/(x||1));return P.map(p=>p&&p[0].map(c=>c.map((v,i)=>i%2?v*q+72:(v+p[1]-x/2)*q)))}
const yol=cs=>cs.map(c=>{let d='M';for(let i=0;i<c.length;i+=2)d+=(i?'L':'')+c[i].toFixed(1)+' '+c[i+1].toFixed(1);return d+'Z'}).join('')
function sabit(s,degisen=new Set){cancelAnimationFrame(oy);let P=diz(s);grup.removeAttribute('filter');grup.replaceChildren(...P.filter(Boolean).map((cs,i)=>el('path',{d:yol(cs),class:degisen.has(i)?'sV':''})));$('hSvg').setAttribute('aria-label',s)}
const yum=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2
function morf(a,b,son){
 let A=[...a],B=[...b],H=hizala(A,B),pa=diz(a),pb=diz(b),yakin=(k,n,P)=>{for(let d=1;d<H.length;d++)for(let q of [n-d,n+d]){let i=H[q]?.[k];if(i>=0&&P[i])return P[i]}},dg=new Set(H.filter(([i,j])=>j>=0&&(i<0||A[i]!==B[j])).map(x=>x[1]))
 if(sade){sabit(b,dg);son();return}
 let G=H.map(([i,j],n)=>[harf(pa[i]||yakin(0,n,pa),pb[j]||yakin(1,n,pb)),i>=0&&j>=0,i<0||j<0||A[i]!==B[j]]).sort((p,q)=>p[1]-q[1]),P=G.map(g=>el('path',{class:g[2]?'sV':''})),t0=null;grup.replaceChildren(...P)
 const kare=z=>{t0??=z;let u=Math.min(1,(z-t0)/720),v=yum(u);G.forEach(([cs],k)=>{let d='';for(let [p,q] of cs){d+='M';for(let m=0;m<p.length;m+=2)d+=(m?'L':'')+(p[m]+(q[m]-p[m])*v).toFixed(1)+' '+(p[m+1]+(q[m+1]-p[m+1])*v).toFixed(1);d+='Z'}P[k].setAttribute('d',d)})
  let e=Math.sin(Math.PI*v)*5;if(e>.25&&u<1){bulan.setAttribute('stdDeviation',e.toFixed(2));grup.setAttribute('filter','url(#hAkis)')}else grup.removeAttribute('filter')
  if(u<1)oy=requestAnimationFrame(kare);else{sabit(b,dg);son()}};cancelAnimationFrame(oy);oy=requestAnimationFrame(kare)
}
/* seçili lehçe */
function adimlar(){let r=sonuc[dil],a=r.adim.map(x=>({ad:x.ad,a:x.a,once:goster(x.once),sonra:goster(x.sonra)})),s=goster(r.ham);if(s!==r.son)a.push({ad:'yazım',a:'Bugünkü alfabede bu sesler böyle yazılır.',once:s,sonra:r.son});return a}
function ses(){
 let r=sonuc[dil],g=gercek(dil),A=adimlar(),no=++oyna;for(let l of L){N[l].classList.toggle('secili',l===dil);N[l].setAttribute('aria-pressed',l===dil)}har.append(N[dil]);vurgu(null)
 $('lAd').textContent=D[dil].ad;$('lKol').textContent=D[dil].kol+' kolu';$('lKol').style.setProperty('--r',RENK[D[dil].kol])
 $('adim').replaceChildren(...A.map((x,i)=>{let li=h('li'),b=h('button');b.append(h('b','',x.ad),h('span','',x.once+' → '+x.sonra),h('small','',x.a));b.onclick=()=>{if(x.ad!=='yazım')vurgu(kural===x.ad?null:x.ad)};b.setAttribute('aria-pressed','false');b.dataset.ad=x.ad;li.append(b);return li}))
 if(!A.length)$('adim').append(h('li','bos','Bu sözcükte kural işlemiyor; eski biçim olduğu gibi kalıyor.'))
 let s=$('sonuc');s.replaceChildren();s.className='';$('ek').textContent=''
 if(g){s.append(h('b','',g[0]+(g[1]?' ('+g[1]+')':'')),' '+(r.uyum?'bugünkü biçim. Kurallar tutuyor.':'bugünkü biçim. Kurallar '+r.son+' veriyor.'));if(!r.uyum){s.className='ayrik';$('ek').textContent=AYRIK[eski]?.[dil]||''}}
 else if(ornek)s.append('Bu kökten gelen sözcük burada temel anlamıyla kullanılmıyor. Kurallara göre ',h('b','','*'+r.son),' olurdu.')
 else s.append(h('b','','*'+r.son),' kuralların verdiği biçim. Gerçek biçimi sözlükten denetleyin.')
 if(!$('ek').textContent&&D[dil].not)$('ek').textContent=D[dil].not
 sabit(goster(eski));let i=0;const li=$('adim').children
 const ileri=()=>{if(no!==oyna)return;if(i>=A.length){for(let x of li)x.classList.remove('simdi');return}let x=A[i];for(let k=0;k<li.length;k++)li[k].classList.toggle('simdi',k===i);i++;morf(x.once,x.sonra,()=>setTimeout(ileri,520))}
 if(sade){if(A.length)sabit(r.son)}else setTimeout(ileri,750)
 try{history.replaceState(null,'','#'+encodeURIComponent(eski)+'/'+dil)}catch{}
}
/* aynı kuralın işlediği lehçeler */
function vurgu(ad){kural=ad;let k=0;for(let l of L){let v=!ad||sonuc[l].adim.some(x=>x.ad===ad);if(ad&&v)k++;N[l].classList.toggle('sonuk',!v)}for(let b of $('adim').querySelectorAll('button'))b.setAttribute('aria-pressed',!!ad&&b.dataset.ad===ad);$('kuralNot').textContent=ad?'“'+ad+'” bu sözcükte '+k+' lehçede işliyor.':''}
function sec(l){dil=l;ses()}
function tablo(){$('govde').replaceChildren(...L.map(l=>{let r=sonuc[l],g=gercek(l),tr=h('tr',r.uyum===false?'ayrik':''),b=h('button','ln',D[l].ad);b.onclick=()=>{sec(l);$('sahne').scrollIntoView({behavior:'smooth',block:'start'})};let a=h('td');a.append(b);tr.append(a,h('td','','*'+r.son),h('td','',g?g[0]+(g[1]?' ('+g[1]+')':''):'–'),h('td','kk',r.adim.map(x=>x.ad).join(', ')||'–'));return tr}))
 let v=L.filter(l=>sonuc[l].uyum!==null),d=v.filter(l=>sonuc[l].uyum);$('oran').textContent=v.length?'Kurallar '+v.length+' biçimden '+d.length+' tanesini veriyor.':'Bu sözcük için elimizde gerçek biçimler yok; sütun boş.'
 $('tBas').textContent=(ornek?eski+' ‘'+ornek.anlam+'’':eski)}
function yaz(s,koru){let t=Ses.temiz(s);if(!t)return;eski=t;if(!koru)$('soz').value=t;for(let b of $('hazir').children)b.setAttribute('aria-pressed',b.dataset.s===t);hesapla()}
for(let s of HAZIR){let b=h('button','',s);b.type='button';b.dataset.s=s;b.onclick=()=>yaz(s);$('hazir').append(b)}
$('form').onsubmit=e=>{e.preventDefault();yaz($('soz').value);$('soz').blur()}
$('rast').onclick=()=>{let o;do{o=ORNEK[Math.floor(Math.random()*ORNEK.length)]}while(o.eski===eski);yaz(o.eski)}
$('tKop').onclick=()=>kopyala(['Lehçe\tKuralların verdiği\tBugünkü biçim\tİşleyen kurallar',...[...$('govde').rows].map(r=>[...r.cells].map(c=>c.textContent).join('\t'))].join('\n'),$('tKop'))
/* bütün kurallar */
for(let l of L){let d=h('details'),o=h('ol');d.append(h('summary','',D[l].ad));for(let r of D[l].k){let li=h('li');li.append(h('b','',r.ad),' '+r.a);o.append(li)}d.append(o);$('hepsi').append(d)}
function adresten(){let m;try{m=decodeURIComponent(location.hash.slice(1)).split('/')}catch{return false}if(!m[0]||!Ses.temiz(m[0]))return false;if(D[m[1]])dil=m[1];yaz(m[0]);return true}
if(!adresten())yaz('adak');addEventListener('hashchange',adresten)
window.sesGit=(s,l)=>{dil=l;yaz(s);oyna++;sabit(sonuc[l].son)}
})()
