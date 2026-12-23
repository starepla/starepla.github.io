;(()=>{
const ORNEK='ad at az aç ak ağ ay av aşk alt ant art baş taş el ev ok ot su söz yaz yol göz dil diş yurt gök gül gün ses düş yüz kul kuş kar kır kış kök dağ köy iş uç üst ilk son güç renk türk dört tren spor kral plan grup şart sert genç harf kırk saat aile şiir şair şuur bilim kitap kitaplık karanlık aydınlık insanlık insan insanlar insanlıklar insanlıkta yazlık kışlık yıllık ayrılık sağlık bağlılık başlık arkadaşlık varlık hastalık hazırlık ağırlık azınlık yakınlık kalınlık sıcaklık dalgınlık boşluk gençlik güzellik sözlük sözlükçü gözlük gözlükçü özgürlük büyüklük kültür türkü türkçe türkoloji filoloji edebiyat araştırma araştırmacı yazı yazılı yazar yazmak okur okumak okumalı okuyucu okuma anlam anlamlı eş anlamlılık anlatı anlatım bağlam kavram sözcük sözcükler kelime sözdizimi söylem cümle tümce hece ünlü ünsüz derlem derleme metin metinler veri dizin madde ek köken biçim biçimbirim sesbilim tarih zaman mekân dünya doğa doğum doğumlu ölüm ölü öykü örtü örüntü övgü öğüt ömür ünlüler bölüm çözüm çözümleme görünüm gönül gördüm gözüm özlem özgün özgür köprü kömür köylü sürü ürün üzüm üzengi gümüş gülüş gülümse gökyüzü gelecek çocuk çocukluk yolculuk yorgunluk dostluk yumurta boyunduruk burun dudak bilezik gelincik kırlangıç beşik vergi yüzük yağmur çamur kavuk kavun kabuk avuç avurt tavuk hamur sabun armut pamuk havuç çabuk kavurmak savurmak kavuşmak elma anne baba kardeş hangi hani şişman dahi inanmak araba arı ağaç ağaçlık çiçek çimen orman bahçe deniz denizler yıldız yıldızlar toprak bulut güneş gece gündüz ışık ışıklar İstanbul İzmir Ankara Çanakkale Mersin Edirne okul öğrenci öğretmen eğitim öğretim üniversite ders sınıf kapı pencere masa kalem defter çalışma çalışkan çalışmak arkadaş arkadaşlar tencere korkmak altlık birlik sevgi sevgiyle sevda sevincim sevmek mutluluk bilgisayar yazılım bilgi gazete tiyatro radyo doktor kontrol program sürpriz bandrol portre santral trafik sporcu sporcular müzik müze güzel güzellikler kuşlar yanak yürek yüreksiz ilgi ilginç gelenek geleneksel düşünce düşünmek düşünür söylemek görmek gelmek gitmek hayal hayaller kanatlar yollar yolcular dağlar çiçekler bahçeler okullar kalemler kitaplar kapılar zamanlar çocuklar güzeller gemiler'
const {$,indir,kopyala,wordOku,wordYaz}=Site
const el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
const durum=s=>$('durum').textContent=s,sayi=n=>n.toLocaleString('tr-TR')
let L=[],gor=[],harf='',uz=2,sinir=1200,proje=null
$('sil').onclick=()=>{$('metin').value='';proje=null;$('sonuc').hidden=true;durum('')}
$('metin').oninput=()=>proje=null
$('dosya').onclick=()=>$('f').click()
$('f').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return;durum('Dosya okunuyor…');proje=null
 try{
  if(/\.json$/i.test(f.name)){let d=JSON.parse(await f.text()),m=new Map();if(d.format!=='dizin-1')throw Error();for(let k of d.keys)if(k)m.set(k,(m.get(k)||0)+1);if(!m.size)return durum('Projede henüz madde başı yok.');$('metin').value=[...m].map(([k,n])=>k+';'+n).join('\n');$('tur').value='liste'}
  else if(/\.docx$/i.test(f.name)){let w=await wordOku(f);$('metin').value=w.govde.concat(w.notlar).join('\n')}
  else if(/\.txt$/i.test(f.name)||f.type==='text/plain')$('metin').value=await f.text()
  else return durum('Yalnızca .docx, .txt ve Dizin projesi (.json) açılır.')
  calis()
 }catch{durum('Dosya okunamadı. Metni kopyalayıp yapıştırmayı deneyin.')}
}
$('ornek').onclick=()=>{$('metin').value=ORNEK.split(' ').join('\n');$('tur').value='liste';calis()}
$('git').onclick=()=>calis()
function calis(){
 let t=$('metin').value;durum('');if(!t.trim()){$('sonuc').hidden=true;return durum('Önce bir metin veya liste yapıştırın.')}
 let tur=$('tur').value||(Ters.listeMi(t)?'liste':'metin'),en=Math.max(1,+$('enaz').value||1)
 L=Ters.sirala(Ters.oku(t,{tur,kesme:$('kesme').checked}).filter(x=>x.n>=en),$('ayri').checked)
 if(!L.length){$('sonuc').hidden=true;return durum('Sıralanacak sözcük bulunamadı.')}
 harf='';$('ek').value='';$('liste').className=L.reduce((s,x)=>s+x.w.length,0)/L.length>22?'uzun':'';suz();sonlar();$('sonuc').hidden=false;$('sbas').focus({preventScroll:true});$('sonuc').scrollIntoView({block:'start'})
}
const HAZIR=['-lIk','-CI','-lI','-sIz','-DAş','-lAr','-mAk','-GAn','-CA','-(I)m']
$('hazir').append(...HAZIR.map(h=>{let b=el('button',h);b.onclick=()=>{$('ek').value=$('ek').value===h?'':h;harf='';suz()};return b}))
$('ek').oninput=()=>{harf='';suz()}
function suz(){
 sinir=1200;let r=Ters.kalip($('ek').value)
 gor=L.filter(x=>(!harf||x.t.at(-1)===harf)&&(!r||r.test(x.t)))
 for(let b of $('hazir').children)b.setAttribute('aria-pressed',b.textContent===$('ek').value)
 let m=new Map();for(let x of L){let h=x.t.at(-1);m.set(h,(m.get(h)||0)+1)}
 $('harf').replaceChildren(...[['','Tümü',L.length],...Ters.ABC.filter(h=>m.has(h)).map(h=>[h,'-'+h,m.get(h)])].map(([h,s,n])=>{let b=el('button',s);b.append(el('small',sayi(n)));b.setAttribute('aria-pressed',harf===h&&!r);b.onclick=()=>{harf=h;$('ek').value='';suz()};return b}))
 let k=gor.reduce((s,x)=>s+x.n,0);$('say').textContent=gor.length?sayi(gor.length)+' farklı biçim · '+sayi(k)+' kullanım'+(gor.length<L.length?' · liste payı %'+(gor.length*100/L.length).toLocaleString('tr-TR',{maximumFractionDigits:1}):''):'Bu sonla biten biçim yok.'
 ciz(r)
}
/* son n harfi vurgula; kesme, tire ve ayın sayılmaz */
function vurgu(w,n){let g=w.match(/\P{M}\p{M}*/gu)||[],i=g.length;while(i&&n){i--;if(Ters.taban(g[i]))n--}return [g.slice(0,i).join(''),g.slice(i).join('')]}
function ciz(r){
 let f=document.createDocumentFragment(),son='',cokN=L.some(x=>x.n>1)
 for(let x of gor.slice(0,sinir)){
  let h=x.t.at(-1);if(h!==son){f.append(el('h3','-'+h));son=h}
  let d=el('div');if(cokN)d.append(el('i',sayi(x.n)));let s=el('span'),n=r?x.t.match(r)[0].length:0
  if(n){let [a,b]=vurgu(x.w,n);s.append(a,el('mark',b))}else s.append(x.w);d.append(s);f.append(d)
 }
 $('liste').replaceChildren(f);$('liste').hidden=!gor.length;$('cok').hidden=gor.length<=sinir;$('cok').textContent='Daha fazla göster ('+sayi(Math.max(0,gor.length-sinir))+' biçim daha)'
 for(let b of ['word','txt','csv'])$(b).disabled=!gor.length
}
$('cok').onclick=()=>{sinir+=3000;ciz(Ters.kalip($('ek').value))}
$('uz').append(...[1,2,3,4].map(n=>{let b=el('button','Son '+n+' harf');b.onclick=()=>{uz=n;sonlar()};return b}))
function sonlar(){
 [...$('uz').children].forEach((b,i)=>b.setAttribute('aria-pressed',i+1===uz))
 let S=Ters.sonlar(L,uz).slice(0,24),m=S.length?S[0][1][0]:1
 $('sonlar').replaceChildren(...S.map(([s,[n]])=>{let b=el('button'),e=el('em'),i=el('i');i.style.width=n*100/m+'%';e.append(i);b.append(el('b','-'+s),e,el('span',sayi(n)));b.setAttribute('aria-label','-'+s+' ile biten '+n+' biçimi göster');b.onclick=()=>{harf='';$('ek').value='-'+s;suz();$('ara').scrollIntoView({block:'start'})};return b}))
}
const ad=()=>'Ters-Dizin'+($('ek').value?'_'+$('ek').value.replace(/[^\p{L}]/gu,'').replace(/[ığüşöçİĞÜŞÖÇ]/g,c=>'igusocIGUSOC'['ığüşöçİĞÜŞÖÇ'.indexOf(c)]):harf?'_'+harf.replace(/[ığüşöç]/g,c=>'igusoc'['ığüşöç'.indexOf(c)]):'')+'_v1'
const basl=()=>$('ek').value?'“'+$('ek').value+'” ile bitenler':harf?'-'+harf+' ile bitenler':'Bütün biçimler'
$('word').onclick=()=>{
 let B=[['h1','Ters Dizin'],['p',basl()+': '+$('say').textContent+'. Son harften başlayarak Türk alfabesine göre sıralanmıştır.'],['bolum',$('liste').className?1:3]],son='',c=L.some(x=>x.n>1)
 for(let x of gor){let h=x.t.at(-1);if(h!==son){B.push(['h2','-'+h]);son=h}B.push(['sag',(c&&x.n>1?'('+x.n+') ':'')+x.w])}
 indir(ad()+'.docx',wordYaz(B))
}
$('txt').onclick=()=>indir(ad()+'.txt',new Blob(['\ufeff'+gor.map(x=>x.w+(x.n>1?'\t'+x.n:'')).join('\r\n')],{type:'text/plain;charset=utf-8'}))
$('csv').onclick=()=>{let q=s=>'"'+String(s).replace(/^(?=\s*[=+@-])/u,"'").replaceAll('"','""')+'"';indir(ad()+'.csv',new Blob(['\ufeff'+[['Sıra','Biçim','Sıklık','Son harf','Tersten yazılışı'],...gor.map((x,i)=>[i+1,x.w,x.n,x.t.at(-1),[...x.t].reverse().join('')])].map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))}
$('atif').textContent='Yıldız, A. (2026). Ters Dizin [Web uygulaması]. https://starepla.github.io/ters-dizin/'
$('atifK').onclick=()=>kopyala($('atif').textContent,$('atifK'))

/* alıştırma: sorular örnek listeden üretilir */
const H=Ters.sirala([...new Set(ORNEK.split(' '))].filter(w=>w.length>3&&/^\p{Ll}/u.test(w)).map(w=>({w,n:1})))
const kar=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let n,dog
function uret(){for(;;){let i=Math.floor(Math.random()*(H.length-9)),s=kar(H.slice(i,i+9)).slice(0,3);if(s.every(x=>Ters.ortak(x.t,s[0].t)<Math.min(x.t.length,s[0].t.length)||x===s[0]))return s.sort((a,b)=>a.k<b.k?-1:1)}}
function sor(){
 $('acik').textContent='';$('ileri').hidden=true
 if(n===5){$('sno').textContent='Bitti';$('sm').textContent='5 sorudan '+dog+' doğru';$('secenek').replaceChildren();$('ileri').hidden=false;$('ileri').textContent='Yeni sorular';$('ileri').onclick=()=>{n=dog=0;sor();$('sm').focus()};return}
 let s=uret(),[a,b]=s,o=Ters.ortak(a.t,b.t),x=[...a.t].at(-1-o),y=[...b.t].at(-1-o)
 $('sno').textContent='Soru '+(n+1)+' / 5';$('sm').textContent='Ters dizinde hangisi önce gelir?'
 $('secenek').replaceChildren(...kar(s).map(w=>{let t=el('button',w.w);t.onclick=()=>{for(let c of $('secenek').children){c.disabled=true;if(c.textContent===a.w)c.className='dogru'}let d=w===a;if(d)dog++;else t.className='yanlis'
  $('acik').textContent=(d?'Doğru. ':'Yanlış. ')+'Sıra: '+s.map(q=>q.w).join(', ')+'. '+(o?'“'+a.w+'” ile “'+b.w+'” sondan '+o+' harfte ortak (-'+[...a.t].slice(-o).join('')+'). Ayrıldıkları yerde ':'Son harflerde ')+x+' harfi '+y+' harfinden önce gelir.'
  $('ileri').hidden=false;$('ileri').textContent=n===4?'Sonucu gör':'Sonraki soru';$('ileri').onclick=()=>{n++;sor();$('sm').focus()}};return t}))
}
n=dog=0;sor()
})()
