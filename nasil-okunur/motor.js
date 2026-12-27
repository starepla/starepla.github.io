/* Köktürk harfli bir yazılışın hangi sözcükler olarak okunabileceğini bulur.
   Yazım kuralları: T. Tekin, Orhon Türkçesi Grameri (2. baskı, 2003), "Yazım" bölümü, 3-31. maddeler.
   Her sözcüğün olası yazılışları kurallardan üretilir; kuraldan her sapmanın bir bedeli vardır, bedeli az olan okuyuş öne geçer. */
const Okuma=(()=>{
const KALIN='aıouāīōū',INCE='äeiöü',AYNI={ā:'a',ī:'ı',ō:'o',ū:'u'}
/* [kalın, ince] */
const CIFT={b:['𐰉','𐰋'],d:['𐰑','𐰓'],g:['𐰍','𐰏'],k:['𐰴','𐰚'],l:['𐰞','𐰠'],n:['𐰣','𐰤'],r:['𐰺','𐰼'],s:['𐰽','𐰾'],t:['𐱃','𐱅'],y:['𐰖','𐰘']},TEK={ç:'𐰲',m:'𐰢',ŋ:'𐰭',ñ:'𐰪',p:'𐰯',ş:'𐱁',z:'𐰔'}
const A='𐰀',I='𐰃',O='𐰆',U='𐰇',E='𐰅',IK='𐰶',OK='𐰸',UK='𐰜',IC='𐰱',LT='𐰡',NC='𐰨',NT='𐰦',AS='𐰿',BAS='𐱈'
/* harf çevirisi: 1 kalın, 2 ince ünlülerle kullanılan harf */
const CEV={[A]:'A',[I]:'I',[O]:'O',[U]:'Ö',[E]:'e',[IK]:'ık',[OK]:'ok',[UK]:'ök',[IC]:'iç',[LT]:'lt',[NC]:'nç',[NT]:'nt',[AS]:'aş',[BAS]:'baş'};for(let k in CIFT){CEV[CIFT[k][0]]=k+'¹';CEV[CIFT[k][1]]=k+'²'}for(let k in TEK)CEV[TEK[k]]=k
const HARF={};for(let k in CEV)HARF[CEV[k]]=k
const unlu=c=>KALIN.includes(c)||INCE.includes(c)
const coz=w=>[...w.replace(/-$/,'').normalize('NFC')]
function kalinmi(P,i){for(let d=0;d<P.length;d++)for(let j of [i+d,i-d])if(P[j]&&unlu(P[j]))return KALIN.includes(P[j]);return true}
/* sözcüğün i. sesinden başlayarak kabul edilen işaretler: [işaretler, ilerlenen ses, bedel] */
function secenek(P,i){
 let c=P[i],s=P[i+1],o=[],son=i===P.length-1,v=AYNI[c]||c,ilkHece=!P.slice(0,i).some(unlu),R=[]
 let ek=(g,n,b)=>R.push([g,n,b])
 if(unlu(c)){
  let uzun=c!==v
  if('aä'.includes(v)){if(son)ek(A,1,0);else{ek('',1,uzun?.3:0);ek(A,1,uzun?.3:i===0?1.5:1.5)}
   if(s==='ş'&&i===0)ek(AS,2,.6)}
  else if(v==='e'){ek(I,1,.1);ek(E,1,.4);ek('',1,son?2.5:.1)}
  else if('ıi'.includes(v)){ek(I,1,son||ilkHece?0:.6);if(!son)ek('',1,ilkHece?.9:0)
   if(s==='k'&&v==='ı'&&!(P[i+2]&&unlu(P[i+2])&&ilkHece))ek(IK,2,ilkHece?.5:0)
   if(s==='k'&&v==='ı')ek(I+IK,2,.3)
   if(s==='ç'&&v==='i')ek(IC,2,.4)}
  else{let h='ou'.includes(v)?O:U,l=h===O?OK:UK
   let on=AYNI[P.slice(0,i).filter(unlu).at(-1)]||P.slice(0,i).filter(unlu).at(-1),yuv='ouöü'.includes(on||'-')
   ek(h,1,son||ilkHece||!yuv?0:.2);if(!son)ek('',1,ilkHece?1.4:yuv?0:.7)
   if(s==='k'){ek(l,2,.1);ek(h+l,2,0)}}
  return R}
 let ka=kalinmi(P,i)
 if(c==='b'&&'aā'.includes(s)&&P[i+2]==='ş')ek(BAS,3,.6)
 if(c==='l'&&s==='t'&&ka)ek(LT,2,0);if(c==='n'&&s==='ç')ek(NC,2,0);if(c==='n'&&s==='t')ek(NT,2,0)
 let ikili=(c==='l'||c==='n')&&(s==='t'||c==='n'&&s==='ç')?.3:0
 if(c==='k'){
  let sv=AYNI[s]||s,on=AYNI[P[i-1]]||P[i-1]
  if(ka){let y='ou'.includes(sv||'-')
   if(y){ek(OK,1,0);ek(OK,2,.3);ek(CIFT.k[0],1,.9)}
   else if(sv==='ı'){ek(IK,1,0);ek(IK,2,.3);ek(CIFT.k[0],1,.6)}
   else{ek(CIFT.k[0],1,'ou'.includes(on||'-')?.4:0);if('ou'.includes(on||'-'))ek(OK,1,.1);if(on==='ı')ek(IK,1,.2)}
   ek(CIFT.k[1],1,2)}
  else{let y='öü'.includes(sv||'-')
   if(y){ek(UK,1,0);ek(UK,2,.3);ek(CIFT.k[1],1,.9)}
   else{ek(CIFT.k[1],1,'öü'.includes(on||'-')?.4:0);if('öü'.includes(on||'-'))ek(UK,1,.1)}
   ek(CIFT.k[0],1,2.2)}
  return R}
 if(c==='ş'){ek(TEK.ş,1,0);ek(CIFT.s[1],1,ka?1.3:.5);if(ka)ek(CIFT.s[0],1,1.3);return R}
 if(TEK[c]){ek(TEK[c],1,ikili);return R}
 ek(CIFT[c][ka?0:1],1,ikili)
 let yi=ka&&(c==='s'||c==='y')&&(s==='ı'||P[i-1]==='ı')?.4:ka&&(c==='s'||c==='y')?1.3:2
 ek(CIFT[c][ka?1:0],1,yi+ikili);return R
}
/* yazılış ile sözcük arasındaki en küçük bedel; onek: yazılış sözcükten uzunsa kalan işaretler ek sayılır */
function bedel(S,w,onek){
 let P=coz(w),B=new Map(),T=[...S],en=null
 let git=(i,j)=>{let k=i*64+j;if(B.has(k))return B.get(k);let r=null
  if(i>=P.length){r=j===T.length?[0,j]:onek?[0,j]:null}
  else for(let [g,n,b] of secenek(P,i)){let G=[...g],ok=true;for(let x=0;x<G.length;x++)if(T[j+x]!==G[x]){ok=false;break}if(!ok)continue;let z=git(i+n,j+G.length);if(z&&(!r||z[0]+b<r[0]||z[0]+b===r[0]&&z[1]>r[1]))r=[z[0]+b,z[1]]}
  B.set(k,r);return r}
 en=git(0,0);return en
}
const temiz=s=>[...s].filter(c=>CEV[c]).join('')
function oku(yazi,L,esik=2){
 let S=temiz(yazi);if(!S)return {tam:[],ekli:[]}
 let tam=[],ekli=[],n=[...S].length
 for(let x of L){let b=bedel(S,x.s);if(b&&b[0]<=esik)tam.push({...x,b:b[0]})
  else{let e=bedel(S,x.s,true);if(e&&e[0]<=1&&e[1]>=2&&e[1]<n)ekli.push({...x,b:e[0],kalan:[...S].slice(e[1]).join('')})}}
 return {tam:tam.sort((a,b)=>a.b-b.b),ekli:ekli.sort((a,b)=>[...a.kalan].length-[...b.kalan].length||a.b-b.b)}
}
/* sözcüğün en olağan yazılışı */
function yaz(w){let P=coz(w),B=new Map(),git=i=>{if(i>=P.length)return [0,''];if(B.has(i))return B.get(i);let r=null;for(let [g,n,b] of secenek(P,i)){let z=git(i+n),c=z[0]+b;if(!r||c<r[0]-1e-9)r=[c,g+z[1]]}B.set(i,r);return r};return git(0)[1]}
const cevir=s=>[...s].filter(c=>CEV[c]).map(c=>CEV[c]).join(' ')
return {oku,yaz,bedel,cevir,temiz,CEV,HARF,secenek}
})()
if(typeof module!=='undefined')module.exports=Okuma
