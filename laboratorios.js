/* CRYPTIX · Laboratorios con casos de Costa Rica, recursos profesionales, logros y panel de inicio.
   Usa las funciones globales definidas en index.html: $, esc, S, persist, log, download, missions, statusOf, showMission, canOpen. */

S.labs=S.labs||{};S.badges=S.badges||[];

/* ---------- Datos ---------- */
const LAB_MIN={phishcurso:25,phish:20,ransom:30,madurez:20};

const PHISH=[
{canal:"SMS",de:"Número desconocido",asunto:"",cuerpo:"Hola, le hice un SINPE Móvil de ₡45 000 por error a su número. ¿Me lo puede devolver a este otro número? Es urgente, es para la medicina de mi mamá.",enlace:"",fraude:true,
 senales:["Urgencia y presión emocional","Pide devolver el dinero a un número distinto","No hay forma de confirmar el depósito sin revisar la aplicación del banco"],
 exp:"Es la estafa del «SINPE por error». A menudo el depósito no existió o salió de una cuenta robada. Revise su banca en línea; si de verdad entró dinero, comuníquese con su banco y no lo envíe a un tercer número."},
{canal:"Correo",de:"notificaciones@atv-hacienda-devolucion.com",asunto:"Devolución de impuestos aprobada: ₡187 450",cuerpo:"Tiene una devolución aprobada. Ingrese sus datos bancarios y el código que recibirá por SMS en las próximas 24 horas o la devolución se anulará.",enlace:"http://atv-hacienda-devolucion.com/reclamar",fraude:true,
 senales:["El dominio no pertenece al Gobierno (los sitios oficiales usan .go.cr)","Pide datos bancarios y el código SMS","Plazo artificial de 24 horas"],
 exp:"Suplanta a Hacienda para robar credenciales bancarias. Ninguna institución pide códigos de un solo uso por correo. Ingrese siempre escribiendo usted la dirección oficial."},
{canal:"WhatsApp",de:"+1 (área extranjera)",asunto:"",cuerpo:"EDUS: su expediente digital será bloqueado hoy. Actualice su cédula y contraseña aquí: bit.ly/edus-actualiza",enlace:"bit.ly/edus-actualiza",fraude:true,
 senales:["Enlace acortado que oculta el destino","Amenaza de bloqueo inmediato","Pide contraseña por mensajería","Número extranjero"],
 exp:"Usa el nombre de un servicio de salud conocido para robar contraseñas. Los servicios reales le piden entrar desde su aplicación oficial, no desde un enlace acortado."},
{canal:"Correo",de:"Recursos Humanos <rrhh@suempresa.cr>",asunto:"Recordatorio: capacitación de ciberseguridad obligatoria",cuerpo:"Les recordamos completar la capacitación antes del viernes. Ingresen como siempre al portal interno desde sus favoritos. Nunca les pediremos que respondan con contraseñas ni datos personales.",enlace:"",fraude:false,
 senales:["El remitente es el dominio de la empresa","No incluye enlaces ni pide credenciales","Indica usar el acceso habitual"],
 exp:"Es legítimo: no pide datos, no trae enlaces y le indica entrar por el camino de siempre. Aun así, si algo le genera duda, confirme por otro canal."},
{canal:"SMS",de:"CORREOS-CR",asunto:"",cuerpo:"Su paquete está retenido por dirección incompleta. Pague ₡1 250 en correoscr-envios.top para reprogramar la entrega.",enlace:"correoscr-envios.top",fraude:true,
 senales:["Dominio .top sin relación con la empresa","Cobro pequeño para capturar la tarjeta","Usted no esperaba un paquete"],
 exp:"El monto bajo es el gancho: el objetivo real son los datos de su tarjeta. Consulte el número de guía directamente en el sitio oficial."},
{canal:"Correo",de:"Banco Ejemplo <avisos@bancoejemplo.fi.cr>",asunto:"Aviso de seguridad",cuerpo:"Recuerde: nunca le pediremos claves, token ni códigos por correo, llamada o mensaje. Si recibe una solicitud así, repórtela al número que aparece al reverso de su tarjeta.",enlace:"",fraude:false,
 senales:["No contiene enlaces","No pide información","Remite a un canal que usted ya tiene (el reverso de la tarjeta)"],
 exp:"Es legítimo: es un aviso preventivo sin enlaces ni solicitudes. Así se comunican los bancos sobre seguridad."},
{canal:"Llamada",de:"«Departamento de fraude»",asunto:"",cuerpo:"Le hablamos del departamento de fraude de su banco. Detectamos un cargo sospechoso; para anularlo díctenos el código que le acaba de llegar por mensaje.",enlace:"",fraude:true,
 senales:["Pide un código de un solo uso","Crea miedo por un cargo inexistente","La llamada la inició el estafador"],
 exp:"Ese código autoriza una transacción o un cambio en su cuenta. Cuelgue y llame usted al número oficial de su banco."},
{canal:"Correo",de:"facturacion@proveedor-servicios.co",asunto:"Cambio de cuenta bancaria para pagos",cuerpo:"Por una auditoría cambiamos nuestra cuenta IBAN. Realice hoy el pago de la factura pendiente a la nueva cuenta adjunta.",enlace:"",fraude:true,
 senales:["El dominio cambia .cr por .co","Cambio de cuenta junto con urgencia","Debe confirmarse llamando al contacto conocido"],
 exp:"Es un fraude de correo empresarial (BEC). Todo cambio de cuenta de un proveedor se confirma por teléfono con el contacto registrado, nunca respondiendo al mismo correo."}
];

const RANSOM_INTRO="Caso basado en hechos reales. En abril de 2022 el grupo Conti atacó sistemas del Ministerio de Hacienda y de otras instituciones públicas. En mayo de 2022 el Gobierno declaró emergencia nacional y la CCSS sufrió otro ataque de ransomware (Hive). El Gobierno no pagó el rescate. En este simulacro usted dirige la respuesta en una institución ficticia.";
const RANSOM=[
{fase:"Detección",hora:"Lunes 06:40",sit:"La mesa de ayuda reporta archivos con una extensión desconocida y una nota de rescate en el servidor de contabilidad. Otros dos equipos muestran lo mismo.",
 op:[{t:"Aislar de la red los equipos afectados y activar el plan de respuesta a incidentes",p:2,f:"Correcto. Aislar detiene la propagación y conserva la evidencia."},
     {t:"Apagar de inmediato todo el centro de datos",p:1,f:"Detiene la propagación, pero interrumpe servicios críticos y borra evidencia en memoria."},
     {t:"Reiniciar el servidor para ver si se arregla solo",p:0,f:"El reinicio puede cifrar más archivos y destruye evidencia. Nunca es la primera acción."}]},
{fase:"Escalamiento",hora:"Lunes 07:15",sit:"Se confirma que es ransomware. La dirección pregunta qué hacer con la comunicación.",
 op:[{t:"Convocar al comité de crisis y reportar el incidente al CSIRT-CR",p:2,f:"Correcto. El CSIRT-CR coordina la respuesta nacional y comparte indicadores con otras instituciones."},
     {t:"Avisar solo al equipo de TI y esperar a tener toda la información",p:1,f:"Retrasar el escalamiento hace perder tiempo de coordinación y apoyo externo."},
     {t:"Publicar en redes sociales que todo funciona con normalidad",p:0,f:"Ocultar un incidente daña la confianza y puede incumplir obligaciones de información."}]},
{fase:"Rescate",hora:"Lunes 10:30",sit:"Los atacantes exigen un pago en criptomonedas y amenazan con publicar los datos en 72 horas.",
 op:[{t:"No negociar sin asesoría: evaluar los respaldos y coordinar con las autoridades",p:2,f:"Correcto. Pagar no garantiza recuperar los datos y financia nuevos ataques. En 2022 el Gobierno no pagó."},
     {t:"Pagar rápido para recuperar los sistemas",p:0,f:"No hay garantía de recibir la clave ni de que borren los datos robados."},
     {t:"Ignorar el mensaje y no documentarlo",p:0,f:"Toda comunicación del atacante es evidencia y debe conservarse."}]},
{fase:"Datos personales",hora:"Martes 09:00",sit:"El análisis forense indica que se copiaron bases de datos con información de personas usuarias.",
 op:[{t:"Determinar el alcance, documentarlo y preparar la comunicación a las personas afectadas y a PRODHAB",p:2,f:"Correcto. La normativa de protección de datos (Ley 8968 y su reglamento) prevé informar las vulneraciones a los titulares y a PRODHAB."},
     {t:"Notificar de inmediato a todas las personas sin verificar el alcance",p:1,f:"Comunicar es necesario, pero sin datos verificados genera confusión y mensajes incorrectos."},
     {t:"No informar mientras no haya pruebas públicas de la filtración",p:0,f:"Esperar a que los datos aparezcan publicados expone a las personas y a la institución."}]},
{fase:"Recuperación",hora:"Miércoles 14:00",sit:"Hay respaldos fuera de línea de hace dos días. La dirección quiere volver a operar hoy mismo.",
 op:[{t:"Eliminar el acceso del atacante, cambiar credenciales y luego restaurar desde respaldos verificados",p:2,f:"Correcto. Restaurar sin limpiar permite que el atacante vuelva a entrar."},
     {t:"Restaurar los respaldos de inmediato sin más revisión",p:0,f:"Si el atacante conserva acceso o hay malware latente, la infección se repite."},
     {t:"Reinstalar solo los servidores afectados y mantener las mismas cuentas",p:1,f:"Las credenciales comprometidas siguen siendo una puerta abierta."}]},
{fase:"Lecciones aprendidas",hora:"Dos semanas después",sit:"Los servicios operan de nuevo. ¿Cómo se cierra el incidente?",
 op:[{t:"Elaborar un informe con la causa raíz e implementar MFA, segmentación de red y simulacros",p:2,f:"Correcto. La mejora continua evita que el mismo ataque funcione dos veces."},
     {t:"Cerrar el caso porque todo ya funciona",p:0,f:"Sin análisis de causa raíz, la vulnerabilidad sigue presente."},
     {t:"Comprar una herramienta nueva sin analizar qué falló",p:1,f:"La tecnología ayuda, pero sin entender la causa el gasto puede no resolver nada."}]}
];

const MADUREZ=[
{d:"Gobierno",q:"¿Existe una política de seguridad de la información aprobada por la dirección?",iso:"A.5.1",rec:"Redacte y apruebe una política de seguridad con responsables definidos."},
{d:"Riesgos",q:"¿Se evalúan los riesgos de seguridad al menos una vez al año?",iso:"Cláusula 6.1.2",rec:"Establezca una evaluación anual de riesgos con un método documentado."},
{d:"Accesos",q:"¿Se usa autenticación multifactor en correo, VPN y sistemas críticos?",iso:"A.8.5",rec:"Active MFA en correo, acceso remoto y sistemas con datos sensibles."},
{d:"Contraseñas",q:"¿Las contraseñas se almacenan con hash y sal, nunca en texto plano?",iso:"A.5.17 · A.8.24",rec:"Migre el almacenamiento a PBKDF2, bcrypt o Argon2 con sal única."},
{d:"Cifrado",q:"¿Los datos sensibles se cifran en reposo y en tránsito?",iso:"A.8.24",rec:"Use TLS en todas las conexiones y cifrado AES-256 en bases de datos y respaldos."},
{d:"Datos personales",q:"¿Hay inventario de bases de datos personales y consentimiento según la Ley 8968?",iso:"A.5.34",rec:"Inventaríe las bases de datos personales y revise el consentimiento informado."},
{d:"Respaldos",q:"¿Existen respaldos fuera de línea que se prueban con restauraciones?",iso:"A.8.13",rec:"Mantenga respaldos desconectados y pruebe restauraciones de forma periódica."},
{d:"Incidentes",q:"¿Existe un plan de respuesta a incidentes probado con simulacros?",iso:"A.5.24 a A.5.26",rec:"Documente el plan, defina el contacto con el CSIRT-CR y haga al menos un simulacro al año."},
{d:"Concientización",q:"¿El personal recibe capacitación y simulacros de phishing?",iso:"A.6.3",rec:"Programe capacitación anual y simulacros de phishing con medición de resultados."},
{d:"Monitoreo",q:"¿Se registran y revisan los eventos de seguridad?",iso:"A.8.15 · A.8.16",rec:"Centralice los registros y defina quién los revisa y con qué frecuencia."},
{d:"Proveedores",q:"¿Los contratos con proveedores incluyen cláusulas de seguridad?",iso:"A.5.19 · A.5.20",rec:"Incluya requisitos de seguridad y confidencialidad en los contratos."},
{d:"Parches",q:"¿Se aplican parches de seguridad en un plazo definido?",iso:"A.8.8",rec:"Defina plazos por criticidad y verifique que se cumplan."}
];
const NIVELES=["No existe","Informal","Documentado","Medido y mejorado"];
const SECTORES={
 financiero:{n:"Sector financiero",nota:"Considere el Reglamento General de Gobierno y Gestión de la Tecnología de Información (Acuerdo CONASSIF 5-24) y sus lineamientos, y la normativa de la SUGEF sobre estafas informáticas."},
 publico:{n:"Sector público",nota:"Considere la Estrategia Nacional de Ciberseguridad 2023-2027 del MICITT y la coordinación con el CSIRT-CR y el SOC-CR."},
 salud:{n:"Salud y datos sensibles",nota:"Los datos de salud y biométricos son categorías particulares según la Ley 8968; requieren medidas reforzadas."},
 privado:{n:"Empresa privada o pyme",nota:"Priorice MFA, respaldos fuera de línea, capacitación contra phishing y cumplimiento de la Ley 8968."}
};

const RUTAS=[
{id:"financiero",n:"Sector financiero",d:"Bancos, cooperativas, mutuales y puestos de bolsa.",lec:[0,5,6,7],labs:["phishcurso","phish","ransom"],norm:["Acuerdo CONASSIF 5-24 (gobierno y gestión de TI)","Normativa SUGEF sobre estafas informáticas","Ley 8968"]},
{id:"publico",n:"Sector público",d:"Ministerios, instituciones autónomas y municipalidades.",lec:[0,2,6,7],labs:["ransom","madurez"],norm:["Estrategia Nacional de Ciberseguridad 2023-2027","Ley 8454 de firma digital","Ley 8968"]},
{id:"datos",n:"Salud y datos personales",d:"Clínicas, aseguradoras y quien trate datos sensibles o biométricos.",lec:[1,3,4,5],labs:["phishcurso","phish","madurez"],norm:["Ley 8968 (categorías particulares de datos)","ISO/IEC 24745","ISO/IEC 30107-3"]},
{id:"pyme",n:"Pymes y emprendimientos",d:"Empresas pequeñas que necesitan una base práctica.",lec:[0,5,6],labs:["phishcurso","phish","madurez"],norm:["Ley 8968","ISO/IEC 27001:2022 (controles básicos)"]}
];

const MAPA=[
["01 · Autenticación y contraseñas","A.5.17 · A.8.5","Ley 8968, art. 10 (seguridad de los datos)","NIST SP 800-63B · SP 800-132"],
["02 · Biometría de voz","A.5.34 · A.8.5","Ley 8968, art. 9 (categorías particulares)","ISO/IEC 30107-3"],
["03 · Firma manuscrita y digital","A.8.24","Ley 8454 (firma digital)","FIPS 186-5"],
["04 · Reconocimiento facial","A.5.34","Ley 8968, arts. 5 y 9 (consentimiento, datos sensibles)","ISO/IEC 24745"],
["05 · RSA-OAEP","A.8.24","Ley 8968, art. 10","RFC 8017"],
["06 · Derivación de claves y hash","A.8.24 · A.5.17","Ley 8968, art. 10","NIST SP 800-132 · FIPS 180-4"],
["07 · AES-256-GCM","A.8.24","Ley 8968, art. 10","NIST SP 800-38D · FIPS 197"],
["08 · Firma digital RSA-PSS","A.8.24","Ley 8454","RFC 8017 · FIPS 186-5"],
["Laboratorio · Capacitación en phishing","A.6.3","Normativa SUGEF sobre estafas informáticas","ENC 2023-2027: pilar de cultura"],
["Laboratorio · Simulacro de phishing","A.6.3 · A.8.7","Normativa SUGEF sobre estafas informáticas","ENC 2023-2027: pilar de cultura"],
["Laboratorio · Ransomware 2022","A.5.24 a A.5.26 · A.8.13","Ley 8968 (vulneraciones de seguridad)","NIST SP 800-61"],
["Laboratorio · Evaluación de madurez","Cláusulas 6.1 y 9.1","Según sector","ISO/IEC 27001:2022"]
];

const BADGES=[
{id:"primera",n:"Primer paso",d:"Aprobar la primera lección",ic:"①",ok:()=>S.done.length>=1},
{id:"mitad",n:"Medio camino",d:"Aprobar cuatro lecciones",ic:"◐",ok:()=>S.done.length>=4},
{id:"curso",n:"Criptógrafo",d:"Aprobar las ocho lecciones",ic:"★",ok:()=>S.done.length>=8},
{id:"perfecto",n:"Puntaje perfecto",d:"Obtener 100 % en una evaluación",ic:"◆",ok:()=>Object.values(S.scores).some(s=>s.best===100)},
{id:"demo",n:"Manos a la obra",d:"Cifrar o firmar un archivo propio",ic:"⚙",ok:()=>!!S.labs.demo},
{id:"phishcurso",n:"Ojo entrenado",d:"Aprobar la capacitación en phishing",ic:"✉",ok:()=>(S.labs.phishcurso?.best||0)>=70},
{id:"phish",n:"Cazador de phishing",d:"75 % o más en el simulacro de phishing",ic:"⚑",ok:()=>(S.labs.phish?.best||0)>=75},
{id:"ransom",n:"Gestor de crisis",d:"70 % o más en el laboratorio de ransomware",ic:"⛨",ok:()=>(S.labs.ransom?.best||0)>=70},
{id:"madurez",n:"Diagnóstico completo",d:"Completar la evaluación de madurez",ic:"▤",ok:()=>!!S.labs.madurez},
{id:"ruta",n:"Ruta definida",d:"Elegir una ruta por sector",ic:"➜",ok:()=>!!S.ruta}
];

/* ---------- Utilidades ---------- */
function toast(t,d){let box=$("toasts");if(!box){box=document.createElement("div");box.id="toasts";box.setAttribute("aria-live","polite");document.body.appendChild(box)}const el=document.createElement("div");el.className="toast";el.innerHTML=`<b>${esc(t)}</b><span>${esc(d)}</span>`;box.appendChild(el);setTimeout(()=>el.classList.add("out"),3800);setTimeout(()=>el.remove(),4400)}
function checkBadges(){let nuevos=0;BADGES.forEach(b=>{if(!S.badges.includes(b.id)&&b.ok()){S.badges.push(b.id);nuevos++;toast("Insignia desbloqueada: "+b.n,b.d);log("ok","Insignia obtenida: "+b.n)}});if(nuevos){persist();renderLogros()}}
function minutes(str){const m=String(str).match(/(\d+)/);return m?+m[1]:0}
function horas(){const lec=S.done.reduce((a,i)=>a+minutes(missions[i].dur),0);const labs=Object.keys(LAB_MIN).reduce((a,k)=>a+(S.labs[k]?LAB_MIN[k]:0),0);return{min:lec+labs,total:missions.reduce((a,m)=>a+minutes(m.dur),0)+Object.values(LAB_MIN).reduce((a,b)=>a+b,0)}}
function fmtH(min){const h=Math.floor(min/60),m=min%60;return h?`${h} h ${m?m+" min":""}`.trim():`${m} min`}
function participantName(){return sessionStorage.getItem("cryptix_nombre")||localStorage.getItem("cryptix_agent")||"participante"}

/* ---------- Vistas ---------- */
function showView(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));document.querySelectorAll(".tab").forEach(t=>{const on=t.dataset.view===id;t.classList.toggle("active",on);t.setAttribute("aria-selected",on)});if(id!=="viewLabs")stopTimer();if(id==="viewLabs"&&!$("labStage").dataset.lab)renderLabs();if(id==="viewRecursos")renderRecursos();if(id==="viewLogros")renderLogros();window.scrollTo({top:0,behavior:"smooth"})}

/* ---------- Panel de inicio ---------- */
function renderHero(){const box=$("hero");if(!box)return;const pl=$("playerLabel");if(pl&&pl.textContent==="Invitado"&&sessionStorage.getItem("cryptix_nombre"))pl.textContent=sessionStorage.getItem("cryptix_nombre");const pct=Math.round(100*S.done.length/missions.length);const r=34,c=2*Math.PI*r;const next=missions.findIndex((m,i)=>!S.done.includes(i));const h=horas();const ruta=RUTAS.find(x=>x.id===S.ruta);const labsDone=Object.keys(LAB_MIN).filter(k=>S.labs[k]).length;
box.innerHTML=`<div class="hero-ring"><svg viewBox="0 0 80 80" width="96" height="96" aria-hidden="true"><circle cx="40" cy="40" r="${r}" class="ring-bg"/><circle cx="40" cy="40" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-pct/100)}"/></svg><span>${pct}%</span></div>
<div class="hero-main"><div class="kicker">Bienvenido</div><h2>Hola, ${esc(participantName())}</h2><p class="small">${next===-1?"Completó todas las lecciones. Puede emitir su certificado y seguir con los laboratorios.":`Siguiente lección: <b>${String(next+1).padStart(2,"0")} · ${esc(missions[next].title)}</b>`}${ruta?` · Ruta: <b>${esc(ruta.n)}</b>`:""}</p>
<div>${next===-1?`<button class="btn" id="heroCert">Emitir certificado</button>`:`<button class="btn" id="heroGo">Continuar</button>`}<button class="btn secondary" id="heroLabs">Ir a laboratorios</button></div></div>
${(()=>{const T=getTasks();if(!T.length||document.body.classList.contains("instr"))return"";const pend=T.filter(t=>!taskDone(t)).length;return `<div class="hero-tasks"><h3>Mis tareas · ${pend} pendiente${pend===1?"":"s"}</h3>${T.map(t=>taskRow(t,false)).join("")}</div>`})()}<div class="hero-stats"><div><b>${S.done.length}/${missions.length}</b><span>Lecciones</span></div><div><b>${labsDone}/${Object.keys(LAB_MIN).length}</b><span>Laboratorios</span></div><div><b>${S.badges.length}/${BADGES.length}</b><span>Insignias</span></div><div><b>${fmtH(h.min)}</b><span>Horas acreditadas</span></div></div>`;
const go=$("heroGo");if(go)go.onclick=()=>{if(canOpen(next)){showMission(next);$("contenido").scrollIntoView({behavior:"smooth"})}};const hc=$("heroCert");if(hc)hc.onclick=()=>openCert();$("heroLabs").onclick=()=>showView("viewLabs")}

/* ---------- Laboratorios ---------- */
let timerId=null;function stopTimer(){if(timerId){clearInterval(timerId);timerId=null}}
function labState(k){const v=S.labs[k];if(!v)return{t:"Pendiente",c:""};if(k==="madurez")return{t:"Completado · "+v.nivel,c:"ok"};const th=k==="phish"?75:70;return{t:(v.best>=th?"Aprobado":"Intentado")+" · "+v.best+" %",c:v.best>=th?"ok":"warn"}}
function renderLabs(){stopTimer();const st=$("labStage");st.dataset.lab="";const cards=[
{k:"phishcurso",ic:"✉",t:"Capacitación en phishing",d:"Curso interactivo: tipos de ataque, anatomía de un correo falso, cómo leer un enlace y qué hacer si cayó. Termine con una evaluación corta."},
{k:"phish",ic:"⚑",t:"Simulacro de phishing",d:"Ocho mensajes con estafas comunes en Costa Rica: SINPE Móvil, Hacienda, paquetes y llamadas falsas. Decida si cada uno es fraude."},
{k:"ransom",ic:"⛨",t:"Ransomware 2022",d:"Dirija la respuesta a un ataque inspirado en el caso del Ministerio de Hacienda y la CCSS. Seis decisiones contra el reloj."},
{k:"madurez",ic:"▤",t:"Evaluación de madurez",d:"Diagnostique su organización en doce controles de ISO/IEC 27001 y obtenga un informe con recomendaciones."},
{k:"rutas",ic:"➜",t:"Rutas por sector",d:"Elija la ruta de su sector (financiero, público, salud o pyme) y vea las lecciones y normas que le aplican."}];
st.innerHTML=`<div class="cards">${cards.map(c=>{const s=c.k==="rutas"?{t:S.ruta?"Ruta: "+RUTAS.find(r=>r.id===S.ruta).n:"Sin ruta elegida",c:S.ruta?"ok":""}:labState(c.k);return `<button class="card" data-lab="${c.k}"><span class="card-ic" aria-hidden="true">${c.ic}</span><span class="card-t">${c.t}</span><span class="card-d">${c.d}</span><span class="card-f"><span class="st ${s.c}">${esc(s.t)}</span>${LAB_MIN[c.k]?`<span>${LAB_MIN[c.k]} min</span>`:""}</span></button>`}).join("")}</div>`;
st.querySelectorAll(".card").forEach(b=>b.onclick=()=>({phishcurso:startCurso,phish:startPhish,ransom:startRansom,madurez:startMadurez,rutas:renderRutas})[b.dataset.lab]())}
function labFrame(title,sub,inner){const st=$("labStage");st.innerHTML=`<div class="lab"><div class="lab-head"><button class="btn secondary small-btn" id="labBack">← Laboratorios</button><div><div class="kicker">${esc(sub)}</div><h2>${esc(title)}</h2></div><div id="labMeta" class="lab-meta"></div></div><div id="labBody">${inner||""}</div></div>`;$("labBack").onclick=renderLabs;st.scrollIntoView({behavior:"smooth",block:"start"})}

/* Capacitación en phishing */
const TIPOS=[["Correo (phishing)","Mensajes que suplantan a un banco, una institución o un proveedor para robar credenciales o instalar malware."],["Smishing (SMS)","El mismo engaño por mensaje de texto: paquetes retenidos, premios o SINPE «por error»."],["Vishing (llamada)","Una persona se hace pasar por el banco o soporte técnico y pide códigos o acceso remoto."],["Spear phishing","Ataque dirigido a una persona concreta, con datos reales de su trabajo para ganar confianza."],["Fraude BEC","Suplantación de un jefe o proveedor para pedir transferencias o cambiar una cuenta bancaria."],["Quishing (QR)","Un código QR en un afiche o correo que lleva a un sitio falso."]];
const HOTSPOTS=[["from","Remitente falso","El nombre dice «Banco Ejemplo», pero la dirección es soporte@bancoejemplo-seguridad.net: no es el dominio del banco."],["greet","Saludo genérico","«Estimado cliente» en lugar de su nombre: el atacante envía el mismo correo a miles de personas."],["urg","Urgencia y amenaza","«Su cuenta se bloqueará en 2 horas» busca que actúe sin pensar."],["link","Enlace engañoso","El texto dice «bancoejemplo.fi.cr», pero el destino real es bancoejemplo.fi.cr.validar-acceso.com. El dominio real es la última parte: validar-acceso.com."],["att","Adjunto peligroso","Un archivo .html o .zip inesperado puede abrir un formulario falso o instalar malware."],["data","Solicitud de datos","Ningún banco pide clave, token o PIN por correo."]];
const URLS=[["https://www.bancoejemplo.fi.cr.validar-acceso.com/login",["bancoejemplo.fi.cr","validar-acceso.com","www.bancoejemplo"],1],["https://login.microsoftonline.com.office-365.support/",["microsoftonline.com","office-365.support","login.microsoftonline"],1],["https://www.hacienda.go.cr/ATV/",["hacienda.go.cr","go.cr","ATV"],0],["http://bit.ly/pago-pendiente",["bit.ly (acortador: el destino real está oculto)","pago-pendiente","Es seguro porque es corto"],0]];
const QZ=[{q:"Recibe un correo de su banco con un enlace para «verificar su cuenta». ¿Qué hace?",o:["Hago clic y reviso si la página se ve real","Entro escribiendo yo la dirección del banco o desde su aplicación","Respondo el correo preguntando si es real"],a:1},{q:"En https://seguro.bancoejemplo.fi.cr.cuentas-cr.com, ¿cuál es el dominio real?",o:["bancoejemplo.fi.cr","seguro.bancoejemplo","cuentas-cr.com"],a:2},{q:"Un proveedor escribe que cambió su cuenta IBAN y pide pagar hoy. ¿Qué corresponde?",o:["Pagar para no atrasar la factura","Confirmar por teléfono con el contacto registrado antes de pagar","Responder al mismo correo para confirmar"],a:1},{q:"Hizo clic y escribió su contraseña en un sitio falso. ¿Qué es lo primero?",o:["Esperar a ver si pasa algo","Cambiar la contraseña de inmediato y avisar a TI o al banco","Borrar el correo para que nadie lo vea"],a:1}];
let CU=null;
function startCurso(){CU={step:0,found:new Set(),urlOk:0,urlDone:0,qi:0,qok:0};$("labStage").dataset.lab="phishcurso";labFrame("Capacitación en phishing","Laboratorio · Concientización");log("info","Capacitación en phishing iniciada");renderCurso()}
function cursoNav(next,label){return `<div style="margin-top:14px"><button class="btn" id="cuNext" ${next?"":"disabled"}>${label||"Continuar"}</button></div>`}
function renderCurso(){const steps=["Tipos de ataque","Anatomía de un correo","Leer un enlace","Si ya cayó","Evaluación"];$("labMeta").innerHTML=`<span>Paso ${CU.step+1} de ${steps.length}</span>`;let h=`<div class="steps">${steps.map((t,k)=>`<span class="${k<CU.step?"done":k===CU.step?"now":""}" title="${t}"></span>`).join("")}</div><h3 class="cu-h">${steps[CU.step]}</h3>`;
if(CU.step===0){h+=`<p class="small">El phishing es un engaño que suplanta a alguien de confianza para que usted entregue datos, dinero o acceso. Es la vía de entrada más común de los ataques a empresas.</p><div class="cards">${TIPOS.map(t=>`<div class="card static"><span class="card-t">${esc(t[0])}</span><span class="card-d">${esc(t[1])}</span></div>`).join("")}</div>`+cursoNav(true)}
else if(CU.step===1){h+=`<p class="small">Encuentre las 6 señales de alerta haciendo clic sobre las partes sospechosas del correo. Encontradas: <b id="cuF">${CU.found.size}</b> de 6.</p>
<div class="mail"><div class="mail-row"><b>De:</b> <span class="hs" data-h="from">Banco Ejemplo &lt;soporte@bancoejemplo-seguridad.net&gt;</span></div><div class="mail-row"><b>Asunto:</b> Acción requerida: verificación de seguridad</div><hr>
<p><span class="hs" data-h="greet">Estimado cliente:</span></p><p>Detectamos actividad inusual. <span class="hs" data-h="urg">Su cuenta se bloqueará en 2 horas si no verifica su identidad.</span></p>
<p>Ingrese aquí: <span class="hs lnk" data-h="link">https://bancoejemplo.fi.cr/verificar</span></p><p><span class="hs" data-h="data">Tenga a mano su clave, su token y el PIN de su tarjeta.</span></p><p>Adjunto: <span class="hs" data-h="att">📎 formulario_verificacion.html</span></p><p class="small">Atentamente, Departamento de Seguridad</p></div><div id="cuExp"></div>`+cursoNav(CU.found.size>=6)}
else if(CU.step===2){const u=URLS[CU.urlDone];h+=`<p class="small">El dominio real es lo que está justo antes de la primera «/», leyendo de derecha a izquierda. Todo lo que está a la izquierda puede inventarlo el atacante.</p>${u?`<div class="msg-link url-big">${esc(u[0])}</div><p>¿Cuál es el dominio real? <span class="small">(${CU.urlDone+1} de ${URLS.length})</span></p><div class="opts">${u[1].map((o,k)=>`<button class="btn secondary opt" data-u="${k}">${esc(o)}</button>`).join("")}</div><div id="cuU"></div>`:`<div class="feedback good">Aciertos: ${CU.urlOk} de ${URLS.length}. Regla clave: lea el dominio de derecha a izquierda desde la primera «/».</div>`+cursoNav(true)}`}
else if(CU.step===3){h+=`<ol class="cu-list"><li><b>No responda</b> ni siga interactuando con el atacante.</li><li><b>Cambie la contraseña</b> afectada y las que sean iguales; active el doble factor.</li><li><b>Avise de inmediato</b> a su banco si dio datos financieros, para bloquear tarjetas o transacciones.</li><li><b>Reporte a TI</b> de su organización; si es una institución, el equipo de seguridad coordina con el CSIRT-CR.</li><li><b>Conserve la evidencia</b>: capturas, el correo original y números de teléfono.</li><li><b>Denuncie</b> ante el OIJ si hubo pérdida de dinero o robo de identidad.</li></ol><div class="case section"><h3>Recuerde</h3><p>Reportar rápido no es motivo de vergüenza: cada minuto cuenta para detener el fraude y proteger a otras personas.</p></div>`+cursoNav(true)}
else{const q=QZ[CU.qi];h+=q?`<p class="small">Pregunta ${CU.qi+1} de ${QZ.length}</p><p class="situ">${esc(q.q)}</p><div class="opts">${q.o.map((o,k)=>`<button class="btn secondary opt" data-q="${k}">${esc(o)}</button>`).join("")}</div><div id="cuQ"></div>`:""}
$("labBody").innerHTML=h;
const nx=$("cuNext");if(nx)nx.onclick=()=>{CU.step++;renderCurso()};
$("labBody").querySelectorAll(".hs").forEach(el=>el.onclick=()=>{const k=el.dataset.h;const hp=HOTSPOTS.find(x=>x[0]===k);el.classList.add("found");CU.found.add(k);$("cuF").textContent=CU.found.size;$("cuExp").innerHTML=`<div class="feedback good pop"><b>${esc(hp[1])}.</b> ${esc(hp[2])}</div>`;if(CU.found.size>=6)$("cuNext").disabled=false});
$("labBody").querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{const u=URLS[CU.urlDone],k=+b.dataset.u,ok=k===u[2];if(ok)CU.urlOk++;$("labBody").querySelectorAll("[data-u]").forEach(x=>{x.disabled=true;if(+x.dataset.u===u[2])x.classList.add("best");else if(x===b)x.classList.add("wrong")});$("cuU").innerHTML=`<div class="feedback ${ok?"good":"fail"} pop">${ok?"Correcto.":"Incorrecto."} El dominio real es <b>${esc(u[1][u[2]])}</b>.</div><button class="btn" id="cuUN">Siguiente</button>`;$("cuUN").onclick=()=>{CU.urlDone++;renderCurso()}});
$("labBody").querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const q=QZ[CU.qi],k=+b.dataset.q,ok=k===q.a;if(ok)CU.qok++;$("labBody").querySelectorAll("[data-q]").forEach(x=>{x.disabled=true;if(+x.dataset.q===q.a)x.classList.add("best");else if(x===b)x.classList.add("wrong")});$("cuQ").innerHTML=`<div class="feedback ${ok?"good":"fail"} pop">${ok?"Correcto.":"Incorrecto."}</div><button class="btn" id="cuQN">${CU.qi+1<QZ.length?"Siguiente":"Ver resultado"}</button>`;$("cuQN").onclick=()=>{CU.qi++;CU.qi<QZ.length?renderCurso():finishCurso()}})}
function finishCurso(){const pct=Math.round(100*CU.qok/QZ.length);const prev=S.labs.phishcurso||{best:0,attempts:0};S.labs.phishcurso={best:Math.max(prev.best,pct),last:pct,attempts:(prev.attempts||0)+1,date:new Date().toISOString()};persist();log(pct>=70?"ok":"warn",`Capacitación en phishing finalizada: ${pct} %`);
$("labMeta").innerHTML="";$("labBody").innerHTML=`<div class="result"><div class="big-num ${pct>=70?"ok":"yellow"}">${pct}%</div><p>${CU.qok} de ${QZ.length} respuestas correctas. ${pct>=70?"Aprobado. Ahora póngase a prueba en el simulacro.":"Necesita 70 % para aprobar. Repase y vuelva a intentarlo."}</p><button class="btn" id="cuSim">Ir al simulacro de phishing</button><button class="btn secondary" id="cuAgain">Repetir capacitación</button><button class="btn secondary" id="cuBack">Volver a laboratorios</button></div>`;
$("cuSim").onclick=startPhish;$("cuAgain").onclick=startCurso;$("cuBack").onclick=renderLabs;checkBadges();renderHero()}

/* Phishing */
let P=null;
function startPhish(){P={i:0,ok:0,order:PHISH.map((_,k)=>k).sort(()=>Math.random()-.5)};$("labStage").dataset.lab="phish";labFrame("Simulacro de phishing","Laboratorio · Concientización");log("info","Laboratorio iniciado: simulacro de phishing");renderPhish()}
function renderPhish(){const m=PHISH[P.order[P.i]];$("labMeta").innerHTML=`<span>Mensaje ${P.i+1} de ${PHISH.length}</span><span>Aciertos: ${P.ok}</span>`;
$("labBody").innerHTML=`<div class="steps">${PHISH.map((_,k)=>`<span class="${k<P.i?"done":k===P.i?"now":""}"></span>`).join("")}</div>
<div class="msgcard"><div class="msg-top"><span class="chip">${esc(m.canal)}</span><span class="small">Simulacro con fines de capacitación</span></div><div class="msg-from"><b>De:</b> ${esc(m.de)}</div>${m.asunto?`<div class="msg-from"><b>Asunto:</b> ${esc(m.asunto)}</div>`:""}<p class="msg-body">${esc(m.cuerpo)}</p>${m.enlace?`<div class="msg-link"><span aria-hidden="true">🔗</span> ${esc(m.enlace)} <span class="small">(enlace desactivado)</span></div>`:""}</div>
<div class="choice2"><button class="btn danger big" id="pF">Es fraude</button><button class="btn big" id="pL">Parece legítimo</button></div><div id="pRes"></div>`;
$("pF").onclick=()=>answerPhish(true);$("pL").onclick=()=>answerPhish(false)}
function answerPhish(dijoFraude){const m=PHISH[P.order[P.i]];const bien=dijoFraude===m.fraude;if(bien)P.ok++;$("pF").disabled=$("pL").disabled=true;
$("pRes").innerHTML=`<div class="feedback ${bien?"good":"fail"} pop"><b>${bien?"Correcto.":"Incorrecto."}</b> Este mensaje ${m.fraude?"es un intento de fraude":"es legítimo"}.<ul>${m.senales.map(s=>`<li>${esc(s)}</li>`).join("")}</ul><p>${esc(m.exp)}</p></div><button class="btn" id="pNext">${P.i+1<PHISH.length?"Siguiente mensaje":"Ver resultado"}</button>`;$("labMeta").lastChild.textContent="Aciertos: "+P.ok;
$("pNext").onclick=()=>{P.i++;P.i<PHISH.length?renderPhish():finishPhish()}}
function finishPhish(){const pct=Math.round(100*P.ok/PHISH.length);const prev=S.labs.phish||{best:0,attempts:0};S.labs.phish={best:Math.max(prev.best,pct),last:pct,attempts:(prev.attempts||0)+1,date:new Date().toISOString()};persist();log(pct>=75?"ok":"warn",`Simulacro de phishing finalizado: ${pct} %`);
$("labMeta").innerHTML="";$("labBody").innerHTML=`<div class="result"><div class="big-num ${pct>=75?"ok":"yellow"}">${pct}%</div><p>${P.ok} de ${PHISH.length} mensajes identificados correctamente. ${pct>=75?"Aprobado: identifica bien las señales de fraude.":"Necesita 75 % para aprobar. Revise las señales y vuelva a intentarlo."}</p><h4>Reglas para recordar</h4><ul><li>Nunca comparta códigos de un solo uso, claves ni token.</li><li>Ingrese a los servicios escribiendo usted la dirección o desde la aplicación oficial.</li><li>Desconfíe de la urgencia, las amenazas y los cobros pequeños inesperados.</li><li>Confirme por otro canal cualquier cambio de cuenta o solicitud de dinero.</li></ul><button class="btn" id="pAgain">Repetir simulacro</button><button class="btn secondary" id="pBack">Volver a laboratorios</button></div>`;
$("pAgain").onclick=startPhish;$("pBack").onclick=renderLabs;checkBadges();renderHero()}

/* Ransomware */
let R=null;
function startRansom(){R={i:-1,pts:0,ch:[],t0:null};$("labStage").dataset.lab="ransom";labFrame("Ransomware 2022","Laboratorio · Respuesta a incidentes");renderRansom()}
function renderRansom(){if(R.i===-1){$("labBody").innerHTML=`<div class="case section"><h3>Contexto</h3><p>${esc(RANSOM_INTRO)}</p></div><p class="small">Fases según NIST SP 800-61: detección, contención, erradicación, recuperación y lecciones aprendidas. Cada decisión vale de 0 a 2 puntos.</p><button class="btn big" id="rStart">Iniciar simulacro</button>`;$("rStart").onclick=()=>{R.i=0;R.t0=Date.now();log("info","Laboratorio iniciado: ransomware 2022");stopTimer();timerId=setInterval(tick,1000);renderRansom()};return}
const s=RANSOM[R.i];tick();$("labBody").innerHTML=`<div class="steps">${RANSOM.map((x,k)=>`<span class="${k<R.i?"done":k===R.i?"now":""}" title="${esc(x.fase)}"></span>`).join("")}</div><div class="phase"><span class="chip">${esc(s.fase)}</span><span class="small">${esc(s.hora)}</span></div><p class="situ">${esc(s.sit)}</p><div class="opts">${s.op.map((o,k)=>`<button class="btn secondary opt" data-k="${k}">${esc(o.t)}</button>`).join("")}</div><div id="rRes"></div>`;
$("labBody").querySelectorAll(".opt").forEach(b=>b.onclick=()=>chooseRansom(+b.dataset.k))}
function tick(){if(!R||!R.t0||!$("labMeta"))return;const s=Math.floor((Date.now()-R.t0)/1000);$("labMeta").innerHTML=`<span>⏱ ${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}</span><span>Puntos: ${R.pts}/${RANSOM.length*2}</span>`}
function chooseRansom(k){const s=RANSOM[R.i],o=s.op[k];R.pts+=o.p;R.ch.push({fase:s.fase,t:o.t,p:o.p});$("labBody").querySelectorAll(".opt").forEach(b=>{b.disabled=true;const op=s.op[+b.dataset.k];if(op.p===2)b.classList.add("best");if(+b.dataset.k===k&&op.p<2)b.classList.add("wrong")});
$("rRes").innerHTML=`<div class="feedback ${o.p===2?"good":o.p===1?"":"fail"} pop"><b>${o.p===2?"Excelente decisión.":o.p===1?"Decisión parcial.":"Decisión riesgosa."}</b> ${esc(o.f)}</div><button class="btn" id="rNext">${R.i+1<RANSOM.length?"Siguiente fase":"Ver informe"}</button>`;tick();
$("rNext").onclick=()=>{R.i++;R.i<RANSOM.length?renderRansom():finishRansom()}}
function finishRansom(){stopTimer();const secs=Math.floor((Date.now()-R.t0)/1000);const pct=Math.round(100*R.pts/(RANSOM.length*2));const prev=S.labs.ransom||{best:0,attempts:0};S.labs.ransom={best:Math.max(prev.best,pct),last:pct,attempts:(prev.attempts||0)+1,secs,date:new Date().toISOString()};persist();log(pct>=70?"ok":"warn",`Laboratorio de ransomware finalizado: ${pct} %`);
$("labMeta").innerHTML="";$("labBody").innerHTML=`<div class="result"><div class="big-num ${pct>=70?"ok":"yellow"}">${pct}%</div><p>${R.pts} de ${RANSOM.length*2} puntos en ${fmtH(Math.max(1,Math.round(secs/60)))}. ${pct>=70?"Aprobado: su respuesta siguió buenas prácticas.":"Necesita 70 % para aprobar. Revise las decisiones marcadas."}</p><h4>Línea de tiempo de su respuesta</h4><ol class="timeline">${R.ch.map(c=>`<li class="${c.p===2?"ok":c.p===1?"yellow":"bad"}"><b>${esc(c.fase)}</b> · ${esc(c.t)} <span class="small">(${c.p} pts)</span></li>`).join("")}</ol><button class="btn" id="rDl">Descargar informe del simulacro</button><button class="btn secondary" id="rAgain">Repetir</button><button class="btn secondary" id="rBack">Volver a laboratorios</button></div>`;
$("rDl").onclick=()=>{const L=["CRYPTIX · Informe del simulacro de ransomware","Participante: "+participantName(),"Fecha: "+new Date().toLocaleString("es-CR"),"Resultado: "+pct+" % ("+R.pts+"/"+RANSOM.length*2+" puntos)","",...R.ch.map((c,k)=>`${k+1}. ${c.fase}: ${c.t} (${c.p} pts)`),"","Referencia: NIST SP 800-61, ISO/IEC 27001:2022 A.5.24 a A.5.26."];download("cryptix-informe-ransomware.txt",L.join("\n"),"text/plain;charset=utf-8");log("info","Informe de ransomware exportado")};
$("rAgain").onclick=startRansom;$("rBack").onclick=renderLabs;checkBadges();renderHero()}

/* Madurez */
let MZ=null;
function startMadurez(){MZ={ans:{},org:"",sector:"privado"};$("labStage").dataset.lab="madurez";labFrame("Evaluación de madurez","Laboratorio · Diagnóstico ISO/IEC 27001");
$("labBody").innerHTML=`<div class="grid-2"><div><label for="mzOrg">Organización (opcional)</label><input id="mzOrg" placeholder="Ej. Cooperativa Ejemplo R.L."></div><div><label for="mzSec">Sector</label><select id="mzSec">${Object.entries(SECTORES).map(([k,v])=>`<option value="${k}">${v.n}</option>`).join("")}</select></div></div><p class="small">Responda según la situación real de su organización. Escala: ${NIVELES.map((n,k)=>k+" = "+n).join(" · ")}.</p>
<div class="mz">${MADUREZ.map((m,i)=>`<div class="mz-row"><div><span class="chip">${esc(m.d)}</span> <span class="small">${esc(m.iso)}</span><p>${esc(m.q)}</p></div><div class="seg" role="radiogroup" aria-label="${esc(m.q)}">${NIVELES.map((n,k)=>`<button role="radio" aria-checked="false" data-q="${i}" data-v="${k}" title="${n}">${k}</button>`).join("")}</div></div>`).join("")}</div>
<div class="small" id="mzCount">0 de ${MADUREZ.length} respondidas</div><button class="btn big" id="mzGo" disabled>Generar informe</button>`;
$("labBody").querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{const q=+b.dataset.q;MZ.ans[q]=+b.dataset.v;b.parentNode.querySelectorAll("button").forEach(x=>{const on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-checked",on)});const n=Object.keys(MZ.ans).length;$("mzCount").textContent=`${n} de ${MADUREZ.length} respondidas`;$("mzGo").disabled=n<MADUREZ.length});
$("mzGo").onclick=finishMadurez}
function finishMadurez(){MZ.org=$("mzOrg").value.trim();MZ.sector=$("mzSec").value;const vals=MADUREZ.map((_,i)=>MZ.ans[i]);const avg=vals.reduce((a,b)=>a+b,0)/vals.length;const nivel=avg<1?"Inicial":avg<2?"En desarrollo":avg<2.6?"Definido":"Gestionado";const pct=Math.round(100*avg/3);
S.labs.madurez={nivel,pct,sector:MZ.sector,date:new Date().toISOString()};persist();log("ok",`Evaluación de madurez completada: ${nivel} (${pct} %)`);
const brechas=MADUREZ.map((m,i)=>({...m,v:vals[i]})).filter(x=>x.v<2).sort((a,b)=>a.v-b.v);
$("labMeta").innerHTML="";$("labBody").innerHTML=`<div class="result"><div class="kicker">${esc(MZ.org||"Su organización")} · ${esc(SECTORES[MZ.sector].n)}</div><div class="big-num">${nivel}</div><p>Índice de madurez: <b>${pct} %</b> (promedio ${avg.toFixed(1)} de 3).</p>
<div class="mz-bars">${MADUREZ.map((m,i)=>`<div class="bar-row wide"><span>${esc(m.d)}</span><div class="bar-track"><div class="bar-fill ${vals[i]>=2?"ok":vals[i]===1?"warnf":"badf"}" style="width:${Math.max(4,vals[i]/3*100)}%"></div></div><span>${NIVELES[vals[i]]}</span></div>`).join("")}</div>
<h4>Recomendaciones prioritarias</h4>${brechas.length?`<ol>${brechas.map(b=>`<li><b>${esc(b.d)}</b> (${esc(b.iso)}): ${esc(b.rec)}</li>`).join("")}</ol>`:"<p>No hay brechas por debajo del nivel «Documentado». Mantenga la medición y la mejora continua.</p>"}
<div class="case section"><h3>Contexto del sector</h3><p>${esc(SECTORES[MZ.sector].nota)}</p></div>
<button class="btn" id="mzDl">Descargar informe</button><button class="btn secondary" id="mzAgain">Repetir evaluación</button><button class="btn secondary" id="mzBack">Volver a laboratorios</button></div>`;
$("mzDl").onclick=()=>{const L=["CRYPTIX · Informe de madurez en seguridad de la información","Organización: "+(MZ.org||"No indicada"),"Sector: "+SECTORES[MZ.sector].n,"Fecha: "+new Date().toLocaleDateString("es-CR"),"Nivel: "+nivel+" ("+pct+" %)","","Resultados por control:",...MADUREZ.map((m,i)=>`- ${m.d} (${m.iso}): ${NIVELES[vals[i]]}`),"","Recomendaciones:",...(brechas.length?brechas.map((b,k)=>`${k+1}. ${b.d}: ${b.rec}`):["Sin brechas críticas."]),"","Contexto: "+SECTORES[MZ.sector].nota,"","Diagnóstico de autoevaluación con fines de capacitación; no sustituye una auditoría."];download("cryptix-informe-madurez.txt",L.join("\n"),"text/plain;charset=utf-8");log("info","Informe de madurez exportado")};
$("mzAgain").onclick=startMadurez;$("mzBack").onclick=renderLabs;checkBadges();renderHero()}

/* Rutas */
function renderRutas(){$("labStage").dataset.lab="rutas";labFrame("Rutas por sector","Plan de capacitación recomendado");
$("labBody").innerHTML=`<div class="cards">${RUTAS.map(r=>`<div class="card static ${S.ruta===r.id?"chosen":""}"><span class="card-t">${esc(r.n)}</span><span class="card-d">${esc(r.d)}</span><span class="small"><b>Lecciones:</b> ${r.lec.map(i=>String(i+1).padStart(2,"0")).join(", ")}</span><span class="small"><b>Laboratorios:</b> ${r.labs.map(l=>({phishcurso:"Capacitación phishing",phish:"Simulacro phishing",ransom:"Ransomware",madurez:"Madurez"})[l]).join(", ")}</span><ul class="small">${r.norm.map(n=>`<li>${esc(n)}</li>`).join("")}</ul><button class="btn ${S.ruta===r.id?"secondary":""}" data-r="${r.id}">${S.ruta===r.id?"Ruta actual":"Seguir esta ruta"}</button></div>`).join("")}</div>`;
$("labBody").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{S.ruta=b.dataset.r;persist();log("info","Ruta elegida: "+RUTAS.find(r=>r.id===S.ruta).n);toast("Ruta elegida",RUTAS.find(r=>r.id===S.ruta).n);checkBadges();renderHero();renderLevels();renderRutas()})}

/* ---------- Recursos ---------- */
const PLANTILLAS={
politica:{t:"Política de contraseñas y autenticación",f:o=>[`POLÍTICA DE CONTRASEÑAS Y AUTENTICACIÓN — ${o}`,"","1. Alcance: todo el personal y sistemas de la organización.","2. Longitud mínima de 12 caracteres; se permiten frases de contraseña.","3. Se revisan las contraseñas contra listas de contraseñas filtradas (NIST SP 800-63B).","4. No se exige cambio periódico salvo sospecha de compromiso.","5. Autenticación multifactor obligatoria en correo, acceso remoto y sistemas críticos.","6. Las contraseñas se almacenan solo como hash con sal (PBKDF2, bcrypt o Argon2).","7. Prohibido compartir contraseñas, códigos de un solo uso o token.","8. Bloqueo temporal tras intentos fallidos repetidos.","","Referencias: ISO/IEC 27001:2022 A.5.17 y A.8.5; NIST SP 800-63B."]},
privacidad:{t:"Aviso de privacidad (Ley 8968)",f:o=>[`AVISO DE PRIVACIDAD — ${o}`,"","Responsable: "+o+" (indique dirección y medio de contacto).","Finalidad: describa para qué se recolectan los datos personales.","Datos tratados: enumere las categorías de datos. Indique si incluye datos sensibles.","Consentimiento: la persona titular autoriza el tratamiento de forma libre, expresa e informada.","Destinatarios: indique si los datos se comparten y con quién.","Derechos: la persona puede solicitar acceso, rectificación y supresión de sus datos en (indique el canal).","Seguridad: se aplican medidas técnicas y organizativas para proteger los datos.","Conservación: indique el plazo de conservación.","","Referencia: Ley 8968 y su reglamento. Plantilla de referencia: revísela con asesoría legal antes de usarla."]},
incidentes:{t:"Plan de respuesta a incidentes",f:o=>[`PLAN DE RESPUESTA A INCIDENTES — ${o}`,"","1. Equipo de respuesta: nombre, rol y contacto de cada integrante.","2. Clasificación: baja, media, alta y crítica, con ejemplos.","3. Detección y reporte: canal interno (correo y teléfono) disponible 24/7.","4. Contención: aislar equipos, deshabilitar cuentas comprometidas, conservar evidencia.","5. Notificación: dirección, comité de crisis y CSIRT-CR. Si hay datos personales, valorar la comunicación a titulares y a PRODHAB.","6. Erradicación y recuperación: eliminar el acceso del atacante, cambiar credenciales, restaurar desde respaldos verificados.","7. Lecciones aprendidas: informe de causa raíz en un plazo definido.","8. Simulacros: al menos uno al año.","","Referencias: ISO/IEC 27001:2022 A.5.24 a A.5.26; NIST SP 800-61."]},
reporte:{t:"Formulario de reporte de incidente",f:o=>[`REPORTE DE INCIDENTE DE SEGURIDAD — ${o}`,"","Fecha y hora de detección:","Persona que reporta y contacto:","Sistemas o servicios afectados:","Descripción de lo observado:","Indicadores (direcciones IP, dominios, archivos, hashes):","Acciones tomadas hasta ahora:","¿Hay datos personales involucrados? Sí / No / En análisis","Impacto estimado en la operación:","","Contacto nacional: CSIRT-CR (MICITT), csirt@micitt.go.cr, atención 24/7."]}
};
function renderRecursos(){const box=$("viewRecursos");if(box.dataset.ready)return;box.dataset.ready="1";
box.innerHTML=`<div class="res-grid">
<section class="panel span2"><h3 class="panel-title">Mapa de cumplimiento</h3><p class="small">Relación de cada lección y laboratorio con ISO/IEC 27001:2022, la legislación costarricense y los estándares técnicos.</p><div class="table-wrap"><table><thead><tr><th>Componente</th><th>ISO/IEC 27001:2022</th><th>Legislación de Costa Rica</th><th>Estándar técnico</th></tr></thead><tbody>${MAPA.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><button class="btn secondary" id="mapCsv">Exportar mapa (CSV)</button></section>
<section class="panel"><h3 class="panel-title">Plantillas descargables</h3><label for="tplOrg">Nombre de la organización</label><input id="tplOrg" placeholder="Ej. Empresa Ejemplo S.A."><div class="tpl-list">${Object.entries(PLANTILLAS).map(([k,v])=>`<button class="btn secondary" data-tpl="${k}">${esc(v.t)}</button>`).join("")}</div><pre class="output" id="tplPrev">Elija una plantilla para ver la vista previa y descargarla.</pre><button class="btn" id="tplDl" disabled>Descargar plantilla (.txt)</button></section>
<section class="panel"><h3 class="panel-title">Para empresas</h3><p>CRYPTIX capacita al personal en criptografía aplicada, protección de datos y respuesta a incidentes con casos de Costa Rica.</p><ul class="small"><li><b>Público:</b> sector financiero, sector público, salud y pymes.</li><li><b>Formato:</b> ocho lecciones, tres laboratorios y certificado con horas acreditadas.</li><li><b>Privacidad:</b> funciona en el navegador; los datos no salen del equipo.</li><li><b>Despliegue:</b> sitio estático; no requiere instalación ni servidor.</li><li><b>Seguimiento:</b> el instructor consolida avances y verifica la integridad de los registros.</li></ul><h4 class="sub">Contactos de referencia</h4><ul class="small"><li>CSIRT-CR (MICITT): csirt@micitt.go.cr, atención 24/7.</li><li>PRODHAB: autoridad de protección de datos personales.</li></ul><p class="small">Proyecto académico · Criptografía · ULACIT · Grupo 3.</p></section>
</div>`;
let cur=null;box.querySelectorAll("[data-tpl]").forEach(b=>b.onclick=()=>{cur=b.dataset.tpl;box.querySelectorAll("[data-tpl]").forEach(x=>x.classList.toggle("on",x===b));$("tplPrev").textContent=PLANTILLAS[cur].f($("tplOrg").value.trim()||"[Nombre de la organización]").join("\n");$("tplDl").disabled=false});
$("tplOrg").oninput=()=>{if(cur)$("tplPrev").textContent=PLANTILLAS[cur].f($("tplOrg").value.trim()||"[Nombre de la organización]").join("\n")};
$("tplDl").onclick=()=>{download("cryptix-plantilla-"+cur+".txt",$("tplPrev").textContent,"text/plain;charset=utf-8");log("info","Plantilla descargada: "+PLANTILLAS[cur].t)};
$("mapCsv").onclick=()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';download("cryptix-mapa-cumplimiento.csv","﻿"+[["Componente","ISO/IEC 27001:2022","Legislación de Costa Rica","Estándar técnico"],...MAPA].map(r=>r.map(q).join(",")).join("\n"),"text/csv;charset=utf-8");log("info","Mapa de cumplimiento exportado")}}

/* ---------- Logros ---------- */
function renderLogros(){const box=$("viewLogros");if(!box)return;const h=horas();
box.innerHTML=`<section class="panel"><h3 class="panel-title">Logros e insignias</h3><p class="small">${S.badges.length} de ${BADGES.length} insignias obtenidas · ${fmtH(h.min)} de ${fmtH(h.total)} acreditadas.</p><div class="progress"><div style="width:${Math.round(100*S.badges.length/BADGES.length)}%"></div></div><div class="badges">${BADGES.map(b=>{const on=S.badges.includes(b.id);return `<div class="bdg ${on?"on":""}"><span class="bdg-ic" aria-hidden="true">${b.ic}</span><b>${esc(b.n)}</b><span class="small">${esc(b.d)}</span><span class="st ${on?"ok":""}">${on?"Obtenida":"Bloqueada"}</span></div>`}).join("")}</div></section>`}

/* ---------- Tareas asignadas por el instructor ---------- */
function actividades(){return [...missions.map((m,i)=>({id:"L"+i,n:`Lección ${String(i+1).padStart(2,"0")} · ${m.title}`})),{id:"phishcurso",n:"Laboratorio · Capacitación en phishing"},{id:"phish",n:"Laboratorio · Simulacro de phishing"},{id:"ransom",n:"Laboratorio · Ransomware 2022"},{id:"madurez",n:"Laboratorio · Evaluación de madurez"},{id:"cert",n:"Obtener el certificado"}]}
function getTasks(){try{return JSON.parse(localStorage.getItem("cryptix_tasks")||"[]")}catch(e){return[]}}
function setTasks(t){localStorage.setItem("cryptix_tasks",JSON.stringify(t))}
function taskDone(t){if(t.ref.startsWith("L"))return S.done.includes(+t.ref.slice(1));if(t.ref==="cert")return !!S.cert;if(t.ref==="madurez")return !!S.labs.madurez;const v=S.labs[t.ref];return !!v&&v.best>=(t.ref==="phish"?75:70)}
function taskRow(t,admin,k){const done=taskDone(t);const late=!done&&t.due&&new Date(t.due+"T23:59:59")<new Date();const act=actividades().find(a=>a.id===t.ref);return `<div class="task ${done?"done":late?"late":""}"><span class="tk-ic" aria-hidden="true">${done?"✔":late?"!":"○"}</span><div><b>${esc(t.title)}</b><div class="small">${esc(act?act.n:t.ref)}${t.due?" · Entrega: "+esc(t.due):""}${t.note?" · "+esc(t.note):""}</div></div>${admin?`<button class="btn secondary small-btn" data-del="${k}">Quitar</button>`:`<span class="st ${done?"ok":late?"bad":""}">${done?"Completada":late?"Vencida":"Pendiente"}</span>`}</div>`}
function renderTaskAdmin(){if(!$("tkR"))return;$("tkR").innerHTML=actividades().map(a=>`<option value="${a.id}">${esc(a.n)}</option>`).join("");const T=getTasks();$("tkList").innerHTML=T.length?T.map((t,k)=>taskRow(t,true,k)).join(""):'<p class="small">No hay tareas asignadas.</p>';$("tkList").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const T=getTasks();const [x]=T.splice(+b.dataset.del,1);setTasks(T);log("info","Tarea retirada: "+x.title);renderTaskAdmin();renderHero()})}
function addTask(){const title=$("tkT").value.trim();if(!title){$("tkT").focus();return}const T=getTasks();T.push({title,ref:$("tkR").value,due:$("tkD").value,note:$("tkN").value.trim(),created:new Date().toISOString()});setTasks(T);log("info","Tarea asignada: "+title);$("tkT").value="";$("tkN").value="";renderTaskAdmin();renderHero();toast("Tarea asignada",title)}
function validarCert(){const code=$("insCert").value.trim().toUpperCase(),o=$("insCertOut");const pool=[];if(S.cert)pool.push({...S.cert,src:"este navegador"});(window._instrRows||[]).forEach(r=>{if(r.cert)pool.push({...r.cert,src:"archivo de "+r.agent})});const hit=pool.find(c=>c.code===code);if(!code){o.className="feedback fail";o.textContent="Ingrese un código.";return}
 if(hit){o.className="feedback good";o.textContent=`Certificado válido: ${hit.name}, emitido el ${hit.date}, promedio ${hit.avg} % (fuente: ${hit.src}).`;log("ok","Certificado validado por el instructor: "+code)}else{o.className="feedback fail";o.textContent=pool.length?"El código no coincide con ningún certificado conocido. Cargue el archivo de progreso del participante si aún no lo ha hecho.":"No hay certificados para comparar. Cargue los archivos de progreso de los participantes.";log("warn","Validación de certificado sin coincidencia: "+code)}}

/* ---------- Integración con la plataforma ---------- */
(function(){
 const _fq=finishQuiz;finishQuiz=function(){const before=S.done.length;_fq.apply(this,arguments);if(S.done.length>before){toast("Lección aprobada",`Lleva ${S.done.length} de ${missions.length} lecciones.`)}checkBadges();renderHero()};
 const _rp=renderPanel;renderPanel=function(){_rp.apply(this,arguments);renderHero()};
 if(typeof runDemo==="function"){const _rd=runDemo;runDemo=async function(){await _rd.apply(this,arguments);if($("dout")&&/Se descarg|Huella/.test($("dout").textContent)&&!S.labs.demo){S.labs.demo=true;persist();checkBadges()}}}
 const _oc=openCert;openCert=async function(){checkBadges();await _oc.apply(this,arguments);if(S.done.length>=missions.length&&$("certPrint")){const h=horas();const p=document.createElement("p");p.innerHTML=`Carga horaria acreditada: <b>${fmtH(h.min)}</b> · Insignias: ${S.badges.length} de ${BADGES.length}`;$("certPrint").insertBefore(p,$("certPrint").querySelector(".small"))}};
 const cb=$("certBtn");if(cb)cb.onclick=()=>openCert();
 const _rl=renderLevels;renderLevels=function(){_rl.apply(this,arguments);const r=RUTAS.find(x=>x.id===S.ruta);if(r)document.querySelectorAll("#levels .level").forEach((b,i)=>b.classList.toggle("route",r.lec.includes(i)))};
 document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>showView(t.dataset.view));
 const syncRole=()=>{document.body.classList.toggle("instr",sessionStorage.getItem("cryptix_instr_ok")==="1");renderHero()};
 const _is=instrSubmit;instrSubmit=async function(){await _is.apply(this,arguments);syncRole()};
 const _sp=switchProfile;switchProfile=function(){_sp.apply(this,arguments);syncRole()};
 const gi=$("goIns");if(gi)gi.onclick=()=>instrSubmit();const sb=$("switchBtn");if(sb)sb.onclick=()=>switchProfile();const io=$("instrOut");if(io)io.onclick=()=>switchProfile();
 syncRole();
 renderTaskAdmin();$("tkAdd").onclick=addTask;$("insCertGo").onclick=validarCert;
 $("tkExp").onclick=()=>{download("cryptix-tareas.json",JSON.stringify({tipo:"cryptix-tareas",tareas:getTasks()},null,2),"application/json");log("info","Tareas exportadas")};
 $("tkImp").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(d.tipo!=="cryptix-tareas"||!Array.isArray(d.tareas))throw 0;const T=d.tareas.filter(t=>t&&typeof t.title==="string"&&typeof t.ref==="string").map(t=>({title:t.title.slice(0,120),ref:t.ref,due:String(t.due||"").slice(0,10),note:String(t.note||"").slice(0,200)}));setTasks(T);log("info",`Tareas importadas: ${T.length}`);toast("Tareas importadas",`${T.length} tareas en su panel de inicio`);renderHero();renderTaskAdmin()}catch(_){toast("Archivo no válido","Use el archivo de tareas que exporta el instructor")}e.target.value=""};
 document.addEventListener("keydown",e=>{if(e.altKey&&e.shiftKey&&e.code==="KeyA"){e.preventDefault();window.open("auditor.html","_blank","noopener")}});
 renderHero();renderLevels();checkBadges();
})();
