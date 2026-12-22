'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const reader=$('#reader'), panel=$('#body'), art=$('#art'), mobile=$('#mobile'), links=$('#links');
const discover=$('#discover'),sections=$('#sections');
function institution(on){
 sections.hidden=!on;
 discover.setAttribute('aria-expanded',String(on));
}
function menu(on){
 links.classList.toggle('show',on);
 mobile.setAttribute('aria-expanded',String(on));
 mobile.setAttribute('aria-label',on?'Cerrar menú':'Abrir menú');
 mobile.querySelector('use').setAttribute('href',on?'#close':'#menu');
 if(!on)institution(false);
}
mobile.onclick=()=>menu(!links.classList.contains('show'));
discover.onclick=()=>institution(sections.hidden);
document.addEventListener('click',e=>{
 if(!e.target.closest('.institution')||e.target.closest('a'))institution(false);
 if(!mobile.contains(e.target)&&(!links.contains(e.target)||e.target.closest('a')))menu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(!sections.hidden){institution(false);discover.focus()}
 else if(links.classList.contains('show')){menu(false);mobile.focus()}
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.institution'))institution(false);
 if(!links.contains(e.target)&&!mobile.contains(e.target))menu(false);
});
window.addEventListener('pageshow',()=>menu(false));
function activeLink(){
 const current=$$('main section').filter(s=>s.getBoundingClientRect().top<=window.innerHeight*.37).pop();
 $$('#links > a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current?.id));
}
window.addEventListener('scroll',activeLink,{passive:true});activeLink();
for(const d of [art,reader]){
 d.querySelector('.x').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
}
$('#enlarge').onclick=()=>art.showModal();
function show(label,title,body){
 panel.innerHTML='<p class="label">'+label+'</p><h2 tabindex="-1" id="popTitle">'+title+'</h2>'+body;
 if(!reader.open)reader.showModal();
 reader.scrollTop=0;$('#popTitle').focus({preventScroll:true});
}
const library={
 historia:['Primer aniversario · Barcelona','Una historia que aprende a caminar',
 '<p>En diciembre de 2025, Julio Villacorta García estaba dando forma a una idea. Quería trabajar con la inteligencia artificial sin perder de vista una cuestión muy humana. ¿Quién responde de una decisión cuando el futuro se aparta de lo previsto?</p>'+
 '<h3>Del dibujo a las decisiones</h3><p>Uno de los primeros ensayos fue dibujar un símbolo que reuniera una integral y un sumatorio. Después vino un problema más difícil. ¿Cómo reunir en un mismo estudio los cálculos de un modelo y lo que las personas cuentan de su experiencia?</p>'+
 '<p>Imaginemos que un municipio pierde habitantes. Una serie estadística permite apreciar la tendencia. Una conversación con quienes se van puede descubrir que el último autobús sale antes de que termine el turno de trabajo. Esa diferencia cambia las preguntas que merece la pena investigar.</p>'+
 '<h3>La pausa humana</h3><p>Así fueron cobrando importancia los momentos de revisión. Alguien tiene que decidir si el análisis describe bien el problema y si las alternativas contemplan a las personas afectadas. En SOPHHIA, esos momentos forman parte del método.</p>'+
 '<h3>La pregunta del segundo año</h3><p>¿Cómo advertir a tiempo que un modelo que nos ayudaba a decidir ha dejado de describir bien la realidad? Para 2027 nos proponemos estudiar qué señales permiten reconocer ese cambio y cuándo conviene volver a empezar.</p>'+
 '<button class="line" data-read="principios">Leer el Manifiesto de Barcelona</button>'],
 principios:['Manifiesto de Barcelona','Diez principios para mirar al futuro',
 '<ol>'+[
 'El futuro permanece abierto. Nuestras decisiones participan en su construcción.',
 'La complejidad merece respeto. Toda representación de la realidad es incompleta.',
 'Reconocer la incertidumbre es una forma de rigor intelectual.',
 'La inteligencia artificial debe estar al servicio de la dignidad humana.',
 'Las personas y las instituciones legítimamente constituidas asumen la responsabilidad de decidir.',
 'Todo modelo debe poder cuestionarse, contrastarse y revisarse.',
 'La diversidad de perspectivas enriquece la inteligencia colectiva.',
 'Los bienes comunes y las generaciones futuras merecen estar presentes en las decisiones de hoy.',
 'Cuanto mayor sea nuestra capacidad de transformar el mundo, mayor será nuestra responsabilidad por las consecuencias.',
 'La esperanza es la disposición consciente a participar en la construcción de un futuro deseable.'
 ].map(p=>'<li>'+p+'</li>').join('')+'</ol><p class="small">Barcelona, 22 de diciembre de 2026 · Primer aniversario de SOPHHIA</p><button class="line" data-print>Imprimir o guardar en PDF</button>'],
 privacidad:['SOPHHIA PROSPECTIVA, S. L.','Privacidad y créditos',
 '<p>La ficha se elabora en tu navegador. No se envían las respuestas a SOPHHIA ni a un servicio de inteligencia artificial. Mientras la página permanezca abierta puedes volver a tus respuestas o borrarlas. Si descargas o imprimes la ficha, tú decides dónde conservarla.</p><p>Tu simulación te pertenece. Cada simulador conserva un borrador automático y las versiones que guardes en este navegador. No enviamos estos ensayos a SOPHHIA. Pulsa el estado del guardado para pausarlo o borrar los datos del simulador. Si compartes el perfil del navegador, otras personas podrían leerlos. Una copia JSON permite continuar en otro navegador o dispositivo.</p><p>Esta página no incorpora analítica ni cookies publicitarias. El servicio de alojamiento puede procesar datos técnicos necesarios para servirla y gestionar el acceso.</p><p>El formulario institucional de contacto envía tu solicitud a través de Formspree solo cuando pulsas «Enviar solicitud». El enlace de correo abre tu aplicación de correo para escribir a <a href="mailto:contacto@sophhia.com">contacto@sophhia.com</a>.</p><p>Proyecto de Julio Villacorta García. Textos e ilustraciones elaborados con asistencia de IA. La vista de Barcelona es una interpretación artística. Las escenas de los casos son ilustrativas.</p><p>Tipografías con licencia abierta SIL. <a href="a/cormorant-garamond.txt">Cormorant Garamond</a> y <a href="a/dm-sans.txt">DM Sans</a>.</p>']
};
const examples=[
 ['Un municipio dispone de viviendas vacías y recibe peticiones de jóvenes que quieren quedarse. Antes de rehabilitarlas necesita entender por qué siguen cerradas.',
 'Si hay empleo estable y faltan alquileres, conviene explorar garantías para los propietarios. Si el obstáculo es llegar al trabajo, una ruta compartida podría cambiar más decisiones que una obra.',
 'Contrastar las necesidades de los jóvenes con la oferta real de alquiler y los horarios de transporte. Entrevistar también a quienes ya se han ido.',
 'Invitar a un grupo pequeño de propietarios y jóvenes a probar un programa de alquiler. Revisarlo si hay viviendas disponibles y las solicitudes siguen sin llegar.'],
 ['Una empresa estudia fabricar capuchones de corcho para perfumes. Debe decidir si invierte en una línea específica o ensaya primero una pieza adaptable.',
 'Una marca puede valorar el tacto y el origen del material, pero exigir que el capuchón encaje en su envase actual. Otra podría querer diseñar un conjunto exclusivo.',
 'Consultar a equipos de diseño y compras por separado. Comparar la tolerancia dimensional, la resistencia al uso y el coste aceptable para cada marca.',
 'Probar una serie corta de capuchones adaptables. Aplazar la inversión hasta que una marca concrete requisitos, volumen y disposición a pagar.'],
 ['Una red pierde agua y el presupuesto solo permite intervenir en un sector. Los barrios con más avisos de averías podrían no ser los que más agua pierden.',
 'Si unas pocas roturas explican la mayor parte de las pérdidas, tiene sentido concentrar la reparación. Si las fugas están dispersas, conviene estudiar la presión y el estado de la red.',
 'Comparar caudales mínimos nocturnos, presión, consumos autorizados y averías por sector. Anotar la incertidumbre de los contadores.',
 'Medir antes y después de una reparación piloto y comparar con un sector similar. Si el caudal no cambia como se esperaba, revisar el diagnóstico antes de extender las obras.']
];
function openCase(i){
 const parts=examples[i].map((p,j)=>'<h3>'+['La decisión','Dos escenarios','Qué conviene comprobar','Un primer paso revisable'][j]+'</h3><p>'+p+'</p>').join('');
 show('Ejemplo ilustrativo',$$('article h3')[i].textContent,parts+'<button class="btn dark" data-seed>Plantear mi propio desafío</button>');
}
const questions=[
 ['¿Qué realidad deseas transformar?','Describe la situación, dónde ocurre y a quién afecta.','Situación y personas afectadas'],
 ['¿Qué te preocupa de su evolución?','Señala un cambio observado y aquello que todavía desconoces.','Cambios e incertidumbres'],
 ['¿Qué futuro te gustaría alcanzar?','Imagina un resultado concreto. ¿Qué señales te indicarían que lo has conseguido?','Futuro deseable'],
 ['¿Qué obstáculos encuentras?','Considera recursos, restricciones y personas con las que tendrías que contar.','Obstáculos y apoyos'],
 ['¿Qué decisión necesitas tomar y en qué plazo?','Indica las alternativas que contemplas y cuándo tendrás que elegir.','Decisión y plazo']
];
let values=questions.map(()=>''),step=0;
function seed(n=step){
 step=n;
 if(n===questions.length){summary();return}
 const [q,hint]=questions[n];
 show('Una semilla de futuro · '+(n+1)+' de 5',q,
 '<div class="progress"><div style="width:'+((n+1)*20)+'%"></div></div><p id="hint">'+hint+'</p><form><textarea maxlength="1200" aria-labelledby="popTitle" aria-describedby="hint" placeholder="Escribe aquí tu respuesta…" required></textarea><p class="small">Evita incluir datos personales o confidenciales.</p><div class="choices">'+(n?'<button type="button" class="line" id="back">Anterior</button>':'')+'<button class="btn dark">'+(n===4?'Ver mi ficha':'Continuar')+'</button></div></form><button class="reset" data-reset>Borrar mis respuestas</button>');
 const input=$('textarea');input.value=values[n];
 input.oninput=()=>{values[n]=input.value;input.setCustomValidity('')};
 $('form').onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.setCustomValidity('Escribe una respuesta para continuar.');input.reportValidity();return}values[n]=input.value.trim();seed(n+1)};
 if(n)$('#back').onclick=()=>seed(n-1);
}
function summary(){
 show('SOPHHIA · Una semilla de futuro','Mi ficha de exploración',
 '<p>Esta ficha reúne tus respuestas. Para empezar, identifica qué supuesto, si resultara equivocado, cambiaría tu decisión.</p>'+
 questions.map(q=>'<h3>'+q[2]+'</h3><p class="answer"></p>').join('')+
 '<div class="choices"><button class="btn dark" id="download">Descargar ficha</button><button class="line" data-print>Imprimir o guardar en PDF</button><button class="line" id="edit">Editar</button></div><button class="reset" data-reset>Borrar mis respuestas</button>');
 $$('.answer').forEach((el,i)=>el.textContent=values[i]);
 $('#edit').onclick=()=>seed(0);
 $('#download').onclick=()=>{
 const content='SOPHHIA · Mi ficha de exploración\n\n'+questions.map((q,i)=>q[2]+'\n'+values[i]).join('\n\n')+'\n\nPara contrastar\n¿Qué supuesto, si resultara equivocado, cambiaría mi decisión?';
 const url=URL.createObjectURL(new Blob(['\ufeff'+content],{type:'text/plain;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='SOPHHIA_Mi_ficha.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
 };
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('read'in d)show(...library[d.read]);
 if('case'in d)openCase(+d.case);
 if('seed'in d)seed();
 if('print'in d)window.print();
 if('reset'in d){show('Una semilla de futuro','¿Borrar todas las respuestas?','<p>Al borrarlas se perderá el contenido de la ficha en esta página.</p><div class="choices"><button class="btn dark" data-erase>Borrar ahora</button><button class="line" data-seed>Conservar y volver</button></div>')}
 if('erase'in d){values.fill('');seed(0)}
});
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('.address').textContent);$('#copied').textContent='Copiada'}
 catch{const range=document.createRange();range.selectNodeContents($('.address'));window.getSelection().removeAllRanges();window.getSelection().addRange(range);$('#copied').textContent='Dirección seleccionada'}
};

// El lector usa únicamente archivos del mismo sitio. El enlace PDF descarga el original.
const viewer=$('#volumeReader'),paper=$('.paper'),pageImage=$('.paper img'),picker=$('.picker select');
let reading='',pageNo=1,pageCount=0,texts=[],startPoint=null;
function describePage(){
 pageImage.alt='Página '+pageNo+' de '+pageCount;
 $('.sr-page').textContent=texts[pageNo-1]||'';
}
function zoomPage(large){
 paper.classList.toggle('big',large);
 $('.zoom').setAttribute('aria-pressed',String(large));
 $('.zoom').setAttribute('aria-label',large?'Ajustar la página':'Ampliar la página');
 paper.scrollTop=paper.scrollLeft=0;
}
function flip(n){
 if(n<1||n>pageCount)return;
 pageNo=n;
 picker.value=String(n);
 $('.prev').disabled=n===1;$('.next').disabled=n===pageCount;
 pageImage.hidden=false;$('.loaderror').hidden=true;
 pageImage.src='folletos/'+reading+'/'+n+'.webp';
 describePage();
 paper.scrollTop=paper.scrollLeft=0;
}
pageImage.onerror=()=>{pageImage.hidden=true;$('.loaderror').hidden=false};
function openVolume(item){
 const key=item.dataset.volume;
 reading=key;pageCount=Number(item.dataset.count);texts=[];
 $('#volumeHeading').textContent=item.querySelector('h3').textContent;
 $('.keep').href=item.querySelector('a').href;
 picker.replaceChildren(...Array.from({length:pageCount},(_,i)=>new Option(i+1,i+1)));
 $('.of').textContent='de '+pageCount;
 zoomPage(false);flip(1);viewer.showModal();
 fetch('folletos/'+key+'/paginas.json').then(r=>r.json()).then(data=>{
   if(reading===key){texts=data;describePage()}
 }).catch(()=>{});
}
$$('.volume').forEach(item=>item.querySelectorAll('.cover,.booklinks button').forEach(btn=>btn.onclick=()=>openVolume(item)));
$('.finish').onclick=()=>viewer.close();
$('.prev').onclick=()=>flip(pageNo-1);
$('.next').onclick=()=>flip(pageNo+1);
picker.onchange=()=>flip(Number(picker.value));
$('.zoom').onclick=pageImage.onclick=()=>zoomPage(!paper.classList.contains('big'));
viewer.addEventListener('keydown',e=>{
 if(e.target===picker)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flip(pageNo+(e.key==='ArrowRight'?1:-1))}
});
paper.addEventListener('touchstart',e=>{startPoint=e.touches.length===1?e.touches[0]:null},{passive:true});
paper.addEventListener('touchend',e=>{
 if(!startPoint||paper.classList.contains('big'))return;
 const end=e.changedTouches[0],dx=end.clientX-startPoint.clientX,dy=end.clientY-startPoint.clientY;
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)flip(pageNo+(dx<0?1:-1));
 startPoint=null;
},{passive:true});

// Los simuladores recuperan sus propios borradores del navegador.
const labs={
 decidir:[['La clase de mañana','clase']],
 municipio:[['Villaclara 2040','Villaclara_2040']],
 empresa:[['Talleres Miralta 2032','Miralta_2032']],
 agua:[['Cuenca','Almedra_Cuenca'],['Negociación','Almedra_Mesa']],
 rumbo:[['Adaptación','Almedra_Adaptacion'],['Vigilancia','Almedra_Vigilancia']]
};
const lab=$('#lab'),variants=$('#variants'),workspace=$('#workspace');
const lastLab=new Map();
let sourceVolume;
function changeLab(index){
 const key=sourceVolume.dataset.volume;
 const [name,file]=labs[key][index];
 lastLab.set(key,index);
 [...variants.children].forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
 let active=document.getElementById('frame-'+file);
 for(const frame of workspace.children) frame.hidden=frame!==active;
 if(!active){
  active=document.createElement('iframe');
  active.title='Simulador · '+name;
  active.id='frame-'+file;
  active.src='simuladores/'+file+'.html?v=6';
  active.onload=()=>active.contentDocument?.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&!e.defaultPrevented&&lab.open){e.preventDefault();lab.close()}
  });
  workspace.append(active);
 }
}
function openLab(item,initial){
 const key=item.dataset.volume;
 sourceVolume=item;
 $('#labtitle').textContent=item.querySelector('h3').textContent;
 $('#resume span').textContent=viewer.open?'Volver al folleto':'Leer el folleto';
 variants.replaceChildren();
 if(labs[key].length>1)labs[key].forEach(([name],i)=>{
  const btn=document.createElement('button');
  btn.textContent=name;btn.onclick=()=>changeLab(i);
  variants.append(btn);
 });
 if(!lab.open)lab.showModal();
 changeLab(initial??lastLab.get(key)??0);
}
const volumes=$$('.volume');
volumes.forEach(item=>item.querySelector('.launch').onclick=()=>openLab(item));
$('.reader-top .launch').onclick=()=>openLab(volumes.find(v=>v.dataset.volume===reading));
$('#dismiss').onclick=()=>lab.close();
$('#resume').onclick=()=>{
 lab.close();
 if(!viewer.open)openVolume(sourceVolume);
};
function visitLab(){
 const route=location.hash.slice(1);
 const item=volumes.find(v=>route==='sim-'+v.dataset.volume);
 if(!item)return;
 if(viewer.open&&reading!==item.dataset.volume)viewer.close();
 history.replaceState(null,'',location.pathname+location.search+'#folletos');
 $('#folletos').scrollIntoView({behavior:'instant'});
 openLab(item,0);
}
window.addEventListener('hashchange',visitLab);
visitLab();

// Al abrir un enlace directo, situar la colección bajo la cabecera fija.
if(location.hash==='#folletos'&&!lab.open){
 window.addEventListener('pageshow',event=>{
  if(!event.persisted&&location.hash==='#folletos'&&!lab.open&&window.scrollY<2)
   $('#folletos').scrollIntoView({behavior:'instant'});
 },{once:true});
}
