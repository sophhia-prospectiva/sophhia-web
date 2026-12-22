/* Informe local en A4. El contenido se crea en el navegador. */
(()=>{
'use strict';
const groups=[['results','Resultados'],['inputs','Decisiones y supuestos'],['notes','Notas y rondas']];
function rows(a,b){
 return groups.map(([id,title])=>{
  const left=a.summary[id],right=b?.summary[id]||{};
  return [title,[...new Set([...Object.keys(left),...Object.keys(right)])].map(k=>[k,left[k]??'—',right[k]??'—'])];
 }).filter(([,list])=>list.length);
}
async function pdf(lib,title,question,a,b){
 const {PDFDocument,StandardFonts,rgb}=lib,doc=await PDFDocument.create();
 doc.setTitle('SOPHHIA · '+title);doc.setAuthor('SOPHHIA PROSPECTIVA, S. L.');
 const [regular,bold,serif]=await Promise.all([StandardFonts.Helvetica,StandardFonts.HelveticaBold,StandardFonts.TimesRoman].map(f=>doc.embedFont(f)));
 const ink=rgb(.04,.16,.23),teal=rgb(.02,.35,.32),grey=rgb(.29,.36,.4),white=rgb(1,1,1),hair=rgb(.81,.85,.85),warm=rgb(1,.96,.85),cool=rgb(.93,.96,.95);
 const valid=new Set(regular.getCharacterSet());
 function safe(s){
  return Array.from(String(s).normalize('NFC').replace(/\s+/gu,' ').replace(/→/g,' a ').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/−/g,'-')).map(c=>valid.has(c.codePointAt(0))?c:'?').join('');
 }
 function wrap(s,font,size,w){
  const lines=[];let buf='';
  for(const word of safe(s).split(' ')){
   if(buf&&font.widthOfTextAtSize(buf+' '+word,size)>w){lines.push(buf);buf=''}
   if(buf)buf+=' ';
   for(const c of word){
    if(font.widthOfTextAtSize(buf+c,size)>w){lines.push(buf);buf=''}
    buf+=c;
   }
  }
  lines.push(buf);return lines;
 }
 let page,y;
 const draw=(s,x,y,font=regular,size=10,color=ink)=>page.drawText(safe(s),{x,y,size,font,color});
 const line=(y)=>page.drawLine({start:{x:40,y},end:{x:555,y},thickness:.55,color:hair});
 const rect=(y,h,color)=>page.drawRectangle({x:40,y,width:515,height:h,color});
 const date=d=>new Date(d).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
 const spans=b?[155,180,180]:[185,330];
 const orig=[40,40+spans[0],375];
 function addPage(){
  page=doc.addPage([595.28,841.89]);y=731;
  draw('S O P H H I A',40,797,bold,12,teal);
  draw(b?'COMPARACIÓN DE ENSAYOS':'INFORME DE SIMULACIÓN',360,799,bold,9,teal);
  draw(title,40,758,serif,25);line(747);
  line(56);draw('Modo Explorer · Caso ficticio. Las decisiones solo tienen efecto dentro de la simulación.',40,39,bold,9,teal);
  draw('Ejercicio de prospectiva · '+date(Date.now()),40,24,regular,9,grey);
  draw('Pág. '+doc.getPageCount(),508,36,bold,9,teal);
  if(doc.getPageCount()===1){
   for(const str of wrap(question,bold,12,500)){draw(str,40,y-3,bold,12);y-=17}
   y-=6;
  }
  const headers=[b?'Escenarios':'Ensayo',a.name,...(b?[b.name]:[])];
  const cells=headers.map((s,i)=>wrap(s,bold,10,spans[i]-16));
  cells[1].push(date(a.time));if(b)cells[2].push(date(b.time));
  const h=14+Math.max(...cells.map(c=>c.length))*13;
  rect(y-h,h,ink);cells.forEach((col,i)=>col.forEach((t,j)=>draw(t,orig[i]+8,y-16-j*13,bold,10,white)));y-=h+10;
 }
 function section(s){rect(y-23,23,cool);draw(s,48,y-15,bold,10,teal);y-=23}
 addPage();
 for(const [name,list] of rows(a,b)){
  if(y<148)addPage();
  section(name);
  for(const entry of list){
   const parts=entry.slice(0,spans.length).map((s,i)=>String(s).split(/\r?\n/).flatMap(t=>wrap(t,i?regular:bold,10,spans[i]-17)));
   const total=Math.max(...parts.map(c=>c.length));
   for(let j=0;j<total;){
    if(y<94){addPage();section(name+' · continuación')}
    const n=Math.min(total-j,Math.floor((y-77)/13));
    const h=n*13+10;
    if(b&&entry[1]!==entry[2])rect(y-h,h,warm);
    parts.forEach((col,i)=>col.slice(j,j+n).forEach((t,k)=>draw(t,orig[i]+8,y-14-k*13,i?regular:bold,10,i?ink:grey)));
    y-=h;line(y);j+=n;
   }
  }
  y-=10;
 }
 if(y<122)addPage();
 const foot=b?'Las filas destacadas muestran diferencias entre los ensayos.':'Los resultados dependen de los supuestos elegidos. El ejercicio utiliza datos ficticios.';
 draw(foot,40,y-10,regular,9,grey);
 draw('Para reanudar el trabajo, conserve también el archivo de simulación JSON.',40,y-25,regular,9,grey);
 return doc.save();
}
window.sophhiaReport={rows,pdf};
})();
