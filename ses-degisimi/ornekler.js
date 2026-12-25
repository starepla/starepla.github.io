/* Gerçek biçimler: Latin alfabeli lehçelerde bugünkü yazım, ötekilerde çeviri yazı / Kiril yazımı. - : bu kökten sözcük kullanılmıyor */
const ORNEK=(()=>{
const L=['tr','az','tk','uz','ug','kk','ky','tt','ba','krc','alt','kjh','tyv','sah','chv']
const T=`adak|ayak|ayak|ayaq|ayak|oyoq|ayaq|ayaq аяқ|ayak аяк|ayak аяк|ayaq аяҡ|ayaq аякъ|-|azax азах|adak адак|atax атах|ura ура
tāg|dağ|dağ|dağ|dag|togʻ|tagh|taw тау|tō тоо|taw тау|taw тау|taw тау|tū туу|tag тағ|dag даг|tıa тыа|tu ту
yulduz|yıldız|yıldız|ulduz|yıldız|yulduz|yultuz|juldız жұлдыз|cıldız жылдыз|yoldız йолдыз|yondoź йондоҙ|culduz джулдуз|cıldıs јылдыс|çıltıs чылтыс|sıldıs сылдыс|sulus сулус|śăltăr ҫӑлтӑр
yōl|yol|yol|yol|yol|yoʻl|yol|jol жол|col жол|yul юл|yul юл|col джол|col јол|çol чол|-|suol суол|śul ҫул
sub|su|su|su|suw|suv|su|su су|sū суу|su су|hıw һыу|suw суу|sū суу|sug суғ|sug суг|ū уу|şıv шыв
köz|göz|göz|göz|göz|koʻz|köz|köz көз|köz көз|küz күз|küź күҙ|köz кёз|kös кӧс|-|-|-|kuś куҫ
baş|baş|baş|baş|baş|bosh|bash|bas бас|baş баш|baş баш|baş баш|baş баш|baş баш|pas пас|baş баш|bas бас|puś пуҫ
bēş|beş|beş|beş|bäş|besh|besh|bes бес|beş беш|biş биш|biş биш|beş беш|beş беш|pis пис|beş беш|bies биэс|pillĕk пиллӗк
tȫrt|dört|dört|dörd|dört|toʻrt|tört|tört төрт|tört төрт|dürt дүрт|dürt дүрт|tört тёрт|tört тӧрт|tört тӧрт|dört дөрт|tüört түөрт|tăvat тӑват
tokuz|dokuz|dokuz|doqquz|dokuz|toʻqqiz|toqquz|togız тоғыз|toguz тогуз|tugız тугыз|tugıź туғыҙ|toguz тогъуз|togus тогус|togıs тоғыс|tos тос|togus тоҕус|tăxăr тӑхӑр
sekiz|sekiz|sekiz|səkkiz|sekiz|sakkiz|sekkiz|segiz сегіз|segiz сегиз|sigez сигез|higeź һигеҙ|segiz сегиз|segis сегис|sigis сигіс|ses сес|agıs аҕыс|sakăr сакӑр
til|dil|dil|dil|dil|til|til|til тіл|til тил|tel тел|tel тел|til тил|til тил|til тіл|dıl дыл|tıl тыл|çĕlxe чӗлхе
tāş|taş|taş|daş|daş|tosh|tash|tas тас|taş таш|taş таш|taş таш|taş таш|taş таш|tas тас|daş даш|tās таас|çul чул
tīş|diş|diş|diş|diş|tish|chish|tis тіс|tiş тиш|teş теш|teş теш|tiş тиш|tiş тиш|tis тіс|diş диш|tīs тиис|şăl шӑл
kudruk|kuyruk|kuyruk|quyruq|guyruk|quyruq|quyruq|quyrıq құйрық|kuyruk куйрук|koyrık койрык|qoyroq ҡойроҡ|quyruq къуйрукъ|kuyruk куйрук|xuzurux хузурух|kuduruk кудурук|kuturuk кутурук|xüre хӳре
kün|gün|gün|gün|gün|kun|kün|kün күн|kün күн|kön көн|kön көн|kün кюн|kün кӱн|kün кӱн|xün хүн|kün күн|kun кун
kān|kan|kan|qan|gan|qon|qan|qan қан|kan кан|kan кан|qan ҡан|qan къан|kan кан|xan хан|xan хан|xān хаан|yun юн
balık|balık|balık|balıq|balık|baliq|béliq|balıq балық|balık балык|balık балык|balıq балыҡ|-|balık балык|palıx палых|balık балык|balık балык|pulă пулӑ
kara|kara|kara|qara|gara|qora|qara|qara қара|kara кара|kara кара|qara ҡара|qara къара|kara кара|xara хара|kara кара|xara хара|xura хура
sarıg|sarı|sarı|sarı|sarı|sariq|sériq|sarı сары|sarı сары|sarı сары|harı һары|sarı сары|sarı сары|sarıg сарығ|sarıg сарыг|-|sară сарӑ
yıl|yıl|yıl|il|yıl|yil|yil|jıl жыл|cıl жыл|yıl ел|yıl йыл|cıl джыл|cıl јыл|çıl чыл|çıl чыл|sıl сыл|śul ҫул
kulgak|kulak|kulak|qulaq|gulak|quloq|qulaq|qulaq құлақ|kulak кулак|kolak колак|qolaq ҡолаҡ|qulaq къулакъ|kulak кулак|xulax хулах|kulak кулак|kulgāx кулгаах|xălxa хӑлха`
return T.split('\n').map(s=>{let [eski,tr,...g]=s.split('|');return {eski,anlam:tr,g:Object.fromEntries(L.map((l,i)=>[l,g[i]==='-'?null:g[i].split(' ')]))}})
})()
/* kuralın verdiği biçimle bugünkü biçim ayrılıyorsa nedeni */
const AYRIK={yulduz:{tr:'y yanındaki u sesi düzleşmiştir.',tk:'y yanındaki u sesi düzleşmiştir.',ug:'Eski Uygurcadaki yultuz biçiminin t sesi korunmuştur.',ky:'Ünlüler düzleşmiştir.',ba:'ld ünsüz çifti nd olmuştur.',alt:'Ünlüler düzleşmiştir.',kjh:'Ünlüler düzleşmiş, d ötümsüzleşmiştir.',tyv:'Sözcük başında ç yerine s bulunur, ünlüler düzleşmiştir.'},
'tāş':{tr:'Beklenen daş biçimi ağızlarda ve Azerbaycan Türkçesinde yaşar; yazı dilinde t korunmuştur.'},
tokuz:{az:'Sayı adında ünsüz ikizleşmiştir.',uz:'Sayı adında ünsüz ikizleşmiş, ikinci ünlü incelmiştir.',ug:'Sayı adında ünsüz ikizleşmiştir.',tyv:'Sözcük başındaki t bu sayıda korunmuştur.'},
sekiz:{az:'Sayı adında ünsüz ikizleşmiştir.',uz:'Sayı adında ünsüz ikizleşmiş, ilk ünlü açılmıştır.',ug:'Sayı adında ünsüz ikizleşmiştir.',sah:'Ünlüler kalınlaşmıştır.'},
'tȫrt':{tt:'Sözcük başındaki t bu sayıda yumuşamıştır.',ba:'Sözcük başındaki t bu sayıda yumuşamıştır.'},
til:{tyv:'Ünlü kalınlaşmıştır.',sah:'Ünlü kalınlaşmıştır.',chv:'Sözcük bir ekle genişlemiştir.'},
'tīş':{ug:'Baştaki t, sondaki ş sesine benzeşerek ç olmuştur.',chv:'Beklenen ç yerine ş bulunur, ünlü kalınlaşmıştır.'},
'kün':{tyv:'Sözcük başındaki k sızıcılaşmıştır. Bu değişim Tuvacada her sözcükte görülmez.'},'kān':{tyv:'Sözcük başındaki k sızıcılaşmıştır. Bu değişim Tuvacada her sözcükte görülmez.'},
kulgak:{sah:'Son hecedeki ünlü uzundur.'},'yōl':{chv:'Ünlü zayıflamamıştır.'},'yıl':{chv:'Ünlü yuvarlaklaşmıştır.'},'köz':{chv:'Beklenen r yerine ś bulunur.'},'baş':{chv:'Beklenen l yerine ś bulunur.'},
'bēş':{chv:'Ünsüz ikizleşmiş, sözcük bir ekle genişlemiştir.'},kudruk:{chv:'Heceler kaynaşmıştır.'},'sarıg':{chv:'İlk hecedeki a korunmuştur.'}}
if(typeof module!=='undefined')module.exports=ORNEK
