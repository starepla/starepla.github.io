/* Türkçe bir adı Köktürk ve Eski Uygur harflerine çevirir. Her harf için hangi işaretin neden seçildiğini de verir. */
const Yazi=(()=>{
 const kucuk=s=>s.normalize('NFC').toLocaleLowerCase('tr').replace(/[âàáä]/g,'a').replace(/[îìíï]/g,'i').replace(/[ûùú]/g,'u').replace(/[éèêë]/g,'e').replace(/ñ/g,'n')
 const UNLU={a:'A',e:'E',ı:'I',i:'İ',o:'O',u:'U',ö:'Ö',ü:'Ü'},kalin=v=>'aıou'.includes(v),yuvarlak=v=>'ouöü'.includes(v)
 /* sesi Köktürk yazısında olmayan harfler */
 const YAKIN={c:'ç',f:'p',v:'b',w:'b',h:'k',j:'z',q:'k',x:'k'}
 const CIFT={b:['𐰉','𐰋'],d:['𐰑','𐰓'],g:['𐰍','𐰏'],ğ:['𐰍','𐰏'],l:['𐰞','𐰠'],n:['𐰣','𐰤'],r:['𐰺','𐰼'],s:['𐰽','𐰾'],t:['𐱃','𐱅'],y:['𐰖','𐰘']},TEK={ç:'𐰲',m:'𐰢',p:'𐰯',ş:'𐱁',z:'𐰔'}
 const parcala=ad=>{let o=[],i=0;for(let s of ad.split(/(\s+)/)){if(!s.trim()){i+=s.length;continue}o.push({bas:i,harf:[...s]});i+=s.length}return o}
 const unluler=h=>{let k=h.map(kucuk),on=[],son=[],v=null;k.forEach((x,i)=>{on[i]=v;if(UNLU[x])v=x});v=null;for(let i=k.length-1;i>=0;i--){son[i]=v;if(UNLU[k[i]])v=k[i]}return {k,on,son}}
 function kok(ad){
  let R=[]
  parcala(ad).forEach((w,wi)=>{
   if(wi)R.push({i:w.bas-1,ch:' ',g:['⁚'],not:'Sözcükler iki noktayla ayrılır.'})
   let {k,on,son}=unluler(w.harf),atla=false
   k.forEach((x,i)=>{
    let y={i:w.bas+i,ch:w.harf[i],g:[]};R.push(y)
    if(atla){atla=false;y.not='Önceki harfle tek işarette birleşir.';return}
    let sonda=i===k.length-1
    if(UNLU[x]){
     let ilk=on[i]==null
     if('ae'.includes(x)){if(sonda)y.g=['𐰀'];else y.not='Sözcük sonunda değilse a ve e yazılmaz.'}
     else if('ıi'.includes(x)){if(ilk||sonda||!'ıi'.includes(on[i]))y.g=['𐰃'];else y.not='Önceki hecedeki ünlüden anlaşıldığı için yazılmaz.'}
     else if(ilk||sonda||!yuvarlak(on[i]))y.g=[kalin(x)?'𐰆':'𐰇'];else y.not='Önceki hecedeki ünlüden anlaşıldığı için yazılmaz.'
     return}
    let z=YAKIN[x]||x,v=UNLU[k[i+1]]?k[i+1]:on[i]||son[i]||'a',ka=kalin(v),s=k[i+1],sz=YAKIN[s]||s
    if(YAKIN[x])y.not='Köktürk yazısında '+x+' yoktur; en yakın ses olan '+z+' yazılır.'
    if(z==='n'&&(s==='t'||s==='d')){y.g=['𐰦'];y.not='n ile '+s+' için ortak bir işaret vardır.';atla=true}
    else if(z==='n'&&(s==='ç'||s==='c')){y.g=['𐰨'];y.not='n ile '+s+' için ortak bir işaret vardır.';atla=true}
    else if(z==='l'&&(s==='t'||s==='d')&&ka){y.g=['𐰡'];y.not='l ile '+s+' için ortak bir işaret vardır.';atla=true}
    else if(z==='k'){let yan=[UNLU[k[i+1]]?k[i+1]:null,UNLU[k[i-1]]?k[i-1]:null].filter(Boolean),yu=yan.some(yuvarlak)
     y.g=[ka?yu?'𐰸':yan[0]==='ı'?'𐰶':'𐰴':yu?'𐰜':'𐰚'];if(!y.not)y.not=ka?yu?'o ve u yanındaki kalın k.':yan[0]==='ı'?'ı yanındaki kalın k.':'Kalın ünlülerle kullanılan k.':yu?'ö ve ü yanındaki ince k.':'İnce ünlülerle kullanılan k.'}
    else if(CIFT[z]){y.g=[CIFT[z][ka?0:1]];if(!y.not)y.not=(ka?'Kalın':'İnce')+' ünlülerle kullanılan '+z+'.'}
    else if(TEK[z])y.g=[TEK[z]]
    if(x==='x'){y.g.push(CIFT.s[ka?0:1])}
   })
  });return R
 }
 const U=n=>String.fromCodePoint(0x10F00+n),A=U(0x70),V=U(0x73),Y=U(0x76)
 const UYG={b:0x7C,p:0x7C,v:0x71,w:0x71,f:0x71,c:0x7D,ç:0x7D,d:0x78,t:0x80,h:0x72,j:0x74,z:0x74,l:0x81,m:0x79,n:0x7A,r:0x7E,s:0x7B,ş:0x7F,y:0x76}
 const UYN={b:'b ve p aynı harfle yazılır.',p:'b ve p aynı harfle yazılır.',c:'c ve ç aynı harfle yazılır.',ç:'c ve ç aynı harfle yazılır.',f:'f için v harfi kullanılır.',j:'j için z harfi kullanılır.',h:'h, kalın k ve ğ aynı harfle yazılır.'}
 function uyg(ad){
  let R=[]
  parcala(ad).forEach((w,wi)=>{
   if(wi)R.push({i:w.bas-1,ch:' ',g:[' ']})
   let {k,on,son}=unluler(w.harf)
   k.forEach((x,i)=>{
    let y={i:w.bas+i,ch:w.harf[i],g:[]},bas=i===0,sonda=i===k.length-1;R.push(y)
    if(UNLU[x]){
     let h='ae'.includes(x)?[A]:'ıi'.includes(x)?[Y]:'öü'.includes(x)&&on[i]==null?[V,Y]:[V]
     if(bas&&x!=='e')h.unshift(A)
     y.g=h
     y.not=bas?(x==='e'?'Sözcük başındaki e tek elifle yazılır.':x==='a'?'Sözcük başındaki a iki elifle yazılır.':'Sözcük başındaki ünlüden önce elif gelir.'):'öü'.includes(x)&&on[i]==null?'İlk hecedeki ö ve ü iki harfle yazılır.':'oöuü'.includes(x)?'o, u, ö ve ü aynı harfle gösterilir.':'ıi'.includes(x)?'ı ve i aynı harfle gösterilir.':'a ve e aynı harfle gösterilir.'
     return}
    let v=UNLU[k[i+1]]?k[i+1]:on[i]||son[i]||'a',ka=kalin(v)
    if('kgğqx'.includes(x)){y.g=[ka?sonda?U(0x75):U(0x72):U(0x77)];y.not=ka?'Kalın k, g ve ğ aynı harfle yazılır.':'İnce k ve g aynı harfle yazılır.';if(x==='x')y.g=[U(ka?0x72:0x77),U(0x7B)]}
    else if(x==='h'){y.g=[sonda?U(0x75):U(0x72)];y.not=UYN.h}
    else if(UYG[x]){y.g=[U(UYG[x])];y.not=UYN[x]}
   })
  });return R
 }
 return {kok,uyg,metin:r=>r.map(x=>x.g.join('')).join('')}
})()
if(typeof module!=='undefined')module.exports=Yazi
