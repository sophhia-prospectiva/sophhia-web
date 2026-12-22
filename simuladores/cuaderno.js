(()=>{
'use strict';
const model=window.sophhiaModel,{key,title}=model,report=window.sophhiaReport;
const prefix='sophhia.ensayo.v1.'+key+'.',autoKey=prefix+'borrador',prefKey=prefix+'pausa',named=prefix+'guardado.';
const host=document.createElement('div');
host.style.cssText='position:sticky;top:0;z-index:20;background:#fcfaf5';
document.body.prepend(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`
<link rel="stylesheet" href="cuaderno.css?v=6">
<div class="explorer" role="note"><strong>Modo Explorer · Caso ficticio</strong> <span>Tus cambios solo afectan a tu simulación. Puedes guardarlos y continuar otro día.</span></div>
<div class="tools" role="group" aria-label="Mis simulaciones">
 <button class="main" id="keep">Guardar mi simulación</button>
 <button id="recover">Recuperar mi simulación</button>
 <button id="compare">Comparar escenarios</button>
 <button id="pdf">Generar informe PDF</button>
 <button id="reset">Restablecer</button>
 <button id="more" aria-expanded="false">Más opciones</button>
 <button id="state" title="Opciones de guardado local"><span id="status" role="status">Guardado local</span></button>
</div>
<dialog aria-labelledby="heading">
 <div class="top"><div><small></small><h2 id="heading"></h2></div><button id="close" aria-label="Cerrar panel">×</button></div>
 <div id="view"></div><p id="error" role="alert"></p>
</dialog>`;
const q=id=>root.getElementById(id),dialog=root.querySelector('dialog'),view=q('view');
const date=t=>new Date(t).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
const say=s=>q('status').textContent=s;
const fail=s=>q('error').textContent=s;
const make=(tag,txt,parent=view,cl='')=>{
 const e=document.createElement(tag);e.className=cl;if(txt!==null)e.textContent=txt;parent.append(e);return e;
};
const action=(txt,fn,parent,cl)=>{const e=make('button',txt,parent,cl);e.type='button';e.onclick=fn;return e};
const row=()=>make('div',null,view,'actions');
const fmt='SOPHHIA-ENSAYO-1';
const initial=model.read(),baseline={name:'Valores iniciales',state:initial,time:Date.now(),summary:model.describe()};
const shot=name=>({format:fmt,key,modo:'Explorer',aviso:'Caso ficticio. Tus cambios solo afectan a tu simulación.',name,time:Date.now(),state:model.read(),summary:model.describe()});
let active=true,available=true,last=JSON.stringify(initial),temporary=new Map();
try{active=localStorage.getItem(prefKey)!=='1'}catch{available=false}
function stash(id,data){
 try{localStorage.setItem(id,JSON.stringify(data));temporary.delete(id);available=true;return true}
 catch{temporary.set(id,data);available=false;return false}
}
function display(){
 q('state').classList.toggle('warn',!available||!active);
 say(!active?'Autoguardado en pausa':!available?'Solo en esta sesión':last===JSON.stringify(initial)?'Autoguardado local':'Guardado en este navegador');
}
function auto(force=false){
 const state=model.read(),str=JSON.stringify(state);
 if(!force&&last===str)return;
 last=str;
 if(active)stash(autoKey,{format:fmt,key,time:Date.now(),state});
 display();
}
function loadDraft(){
 try{
  const d=active&&JSON.parse(localStorage.getItem(autoKey)||'null');
  if(d&&d.key===key&&d.format===fmt){model.restore(d.state);last=JSON.stringify(model.read());say('Borrador recuperado');return}
 }catch{say('No se pudo recuperar el borrador');return}
 display();
}
function validateFile(item){
 if(item?.format!==fmt||item.key!==key||typeof item.name!=='string'||!item.name.trim()||item.name.length>64||!Number.isFinite(item.time))throw Error();
 model.validate(item.state);
}
function list(){
 const all=new Map(temporary);
 try{
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);if(!k?.startsWith(named)||all.has(k))continue;
   try{const item=JSON.parse(localStorage.getItem(k));validateFile(item);if(item.summary?.results&&item.summary?.inputs&&item.summary?.notes)all.set(k,item)}catch{}
  }
 }catch{}
 return [...all].filter(([k])=>k.startsWith(named)).sort((a,b)=>b[1].time-a[1].time);
}
function panel(heading,wide=false){
 view.replaceChildren();fail('');q('heading').textContent=heading;root.querySelector('small').textContent=title+' · Caso ficticio';
 dialog.classList.toggle('wide',wide);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function download(body,type,name){
 let target=dialog.open?dialog:root;
 try{if(window.parent!==window)target=window.parent.document.querySelector('#lab[open]')||target}catch{}
 const link=target.ownerDocument.createElement('a'),url=URL.createObjectURL(new Blob([body],{type}));
 link.href=url;link.download=name;target.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function file(item){
 const name=item.name.replace(/[^\p{L}\p{N}_-]+/gu,'-');
 download(JSON.stringify(item,null,2),'application/json','SOPHHIA-'+key+'-'+name+'.json');
}
function remember(item){
 const id=named+Date.now()+'-'+Math.random().toString(36).slice(2,10);
 return stash(id,item);
}
function save(){
 panel('Guardar mi simulación');
 const form=make('form',null);
 const label=make('label','Nombre del ensayo',form);
 const name=make('input',null,label);name.type='text';name.maxLength=64;name.required=true;
 name.value='Ensayo '+(list().length+1)+' · '+date(Date.now());
 make('p','Guardarás una copia de tu simulación. Tus decisiones solo tendrán efecto dentro del ejercicio. Las versiones anteriores se conservarán.',form);
 const wrap=make('div',null,form,'actions');
 const send=make('button','Guardar en este navegador',wrap,'main');send.type='submit';
 const get=()=>{if(!name.value.trim()){fail('Escribe un nombre para tu ensayo.');name.focus();return}return shot(name.value.trim())};
 action('Descargar copia JSON',()=>{const item=get();if(item){file(item);say('Copia JSON solicitada');dialog.close()}},wrap);
 make('p','Para continuar en otro dispositivo, descarga la copia JSON y ábrela desde «Recuperar mi simulación».',form,'hint');
 form.onsubmit=e=>{
  e.preventDefault();const item=get();if(!item)return;
  const ok=remember(item);
  panel(ok?'Simulación guardada':'Copia temporal');
  make('p',ok?'«'+item.name+'» está disponible en «Recuperar mi simulación» dentro de este navegador.':'El navegador no permite guardar esta versión de forma permanente. Descarga una copia antes de cerrar.');
  const buttons=row();action('Descargar copia JSON',()=>file(item),buttons,'main');
  action('Seguir trabajando',()=>dialog.close(),buttons);say(ok?'Versión guardada':'Solo en esta sesión');
 };
 name.focus();name.select();
}
function confirm(text,info,label,fn,back){
 panel(text);make('p',info);const buttons=row();
 action(label,fn,buttons,'main');action('Cancelar',back||(()=>dialog.close()),buttons).focus();
}
function use(item,imported=false){
 confirm('Recuperar ensayo','«'+item.name+'» sustituirá el borrador actual. Las versiones guardadas con nombre se conservarán.','Recuperar',()=>{
  try{
   validateFile(item);model.restore(item.state);auto(true);
   const ok=!imported||remember(shot(item.name));
   dialog.close();say(ok&&available?'Ensayo recuperado':'Recuperado en esta sesión');
   window.scrollTo(0,0);
  }catch{fail('No se pudo abrir esta versión. Comprueba el archivo y el simulador.')}
 },recover);
}
function recover(){
 panel('Recuperar mi simulación');
 const items=list();
 const uploader=make('input',null);uploader.type='file';uploader.accept='.json,application/json';uploader.hidden=true;
 action('Abrir copia JSON',()=>uploader.click(),view,'main');
 uploader.onchange=async()=>{
  const selected=uploader.files[0];if(!selected)return;
  try{
   if(selected.size>6000000)throw Error();
   const item=JSON.parse(await selected.text());validateFile(item);use(item,true);
  }catch{fail('Elige una copia JSON de «Guardar mi simulación» de '+title+'. Los archivos de resultados y CSV tienen otro formato.')}
  uploader.value='';
 };
 make('p',items.length?'Versiones guardadas en este navegador':'Todavía no hay versiones con nombre. El borrador se recupera automáticamente al abrir el simulador.');
 for(const [id,item] of items){
  const block=make('div',null,view,'saved');
  make('strong',item.name,block);make('div',date(item.time)+(temporary.has(id)?' · Temporal':''),block,'hint');
  const buttons=make('div',null,block,'actions');
  action('Recuperar',()=>use(item),buttons,'main');action('Descargar JSON',()=>file(item),buttons);
  action('Eliminar',()=>confirm('Eliminar versión','Se borrará «'+item.name+'» de este navegador.','Eliminar',()=>{
   try{localStorage.removeItem(id)}catch{}temporary.delete(id);recover();
  },recover),buttons,'danger');
 }
 action('Opciones de guardado y privacidad',options,view,'link');
}
async function pdf(a,b){
 try{
  if(!window.PDFLib){
   await new Promise((ok,no)=>{
    const lib=document.querySelector('script[src="vendor/pdf.js"]');
    lib.addEventListener('load',ok,{once:true});lib.addEventListener('error',no,{once:true});
    setTimeout(no,8000);
   });
  }
  const bytes=await report.pdf(window.PDFLib,title,document.querySelector('h1').textContent,a,b);
  download(bytes,'application/pdf','SOPHHIA-'+key+(b?'-comparacion':'-informe')+'.pdf');
  say('PDF generado');
 }catch{if(!dialog.open)panel('Informe PDF');fail('No fue posible crear el PDF. Puedes usar Imprimir en el simulador.');action('Imprimir',()=>{dialog.close();window.print()})}
}
function compare(){
 panel('Comparar escenarios',true);
 const items=[baseline,shot('Ensayo actual'),...list().map(([,s])=>s)];
 const area=make('div',null,view,'selectors');
 const pick=(title,index)=>{
  const lab=make('label',title,area),select=make('select',null,lab);
  items.forEach((s,i)=>select.add(new Option(s.name+(i>1?' · '+date(s.time):''),String(i))));
  select.selectedIndex=index;select.onchange=paint;return select;
 };
 const left=pick('Escenario A',items.length>2?2:0),right=pick('Escenario B',1);
 const info=make('p','',view,'hint'),buttons=row(),table=make('table',null);
 action('Descargar comparación PDF',()=>pdf(items[left.value],items[right.value]),buttons,'main');
 action('Volver al simulador',()=>dialog.close(),buttons);
 function paint(){
  const a=items[left.value],b=items[right.value];
  table.replaceChildren();let count=0;
  const head=make('tr',null,make('thead',null,table));
  for(const name of ['Indicador','A · '+a.name,'B · '+b.name])make('th',name,head);
  for(const [title,values] of report.rows(a,b)){
   const body=make('tbody',null,table);
   make('th',title,make('tr',null,body),'group').colSpan=3;
   for(const [name,x,y] of values){
    const tr=make('tr',null,body,x===y?'':'changed');if(x!==y)count++;
    make('th',name,tr).scope='row';make('td',x,tr);make('td',y,tr);
   }
  }
  info.textContent=(count?count===1?'Hay una diferencia resaltada.':'Hay '+count+' diferencias resaltadas.':'Los valores coinciden.')+' Guarda versiones con nombre para compararlas aquí.';
 }
 paint();
}
function options(){
 panel('Guardado y privacidad');
 make('p','Tu simulación te pertenece. Los ensayos se guardan en este navegador y no se envían a SOPHHIA. Quien use este perfil podría verlos.');
 make('p','Al borrar los datos del sitio, cambiar de navegador o salir de la navegación privada puedes perder tus ensayos. Guarda una copia JSON para trasladarlos a otro dispositivo o dominio.');
 const label=make('label',null,view,'toggle'),toggle=make('input',null,label);toggle.type='checkbox';toggle.checked=active;
 make('span','Guardar automáticamente el borrador de este simulador',label);
 make('p','Al desactivarlo se elimina el borrador local. Las versiones con nombre se mantienen.',view,'hint');
 toggle.onchange=()=>{
  active=toggle.checked;
  try{localStorage.setItem(prefKey,active?'0':'1');if(!active)localStorage.removeItem(autoKey)}
  catch{fail('No se pudieron cambiar las preferencias permanentes.')}
  if(!active)temporary.delete(autoKey);auto(true);
 };
 const buttons=row();action('Volver',()=>dialog.close(),buttons,'main');
 action('Borrar datos de este simulador',()=>confirm('Borrar datos locales','Se eliminarán el borrador y las versiones de '+title+' en este navegador. El simulador volverá al inicio. Las copias descargadas se conservarán.','Borrar todo',()=>{
  try{
   for(const id of Object.keys(localStorage))if(id.startsWith(prefix)&&id!==prefKey)localStorage.removeItem(id);
  }catch{fail('El navegador ha bloqueado el acceso a los datos.');return}
  temporary.clear();model.restore(initial);last=JSON.stringify(initial);dialog.close();say('Datos borrados');
 },options),buttons,'danger');
}
function reset(){
 confirm('Restablecer valores','El borrador volverá al estado inicial. Las versiones guardadas con nombre y las copias descargadas se conservarán.','Restablecer',()=>{
  model.restore(initial);auto(true);dialog.close();window.scrollTo(0,0);
 });
}
q('close').onclick=()=>dialog.close();
dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
q('more').onclick=()=>{
 const open=root.querySelector('.tools').classList.toggle('open');
 q('more').setAttribute('aria-expanded',String(open));q('more').textContent=open?'Menos opciones':'Más opciones';
};
for(const [id,fn] of Object.entries({keep:save,recover,compare,pdf:()=>pdf(shot('Ensayo actual')),reset,state:options})){
 q(id).onclick=()=>{if(root.querySelector('.tools').classList.contains('open'))q('more').click();fn()};
}
loadDraft();
document.addEventListener('click',e=>{
 if(e.target===host)return;
 if(e.target.closest('[data-reiniciar]')){e.preventDefault();e.stopImmediatePropagation();reset()}
},true);
for(const type of ['input','change','click','medidas-importadas']){
 document.addEventListener(type,e=>{if(e.target!==host)auto()});
}
window.addEventListener('pagehide',()=>auto());
})();
