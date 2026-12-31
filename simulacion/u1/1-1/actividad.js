/* Actividad 1.1 · Anatomía de un sistema */
(({ actividad, clasificar, cuestionario, turnos, graf, barra, punto, tanque }) => {
const DUCHA=(D,otros)=>({ini:()=>({p:0,h:[0],t:0,ok:0,quema:false}),
ops:()=>[['-2','−2'],['-1','−1'],['0','Esperar'],['1','+1'],['2','+2']],
paso(S,k){S.p=Math.max(0,Math.min(14,S.p+ +k));S.h.push(S.p);S.t++;const x=TEMP(S,D,otros);S.ok=x>=37&&x<=39?S.ok+1:0;if(x>44)S.quema=true;return `Segundo ${S.t*2}: sientes ${x} grados.`},
ver(S){const x=TEMP(S,D,otros),p=S.h.map((v,i)=>[i*2,TEMP({h:S.h.slice(0,i+1),t:i},D,otros)]);return graf({t:'Temperatura que sientes (°C)',xl:'segundos',x:[0,40],y:[10,50],banda:[37,39],s:[{n:'Agua',p}],pt:[[S.t*2,x,x+' °C']],h:[[44,'quema']]})+barra('Posición de la llave',S.p,14,S.p+' de 14')+barra('Segundos cómodos seguidos',S.ok*2,8,S.ok*2+' de 8')},
fin:S=>S.quema?'El agua pasó de 44 grados.':S.ok>=4?true:S.t>=20?'Se acabaron los 40 segundos.':null});
const TEMP=(S,D,o)=>14+3*(S.h[S.t-D]??0)-(o&&S.t>=o?6:0);
actividad({ id: "1.1", unidad: "Unidad I. Introducción al modelado de sistemas", tema: "Conceptos básicos de sistemas", titulo: "Anatomía de un sistema",
  intro: "Aprende a mirar un sistema por dentro y descubre por qué una regadera puede quemarte.",
  logro: "Distingues tipos de sistemas y sus elementos, y sabes esperar cuando hay retardo.",
  niveles: [
['Pon nombre al sistema','Ojo clínico','Clasifica ocho sistemas reales.','Pregúntate qué lo distingue de los demás.',clasificar(['Estático|La salida depende solo de la entrada actual','Dinámico continuo|El estado cambia en todo instante','Dinámico discreto|El estado cambia en instantes separados'],[
['Una resistencia eléctrica: el voltaje es la corriente por R',0,'No guarda memoria: cambia la corriente y el voltaje cambia con ella.'],
['El nivel de agua de un tanque',1,'Sube o baja de manera gradual y guarda el pasado.'],
['La cantidad de personas en una fila',2,'Salta de una en una cuando alguien llega o se va.'],
['La temperatura de una taza de café',1,'Se enfría poco a poco; no hay saltos.'],
['Un convertidor de pesos a dólares con tipo de cambio fijo',0,'El resultado depende solo de lo que escribes.'],
['El inventario de una tienda',2,'Cambia con cada venta y cada entrega.'],
['La velocidad de un automóvil al frenar',1,'Pasa por todos los valores intermedios.'],
['Los mensajes pendientes de un servidor',2,'Cambian con cada llegada y cada atención.']])],
['Cada cosa en su lugar','Anatomista','Distingue estado, entrada, perturbación y parámetro.','El sistema es el tanque de Río Claro. La pregunta: ¿qué nivel tendrá en una hora?',clasificar(['Estado|Lo que resume el pasado','Entrada decidida|Lo que el operador elige','Perturbación|Afecta y no se decide','Parámetro|Fijo durante la corrida'],[
['El nivel actual del agua',0,'Con él y las entradas futuras se calcula lo que sigue.'],
['La apertura de la válvula de llenado',1,'El operador la mueve.'],
['El consumo del pueblo a la hora de la comida',2,'Nadie en la planta decide cuánto se usa.'],
['El área de la base, 2 m²',3,'No cambia mientras corre el modelo.'],
['El encendido de la bomba',1,'Es una decisión de operación.'],
['Una tubería rota por una excavación',2,'Llega de fuera y sin aviso.'],
['La altura máxima, 6 m',3,'Es una característica fija del tanque.'],
['El volumen almacenado',0,'Es otra manera de expresar el nivel.']])],
['La regadera traicionera','Manos firmes','Controla la temperatura con dos retardos distintos.','Mantén el agua entre 37 y 39 grados durante 8 segundos. Cada decisión toma 2 segundos.',turnos([
{t:'El calentador está cerca',guia:'El agua tarda 2 segundos en llegar.',...DUCHA(1),sol:['2','2','2','2','0','0','0','0','0','0'],pista:'Cada punto de la llave sube 3 grados. El agua fría está a 14 y quieres 38.',e:'Con poco retardo ves casi de inmediato el efecto de cada decisión.'},
{t:'El calentador está en la azotea',guia:'Ahora el agua tarda 8 segundos. Lo que sientes es lo que decidiste hace rato.',...DUCHA(4),sol:['2','2','2','2','0','0','0','0','0','0','0','0','0'],pista:'Calcula la posición final, muévete hasta ella y espera. Lo difícil es no tocar.',e:'El agua no cambió: cambió el retardo. Corregir antes de ver el efecto anterior provoca oscilaciones.'},
{t:'Alguien abre otra llave',guia:'Retardo de 4 segundos. A los 16 segundos otra persona abre una llave y pierdes 6 grados.',...DUCHA(2,8),sol:['2','2','2','2','0','0','0','2','0','0','0','0','0','0','0'],pista:'Si te adelantas a la perturbación con 2 puntos más, compensas los 6 grados. También puedes esperar y corregir después.',e:'Fue una perturbación. Conocerla de antemano permite adelantarse; sin aviso, solo queda corregir.'}])],
['Preguntas de cierre','Vigía de sistemas','Responde seis preguntas.','Lee cada caso con calma.',cuestionario([
['Una bicicleta desarmada tiene todas sus piezas y no avanza. ¿Qué le falta?','Relaciones entre los elementos','Más elementos','Una perturbación','Una frontera más grande','El conjunto funciona por sus relaciones, no por la lista de piezas.'],
['Para estudiar la espera en una ventanilla, ¿qué puede quedar fuera de la frontera?','El color de las paredes','La hora de llegada','La cantidad de cajeras','La duración del trámite','No cambia la respuesta. La frontera depende de la pregunta.'],
['Más personas usan una red social porque ya están ahí sus amistades, y eso atrae a más. ¿Qué es?','Retroalimentación positiva','Retroalimentación negativa','Un parámetro','Un sistema estático','El cambio se refuerza a sí mismo.'],
['Un termostato enciende la calefacción si hace frío y la apaga si hace calor. ¿Qué busca?','Equilibrio mediante retroalimentación negativa','Crecimiento sin límite','Eliminar el estado','Aislarse del ambiente','La acción se opone al cambio.'],
['¿Cuál es el estado mínimo de una alcancía si solo importa cuánto dinero tiene?','El dinero acumulado','La fecha de compra','Quién depositó','El color de las monedas','Con ese dato y los depósitos futuros se calcula todo lo demás.'],
['Un embotellamiento aparece aunque ningún conductor lo desee. ¿Cómo se llama ese comportamiento?','Emergencia','Entropía','Calibración','Linealidad','Surge del conjunto y no está en ninguna parte aislada.']])]
] });
})(SIM);
