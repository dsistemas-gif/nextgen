/* Actividad 5.3 · Sintoniza el PID */
(({ actividad, calcular, cuestionario, labo, graf, num, tanque, lazo }) => {
const CK=[['k','Kp',.2,3,.1,.4],['i','Ti',4,30,1,8,'min'],['d','Td',0,4,.5,0,'min']];
const NV=(r,sp,y,T,b)=>graf({t:'Nivel del tanque (m)',xl:'minutos',x:[0,T],y,banda:b,s:[{n:'Nivel',p:r.nivel}],h:[[sp,'consigna']]});
actividad({ id: "5.3", unidad: "Unidad V. Modelado de sistemas de control", tema: "Análisis y diseño de sistemas de control", titulo: "Sintoniza el PID",
  intro: "Sube la ganancia hasta el borde, retrocede y diseña con margen.",
  logro: "Encuentras el límite de estabilidad y cumples especificaciones con un PID.",
  niveles: [
['El borde','Equilibrista','Encuentra la ganancia última.','Solo hay control proporcional. Por debajo del borde la oscilación se apaga; por encima, crece.',labo([
{t:'Oscila sin crecer ni apagarse',guia:'Modelo lineal del lazo. Busca la ganancia con la que cada ola mide lo mismo que la anterior.',c:[['k','Ganancia Kp',1,6,.05,1.5]],ver(v){const r=lazo({kp:v.k,sp:4.05,lin:true,T:100}),z=r.amp(80,100)/r.amp(30,50);return{html:graf({t:'Nivel (m)',xl:'minutos',x:[0,100],y:[3.95,4.15],s:[{n:'Nivel',p:r.nivel}]}),filas:[['Ola final entre ola inicial',z>99?'más de 99':num(z),z>=.85&&z<=1.18,z<.85?'Se apaga: sube la ganancia.':'Crece: baja la ganancia.']]}},sol:{k:3.65},pista:'Está entre 3.5 y 3.8.',e:'Routh da Ku = 3.59 con una oscilación de 8.15 min; el simulador, que avanza a pasos, marca casi lo mismo.'}],{valor:20})],
['Cumple el contrato','Sintonizador','Ajusta un PID con dos contratos distintos.','Empieza por Ti cercano a la constante de tiempo del tanque: 16 minutos.',labo([
{t:'Cambio de consigna',guia:'De 4 a 4.5 m: sobreimpulso de 10% o menos y dentro de ±5 cm antes de 10 minutos.',c:CK,ver(v){const r=lazo({kp:v.k,ti:v.i,td:v.d,sp:4.5});return{html:NV(r,4.5,[3.9,5.1],60,[4.45,4.55]),filas:[['Sobreimpulso',num(r.sobre,0)+'%',r.sobre<=10,'Rebasa: sube Ti o Td.'],['Entra en ±5 cm',num(r.entra,1)+' min',r.entra<10,'Tarda demasiado en quedarse cerca.']]}},sol:{k:.8,i:16,d:2},pista:'Kp = 0.8, Ti = 16 y Td = 2 cumplen. ¿Encuentras otra?',e:'Ti cancela la lentitud del tanque y Td, la de la válvula. Por eso se llama ajuste por cancelación.'},
{t:'Demanda súbita con ruido',guia:'La demanda sube 20%. El nivel no debe caer más de 18 cm, el sobreimpulso debe ser de 15% o menos y la válvula no debe moverse más de 110.',c:CK,ver(v){const o={kp:v.k,ti:v.i,td:v.d},a=lazo({...o,k1:.6,tp:5}),b=lazo({...o,sp:4.5}),c=lazo({...o,sp:4.5,ru:.03});return{html:NV(a,4,[3.5,4.3],60),filas:[['Caída del nivel',num((4-a.min)*100,0)+' cm',4-a.min<=.18,'Reacciona con poca fuerza.'],['Sobreimpulso ante consigna',num(b.sobre,0)+'%',b.sobre<=15,'Es demasiado inquieto.'],['Movimiento de la válvula',num(c.mueve,0),c.mueve<=110,'El ruido la está desgastando.']]}},sol:{k:1.2,i:16,d:2},pista:'Conserva Ti = 16 y Td = 2 y sube Kp poco a poco.',e:'Más ganancia defiende mejor el nivel y desgasta más la válvula. Diseñar es elegir qué se sacrifica.'}],{valor:20})],
['La regla clásica','Calculador de lazos','Resuelve cuatro cálculos.','Ziegler-Nichols: Kp = 0.6Ku, Ti = Tu/2 y Td = Tu/8.',calcular([
{t:'Ganancia de Ziegler-Nichols',vista:'<p>Ku = 5 y Tu = 12 min.</p>',pide:'Kp',r:3,tol:.01,pista:'0.6 × 5.',e:'Kp = 3.'},
{t:'Tiempo derivativo',vista:'<p>Ku = 5 y Tu = 12 min.</p>',pide:'Td en minutos',r:1.5,tol:.01,pista:'12 / 8.',e:'Td = 1.5 min.'},
{t:'Límite con Routh',vista:'<p class="total">s³ + 6s² + 5s + K</p><p>Es estable si 6 × 5 es mayor que K y K es positivo.</p>',pide:'Valor de K en el borde',r:30,tol:.01,pista:'El producto de los coeficientes centrales.',e:'K debe ser menor que 30.'},
{t:'Margen de ganancia',vista:'<p>Ku = 3.59 y el lazo trabaja con Kp = 0.8.</p>',pide:'¿Cuántas veces se puede multiplicar la ganancia antes de oscilar?',r:4.49,tol:.06,pista:'Divide 3.59 entre 0.8.',e:'Unas 4.5 veces: hay margen para errores del modelo.'}])],
['Preguntas de cierre','Maestro del PID','Responde seis preguntas.','Lee cada caso con calma.',cuestionario([
['El lazo empieza a oscilar después de aumentar Kp. ¿Qué se hace primero?','Reducir la ganancia','Aumentarla más','Quitar el sensor','Subir la consigna','Se regresa a la zona con margen.'],
['¿Para qué sirve el margen de estabilidad?','Para tolerar errores del modelo y cambios en la planta','Para gastar menos agua','Para eliminar el ruido','Para no usar integral','La planta real nunca es idéntica al modelo.'],
['¿Qué papel tiene Ziegler-Nichols en un buen diseño?','Punto de partida que después se ajusta','Resultado final','Prueba de validación','Sustituto del modelo','Suele dejar respuestas oscilatorias.'],
['Un controlador cumple en el modelo lineal y rebasa en el real. ¿Causa probable?','La saturación y la curva del tanque','La semilla','La ley de Little','El color de la gráfica','Los límites no estaban en el modelo lineal.'],
['Todos los coeficientes de la ecuación característica de tercer orden son positivos. ¿Basta?','No, falta comparar los productos','Sí, siempre','Solo si K = 1','Solo en sistemas discretos','Routh también exige que el producto central supere al otro.'],
['¿Qué cuesta usar una ganancia muy alta?','Desgaste, ruido amplificado y menos margen','Nada','Un error mayor','Más memoria','Todo diseño es un compromiso.']])]
] });
})(SIM);
