/* Actividad 2.1 · Prueba de linealidad */
(({ actividad, calcular, clasificar, cuestionario, labo, graf, num, tanque }) => {
const S1=(K,T)=>t=>K*(1-Math.exp(-t/T)),S2=(z,w)=>t=>{if(z>=.999)return 1-Math.exp(-w*t)*(1+w*t);const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))};
const CMP=(f,g,T,y,t,xl)=>{const n=160,p=Array.from({length:n+1},(_,i)=>i*T/n),m=Array.from({length:17},(_,i)=>[i*T/16,g(i*T/16)+.012*y[1]*Math.sin(i*7.3)]);return{html:graf({t,xl,x:[0,T],y,s:[{n:'Tu modelo',p:p.map(x=>[x,f(x)])},{n:'Medición',p:m,puntos:true}]}),er:p.reduce((a,x)=>a+Math.abs(f(x)-g(x)),0)/(n+1)/g(T)*100}};
const FI=er=>[['Diferencia promedio',num(er,1)+'%',er<2,'La curva todavía no pasa por los puntos.']];
actividad({ id: "2.1", unidad: "Unidad II. Modelado de sistemas lineales", tema: "Conceptos básicos de sistemas lineales", titulo: "Prueba de linealidad",
  intro: "Un sistema lineal cumple dos promesas. Ponlas a prueba y después ajusta un modelo a datos reales.",
  logro: "Compruebas la superposición y obtienes K, τ y ζ a partir de una gráfica.",
  niveles: [
['Prueba de superposición','Juez de linealidad','Decide si nueve sistemas son lineales.','Doble entrada debe dar doble salida, y entrada cero debe dar cero.',clasificar(['Lineal|Cumple las dos promesas','No lineal|Rompe al menos una'],[
['y = 4u',0,'Al duplicar u se duplica y.'],
['y = u²',1,'Con el doble de entrada sale cuatro veces más.'],
['y = 2u + 6',1,'Con entrada cero entrega 6.'],
['La salida es la derivada de la entrada',0,'La derivada de una suma es la suma de las derivadas.'],
['y = 2u, pero nunca pasa de 10',1,'Hay saturación.'],
['La salida es la entrada con 3 segundos de retraso',0,'Retrasar conserva sumas y proporciones.'],
['Un resorte que obedece F = kx',0,'La fuerza es proporcional a la deformación.'],
['El caudal de salida 0.5·√h',1,'Cuatro veces más nivel solo duplica el caudal.'],
['Una suma de dos sistemas lineales',0,'Combinar sistemas lineales conserva la linealidad.']])],
['Predice sin simular','Cálculo ágil','Resuelve cuatro cálculos.','El tanque lineal tiene K = 8 m por m³/min y τ = 16 min.',calcular([
{t:'La entrada sube 0.05 m³/min',vista:'<p>Trabaja con desviaciones respecto a 4 m.</p>',pide:'¿Cuántos metros sube al final?',r:.4,tol:.005,pista:'Cambio final = K por el cambio de entrada.',e:'8 × 0.05 = 0.4 m.'},
{t:'¿Y a los 16 minutos?',vista:'<p>El mismo cambio de 0.05 m³/min. En una constante de tiempo se recorre 63.2%.</p>',pide:'Metros que subió, con dos decimales',r:.25,tol:.006,pista:'Multiplica el cambio final por 0.632.',e:'0.4 × 0.632 = 0.25 m.'},
{t:'Dos cambios a la vez',vista:'<p>Con +0.1 el nivel sube 0.8 m. Con −0.03 baja 0.24 m. Llegan los dos juntos.</p>',pide:'Cambio final en metros',r:.56,tol:.005,pista:'Superposición: suma las dos respuestas.',e:'0.8 − 0.24 = 0.56 m.'},
{t:'Un circuito',vista:'<p>R = 10 kΩ y C = 47 μF.</p>',pide:'Constante de tiempo en segundos',r:.47,tol:.005,pista:'τ = R × C. Son 10 000 ohms y 0.000047 farads.',e:'10 000 × 0.000047 = 0.47 s.'}])],
['Persigue la medición','Ojo de calibrador','Ajusta tres modelos a sus datos.','Mueve los parámetros hasta que la curva pase por los puntos. Meta: diferencia menor de 2%.',labo([
{t:'El tanque de Río Claro',guia:'La entrada subió 0.1 m³/min.',c:[['K','Ganancia K',2,12,.5,4],['T','Constante de tiempo τ',4,40,1,30,'min']],ver(v){const r=CMP(t=>.1*S1(v.K,v.T)(t),t=>.1*S1(8,16)(t),80,[0,1.2],'Cambio de nivel (m)','minutos');return{html:r.html,filas:FI(r.er)}},sol:{K:8,T:16},pista:'Ajusta primero K con el valor final: 0.8 entre 0.1. Después mueve τ.',e:'K = 8 y τ = 16 min. K dice cuánto y τ dice cuándo.'},
{t:'Un termómetro en agua caliente',guia:'La entrada es un cambio de 60 °C.',c:[['K','Ganancia K',.5,1.5,.05,.7],['T','Constante de tiempo τ',2,30,1,20,'s']],ver(v){const r=CMP(t=>60*S1(v.K,v.T)(t),t=>60*S1(1,7)(t),40,[0,80],'Cambio de temperatura (°C)','segundos');return{html:r.html,filas:FI(r.er)}},sol:{K:1,T:7},pista:'Un buen termómetro termina marcando lo mismo que el agua.',e:'K = 1: no inventa grados. τ = 7 s: hay que esperar unos 28 s para leerlo bien.'},
{t:'La suspensión de una bicicleta',guia:'Segundo orden: la respuesta oscila. La salida está normalizada a 1.',c:[['z','Amortiguamiento ζ',.05,1,.05,.8],['w','Frecuencia natural ωₙ',1,10,.5,3,'rad/s']],ver(v){const r=CMP(S2(v.z,v.w),S2(.3,5),5,[0,1.6],'Compresión','segundos');return{html:r.html,filas:FI(r.er)}},sol:{z:.3,w:5},pista:'ζ controla qué tanto rebasa; ωₙ, qué tan rápido va y viene.',e:'ζ = 0.3 y ωₙ = 5 rad/s. Hay dos almacenes de energía: masa y resorte.'}])],
['Preguntas de cierre','Experto lineal','Responde seis preguntas.','Lee cada caso con calma.',cuestionario([
['Entrada A da 3 y entrada B da 5. Si el sistema es lineal, ¿qué da A + B?','8','15','4','No se puede saber','Es la aditividad.'],
['Un sistema de primer orden tiene τ = 5 min. ¿Cuándo está prácticamente asentado?','A los 20 min','A los 5 min','A los 2.5 min','Nunca se acerca','En 4τ se recorre 98%.'],
['La constante de tiempo de un tanque se duplica. ¿Qué cambia?','La rapidez de la respuesta','El valor final','La linealidad','El número de almacenes','τ dice cuándo; K dice cuánto.'],
['¿Qué valor de ζ produce una oscilación muy marcada?','0.1','1','2','5','Entre menor es ζ, más oscila.'],
['¿Qué significa la I de LTI?','El sistema no cambia con el tiempo','La entrada es infinita','La salida es inversa','El sistema es inestable','Si se repite el experimento mañana, responde igual.'],
['Un modelo tiene un tanque que alimenta a otro. ¿De qué orden es?','Segundo','Primero','Cero','Tercero','Hay dos almacenes independientes.']])]
] });
})(SIM);
