/* Kapalı harf çizgilerini birbirine dönüştürür. Açılıştaki zaman çizgisi ve Adını Yaz aracı kullanır. */
const Morf=(()=>{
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
return {harf}
})()
