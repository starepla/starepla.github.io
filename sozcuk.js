/* Bir sözcüğün 1300 yılı: Köktürk yazısından bugüne, Doğu ve Batı kollarıyla */
;(()=>{
const D=[
 {id:'kok',ad:'Köktürk',yy:'8. yüzyıl',kol:'orta',yazi:'gok'},
 {id:'kar',ad:'Karahanlı',yy:'11. yüzyıl',kol:'dogu',yazi:'arap'},
 {id:'cag',ad:'Çağatay',yy:'15. yüzyıl',kol:'dogu',yazi:'arap'},
 {id:'ozb',ad:'Özbekçe',yy:'bugün',kol:'dogu',yazi:'latin'},
 {id:'eat',ad:'Eski Anadolu',yy:'13-15. yüzyıl',kol:'bati',yazi:'arap'},
 {id:'osm',ad:'Osmanlı',yy:'16-20. yüzyıl',kol:'bati',yazi:'arap'},
 {id:'tt',ad:'Türkiye Türkçesi',yy:'bugün',kol:'bati',yazi:'latin'}]
const S={
 ayak:{kok:['𐰑𐰴','adaḳ'],kar:['اَذَقْ','aḏaḳ'],cag:['ایاغ','ayaġ'],ozb:['oyoq','oyoq'],eat:['ایاق','ayaḳ'],osm:['آیاق','ayaḳ'],tt:['ayak','ayak'],
  not:'Köktürkçedeki d, Karahanlıda ḏ olur, sonra iki kolda da y’ye döner. Kâşgarlı Mahmud 11. yüzyılda y’li ve z’li biçimleri de boy boy kaydeder.'},
 su:{kok:['𐰽𐰆𐰉','sub'],kar:['سُڤْ','suw'],cag:['سو','su'],ozb:['suv','suv'],eat:['صو','ṣu'],osm:['صو','ṣu'],tt:['su','su'],
  not:'Sondaki b önce w olur, Özbekçede v olarak yaşar, Batı kolunda düşer. İzi bugün “suyu” ve “suyun” derken araya giren y’de duyulur.'},
 tanrı:{kok:['𐱅𐰭𐰼𐰃','teŋri'],kar:['تَنْكْری','teŋri'],cag:['تینگری','teŋri'],ozb:['tangri','tangri'],eat:['تكری','taŋrı'],osm:['تڭری','taŋrı'],tt:['tanrı','tanrı'],
  not:'Orhun yazıtlarında hem gök hem Tanrı demektir. Batı kolunda ünlüler kalınlaşır, geniz n’si (ŋ) bugün n’ye dönmüştür.'},
 göz:{kok:['𐰚𐰇𐰔','köz'],kar:['كُوزْ','köz'],cag:['كوز','köz'],ozb:['koʻz','koʻz'],eat:['كوز','göz'],osm:['كوز','göz'],tt:['göz','göz'],
  not:'Batı kolunda söz başındaki k, g’ye döner. Arap harfli yazı ikisini ayırmadığı için değişim yazıda görünmez, yalnızca okunuşta kalır.'}}
const el=(t,s,c)=>{let x=document.createElement(t);if(s!=null)x.textContent=s;if(c)x.className=c;return x}
const sahne=$('sSahne'),yol=$('sYol');let soz='ayak',don='kok',zaman=null
Object.keys(S).forEach(k=>{let b=el('button',k);b.onclick=()=>{dur();soz=k;don='kok';ciz();oynat()};$('sSec').append(b)})
D.forEach(d=>{let b=el('button',null,'d-'+d.id);b.append(el('i'),el('strong',''),el('span',d.ad),el('small',d.yy));b.onclick=()=>{dur();don=d.id;ciz()};yol.append(b);d.b=b})
function ciz(){
 let d=D.find(x=>x.id===don),[y,o]=S[soz][don],g=el('div',y,'sYazi '+d.yazi)
 g.lang=d.yazi==='gok'?'otk':d.yazi==='arap'?'ota':'tr';if(d.yazi!=='latin')g.dir='rtl'
 let u=[...y.replace(/[\u064b-\u0652]/g,'')].length;g.style.setProperty('--n',Math.max(2.6,u))
 sahne.replaceChildren(g);$('sOku').textContent=o;$('sDonem').textContent=d.ad+', '+d.yy;$('sNot').textContent=S[soz].not
 for(let b of $('sSec').children)b.setAttribute('aria-pressed',b.textContent===soz)
 for(let x of D){x.b.setAttribute('aria-pressed',x.id===don);x.b.children[1].textContent=S[soz][x.id][1]}
}
const SIRA=['kok','kar','cag','ozb','kok','eat','osm','tt']
function dur(){clearTimeout(zaman);zaman=null;$('sOyna').textContent='Yolculuğu oynat'}
function oynat(){dur();$('sOyna').textContent='Durdur';let i=0;don=SIRA[0];ciz();(function s(){zaman=setTimeout(()=>{if(++i>=SIRA.length)return dur();don=SIRA[i];ciz();s()},1500)})()}
$('sOyna').onclick=()=>zaman?dur():oynat()
ciz();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.fonts.ready.then(()=>{if(!scrollY)oynat()})
})()
