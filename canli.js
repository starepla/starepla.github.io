/* Ana sayfadaki iki canlı araç: lehçe haritası ve dizin denetimi */
;(()=>{
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',sade=matchMedia('(prefers-reduced-motion:reduce)').matches
const LEHCE={tr:['Türkiye Türkçesi',0,-20,'middle'],az:['Azerbaycan Türkçesi',0,38,'middle'],tk:['Türkmence',-6,38,'middle'],uz:['Özbekçe',14,-16,'middle'],ug:['Yeni Uygurca',18,36,'middle'],kk:['Kazakça',0,-20,'middle'],ky:['Kırgızca',16,-18,'start'],tt:['Tatarca',4,-24,'middle'],ba:['Başkurtça',18,20,'start'],krc:['Karaçay-Balkarca',2,-20,'middle'],alt:['Altayca',-16,30,'end'],kjh:['Hakasça',-6,-22,'end'],tyv:['Tuvaca',18,16,'start'],sah:['Yakutça (Saha)',0,44,'middle'],chv:['Çuvaşça',-18,2,'end']}
const el=(t,o={},m)=>{let e=document.createElementNS(NS,t);for(let k in o)e.setAttribute(k,o[k]);if(m!=null)e.textContent=m;return e}
/* yalnızca yazıya bağlı farklar değişim sayılmaz: q kalın k'dir, sh ş'dir, uzunluk bugünkü yazıda gösterilmez */
const KISA={ā:'a',ē:'e',ī:'i',ō:'o',ȫ:'ö',ū:'u',ǖ:'ü'},IKILI={sh:'ş',ch:'ç',gh:'g','gʻ':'g'},UNLU='aeıioöuüäəéăĕ'
function parcala(s,l){return (s.match(/sh|ch|gh|[og]ʻ|./gu)||[]).map(p=>[p,p==='oʻ'?'oö':IKILI[p]||(p==='q'&&l!=='az'?'k':KISA[p]||p)])}
/* yeni biçimdeki harfleri eskisiyle eşler; eşi aynı ses olmayanlar değişmiştir */
function karsilastir(eski,yeni,l){
 let A=parcala(eski),B=parcala(yeni,l),n=A.length,m=B.length,ay=(x,y)=>y[1].includes(x[1]),un=x=>UNLU.includes(x[1][0]),c=(x,y)=>ay(x,y)?0:un(x)===un(y)?1:2.4,T=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i?j?0:i*1.1:j*1.1))
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)T[i][j]=Math.min(T[i-1][j-1]+c(A[i-1],B[j-1]),T[i-1][j]+1.1,T[i][j-1]+1.1)
 let o=[],i=n,j=m;while(i||j){if(i&&j&&Math.abs(T[i][j]-T[i-1][j-1]-c(A[i-1],B[j-1]))<1e-9){i--;j--;o.unshift([B[j][0],!ay(A[i],B[j])])}else if(i&&Math.abs(T[i][j]-T[i-1][j]-1.1)<1e-9)i--;else o.unshift([B[--j][0],true])}
 return o
}
const har=$('scHarita'),SEC=['adak','kudruk','yōl','tāş','köz','kulgak'],N={},[mx,my]=HARITA.yer.merkez
har.append(el('path',{d:HARITA.d,class:'kara'}))
for(let l in LEHCE){let [x,y]=HARITA.yer[l],[,dx,dy,a]=LEHCE[l],g=el('a',{tabindex:-1});g.append(el('circle',{cx:x,cy:y,r:6}),el('text',{x:x+dx,y:y+dy,'text-anchor':a}));N[l]=g;har.append(g)}
const buyuk=el('text',{class:'eski',x:mx+22,y:my+58}),cag=el('text',{class:'cag',x:mx+24,y:my+94});har.append(buyuk,cag)
function goster(s){
 let o=ORNEK.find(x=>x.eski===s);buyuk.textContent=s;cag.textContent='Eski Türkçe';$('scGit').href='ses-degisimi/#'+encodeURIComponent(s)
 for(let b of $('scSec').children)b.setAttribute('aria-pressed',b.textContent===s)
 let L=[];for(let l in LEHCE){let g=o.g[l],G=N[l],t=G.lastChild;G.style.display=g?'':'none';if(!g)continue
  let P=karsilastir(s,g[0],l),li=document.createElement('li'),k=document.createElement('small');t.replaceChildren(...P.map(([p,d])=>el('tspan',d?{class:'dg'}:{},p)));G.setAttribute('href','ses-degisimi/#'+encodeURIComponent(s)+'/'+l)
  k.textContent=LEHCE[l][0];li.append(k,...P.map(([p,d])=>{let b=document.createElement('span');if(d)b.className='dg';b.textContent=p;return b}));L.push(li)
  if(!sade)G.animate([{opacity:0},{opacity:0,offset:.01},{opacity:1}],{duration:380,delay:Math.hypot(HARITA.yer[l][0]-mx,HARITA.yer[l][1]-my)*1.1,fill:'backwards'})}
 $('scListe').replaceChildren(...L)
}
for(let s of SEC){let b=document.createElement('button');b.textContent=s;b.type='button';b.onclick=()=>goster(s);$('scSec').append(b)}
goster('adak')
/* dizin: yazdıkça denetlenir */
const gir=$('sgGir')
function denetle(){let M=Saglama.oku(gir.value),n=M.flatMap(m=>m.satir).reduce((a,s)=>a+(s.g?s.g.length:0),0),B=Saglama.ic(M,true),L=B.slice(0,3).map(b=>{let li=document.createElement('li'),k=document.createElement('b');k.textContent=b.satir.match(/^\S+/)[0]+' ';li.append(k,b.not);return li})
 if(!L.length||B.length>3){let li=document.createElement('li');li.textContent=!n?'12a/4 ya da 171/206-7 biçiminde bir gönderme yazın.':B.length>3?(B.length-3)+' uyarı daha var.':n+' gönderme okundu, hepsi tutuyor.';L.push(li)}
 $('sgBul').replaceChildren(...L)}
gir.oninput=denetle;denetle()
})()
