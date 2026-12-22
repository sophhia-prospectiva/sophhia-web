/* Adaptadores locales. Se restaura la decisión y se recalcula con el motor de cada caso. */
(()=>{
'use strict';
const key=document.currentScript.dataset.case;
const titles={clase:'La clase de mañana',Villaclara_2040:'Villaclara 2040',Miralta_2032:'Talleres Miralta 2032',Almedra_Cuenca:'Almedra 2045 · Cuenca',Almedra_Mesa:'Almedra 2045 · Negociación',Almedra_Adaptacion:'Almedra 2035 · Adaptación',Almedra_Vigilancia:'Almedra · Vigilancia'};
const find=id=>document.getElementById(id);
const water=key==='Almedra_Cuenca'||key==='Almedra_Mesa',firm=key==='Miralta_2032',lab=firm||key==='Villaclara_2040',watch=key==='Almedra_Vigilancia',adapt=key==='Almedra_Adaptacion';
const text=id=>find(id).innerText.trim().replace(/\s+/g,' '),opt=id=>find(id).selectedOptions[0].textContent;
const yn=x=>x?'Sí':'No',num=(x,d=1)=>Number(x).toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d});
const bool=x=>typeof x==='boolean',int=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;
const check=ok=>{if(!ok)throw Error('Datos incompatibles')};
const fields=[...document.querySelectorAll('input[id],select[id],textarea[id]')].filter(e=>e.type!=='file'&&(!water||['shock','f','note'].includes(e.id))).map(e=>e.id);
const ordered=measures=>Object.fromEntries(spec.map(([k])=>[k,measures[k]]));
function pack(s){
 return {plan:s.label,measures:ordered(s.p),shares:[...s.pago],offset:s.comp,manual:s.manual?[...s.votos]:null,scenario:String(s.f),dry:s.shock,note:s.nota||''};
}
function read(){
 const values={};
 for(const id of fields){const e=find(id);values[id]=e.type==='checkbox'?e.checked:e.value}
 const state={values};
 if(lab)state.future=ix;
 if(watch)Object.assign(state,{period:n,revealed:reveal});
 if(water){
  Object.assign(state,{plan:label,measures:ordered(p)});
  if(mesa)Object.assign(state,{shares:[...pago],offset:comp,manual:votos?[...votos]:null,rounds:log.map(pack)});
 }
 return state;
}
function validate(s){
 for(const id of fields){
  const e=find(id),v=s.values[id];
  if(e.type==='checkbox')check(bool(v));
  else if(e.tagName==='SELECT')check([...e.options].some(o=>o.value===v));
  else if(e.type==='range')check(typeof v==='string'&&v!==''&&int(+v,+e.min,+e.max)&&(+v-e.min)%(+e.step||1)===0);
  else check(typeof v==='string'&&v.length<=150000);
 }
 if(lab)check(int(s.future,0,futuros.length-1));
 if(watch)check(int(s.period,8,30)&&bool(s.revealed));
 if(water){
  const model=t=>{
   check([...Object.keys(planes),'Personalizado','Importado'].includes(t.plan));
   check(spec.every(([id,,lo,hi])=>int(t.measures[id],lo,hi)));
   if(mesa){
    check(Array.isArray(t.shares)&&t.shares.length===actores.length&&t.shares.every((v,i)=>[4,5].includes(i)?v===0:Number.isFinite(v)&&Math.abs(v)<=1e9));
    check(t.manual===null||(Array.isArray(t.manual)&&t.manual.length===actores.length&&t.manual.every(bool)));
    check(int(t.offset,0,10));
   }
  };
  model(s);
  if(mesa){
   check(Array.isArray(s.rounds)&&s.rounds.length<=5);
   for(const r of s.rounds){
    model(r);check(bool(r.dry)&&['0','1','2','3'].includes(r.scenario)&&typeof r.note==='string'&&r.note.length<=150000);
   }
  }
 }
}
function applyWater(s){
 label=s.plan;p=ordered(s.measures);
 if(mesa){pago=[...s.shares];votos=s.manual?[...s.manual]:null;comp=s.offset}
}
function restore(s){
 validate(s);
 if(water){
  if(mesa){
   log=[];turn=1;
   for(const r of s.rounds){
    applyWater(r);find('f').value=r.scenario;find('shock').checked=r.dry;draw();
    log.push({...out,turn:turn++,nota:r.note});
   }
  }
  applyWater(s);controls();
  if(mesa)actores.forEach((_,i)=>{if(find('q'+i)&&pago[i]===-1)find('q'+i).value=''});
 }
 for(const id of fields){
  const e=find(id);if(e.type==='checkbox')e.checked=s.values[id];else e.value=s.values[id];
 }
 if(lab)ix=s.future;
 if(watch){n=s.period;reveal=s.revealed}
 if(water)draw();else {if(adapt)clearTimeout(timer);run()}
}
function describe(){
 const results={},inputs={},notes={};
 const value=id=>find(id).value,yes=id=>yn(find(id).checked);
 if(key==='clase'){
  Object.assign(inputs,{'Modalidad anunciada':opt('plan'),'Diagnóstico a tiempo':yes('early'),'Actividad accesible preparada':yes('ready')});
  Object.assign(results,{'Aula cerrada':text('a'),'Fallo de internet':text('b'),'Interpretación':text('why')});
 }else if(lab){
  inputs['Futuro seleccionado']=futuros[ix][0];
  for(const [id,title,,, ,unit] of fld)inputs[title]=id==='plazo'?String(+value(id)+2028):value(id)+unit;
  inputs[firm?'Mayor volumen con menor margen':'Perturbación compartida']=yes('dep');
  if(firm){
   Object.assign(inputs,{'Pedido anual':value('pedido')+' piezas','Margen por pieza':value('euro')+' €','Aviso tardío':yes('late')});
   const winner=sim.global.find(a=>a.plan===eleccion);
   Object.assign(results,{'Plan elegido':eleccion,'Peor P10 del plan':euros(winner.cola),'Brecha máxima del plan':euros(winner.maxima)});
  }else{
   Object.assign(inputs,{'Interpretar avisos al revés':yes('invertir'),'Empleos menos viviendas':value('signal'),'Sin lectura a tiempo':yes('late')});
   const best=Math.max(...sim.global.map(a=>a.peor));
   results['Mayor mínimo medio']=num(best)+' hogares';
   results['Planes con ese mínimo']=sim.global.filter(a=>a.peor===best).map(a=>a.plan).join(', ');
  }
  results[firm?'Ampliación':'Reparto de la inversión']=text('allocation');
  sim.emp[ix].forEach((a,i)=>results[(firm?'VAN medio · ':'Hogares medios · ')+planes[i]]=firm?euros(a.media):num(a.media));
 }else if(water){
  draw();const x=out.x;
  Object.assign(inputs,{'Plan':label,'Escenario':opt('f'),'Sequía adicional':yes('shock')});
  for(const [id,title,,hi,unit] of spec)inputs[title]=hi===1?yn(p[id]):p[id]+unit;
  if(mesa){
   Object.assign(results,{'Acuerdo':out.admisible?'Admisible':'Pendiente','Apoyos':out.votos.filter(Boolean).length+' de 9','Salvaguarda intergeneracional':yn(out.proteccion),'Reparto válido':yn(out.valid)});
   inputs['Compensación']=String(comp);inputs['Votación']=votos?'Manual':'Simulada';
   actores.forEach((a,i)=>inputs[a+' · cuota y voto']=(pago[i]===-1?'Sin cuota':pago[i]+' %')+' · '+yn(out.votos[i]));
   results['Rondas registradas']=String(log.length);
   for(const r of log)notes['Ronda '+r.turn]=[r.label,names[r.f],r.votos.filter(Boolean).length+' apoyos',r.admisible?'Admisible':'Pendiente',r.nota].filter(Boolean).join(' · ');
   if(value('note'))notes['Nota en preparación']=value('note');
  }
  Object.assign(results,{'Falta media anual':num(x.def)+' hm³','Coste medio anual':num(x.cost)+' M€','Reserva baja':num(x.bajo)+' %','Empleos equivalentes':num(x.empleo,0),'P90 de la falta anual':num(x.p90)+' hm³'});
 }else if(adapt){
  clearTimeout(timer);run();
  const x=datos[+value('ruta')];
  Object.assign(inputs,{'Decisión':opt('ruta'),'Sequía adicional':yes('shock'),'Retorno agrícola':opt('reg'),'Simulación':opt('n'),'Demora en años':value('delay'),'Coste adicional':value('cost')+' M€','Señal anual':value('signal')+' hm³'});
  Object.assign(results,{'Falta media anual':num(x.desp)+' hm³','Coste total 2035–2045':num(x.finC)+' M€','Empleo equivalente':num(x.empleo2,0),'Reserva baja 2027–2045':num(x.bajo,2)+' %','Reserva baja 2035–2045':num(x.ar,2)+' %','Dentro del 40 % restante':yn(x.ar<=40)});
  if(value('razon'))notes['Memoria de la decisión']=value('razon');
 }else if(watch){
  const last=rec.at(-1);
  Object.assign(inputs,{'Caso':opt('case'),'Exigencia':opt('sens'),'Semestres observados':String(n),'Causa revelada':yn(reveal)});
  Object.assign(results,{'Último semestre':last.fecha,'Contador A':num(last.a,2)+' %','Contador B':num(last.b,2)+' %','Aviso':last.aviso,'Revisión por regla simple':yn(last.simple),'Lectura del modelo':text('live')});
  if(reveal)results['Causa en el ejercicio']=text('explain');
  if(value('reason'))notes['Juicio del visitante']=value('reason');
 }
 return {results,inputs,notes};
}
window.sophhiaModel={key,title:titles[key],read,validate,restore,describe};
})();
