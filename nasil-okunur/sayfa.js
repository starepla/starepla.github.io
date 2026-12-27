;(()=>{
const {$,kopyala}=Site,H=Okuma.HARF,el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x},yaz=$('yaz')
const TUS=[['Ünlüler',['A','I','O','Ö','e'],['a, ä','ı, i','o, u','ö, ü','e']],['Kalın',['b¹','d¹','g¹','k¹','l¹','n¹','r¹','s¹','t¹','y¹']],['İnce',['b²','d²','g²','k²','l²','n²','r²','s²','t²','y²']],['İkisinde de',['ç','m','ŋ','ñ','p','ş','z']],['Birleşik',['ık','ok','ök','iç','lt','nç','nt','aş','baş']]]
for(let [ad,L,E] of TUS){let d=el('div');L.forEach((k,i)=>{let b=el('button');b.type='button';b.append(el('b',H[k],'run'),el('small',E?E[i]:k));b.setAttribute('aria-label',E?E[i]:k);b.onclick=()=>{ekle(H[k])};d.append(b)});$('tus').append(el('span',ad),d)}
for(let o of ['t¹ O g¹','l² g²','ök Ö n²','ök Ö ç','b¹ O d¹ n¹ g¹','k¹ g¹ n¹']){let s=o.split(' ').map(k=>H[k]).join(''),b=el('button',s,'run');b.type='button';b.setAttribute('aria-label',o);b.onclick=()=>{yaz.value=s;bak()};$('ornekler').append(b)}
/* imleç Köktürk harfinin ortasına düşmesin diye uçtan yazılır */
function ekle(h){let a=yaz.selectionStart??yaz.value.length,b=yaz.selectionEnd??a;yaz.value=yaz.value.slice(0,a)+h+yaz.value.slice(b);yaz.setSelectionRange(a+h.length,a+h.length);bak()}
$('sil').onclick=()=>{let C=[...yaz.value];C.pop();yaz.value=C.join('');bak()};$('temiz').onclick=()=>{yaz.value='';bak()}
const satir=(r,kalan)=>{let t=el('tr',null,r.b>.75?'az':''),a=el('td',r.s),k=el('td',null,'kk');if(kalan){k.append('kalan: ',el('span',r.kalan,'run'))}else k.textContent=r.b>.75?'seyrek yazılış':'olağan yazılış';t.append(a,el('td',r.a),el('td',r.y||'Tekin, s. '+r.sf,'kk'),k);return t}
function tablo(L,kalan){let t=el('table'),h=el('thead'),r=el('tr'),b=el('tbody');for(let x of ['Sözcük','Anlam','Yeri',kalan?'Ek olabilecek harfler':'Yazım'])r.append(el('th',x));h.append(r);b.append(...L.map(x=>satir(x,kalan)));t.append(h,b);return t}
function bak(){
 let s=Okuma.temiz(yaz.value),R=Okuma.oku(s,SOZCUK),T=R.tam,E=R.ekli.slice(0,8),n=new Set(T.map(x=>x.s.replace(/-$/,''))).size;$('sonuc').replaceChildren()
 try{history.replaceState(null,'',s?'#'+encodeURIComponent(s):location.pathname)}catch{}
 $('cev').textContent=s?'Harf çevirisi: '+Okuma.cevir(s):''
 if(!s){$('ozet').textContent='Yukarıdan bir örnek seçin ya da harflere dokunarak yazın.';return}
 $('ozet').textContent=T.length?(n>1?'Bu yazılış '+n+' ayrı biçimde okunabilir.':T.length>1?'Tek okuyuş, '+T.length+' ayrı sözcük.':'Listede tek bir okuyuş var.'):E.length?'Bu yazılışın tamamı listede yok. Ek almış bir sözcük olabilir.':'Listede bu yazılışa uyan sözcük yok.'
 if(T.length)$('sonuc').append(tablo(T));if(E.length){if(T.length)$('sonuc').append(el('h3','Ek almış bir sözcükse'));$('sonuc').append(tablo(E,true))}
}
yaz.oninput=bak
const atif=()=>'Yıldız, A. (2026). Nasıl okunur? [Web uygulaması]. Türkoloji araştırma araçları içinde. https://starepla.github.io/nasil-okunur/ (Erişim tarihi: '+new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric'})+')'
$('atif').textContent=atif();$('atifK').onclick=()=>kopyala(atif(),$('atifK'));$('say').textContent=SOZCUK.length
let m='';try{m=Okuma.temiz(decodeURIComponent(location.hash.slice(1)))}catch{};yaz.value=m||['t¹','O','g¹'].map(k=>H[k]).join('');bak()
})()
