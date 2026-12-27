;(()=>{
const {$,indir,kopyala,wordOku,wordYaz}=Site,SAYFA=30
const ORNEK_D=`ben (zm.) ben
b. 13a/2
daḫı (bağ.) dahi
d. 13a/2
gel- (f.) gelmek
g.-di 12a/4, 12b/7, 12b/7, 13a/3 [=3]
g.-düm 13a/2
g.-ür 12b/5
git- (f.) gitmek
g.-di 13b/1
her (sf.) her
h. 12a/5
i- (f.) imek
i.-se 12a/5
kim (zm.) kim
k. 12a/5
kişi (is.) kişi
k. 12a/4
ol (sf.) o
o. 12a/4
sür- (f.) sürmek
s.-üp 13b/1
yine (zf.) yine
y. 12b/7, 12b/7 [=2]
yüz (is.) 1. çehre
y. 13b/1
2. (sf.) yüz sayısı
y. 13a/`,ORNEK_M=`12a/4 Ol kişi geldi.
12a/5 Her kim gelür ise görür.
12b/7 Yine geldi, yine geldi.
13a/2 Ben daḫı geldüm.
13a/3 Yüz kişi geldi.
13b/1 Yüz sürüp gitdi.`
const TUR=[
['bulunamadi','Gösterilen satırda bulunmayan sözcükler','Göndermede yazan yerde bu biçim geçmiyor.'],
['yeryok','Metinde bulunmayan yerler','Bu numara metinde hiç yok.'],
['yer','Numarası yanlış olabilecek göndermeler','Aynı şiire ya da beyte giden öteki göndermelerle uyuşmuyor.'],
['yazim','Yarım kalmış ya da bozuk göndermeler','Eksik rakam, unutulmuş virgül ya da fazladan işaret olabilir.'],
['sayi','Sayısı tutmayan satırlar','Satır sonundaki sayı, göndermelerin sayısından farklı.'],
['genel','Genel satırla uyuşmayan göndermeler','Maddenin ilk satırı ile alt satırları aynı yerleri göstermiyor.'],
['eksik','Dizinde olan sözcüklerin yazılmamış geçişleri','Sözcüğün maddesi var, ama bu geçişler eklenmemiş.'],
['hic','Dizine girmemiş sözcükler','Bağlaç gibi sözcükleri bilerek dışarıda bıraktıysanız listeden çıkarın.'],
['bicim','Metinde farklı yazılmış biçimler','Sözcük o satırda var, ama yazılışı ya da eki farklı.'],
['fazla','Metindekinden çok yazılmış göndermeler','Aynı yer, sözcüğün o satırdaki geçişinden çok kez yazılmış.'],
['tekrar','Yinelenen maddeler','Aynı madde başı aynı açıklamayla iki kez yazılmış.'],
['bos','Göndermesi olmayan maddeler','Madde açılmış, geçtiği yer yazılmamış.'],
['sira','Sırası bozuk göndermeler','Göndermeler küçükten büyüğe gitmiyor.']]
const veri={D:null,M:null};let hedef='D',R=[],bilgi='',yok=new Set(),acik=new Map()
const durum=s=>$('durum').textContent=s,sayi=n=>n.toLocaleString('tr'),el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
/* büyük dosyalar kutuya yazılmaz, yalnızca adı gösterilir */
function koy(k,metin,ad){let kutu=$('k'+k).querySelector('.dolu'),t=$('t'+k),buyuk=metin.length>200000;veri[k]=buyuk?metin:null;t.value=buyuk?'':metin;t.hidden=buyuk;kutu.hidden=!buyuk;kutu.textContent=buyuk?ad+' ('+sayi(metin.split('\n').length)+' satır)':'';$('k'+k).querySelector('[data-sil]').hidden=!metin}
for(let b of document.querySelectorAll('[data-ac]'))b.onclick=()=>{hedef=b.dataset.ac;$('f').click()}
for(let b of document.querySelectorAll('[data-sil]'))b.onclick=()=>koy(b.dataset.sil,'','')
for(let k of ['D','M'])$('t'+k).oninput=()=>$('k'+k).querySelector('[data-sil]').hidden=!$('t'+k).value
$('f').onchange=async e=>{let f=e.target.files[0];e.target.value='';if(!f)return;durum('Dosya okunuyor…');await new Promise(r=>setTimeout(r,30))
 try{let t;if(/\.docx$/i.test(f.name))t=(await wordOku(f)).govde.join('\n');else if(/\.txt$/i.test(f.name)||f.type==='text/plain')t=await f.text();else return durum('Yalnızca .docx ve .txt dosyaları açılır. Eski .doc dosyasını Word’de .docx olarak kaydedin.')
  if(hedef==='D')t=Saglama.ayikla(t).metin
  koy(hedef,t,f.name);durum('')}catch{durum('Dosya okunamadı. Metni kopyalayıp yapıştırmayı deneyin.')}}
$('ornek').onclick=()=>{koy('D',ORNEK_D,'');koy('M',ORNEK_M,'');calis()}
$('git').onclick=()=>{durum('Denetleniyor…');setTimeout(calis,30)}
function calis(){
 let d=veri.D??$('tD').value,m=veri.M??$('tM').value;$('sonuc').hidden=true;yok.clear();acik.clear()
 if(!d.trim())return durum('Önce bir dizin yapıştırın ya da dosya açın.')
 let M=Saglama.oku(Saglama.ayikla(d).metin),s=M.flatMap(x=>x.satir).filter(x=>x.g),g=s.reduce((a,x)=>a+x.g.length,0)
 if(!g)return durum('Dizinde 12a/4 ya da 171/206-7 biçiminde gönderme bulunamadı. Aşağıdaki örneğe bakın.')
 R=Saglama.ic(M);bilgi=sayi(M.length)+' maddede '+sayi(g)+' gönderme okundu.'
 if(m.trim()){let x=Saglama.metinle(M,m);R=x.B.concat(R);bilgi+=' Metindeki '+sayi(x.sozcuk)+' sözcükle karşılaştırıldı.'}
 R.forEach((b,i)=>b.id=i);durum('');ciz();$('sonuc').hidden=false;$('sbas').focus({preventScroll:true});$('sonuc').scrollIntoView({block:'start'})
}
const kalan=()=>R.filter(b=>!yok.has(b.id))
/* uzun satırdan, sorunlu göndermenin çevresi */
function parca(b){let q=el('q'),s=b.metin||b.satir;if(!s)return null;let i=!b.metin&&b.g?s.indexOf(b.g):-1;if(i<0){q.textContent=s.length>170?s.slice(0,120)+' … '+s.slice(-40):s;return q}
 let bas=s.length>170?s.slice(0,Math.min(i,40)):s.slice(0,i),ara=bas.length<i?' … '+s.slice(Math.max(bas.length,i-45),i):'';q.append(bas+ara,el('mark',b.g),s.slice(i+b.g.length,s.length>170?i+b.g.length+45:undefined)+(s.length>170&&s.length>i+b.g.length+45?' …':''));return q}
function madde(b){let d=el('div',null,'md'),g=el('div'),p=el('p',b.not),sp=el('span'),x=el('button','Listeden çıkar','ln');if(b.oneri)p.append(' Öneri: ',el('strong',b.oneri));g.append(p);let q=parca(b);if(q)g.append(q)
 if(b.satir){let k=el('button','Satırı kopyala','ln');k.onclick=()=>kopyala(b.satir.slice(0,200),k);sp.append(k)}
 x.onclick=()=>{yok.add(b.id);ciz()};sp.append(x);d.append(el('b',b.madde),g,sp);return d}
function ciz(){
 let K=kalan();$('ozet').textContent=bilgi+' '+(K.length?'Bakmanız gereken '+sayi(K.length)+' yer var.':'Bakılacak bir satır çıkmadı.')
 $('geri').hidden=!yok.size;$('geri').textContent='Çıkarılan '+yok.size+' satırı geri getir'
 let ilk=!acik.size;$('gruplar').replaceChildren(...TUR.flatMap(([t,ad,ac],i)=>{let L=K.filter(b=>b.tur===t);if(!L.length)return[];let a=acik.get(t)||{n:SAYFA,o:ilk&&K.findIndex(b=>1)>=0&&K[0]&&TUR.find(z=>K.some(b=>b.tur===z[0]))[0]===t};acik.set(t,a)
  let d=el('details',null,'grup'),s=el('summary');d.open=a.o;d.ontoggle=()=>{a.o=d.open;if(d.open&&!d.querySelector('.md'))doldur()};s.append(el('b',sayi(L.length)),el('span',ad));d.append(s,el('p',ac))
  let doldur=()=>{d.append(...L.slice(0,a.n).map(madde));if(L.length>a.n){let k=el('button',Math.min(SAYFA,L.length-a.n)+' satır daha göster','ln');k.onclick=()=>{let v=a.n;a.n+=SAYFA;k.remove();d.append(...L.slice(v,a.n).map(madde));if(L.length>a.n)d.append(k),k.textContent=Math.min(SAYFA,L.length-a.n)+' satır daha göster'};d.append(k)}}
  if(a.o)doldur();return [d]}))
}
$('geri').onclick=()=>{yok.clear();ciz()}
$('excel').onclick=()=>{let q=x=>'"'+String(x??'').replace(/^(?=\s*[=+@-])/u,"'").replaceAll('"','""')+'"',A=Object.fromEntries(TUR.map(t=>[t[0],t[1]]));indir('saglama.csv',new Blob(['\ufeff'+[['Bulgu','Madde','Gönderme','Açıklama','Öneri','Satır'],...TUR.flatMap(t=>kalan().filter(b=>b.tur===t[0])).map(b=>[A[b.tur],b.madde,b.g,b.not,b.oneri,b.satir||b.metin])].map(r=>r.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))}
$('word').onclick=()=>{let K=kalan(),B=[['h1','Sağlama raporu'],['p',$('ozet').textContent]];for(let [t,ad,ac] of TUR){let L=K.filter(b=>b.tur===t);if(!L.length)continue;B.push(['h2',ad+' ('+L.length+')'],['p',ac],...L.map(b=>['li',[[b.madde,true],[(b.g?' '+b.g:'')+': '+b.not+(b.oneri?' Öneri: '+b.oneri:'')]]]))}indir('Saglama_Rapor.docx',wordYaz(B))}
const atif=()=>'Yıldız, A. (2026). Sağlama [Web uygulaması]. Türkoloji araştırma araçları içinde. https://starepla.github.io/saglama/ (Erişim tarihi: '+new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric'})+')'
$('atif').textContent=atif();$('atifK').onclick=()=>kopyala(atif(),$('atifK'))
})()
