/* Bütün araç sayfalarının ortak işlevleri: tema, indirme, Word okuma ve yazma. Dış kütüphane kullanmaz. */
const Site=(()=>{
 const $=id=>document.getElementById(id)
 const tema=k=>{document.body.classList.toggle('dark',k);$('theme')&&$('theme').setAttribute('aria-label',k?'Açık temayı aç':'Koyu temayı aç')}
 try{tema(localStorage.getItem('tema')==='koyu')}catch{}
 if($('theme'))$('theme').onclick=()=>{let k=!document.body.classList.contains('dark');tema(k);try{localStorage.setItem('tema',k?'koyu':'acik')}catch{}}
 function indir(ad,blob){let a=document.createElement('a');a.download=ad;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
 async function kopyala(metin,btn){let e=btn.textContent;try{await navigator.clipboard.writeText(metin);btn.textContent='Kopyalandı'}catch{btn.textContent='Kopyalanamadı'}setTimeout(()=>btn.textContent=e,2000)}
 /* zip */
 async function ac(buf,adlar){
  let d=new DataView(buf),u=new Uint8Array(buf),e=buf.byteLength-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--
  if(e<0)throw Error('zip')
  let n=d.getUint16(e+10,true),p=d.getUint32(e+16,true),out={}
  for(let i=0;i<n;i++){
   let yon=d.getUint16(p+10,true),boy=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),yer=d.getUint32(p+42,true),ad=new TextDecoder().decode(u.subarray(p+46,p+46+nl))
   if(adlar.includes(ad)){let b=yer+30+d.getUint16(yer+26,true)+d.getUint16(yer+28,true),v=u.slice(b,b+boy);out[ad]=yon?await new Response(new Blob([v]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():new TextDecoder().decode(v)}
   p+=46+nl+xl+cl
  }
  return out
 }
 function xmlMetin(x){
  let W='http://schemas.openxmlformats.org/wordprocessingml/2006/main',doc=new DOMParser().parseFromString(x,'application/xml')
  return [...doc.getElementsByTagNameNS(W,'p')].map(p=>{let s='';(function g(n){for(let c of n.childNodes){if(c.namespaceURI===W&&c.localName==='p')continue;if(c.localName==='t'&&c.namespaceURI===W)s+=c.textContent;else if(c.localName==='tab'&&n.localName==='r')s+=' ';else if(c.localName==='br')s+=' ';else if(c.localName==='noBreakHyphen')s+='-';else if(c.childNodes)g(c)}})(p);return s})
 }
 async function wordOku(f){let z=await ac(await f.arrayBuffer(),['word/document.xml','word/footnotes.xml','word/endnotes.xml']);if(!z['word/document.xml'])throw Error('docx');return {govde:xmlMetin(z['word/document.xml']),notlar:['word/footnotes.xml','word/endnotes.xml'].flatMap(k=>z[k]?xmlMetin(z[k]).filter(s=>s.trim()):[])}}
 const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=u=>{let c=~0;for(let b of u)c=T[(c^b)&255]^(c>>>8);return ~c>>>0}
 function paketle(files){
  let enc=new TextEncoder(),par=[],mer=[],off=0
  for(let [ad,s] of files){let n=enc.encode(ad),v=enc.encode(s),c=crc(v),h=new DataView(new ArrayBuffer(30)),m=new DataView(new ArrayBuffer(46))
   h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,c,true);h.setUint32(18,v.length,true);h.setUint32(22,v.length,true);h.setUint16(26,n.length,true)
   m.setUint32(0,0x02014b50,true);m.setUint16(4,20,true);m.setUint16(6,20,true);m.setUint16(8,0x800,true);m.setUint16(14,33,true);m.setUint32(16,c,true);m.setUint32(20,v.length,true);m.setUint32(24,v.length,true);m.setUint16(28,n.length,true);m.setUint32(42,off,true)
   par.push(h,n,v);mer.push(m,n);off+=30+n.length+v.length}
  let ms=mer.reduce((a,x)=>a+x.byteLength,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,ms,true);e.setUint32(16,off,true)
  return new Blob([...par,...mer,e],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
 }
 /* bloklar: [tür, metin | [[metin, kalın?]…]]  tür: h1, h2, p, li, sag; ['bolum',n] sonraki blokları n sütuna dizer */
 function wordYaz(bloklar){
  const k=s=>String(s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  const sayfa=(n,sur)=>'<w:sectPr>'+(sur?'<w:type w:val="continuous"/>':'')+'<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1418" w:right="1418" w:bottom="1418" w:left="1418" w:header="708" w:footer="708" w:gutter="0"/>'+(n>1?'<w:cols w:num="'+n+'" w:space="500"/>':'')+'</w:sectPr>'
  let sut=1,gecti=false
  let g=bloklar.map(([t,m])=>{if(t==='bolum'){let x='<w:p><w:pPr>'+sayfa(sut,gecti)+'</w:pPr></w:p>';sut=m;gecti=true;return x}let r=(Array.isArray(m)?m:[[m]]).map(([s,b])=>'<w:r>'+(b?'<w:rPr><w:b/></w:rPr>':'')+'<w:t xml:space="preserve">'+k(s)+'</w:t></w:r>').join('');return '<w:p><w:pPr>'+(t==='h1'?'<w:pStyle w:val="Heading1"/>':t==='h2'?'<w:pStyle w:val="Heading2"/>':t==='li'?'<w:ind w:left="360" w:hanging="360"/>':t==='sag'?'<w:spacing w:after="0" w:line="240" w:lineRule="auto"/><w:jc w:val="right"/>':'')+'</w:pPr>'+(t==='li'?'<w:r><w:t xml:space="preserve">•</w:t><w:tab/></w:r>':'')+r+'</w:p>'}).join('')
  const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',N='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"',st=(id,ad,sz)=>'<w:style w:type="paragraph" w:styleId="'+id+'"><w:name w:val="'+ad+'"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="'+(sz>28?0:1)+'"/></w:pPr><w:rPr><w:b/><w:sz w:val="'+sz+'"/></w:rPr></w:style>'
  return paketle([['[Content_Types].xml',X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
  ['_rels/.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
  ['word/_rels/document.xml.rels',X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
  ['word/styles.xml',X+'<w:styles '+N+'><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:lang w:val="tr-TR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="100" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'+st('Heading1','heading 1',32)+st('Heading2','heading 2',26)+'</w:styles>'],
  ['word/document.xml',X+'<w:document '+N+'><w:body>'+g+sayfa(sut,gecti)+'</w:body></w:document>']])
 }
 return {$,indir,kopyala,wordOku,wordYaz}
})()
