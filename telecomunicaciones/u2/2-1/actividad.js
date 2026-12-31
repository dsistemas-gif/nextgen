/* Actividad 2.1 · Osciloscopio de bolsillo */
(({ actividad, cuestionario, calcular, laboratorio, tabla, svg, lin, rec, cur, num, tonos, R, K, L }) => {
const W = 2 * Math.PI, on = (a, f, p) => u => a / 6 * Math.sin(W * f * u + p * Math.PI / 180);
const reja = (c, w = 480) => svg(w, 240, rec(10, 10, 460, 220, '#fff', L) + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => lin(`M${10 + i * 46} 10V230`, L, 1)).join('') + [1, 2, 3, 4, 5].map(i => lin(`M10 ${10 + i * 36.7}H470`, i == 3 ? '#77797f' : L, 1)).join('') + c);
const c3 = [['a', 'Amplitud', 1, 6, .5, 2, 'V'], ['f', 'Frecuencia', 1, 8, 1, 1, 'kHz'], ['p', 'Fase', 0, 345, 15, 0, '°']];
const iguala = (A, f, p) => v => reja(cur(on(A, f, p), 10, 120, 460, 110, '#b5b6ba', 6) + cur(on(v.a, v.f, v.p), 10, 120, 460, 110, R, 3)) + '<p class="nota">Pantalla de 1 ms: cada cuadro horizontal vale 0.1 ms y cada cuadro vertical, 2 V.</p>';
const metaI = (A, f, p) => v => v.f != f ? 'Cuenta cuántos ciclos completos caben en la pantalla.' : v.a != A ? 'La altura no coincide.' : v.p == p || 'La onda está desplazada. Ajusta la fase.';
const sonI = v => ({ f: t => v.a / 6 * Math.sin(W * v.f * 200 * t), seg: .8 });
const zum = v => reja(cur(on(3, 3, 40), 10, 65, 460, 90, '#77797f', 3) + cur(on(v.a, 3, v.p), 10, 130, 460, 90, K, 3) + cur(u => on(3, 3, 40)(u) + on(v.a, 3, v.p)(u), 10, 195, 460, 60, R, 4)) + '<p class="nota">Gris: zumbido. Negro: tu onda. Rojo: la suma.</p>' + tabla([['Amplitud de la suma', num(suma(v), 2) + ' V', suma(v) < .05]]);
const suma = v => Math.hypot(3 * Math.cos(40 * W / 360) + v.a * Math.cos(v.p * W / 360), 3 * Math.sin(40 * W / 360) + v.a * Math.sin(v.p * W / 360));
actividad({ id: "2.1", unidad: "Unidad II. Teoría de señales y sistemas", tema: "Tipos de señales y su representación", titulo: "Osciloscopio de bolsillo",
  intro: "Usa un osciloscopio en tu pantalla: iguala ondas, lee periodos y apaga un zumbido con otra onda.",
  logro: "Lees amplitud, frecuencia y fase, y sabes cuándo dos ondas se cancelan.",
  niveles: [
['Iguala la onda','Pulso firme','Reproduce tres ondas.','La onda gris es el modelo. Mueve los mandos hasta que la roja la cubra. Empieza por la frecuencia.',laboratorio([
{t:'Copia una onda que empieza en cero y sube.',guia:'Cuenta los ciclos que caben en la pantalla.',c:c3,ver:iguala(4,3,0),son:sonI,meta:metaI(4,3,0),sol:{a:4,f:3,p:0},pista:'Hay tres ciclos en 1 ms.',e:'4 V, 3 kHz y fase de 0°.'},
{t:'Ahora la onda empieza en su punto más alto.',guia:'La fase indica en qué parte del ciclo arranca.',c:c3,ver:iguala(5,2,90),son:sonI,meta:metaI(5,2,90),sol:{a:5,f:2,p:90},pista:'De cero al máximo hay un cuarto de vuelta.',e:'5 V, 2 kHz y 90°. Un seno adelantado 90° es un coseno.'},
{t:'Esta empieza en cero, pero baja.',guia:'Compara con la primera.',c:c3,ver:iguala(3,5,180),son:sonI,meta:metaI(3,5,180),sol:{a:3,f:5,p:180},pista:'Es media vuelta de diferencia.',e:'3 V, 5 kHz y 180°: la onda invertida.'}])],
['Apaga el zumbido','Cazador de ruido','Cancela una onda con otra.','Dos ondas iguales con media vuelta de diferencia se cancelan.',laboratorio([
{t:'Un zumbido de 3 V tiene fase de 40°. Lleva la suma a cero.',guia:'Tu onda tiene la misma frecuencia. Ajusta amplitud y fase.',c:[['a','Amplitud de tu onda',0,6,.5,1,'V'],['p','Fase de tu onda',0,355,5,40,'°']],ver:zum,meta:v=>suma(v)<.05||(v.a!=3?'La amplitud debe ser igual a la del zumbido.':'La fase no es la opuesta.'),sol:{a:3,p:220},pista:'Suma 180° a la fase del zumbido.',e:'40 + 180 = 220°. Así trabajan los audífonos con cancelación.'},
{t:'Error de instalación: refuerza el zumbido hasta 6 V.',guia:'Observa qué pasa cuando las ondas coinciden.',c:[['a','Amplitud de tu onda',0,6,.5,1,'V'],['p','Fase de tu onda',0,355,5,220,'°']],ver:zum,meta:v=>v.a!=3?'Usa una amplitud igual a la del zumbido.':suma(v)>5.99||'Todavía no llegan juntas.',sol:{a:3,p:40},pista:'Usa la misma fase.',e:'Al coincidir se suman: 6 V. El doble de amplitud es cuatro veces la potencia.'}])],
['Lee la pantalla','Lectora de ondas','Resuelve cinco lecturas.','T = 1 ÷ f. Un ciclo completo son 360°.',calcular([
['Periodo','Un ciclo ocupa 5 cuadros de 0.2 ms.','¿Cuál es el periodo en ms?',1,'Multiplica cuadros por tiempo.','5 × 0.2 = 1 ms.'],
['Frecuencia','El periodo es de 4 ms.','¿Cuál es la frecuencia en Hz?',250,'1 ÷ 0.004.','1 ÷ 0.004 s = 250 Hz.'],
['De pico a pico','Una onda mide 14 V de pico a pico.','¿Cuál es su amplitud en V?',7,'La amplitud va del centro al pico.','14 ÷ 2 = 7 V.'],
['Potencia','La amplitud es de 6 V sobre 1 ohm.','¿Cuántos watts de potencia media hay?',18,'A² ÷ 2.','36 ÷ 2 = 18 W.'],
['Desfase','Dos ondas de periodo 8 ms están separadas 1 ms.','¿Cuántos grados de desfase hay?',45,'¿Qué parte del ciclo es 1 de 8?','1 ÷ 8 × 360 = 45°.']])],
['Reto final','Maestro del osciloscopio','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Si el periodo se reduce a la mitad, la frecuencia:','Se duplica','Se reduce a la mitad','No cambia','Se vuelve cero','Son inversas.'],
['Dos ondas iguales se cancelan cuando su desfase es de:','180°','0°','90°','360°','Una sube mientras la otra baja.'],
['¿Qué instrumento muestra de qué tonos está hecha una señal?','El analizador de espectro','El osciloscopio','El multímetro','El cronómetro','El osciloscopio muestra el tiempo.'],
['El ruido térmico es una señal:','Aleatoria','Determinista','Periódica','Constante','No se puede predecir su valor exacto.'],
['Al duplicar la amplitud, la potencia:','Se multiplica por cuatro','Se duplica','No cambia','Se multiplica por ocho','Depende del cuadrado de la amplitud.'],
['Dos bocinas iguales suenan sin graves en el centro. Lo más probable es que:','Una tenga los cables invertidos','El amplificador sea pequeño','La música sea digital','Haya demasiado público','Sus conos se mueven en sentidos contrarios y se cancelan.']])]
] });
})(TEL);
