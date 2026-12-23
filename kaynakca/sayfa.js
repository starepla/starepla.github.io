;(()=>{
const {$,indir,kopyala,wordOku,wordYaz}=Site
const ornekKis='DLT = Ercilasun ve Akkoyunlu, 2014'
let ayri=false,R=null,yok=new Set()
const durum=s=>$('durum').textContent=s
function duzen(a){ayri=a;$('kayKutu').hidden=!a;$('kutu').classList.toggle('ayri',a);$('ayir').setAttribute('aria-pressed',a);$('ayir').textContent=a?'Tek kutuya dön':'Kaynakçayı ayrı yapıştır';$('etiket').textContent=a?'Metin':'Metnin tamamı, kaynakça dâhil'}
$('ayir').onclick=()=>{if(!ayri){let b=Denetci.bol($('metin').value);if(b){$('metin').value=b.govde;$('kay').value=b.kaynakca.trim()}duzen(true)}else{if($('kay').value.trim())$('metin').value=$('metin').value.trimEnd()+'\n\nKaynakça\n'+$('kay').value;$('kay').value='';duzen(false)}}
$('sil').onclick=()=>{$('metin').value=$('kay').value=$('kis').value='';$('sonuc').hidden=true;durum('');R=null}
$('dosya').onclick=()=>$('f').click()
$('f').onchange=async e=>{
 let f=e.target.files[0];e.target.value='';if(!f)return;if($('kis').value===ornekKis)$('kis').value='';durum('Dosya okunuyor…')
 try{
  if(/\.docx$/i.test(f.name)){let w=await wordOku(f),t=w.govde.join('\n'),b=Denetci.bol(t),n=w.notlar.length?'\n'+w.notlar.join('\n'):''
   if(b){duzen(true);$('metin').value=b.govde.trim()+n;$('kay').value=b.kaynakca.split('\n').filter(x=>x.trim()).join('\n\n')}else{duzen(true);$('metin').value=t+n;$('kay').value=''}
   durum(b?'':'Kaynakça başlığı bulunamadı. Kaynakçayı sağdaki kutuya yapıştırın.');if(b)calis()}
  else if(/\.txt$/i.test(f.name)||f.type==='text/plain'){duzen(false);$('metin').value=await f.text();durum('');calis()}
  else durum('Yalnızca .docx ve .txt dosyaları açılır. Eski .doc dosyasını Word’de .docx olarak kaydedin.')
 }catch{durum('Dosya okunamadı. Metni kopyalayıp yapıştırmayı deneyin.')}
}
$('ornek').onclick=()=>{duzen(false);$('kis').value=ornekKis;$('metin').value=`Bu metin aracı denemek için hazırlanmıştır, içine bilerek hatalar konmuştur.

Türkçenin ekleri biçim ve görev bakımından incelenmiştir (Ergin, 1993; Korkmaz, 2003, s. 45). Demir ve Yılmaz (2014) konuyu öğretim açısından ele alır. Ergin’e göre (1993) bu ayrım gereklidir. Söz varlığında eski biçimler korunmuştur (DLT I, 45). Kutadgu Bilig’deki örnekler de bunu destekler (KB, 234).

Tarihî metinlerde durum farklıdır (Caferoglu, 1984, s. 12). Orhun Türkçesinde bu ek görülür (Tekin, 1968). Köken bilgisi çalışmaları aynı sonuca varır (Gülensoy, 2007). Ali Şir Nevâyî (1441-1501) bu dönemin en önemli şairidir. Son yıllarda konu yeniden tartışılmıştır (Demir vd., 2014; Buran, 2012).

Kaynakça
Buran, A. (2012a). Birinci örnek makale. Örnek Dergi, 3(2), 1-10.
Buran, A. (2012b). İkinci örnek makale. Örnek Dergi, 3(3), 11-20. doi:10.1234/ornek
Caferoğlu, A. (1984). Türk dili tarihi. İstanbul: Enderun Kitabevi.
Ercilasun, A. B. ve Akkoyunlu, Z. (2014). Dîvânu lugâti’t-Türk. Türk Dil Kurumu.
Demir, N. ve Yılmaz, E. (2014). Türk dili el kitabı. Grafiker Yayınları.
Ergin, M. (1993). Türk dil bilgisi. Bayrak Yayınları.
Gülensoy, T. (2011). Köken bilgisi sözlüğü. Türk Dil Kurumu.
Korkmaz, Z. (2003). Türkiye Türkçesi grameri. Türk Dil Kurumu.
Timurtaş, F. K. (1994). Eski Türkiye Türkçesi. Enderun Kitabevi.`;calis()}
$('git').onclick=()=>calis()
function calis(){
 let g=$('metin').value,k=$('kay').value;durum('');$('sonuc').hidden=true;yok.clear()
 if(!g.trim())return durum('Önce bir metin yapıştırın veya dosya açın.')
 if(!ayri){let b=Denetci.bol(g);if(!b)return durum('Kaynakça başlığı bulunamadı. “Kaynakçayı ayrı yapıştır” seçeneğini kullanın.');g=b.govde;k=b.kaynakca}
 if(!k.trim())return durum('Kaynakça kutusu boş.')
 R=Denetci.denetle(g,k,$('kis').value);if(!R.atif.length)durum('Metinde yazar–tarih biçiminde atıf bulunamadı. Numaralı atıflar ve dipnot düzeni desteklenmez.')
 ciz();$('sonuc').hidden=false;$('sbas').focus({preventScroll:true});$('sonuc').scrollIntoView({block:'start'})
}
function gruplar(){
 let u=t=>R.uyusmaz.filter(x=>t.includes(x.tur)).map(x=>({b:x.ad,m:x.msg,c:x.ctx}))
 return [
 ['Kaynakçada bulunmayan atıflar','Bu kaynakları kaynakçaya ekleyin veya atfı düzeltin.',[...R.eksik.map(x=>({b:x.ad,c:x.ctx})),...R.kisaltma.filter(x=>!x.e&&x.say).map(x=>({b:x.k,m:'“'+x.h+'” kaynakçada bulunamadı.'})),...R.tanimsiz.map(([k,n])=>({b:k,m:n+' kez kullanılmış, neyi karşıladığı belirtilmemiş. Eser kısaltmasıysa yukarıdaki kutuya ekleyin.'}))]],
 ['Metinde atıf yapılmayan kaynaklar','APA 7’de kaynakçaya yalnızca atıf yapılan kaynaklar girer.',R.atifsiz.map(x=>({b:x.ad,m:x.raw+(x.olasi?' — Bu yazara farklı bir yılla atıf yapılmış, aşağıya bakın.':'')}))],
 ['Yıl ve yazım uyuşmazlıkları','Atıf ile kaynakça kaydı birbirini tutmuyor.',u(['yil','harf','yazim'])],
 ['Yazar sayısı ve “vd.” kullanımı','APA 7’ye göre.',u(['yazar'])],
 ['Kaynakça düzeni','Sıralama, yinelenen kayıtlar ve biçim önerileri.',[...R.genel.map(x=>({b:'Genel',m:x})),...R.bicim.flatMap(e=>e.sorun.map(s=>({b:e.ad,m:s[1]})))]]
 ].map(([a,p,l])=>[a,p,l.map(x=>({...x,id:a+'|'+x.b+'|'+(x.m||'')})).filter(x=>!yok.has(x.id))])
}
const el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
function ciz(){
 let G=gruplar(),acik=[...document.querySelectorAll('.grup')].map(d=>d.open)
 $('ozet').replaceChildren(...[[R.atif.length,'atıf'],[R.kayit.length,'kaynakça kaydı'],[R.eslesen,'eşleşen atıf'],[G.reduce((s,g)=>s+g[2].length,0),'gözden geçirilecek madde']].map(([n,s])=>{let d=el('div');d.append(el('b',n),el('span',s));return d}))
 $('gruplar').replaceChildren(...G.map(([a,p,l],i)=>{
  let d=el('details',null,'grup'),s=el('summary');d.open=acik.length?acik[i]:l.length>0;s.append(el('span',a),el('em',l.length||'yok'));d.append(s)
  if(!l.length){d.append(el('div','Sorun bulunmadı.','temiz'));return d}
  d.append(el('p',p))
  for(let x of l){let m=el('div',null,'md');m.append(el('b',x.b));let y=el('button','Yok say','ln');y.setAttribute('aria-label',x.b+' maddesini yok say');y.onclick=()=>{yok.add(x.id);ciz()};m.append(y);if(x.m)m.append(el('div',x.m,'msg'))
   for(let c of (x.c||[]).slice(0,3)){let t=el('div',null,'ctx');t.append(c.sol,el('mark',c.hedef),c.sag);m.append(t)}
   if((x.c||[]).length>3)m.append(el('div','ve '+(x.c.length-3)+' yerde daha','ctx'));d.append(m)}
  return d}))
 $('geri').hidden=!yok.size;$('geri').textContent='Yok sayılan '+yok.size+' maddeyi geri getir'
}
$('geri').onclick=()=>{yok.clear();ciz()}
function rapor(){
 let B=[['h1','Kaynakça denetim raporu'],['p',new Date().toLocaleDateString('tr-TR')+' · '+R.atif.length+' atıf, '+R.kayit.length+' kaynakça kaydı, '+R.eslesen+' eşleşen atıf']]
 for(let [a,p,l] of gruplar()){B.push(['h2',a+' ('+l.length+')']);if(!l.length)B.push(['p','Sorun bulunmadı.']);for(let x of l)B.push(['li',[[x.b,true],[x.m?': '+x.m:''],[(x.c||[]).length?' '+x.c.slice(0,3).map(c=>'“'+c.sol+c.hedef+c.sag+'”').join(' '):'']]])}
 B.push(['p','starepla.github.io/kaynakca ile hazırlanmıştır.']);return B
}
$('word').onclick=()=>indir('Kaynakca_Denetim-Raporu_v1.docx',wordYaz(rapor()))
$('kopya').onclick=()=>kopyala(rapor().map(([t,m])=>(t==='li'?'- ':t==='h2'?'\n':'')+(Array.isArray(m)?m.map(x=>x[0]).join(''):m)).join('\n'),$('kopya'))
$('atif').textContent='Yıldız, A. (2026). Kaynakça Denetçisi [Web uygulaması]. https://starepla.github.io/kaynakca/'
$('atifK').onclick=()=>kopyala($('atif').textContent,$('atifK'))

/* öğrenci alıştırması: ilk seçenek doğrudur, gösterilirken karıştırılır */
const Q=[
['Kaynakçada “Ergin, M. (1993)” var. Parantez içi atıf nasıl yazılır?',['(Ergin, 1993)','(M. Ergin, 1993)','(Ergin, M., 1993)'],'Metin içinde yalnızca soyadı ve yıl yazılır. Ad, soyadı aynı olan farklı yazarları ayırmak gerektiğinde eklenir.'],
['Kaynak: “Yıldırım, A., Demir, B. ve Kaya, C. (2018)”. İlk atıf nasıl yazılır?',['(Yıldırım vd., 2018)','(Yıldırım, Demir ve Kaya, 2018)','(Yıldırım, 2018)'],'APA 7’de üç ve daha çok yazarlı kaynaklar ilk atıftan itibaren “vd.” ile kısaltılır. Bütün adları ilk atıfta yazma kuralı APA 6’daydı.'],
['Kaynak: “Demir, N. ve Yılmaz, E. (2014)”. İkinci kez atıf yaparken ne yazılır?',['(Demir ve Yılmaz, 2014)','(Demir vd., 2014)','(Demir, 2014)'],'İki yazarlı kaynakta her atıfta iki soyadı da yazılır.'],
['Radloff’un 1893 tarihli görüşünü Caferoğlu’nun 1984 tarihli kitabından okudunuz. Kaynakçaya hangisi girer?',['Yalnızca Caferoğlu (1984)','Yalnızca Radloff (1893)','İkisi de'],'Metinde (Radloff, 1893, akt. Caferoğlu, 1984) yazılır. Kaynakçaya elinizdeki kaynak girer.'],
['Aynı yazarın 2012 tarihli iki makalesini kullandınız. Atıflar nasıl ayrılır?',['(Buran, 2012a) ve (Buran, 2012b)','(Buran, 2012-1) ve (Buran, 2012-2)','(Buran, 2012) yazılır, makale adı eklenir'],'Yıla harf eklenir. Aynı harfler kaynakçada da yazılır.'],
['Kaynakçada doğru sıralama hangisidir?',['Cömert, Çelik, Demir','Çelik, Cömert, Demir','Cömert, Demir, Çelik'],'Türkçe kaynakçada Türk alfabesi esas alınır: C, Ç’den önce gelir. Word’ün sıralamasını bu yüzden kontrol edin.']]
let sira,n,dog
const kar=a=>{a=a.slice();for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function basla(){sira=kar(Q);n=dog=0;sor()}
function sor(o){
 $('acik').textContent='';$('ileri').hidden=true
 if(n===sira.length){$('sno').textContent='Bitti';$('sm').textContent=n+' sorudan '+dog+' doğru';$('secenek').replaceChildren();$('ileri').hidden=false;$('ileri').textContent='Yeniden başla';$('ileri').onclick=()=>{basla();$('sm').focus()};return}
 let [s,c,a]=sira[n];$('sno').textContent='Soru '+(n+1)+' / '+sira.length;$('sm').textContent=s
 $('secenek').replaceChildren(...kar(c).map(t=>{let b=el('button',t);b.onclick=()=>{for(let x of $('secenek').children){x.disabled=true;if(x.textContent===c[0])x.className='dogru'}if(t===c[0])dog++;else b.className='yanlis';$('acik').textContent=(t===c[0]?'Doğru. ':'Yanlış. ')+a;$('ileri').hidden=false;$('ileri').textContent=n+1===sira.length?'Sonucu gör':'Sonraki soru';$('ileri').onclick=()=>{n++;sor();$('sm').focus()}};return b}))
}
basla()
})()
