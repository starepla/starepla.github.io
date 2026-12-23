/* Akademik çalışmalar: listeden seçilen çalışmanın özeti, içeriğinden bir kesit ve künyesi gösterilir. */
;(()=>{
const W=[
{id:'yemin',yil:2026,tur:'Kitap bölümü',k:'bolum',m:'ant',ad:'A Comparative Analysis of the Concept of Oath Taking in Turkish Literature and World Literature',yer:'From World Mythology to National Literature: Rewriting World Myths in Turkish Literature, Cambridge Scholars Publishing',ortak:'Seyfettin Özdemirel ve Demet Canarslan Yıldız ile',
 oz:'Yemini Türk edebiyatında ve Sümer, Yunan ve Çin geleneklerinde karşılaştırıyor. Önce ant sözcüğünün Eski Türkçeden bugüne izini sürüyor, sonra Yaşar Kemal’in Ağrı Dağı Efsanesi ile Üç Anadolu Efsanesi’ne bakıyor. Bölümün dili İngilizce.',
 ic:['Yaşar Kemal’de yemin hangi biçimlerde görülüyor?','etiket',['söz verme','adak','kan kardeşliği','tören','deyimler','kutsal değerler üzerine ant']],
 apa:'Yıldız, A., Özdemirel, S. ve Canarslan Yıldız, D. (2026). A comparative analysis of the concept of oath taking in Turkish literature and world literature. V. Kılıç (Ed.), From world mythology to national literature: Rewriting world myths in Turkish literature içinde. Cambridge Scholars Publishing.',
 bag:[['Bölümün sayfası','https://www.academia.edu/172810326/'],['Yayınevi sayfası','https://www.cambridgescholars.com/product/978-1-0364-8062-2']]},
{id:'derlem-tasarimi',yil:2026,tur:'Bildiri özeti',k:'inceleme',m:'</>',ad:'Yapay Zekâ Çağında Araştırmacı Olmak: Balkan Türkçesi İçin Sezgisel Kodlama ile Derlem Tasarımı',yer:'II. Uluslararası Balkanlarda Türk Dili, Edebiyatı ve Kültürü Sempozyumu Bildiriler Kitabı, s. 499-500',
 oz:'Programlama bilgisi sınırlı bir dil araştırmacısının, yapay zekâ desteğiyle kendi derlemini nasıl hazırlayabileceğini tartışıyor. Yapay zekâ çıktıları kesin çözümleme değil, araştırmacının denetleyeceği aday veri sayılıyor.',
 ic:['Dört uygulama senaryosu','adim',['Dijital kaynaklardan üst verileriyle metin derlemek','Ses kayıtlarının ilk yazıya dökümünü otomatik yapmak','Soru eki olmadan kurulan soru cümlelerini aday olarak taramak','Alıntı sözcükleri bağlamlı dizinle belirlemek']],
 apa:'Yıldız, A. (2026). Yapay zekâ çağında araştırmacı olmak: Balkan Türkçesi için sezgisel kodlama ile derlem tasarımı [Bildiri özeti]. S. Arslan ve A. Yıldız (Ed.), II. Uluslararası Balkanlarda Türk Dili, Edebiyatı ve Kültürü Sempozyumu bildiriler kitabı içinde (s. 499-500). Çağ Üniversitesi Yayınları.',
 bag:[['Kitabı aç','https://openaccess.cag.edu.tr/items/450c7555-967c-46bd-a1ea-07392bbbd549']]},
{id:'anadolu-motifleri',yil:2026,tur:'Bildiri özeti',k:'inceleme',m:'dağ',ad:'Anadolu Sözlü Kültüründe Motiflerin Kültürel Bellekten Dijital Temsile Dönüşümü: Yapay Zekâ Destekli Metinler Üzerine Bir İnceleme',yer:'Uluslararası Gelenekten Geleceğe Anadolu Motifleri Sempozyumu Özet Metinler Kitabı',
 oz:'Yol, kader, dağ, ateş ve hayvan motiflerini iki yerde karşılaştırıyor: atasözleri ile deyimlerde ve yapay zekânın ürettiği metinlerde.',
 ic:['Motif iki metinde ne yapıyor?','karsi',[['Gelenek','toplumsal deneyimi yoğunlaştırıyor, kuşaktan kuşağa aktarıyor'],['Yapay zekâ','tanıdık bir hava ve estetik çağrışım vermekle kalıyor']]],
 apa:'Yıldız, A. (2026). Anadolu sözlü kültüründe motiflerin kültürel bellekten dijital temsile dönüşümü: Yapay zekâ destekli metinler üzerine bir inceleme [Bildiri özeti]. Uluslararası Gelenekten Geleceğe Anadolu Motifleri Sempozyumu özet metinler kitabı içinde.',
 bag:[['Özeti oku','https://www.academia.edu/176445586/']]},
{id:'oyun-dili',yil:2025,tur:'Kitap',k:'kitap',m:'söz',ad:'Sosyal Medya ve Bilgisayar Oyunlarında Kullanılan Sözlerin Günlük Dile Yansıması',yer:'Paradigma Akademi Yayınları',ortak:'Şirvan Kalsın, Seyfettin Özdemirel ve Demet Canarslan Yıldız ile',
 oz:'Sosyal medyada ve oyunlarda doğan sözlerin gündelik Türkçeye nasıl geçtiğini, hangi anlamlarla yerleştiğini ve ne kadar benimsendiğini inceliyor. Veriler Çağ Üniversitesi öğrencilerinden toplandı.',
 ic:['Araştırma nasıl yürütüldü?','adim',['Öğrenciler sosyal medyada ve oyunlarda kullandıkları sözleri yazdı.','Yeterince sık geçen sözler bir ankete dönüştürüldü.','Ankette bu sözlerin ne sıklıkta kullanıldığı ve nasıl anlaşıldığı ölçüldü.']],
 apa:'Kalsın, Ş., Özdemirel, S., Yıldız, A. ve Canarslan Yıldız, D. (2025). Sosyal medya ve bilgisayar oyunlarında kullanılan sözlerin günlük dile yansıması. Paradigma Akademi Yayınları.',
 bag:[['Kitabı incele','https://www.academia.edu/164449184/'],['Yayınevi sayfası','https://www.paradigmaakademiyayinlari.com/13173/sosyal-medya-ve-bilgisayar-oyunlarinda-kullanilan-sozlerin-gunluk-dile-yansimasi/']]},
{id:'veli-han',yil:2025,tur:'Kitap bölümü',k:'bolum',m:'1857',ad:'Son Dönem Çağatay Türkçesinde Bir Karşı-Propaganda Metni: “Veli Han Töre İsyanı” ve Siyasi Söylem',yer:'Tarihî Metinler Tanıklığında Siyaset Okumaları, s. 403-425',
 oz:'Kaşgar’daki 1857 ayaklanmasını anlatan geç dönem Çağatayca bir manzumeyi eleştirel söylem çözümlemesiyle okuyor. Fairclough’nun üç boyutlu modelini van Dijk’ın sosyobilişsel yaklaşımıyla birleştiriyor. Metnin tarafsız bir tarih anlatısı değil, karşı propaganda olduğu sonucuna varıyor.',
 ic:['Metin iki tarafı nasıl sunuyor?','karsi',[['Yönetenler','adaletli, Tanrı’nın desteklediği'],['İsyancılar','olumsuz adlandırma ve mecazlarla dışlanan']]],
 apa:'Yıldız, A. (2025). Son dönem Çağatay Türkçesinde bir karşı-propaganda metni: “Veli Han Töre İsyanı” ve siyasi söylem. Ş. Kalsın (Ed.), Tarihî metinler tanıklığında siyaset okumaları içinde (s. 403-425). Paradigma Akademi Yayınları.',
 bag:[['Bölümü oku','https://www.academia.edu/166248142/']]},
{id:'ev-kavrami',yil:2025,tur:'Bildiri özeti',k:'inceleme',m:'ev',ad:'Balkan Türkçesinde “Ev” Kavramının Çerçevesel Anlam Analizi',yer:'I. Uluslararası Balkan Türklerinin Dili, Edebiyatı ve Kültürü Sempozyumu Bildiri Özetleri Kitabı, s. 46-47',
 oz:'Kosova, Kuzey Makedonya ve öteki Balkan bölgelerinde derlenen atasözleri ile deyimlerde evin neler anlattığını araştırıyor. Ev burada yalnızca bir mekân değil; aile, aidiyet, güven ve mahremiyet demek.',
 ic:['Öne çıkan çerçeveler','etiket',['aile yaşamı','komşuluk ilişkileri','zenginlik','toplumsal statü','güvenlik']],
 apa:'Yıldız, A. (2025). Balkan Türkçesinde “ev” kavramının çerçevesel anlam analizi [Bildiri özeti]. S. Arslan (Ed.), I. Uluslararası Balkan Türklerinin Dili, Edebiyatı ve Kültürü Sempozyumu bildiri özetleri kitabı içinde (s. 46-47). Çağ Üniversitesi Yayınları.',
 bag:[['Özet kitabını aç','https://www.academia.edu/143767582/']]},
{id:'internet-mem',yil:2024,tur:'Kitap bölümü',k:'bolum',m:'mem',ad:'İnternet Mem (Meme) Kültüründe Türkçe',yer:'Türk Dili Alanında Uluslararası Araştırmalar-I, Eğitim Yayınevi',
 oz:'Uluslararası mem kültürüne giren Türkçe sözcük ve ifadeleri inceliyor. Bu sözlerin memlerde hangi bağlamlarda kullanıldığını, yabancılarca nasıl algılandığını ve dolaşırken nasıl bir anlam kazandığını araştırıyor.',
 apa:'Yıldız, A. (2024). İnternet mem (meme) kültüründe Türkçe. Ş. Yıldız (Ed.), Türk dili alanında uluslararası araştırmalar-I içinde. Eğitim Yayınevi.',
 bag:[['Bölümü oku','https://www.academia.edu/127080645/'],['Yayınevi sayfası','https://www.egitimyayinevi.com/turk-dili-alaninda-uluslararasi-arastirmalar-i']]},
{id:'atasozleri',yil:2024,tur:'Kitap bölümü',k:'bolum',m:'“ ”',ad:'Sosyal Medyada Atasözlerinin Anlam Değişmeleri: Twitter (X) Örneği',yer:'Yapı, Anlam ve Kullanım Özellikleri Bakımından Türk Atasözleri, s. 455-462',
 oz:'Atasözlerinin X’te bilerek değiştirilmesini, yani aykırı atasözlerini inceliyor. Örnekler anlam, yapı ve bağlam bakımından karşılaştırılıyor. Değiştirilen sözler en çok siyaset üzerine; özgün atasözü ise arka planda hep tanınır kalıyor.',
 ic:['Atasözüne dokunun, X’teki biçimini görün','cevir',[['Armut dibine düşer','Jelibon dibine düşer','bir siyasetçinin çocuğu için'],['Sona kalan dona kalır','Seçimden sonraya kalan dona kalır','tutulmayan seçim vaatleri için'],['Tatlı dil yılanı deliğinden çıkarır','Tatlı dil yasayı torbadan çıkarır','torba yasa için'],['Emek olmadan yemek olmaz','Emek olmadan #finansalözgür olunmaz','finansal özgürlük söylemi için']]],
 apa:'Yıldız, A. (2024). Sosyal medyada atasözlerinin anlam değişmeleri: Twitter (X) örneği. E. Çetin (Ed.), Yapı, anlam ve kullanım özellikleri bakımından Türk atasözleri içinde (s. 455-462). Paradigma Akademi Yayınları.',
 bag:[['PDF’yi aç','https://www.paradigmaakademiyayinlari.com/wp-content/uploads/2025/01/yapi-anlam-ve-kullanim-ozellikleri-bakimindan-turk-atasozleri.pdf#page=455'],['Academia','https://www.academia.edu/127080204/']]},
{id:'siyasetname',yil:2024,tur:'Kitap incelemesi',k:'inceleme',m:'adl',ad:'Aristoteles’ten Nizamü’l-Mülk’e Siyasetnameler ve Bir Siyasetname Örneği Miftahu’l-Adl',yer:'Çağ Tarih-Kültür, 1(1), 30-35',
 oz:'Şirvan Kalsın’ın yayımladığı Miftahu’l-Adl’i tanıtıyor ve eseri İslam ve Türk siyasetname geleneği içinde konumlandırıyor.',
 ic:['Gelenekteki yeri','adim',['Kutadgu Bilig, 1069','Nizamü’l-Mülk’ün Siyasetname’si','Miftahu’l-Adl: yazıldığı yer ve tarih belirsiz, dili Harezm Türkçesi özellikleri taşıyor']],
 apa:'Yıldız, A. (2024). Aristoteles’ten Nizamü’l-Mülk’e siyasetnameler ve bir siyasetname örneği Miftahu’l-Adl. Çağ Tarih-Kültür, 1(1), 30-35.',
 bag:[['PDF’yi aç','https://dergipark.org.tr/tr/download/article-file/3994107'],['Dergi sayfası','https://dergipark.org.tr/tr/pub/cagtarihkultur/article/1498560']]},
{id:'daglarca',yil:2023,tur:'Kitap bölümü',k:'bolum',m:'ses',ad:'Fazıl Hüsnü Dağlarca’nın Türkçeciliği: “Türkçem Benim Ses Bayrağım” Örneği',yer:'Cumhuriyet’in 100. Yılında 100 Türk Yazar, s. 231-238',
 oz:'Dağlarca’nın öz Türkçe anlayışını Türkçem Benim Ses Bayrağım kitabındaki şiirlerden izliyor. Şair için dilin bağımsızlığı, ulusal bağımsızlığın bir parçası.',
 ic:['Kitabın ana konuları','etiket',['dilde sadeleşme','öz Türkçe','Türk Dil Kurumu','Atatürk devrimleri']],
 apa:'Yıldız, A. (2023). Fazıl Hüsnü Dağlarca’nın Türkçeciliği: “Türkçem Benim Ses Bayrağım (Türk Dil Kurumu Koçaklaması)” örneği. E. Şahin ve K. C. Dilber (Ed.), Cumhuriyet’in 100. yılında 100 Türk yazar içinde (s. 231-238). Akademisyen Kitabevi. https://doi.org/10.37609/akya.2962',
 bag:[['Bölümü oku','https://www.academia.edu/113673791/'],['Kitabın DOI kaydı','https://doi.org/10.37609/akya.2962']]},
{id:'garaib',yil:2021,tur:'Yüksek lisans tezi',k:'tez',m:'ġ',ad:'Ġarāibü’ṣ-Ṣıġar Dîvânı’nın Söz Varlığı',yer:'Atatürk Üniversitesi, Türkiyat Araştırmaları Enstitüsü, 1042 sayfa',
 oz:'Ali Şir Nevâyî’nin dört Türkçe divanından ilkinin bütün söz varlığını anlam ve görevleriyle dizinliyor. Arapça ve Farsça ibareler ayrı bir dizinde yer alıyor.',
 ic:['Divandaki şiirler','cubuk',[['gazel',676],['rubai',133],['kıta',50],['öteki biçimler',7]]],
 apa:'Yıldız, A. (2021). Ġarāibü’ṣ-Ṣıġar Dîvânı’nın söz varlığı [Yüksek lisans tezi, Atatürk Üniversitesi].',
 bag:[['Tezi oku','https://www.academia.edu/113969660/']]},
{id:'balkan-2',yil:2026,tur:'Bildiriler kitabı, editör',k:'editor',m:'01.06',ad:'II. Uluslararası Balkanlarda Türk Dili, Edebiyatı ve Kültürü Sempozyumu Bildiriler Kitabı',yer:'Çağ Üniversitesi Yayınları',ortak:'Sevin Arslan ile',
 oz:'1 Haziran 2026’da düzenlenen sempozyumun tam metinlerini ve bildiri özetlerini bir araya getiriyor. Bildiriler Türkiye Türkçesi, Azerbaycan Türkçesi ve İngilizce.',
 ic:['Kitaptaki konular','etiket',['Balkan Türk ağızları','dil etkileşimi','edebiyat tarihi','yazma eserler','halk bilimi','kültürel bellek']],
 apa:'Arslan, S. ve Yıldız, A. (Ed.). (2026). II. Uluslararası Balkanlarda Türk Dili, Edebiyatı ve Kültürü Sempozyumu bildiriler kitabı. Çağ Üniversitesi Yayınları.',
 bag:[['Kitabı aç','https://openaccess.cag.edu.tr/items/450c7555-967c-46bd-a1ea-07392bbbd549'],['Academia','https://www.academia.edu/180940670/']]},
{id:'turk-dunyasi',yil:2025,tur:'Bildiriler kitabı, editör yardımcısı',k:'editor',m:'22.05',ad:'Uluslararası Türk Dünyasında Dil, Edebiyat ve Kültürel Etkileşim Sempozyumu Bildiriler Kitabı',yer:'Çağ Üniversitesi Yayınları',
 oz:'22 Mayıs 2025’te düzenlenen sempozyumun tam metin ve özet bildiri kitapları. Editör: Şirvan Kalsın.',
 apa:'Kalsın, Ş. (Ed.). (2025). Uluslararası Türk Dünyasında Dil, Edebiyat ve Kültürel Etkileşim Sempozyumu tam metin bildiriler kitabı. Çağ Üniversitesi Yayınları.',
 bag:[['Tam metin kitabı','https://www.academia.edu/145711792/'],['Özet kitabı','https://www.academia.edu/145711755/']]},
{id:'balkan',yil:2025,tur:'Bildiriler kitabı, editör yardımcısı',k:'editor',m:'28.04',ad:'I. Uluslararası Balkan Türklerinin Dili, Edebiyatı ve Kültürü Sempozyumu Bildiriler Kitabı',yer:'Çağ Üniversitesi Yayınları',
 oz:'28 Nisan 2025’te düzenlenen sempozyumun tam metin ve özet bildiri kitapları. Tam metin kitabının editörü: Sevin Arslan.',
 apa:'Arslan, S. (Ed.). (2025). I. Uluslararası Balkan Türklerinin Dili, Edebiyatı ve Kültürü Sempozyumu tam metin bildiriler kitabı. Çağ Üniversitesi Yayınları.',
 bag:[['Tam metin kitabı','https://www.academia.edu/143767723/'],['Özet kitabı','https://www.academia.edu/143767582/']]}
]
const el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
const liste=$('cListe'),yan=$('cYan'),dar=matchMedia('(max-width:900px)'),p=el('article',null,'cDetay');p.id='cDetay'
let secili=null
W.forEach(w=>{if(w.id==='balkan-2')liste.append(el('li','Editörlük','cAra'));let li=el('li'),b=el('button'),s=el('span',null,'cMetin');b.append(el('span',w.yil,'cYil'));s.append(el('strong',w.ad),el('span',w.tur));b.append(s);b.onclick=()=>sec(dar.matches&&secili===w?null:w,true);li.append(b);liste.append(li);w.b=b;w.li=li})
function icerik([bas,tur,v]){
 let d=el('div',null,'cIc');d.append(el('h4',bas))
 if(tur==='adim'){let o=el('ol');v.forEach(x=>o.append(el('li',x)));d.append(o)}
 if(tur==='etiket'){let o=el('ul',null,'cEtiket');v.forEach(x=>o.append(el('li',x)));d.append(o)}
 if(tur==='karsi'){let o=el('dl');v.forEach(([a,b])=>{let q=el('div');q.append(el('dt',a),el('dd',b));o.append(q)});d.append(o)}
 if(tur==='cubuk'){let m=v[0][1];v.forEach(([a,n])=>{let r=el('div',null,'cCubuk'),i=el('i');i.style.width=Math.max(1,n*100/m)+'%';let k=el('em');k.append(i);r.append(el('span',a),k,el('b',n));d.append(r)})}
 if(tur==='cevir')v.forEach(([a,b,c])=>{let k=el('button',null,'cSoz');k.setAttribute('aria-pressed','false');let y=()=>{let on=k.getAttribute('aria-pressed')==='true';k.replaceChildren(el('strong',on?b:a),el('span',on?c:'özgün atasözü'))};k.onclick=()=>{k.setAttribute('aria-pressed',k.getAttribute('aria-pressed')!=='true');y()};y();d.append(k)})
 return d
}
function sec(w,kul){
 secili=w;W.forEach(x=>{x.b.setAttribute('aria-expanded',x===w)});if(!w){p.remove();return}
 let kap=el('div',w.m,'cKapak '+w.k);kap.setAttribute('aria-hidden','true')
 let g=el('div',null,'cGovde'),h=el('h3',w.ad);g.append(h,el('p',w.tur+', '+w.yil+'. '+w.yer+'.'+(w.ortak?' '+w.ortak+'.':''),'cYer'),el('p',w.oz))
 if(w.ic)g.append(icerik(w.ic))
 let r=el('div',null,'cBag');w.bag.forEach(([t,u],i)=>{let a=el('a',t,i?'':'btn');a.href=u;a.target='_blank';a.rel='noopener noreferrer';r.append(a)});g.append(r)
 let k=el('div',null,'cKunye'),c=el('button','Künyeyi kopyala');c.onclick=()=>copyValue(w.apa,c,'Künyeyi kopyala');k.append(el('p',w.apa),c);g.append(k)
 p.replaceChildren(kap,g);yerlestir();if(kul){history.replaceState(null,'','#'+w.id);if(dar.matches)w.li.scrollIntoView({block:'start',behavior:'smooth'})}
}
function yerlestir(){if(!secili)return;if(dar.matches)secili.li.append(p);else yan.append(p)}
dar.addEventListener('change',()=>{if(!secili&&!dar.matches)sec(W[0]);yerlestir()})
const git=()=>{let w=W.find(x=>'#'+x.id===location.hash);if(w){sec(w);$('yayinlar').scrollIntoView()}return w}
if(!git()&&!dar.matches)sec(W[0]);window.addEventListener('hashchange',git)
})()
