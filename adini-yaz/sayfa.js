;(()=>{
const {$,indir,kopyala}=Site,NS='http://www.w3.org/2000/svg',{harf}=Morf,V=HARF_VERI
const ADLAR={lat:'Latin',kok:'Köktürk',uyg:'Eski Uygur'},DONEM={kok:'Köktürk harfleriyle',uyg:'Eski Uygur harfleriyle'}
const ORNEK=['Ayşe','Oğuz','Elif','Bilge','Alparslan','Zeynep','Tomris'],grup=$('gHarf'),bulan=$('gBulan')
let yazi='kok',goster='lat',ad='',oy=null,bekle=0,secili=null,sonlar={}
const sade=matchMedia('(prefers-reduced-motion:reduce)').matches
const temiz=s=>s.normalize('NFC').replace(/[^\p{L}\s]/gu,'').replace(/\s+/g,' ').replace(/^ /,'').slice(0,28)
const isaret=y=>y==='kok'?Yazi.kok(ad.trim()):y==='uyg'?Yazi.uyg(ad.trim()):[...ad.trim()].map((c,i)=>({i,ch:c,g:[c]}))
/* harfleri yan yana dizer, sahneye sığdırır: {harf sırası: çizgiler} */
function diz(y){
 let L=isaret(y).flatMap(o=>o.g.map(g=>[o.i,g])),x=0,P=[]
 L.forEach(([id,g],n)=>{
  if(g===' '){x+=y==='lat'?230:-240;return}
  let k
  if(y==='lat'){k=V.lat[g]||V.lat[g.normalize('NFD')[0]];if(!k)return;let o=L[n-1];if(o&&V.kern[o[1]+g])x+=V.kern[o[1]+g]}
  else if(y==='kok')k=V.kok[g]
  else{let o=L[n-1]?.[1],s=L[n+1]?.[1],on=o&&o!==' '&&!V.ayri.includes(o),ar=s&&s!==' '&&!V.ayri.includes(g),b=on&&ar?'medi':on?'fina':ar?'init':'isol'
   /* kef ve pe'den sonra gelen son elif yalın biçimini korur */
   if(b==='fina'&&g==='\u{10F70}'&&(o==='\u{10F77}'||o==='\u{10F7C}'))b='isol';k=V.uyg[g][b]}
  if(y!=='lat')x-=k[0];P.push([id,k[1],x]);if(y==='lat')x+=k[0]
 })
 let a=[1/0,1/0,-1/0,-1/0];for(let [,cs,dx] of P)for(let c of cs)for(let i=0;i<c.length;i+=2){a[0]=Math.min(a[0],c[i]+dx);a[2]=Math.max(a[2],c[i]+dx);a[1]=Math.min(a[1],c[i+1]);a[3]=Math.max(a[3],c[i+1])}
 let q=Math.min({lat:.34,kok:.36,uyg:.62}[y],1040/((a[2]-a[0])||1),300/((a[3]-a[1])||1)),cx=(a[0]+a[2])/2,cy=(a[1]+a[3])/2,S={}
 for(let [id,cs,dx] of P)(S[id]=S[id]||[]).push(...cs.map(c=>c.map((v,i)=>i%2?(v-cy)*q:(v+dx-cx)*q)))
 return S
}
const yol=cs=>cs.map(c=>{let d='M';for(let i=0;i<c.length;i+=2)d+=(i?'L':'')+c[i].toFixed(1)+' '+c[i+1].toFixed(1);return d+'Z'}).join('')
function boya(){for(let p of grup.children)p.classList.toggle('sV',secili!=null&&p.dataset.i==secili);for(let b of $('harfler').children)b.classList.toggle('on',b.dataset.i==secili)}
function sabit(y){goster=y;let S=diz(y);grup.removeAttribute('filter');grup.replaceChildren(...Object.entries(S).map(([i,cs])=>{let p=document.createElementNS(NS,'path');p.dataset.i=i;p.setAttribute('d',yol(cs));return p}));boya();etiket(y)}
function etiket(y){$('yAd').textContent=ad.trim();$('yDon').textContent=y==='lat'?'':DONEM[y];$('sahne').setAttribute('aria-label',ad.trim()+(y==='lat'?'':', '+DONEM[y]))}
const yum=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2
function donustur(x,y,son){
 if(oy)cancelAnimationFrame(oy);oy=null
 let a=diz(x),b=diz(y),ids=[...new Set([...Object.keys(a),...Object.keys(b)])].map(Number).sort((p,q)=>p-q)
 if(sade||!ids.length||!Object.keys(b).length||!Object.keys(a).length){sabit(y);son&&son();return}
 let kom=(o,i)=>ids.filter(k=>o[k]).sort((p,q)=>Math.abs(p-i)-Math.abs(q-i))[0]
 let G=ids.map(i=>[i,harf(a[i]||a[kom(a,i)],b[i]||b[kom(b,i)]),a[i]&&b[i]]).sort((p,q)=>(p[2]?1:0)-(q[2]?1:0)),P=G.map(([i])=>{let p=document.createElementNS(NS,'path');p.dataset.i=i;return p})
 grup.replaceChildren(...P);boya();etiket(y);let t0=null,n=ids.length,g=Math.min(.5,.06*(n-1))
 const kare=z=>{t0??=z;let u=Math.min(1,(z-t0)/(1500+g*900))
  G.forEach(([i,cs],k)=>{let v=yum(Math.max(0,Math.min(1,u*(1+g)-ids.indexOf(i)/Math.max(1,n-1)*g))),d='';for(let [p,q] of cs){d+='M';for(let m=0;m<p.length;m+=2)d+=(m?'L':'')+(p[m]+(q[m]-p[m])*v).toFixed(1)+' '+(p[m+1]+(q[m+1]-p[m+1])*v).toFixed(1);d+='Z'}P[k].setAttribute('d',d)})
  let e=Math.sin(Math.PI*yum(u))**.8*8;if(e>.25&&u<1){bulan.setAttribute('stdDeviation',e.toFixed(2));grup.setAttribute('filter','url(#gAkis)')}else grup.removeAttribute('filter')
  if(u<1)oy=requestAnimationFrame(kare);else{oy=null;sabit(y);son&&son()}}
 goster=y;oy=requestAnimationFrame(kare)
}
/* harf harf açıklama */
function acikla(){
 let R=isaret(yazi);$('harfler').replaceChildren(...R.filter(o=>o.ch!==' ').map(o=>{
  let b=document.createElement('button'),k=document.createElement('b'),s;b.dataset.i=o.i;k.textContent=o.ch
  if(!o.g.length){s=document.createElement('span');s.textContent='–'}
  else{let cs=[],x=0;for(let g of o.g){let q=yazi==='kok'?V.kok[g]:V.uyg[g].isol;x-=q[0];cs.push(...q[1].map(c=>c.map((v,i)=>i%2?v:v+x)))}
   let m=cs.flat(),X=m.filter((_,i)=>i%2===0),Y=m.filter((_,i)=>i%2),w=Math.max(...X)-Math.min(...X),h=Math.max(...Y)-Math.min(...Y),t=yazi==='kok'?760:560,W=Math.max(w,t*.6)
   s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',[(Math.max(...X)+Math.min(...X)-W)/2,(Math.max(...Y)+Math.min(...Y)-Math.max(h,t))/2,W,Math.max(h,t)].map(v=>v.toFixed(0)).join(' '));let p=document.createElementNS(NS,'path');p.setAttribute('d',yol(cs));s.append(p)}
  s.setAttribute('aria-hidden','true');b.append(k,s);b.setAttribute('aria-label',o.ch+': '+(o.not||(o.g.length?'yazılır':'yazılmaz')))
  const sec=()=>{secili=o.i;$('not').textContent=o.not||o.ch+' sesi bu işaretle yazılır.';boya()},birak=()=>{secili=null;$('not').textContent='';boya()}
  b.onpointerenter=e=>{if(e.pointerType==='mouse')sec()};b.onpointerleave=e=>{if(e.pointerType==='mouse')birak()};b.onfocus=sec;b.onblur=birak;b.onclick=sec;return b}))
}
const dugmeler=()=>{for(let b of $('yazilar').children)b.setAttribute('aria-pressed',b.dataset.y===yazi)}
function yenile(hemen){
 clearTimeout(bekle);secili=null;$('not').textContent='';let v=!!ad.trim();$('altlar').hidden=!v;if(!v){grup.replaceChildren();if(oy)cancelAnimationFrame(oy);oy=null;etiket('lat');return}
 if(oy)cancelAnimationFrame(oy);oy=null;sabit('lat');acikla();try{history.replaceState(null,'','#'+encodeURIComponent(ad.trim())+(yazi==='uyg'?'/uygur':''))}catch{}
 bekle=setTimeout(()=>donustur('lat',yazi),hemen?500:750)
}
$('ad').oninput=()=>{ad=temiz($('ad').value);demo=false;yenile()}
$('form').onsubmit=e=>{e.preventDefault();$('ad').blur();clearTimeout(bekle);if(ad.trim())donustur('lat',yazi)}
for(let b of $('yazilar').children)b.onclick=()=>{if(b.dataset.y===yazi&&goster===yazi)return;let x=goster;yazi=b.dataset.y;demo=false;clearTimeout(bekle);dugmeler();acikla();donustur(x,yazi);try{history.replaceState(null,'','#'+encodeURIComponent(ad.trim())+(yazi==='uyg'?'/uygur':''))}catch{}}
$('sahne').onclick=()=>{if(!ad.trim()||oy)return;demo=false;clearTimeout(bekle);goster==='lat'?donustur('lat',yazi):donustur(yazi,'lat',()=>{bekle=setTimeout(()=>donustur('lat',yazi),700)})}
/* kare görsel */
async function resim(){
 await document.fonts.load('600 60px "Source Serif"',ad);await document.fonts.load('500 30px Commissioner','ş')
 let c=document.createElement('canvas');c.width=c.height=1080;let x=c.getContext('2d'),S=diz(yazi);x.fillStyle='#13307a';x.fillRect(0,0,1080,1080)
 x.save();x.translate(540,450);x.scale(.88,.88);x.fillStyle='#fff';for(let cs of Object.values(S))x.fill(new Path2D(yol(cs)));x.restore()
 x.textAlign='center';x.fillStyle='#ff9b80';let p=76;do{x.font='600 '+p+'px "Source Serif",Georgia,serif';p-=4}while(x.measureText(ad.trim()).width>920&&p>30);x.fillText(ad.trim(),540,800)
 x.fillStyle='#d5def2';x.font='500 32px Commissioner,Arial,sans-serif';x.fillText(DONEM[yazi],540,856)
 x.fillStyle='#8fd6de';x.font='500 27px Commissioner,Arial,sans-serif';x.fillText('starepla.github.io/adini-yaz',540,1010)
 return new Promise(r=>c.toBlob(r,'image/png'))
}
const dosya=()=>ad.trim().toLocaleLowerCase('tr').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ş/g,'s').replace(/ü/g,'u').normalize('NFD').replace(/[^a-z ]/g,'').trim().replace(/ +/g,'-')+'_'+(yazi==='kok'?'Kokturk':'Eski-Uygur')+'.png'
$('indir').onclick=async()=>indir(dosya(),await resim())
if(navigator.canShare&&matchMedia('(pointer:coarse)').matches){$('paylas').hidden=false;$('paylas').onclick=async()=>{let f=new File([await resim()],dosya(),{type:'image/png'});if(navigator.canShare({files:[f]}))navigator.share({files:[f],text:ad.trim()+', '+DONEM[yazi]}).catch(()=>{});else indir(dosya(),f)}}
$('metinK').onclick=()=>kopyala(Yazi.metin(isaret(yazi)),$('metinK'))
$('bagK').onclick=()=>kopyala('https://starepla.github.io/adini-yaz/#'+encodeURIComponent(ad.trim())+(yazi==='uyg'?'/uygur':''),$('bagK'))
/* boş açılışta örnek adlar döner; ziyaretçi yazmaya başlayınca durur */
let demo=true,no=0
function ornek(){if(!demo)return;ad=ORNEK[no++%ORNEK.length];sabit('lat');bekle=setTimeout(()=>demo&&donustur('lat',yazi,()=>{bekle=setTimeout(ornek,2200)}),900)}
function adresten(){let m;try{m=decodeURIComponent(location.hash.slice(1))}catch{m=''}if(!m)return false;if(/\/uygur$/.test(m)){yazi='uyg';m=m.replace(/\/uygur$/,'')}ad=temiz(m);if(!ad.trim())return false;demo=false;$('ad').value=ad;dugmeler();yenile(true);return true}
dugmeler();if(!adresten()){$('altlar').hidden=true;if(sade){ad=ORNEK[0];sabit(yazi)}else ornek();if(matchMedia('(hover:hover)').matches)$('ad').focus({preventScroll:true})}
addEventListener('hashchange',adresten)
window.adYaz=(a,y,u)=>{demo=false;clearTimeout(bekle);ad=a;yazi=y;$('ad').value=a;dugmeler();$('altlar').hidden=false;acikla();if(oy)cancelAnimationFrame(oy);oy=null;sabit(u?y:'lat')}
window.adResim=resim
})()
