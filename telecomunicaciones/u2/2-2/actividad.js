/* Actividad 2.2 · Detective de frecuencias */
(({ actividad, clasificar, cuestionario, simular, laboratorio, tabla, svg, txt, lin, rec, cur, num, tonos, espectroTecla, teclado, tablaTonos, R, K }) => {
const W = 2 * Math.PI, arm = [1, 3, 5, 7, 9], ids = arm.map(k => 'h' + k);
const suma = v => u => arm.reduce((a, k) => a + v['h' + k] / 100 * Math.sin(W * 2 * k * u), 0);
const mezcla = (ideal) => v => svg(480, 270, cur(ideal, 10, 80, 460, 48, '#b5b6ba', 4, '', 700) + cur(suma(v), 10, 80, 460, 48, R, 3, '', 700) + lin('M40 240H450', K) + arm.map((k, i) => rec(65 + i * 85, 240 - v['h' + k] * .62, 30, v['h' + k] * .62, R) + txt(80 + i * 85, 260, k + 'f', { z: 14 })).join('')) + tabla([['Error respecto del modelo', num(err(ideal, v), 0) + '%']]);
const err = (ideal, v) => { let e = 0; const s = suma(v); for (let i = 0; i < 700; i++) e += (ideal(i / 700) - s(i / 700)) ** 2; return Math.sqrt(e / 700) * 100; };
const cuad = u => (u * 2) % 1 < .5 ? 1 : -1, tri = u => { const x = (u * 2) % 1; return x < .25 ? 4 * x : x < .75 ? 2 - 4 * x : 4 * x - 4; };
const son = v => ({ f: t => suma(v)(t * 110), seg: 1 });
const mandos = arm.map(k => ['h' + k, k == 1 ? 'Fundamental, f' : 'Armónico ' + k + 'f', 0, 130, 1, 0, '%']);
const tecla = (t, e) => ({ t: '¿Qué tecla se pulsó?', nota: 'Observa los dos picos y búscalos en la tabla de tonos.', previo: espectroTecla(t) + tablaTonos, e, sol: { f: String(tonos(t)[0]), c: String(tonos(t)[1]) }, g: [['f', 'Tono del renglón', [697, 770, 852, 941].map(x => [String(x), x + ' Hz'])], ['c', 'Tono de la columna', [1209, 1336, 1477].map(x => [String(x), x + ' Hz'])]], ver: s => { const i = [697, 770, 852, 941].indexOf(+s.f) * 3 + [1209, 1336, 1477].indexOf(+s.c), k = '123456789*0#'[i]; return { filas: [['Tecla que resulta', k], ['¿Coincide con el espectro?', k == t ? 'Sí' : 'No', k == t, 'Compara los picos con la tabla.']] }; } });
actividad({ id: "2.2", unidad: "Unidad II. Teoría de señales y sistemas", tema: "Transformada de Fourier", titulo: "Detective de frecuencias",
  intro: "Mira por dentro de las señales: construye una onda sumando tonos y descubre qué tecla pulsó alguien.",
  logro: "Relacionas forma y espectro, y descifras tonos de teclado.",
  niveles: [
['Construye una onda','Escultora de ondas','Suma armónicos hasta acercarte a dos modelos.','Cada mando agrega un tono. La onda gris es el modelo; la roja, tu suma. Las barras son el espectro.',laboratorio([
{t:'Acércate a la onda cuadrada: error de 25% o menos.',guia:'La fundamental mide 127% de la altura de la cuadrada. Cada armónico es menor que el anterior.',c:mandos,ver:mezcla(cuad),son,meta:v=>err(cuad,v)<=25.4||'El error aún es alto. Revisa la proporción de cada armónico.',sol:{h1:127,h3:42,h5:25,h7:18,h9:14},pista:'Divide 127 entre 3, 5, 7 y 9.',e:'127, 42, 25, 18 y 14%: la regla es 4 ÷ (π k). Con más armónicos, el salto sería más vertical.'},
{t:'Repite con solo tres tonos: error de 33% o menos y los armónicos 7 y 9 en cero.',guia:'Así queda la cuadrada en un canal angosto.',c:mandos,ver:mezcla(cuad),son,meta:v=>v.h7||v.h9?'Deja 7f y 9f en cero.':err(cuad,v)<=33||'El error aún es alto.',sol:{h1:127,h3:42,h5:25,h7:0,h9:0},pista:'Usa los mismos valores de la vez anterior.',e:'Quitar los tonos altos redondea las esquinas. Por eso los cambios rápidos necesitan más ancho de banda.'}])],
['Lee el espectro','Lectora de espectros','Reconoce ocho señales por su espectro.','Lo breve en el tiempo se ensancha en la frecuencia.',clasificar(['Una sola línea|Un tono puro','Varias líneas|Tonos separados','Continuo y ancho|Muchas frecuencias juntas'],[
['Un silbido sostenido y puro.',0,'Casi toda su energía está en una frecuencia.'],['Una onda cuadrada periódica.',1,'Tiene líneas en 1, 3, 5, 7… veces la fundamental.'],['Una palmada.',2,'Es muy breve: su espectro es ancho.'],['La portadora de una radio en silencio.',0,'Sin mensaje, solo queda un tono.'],['Un zumbido eléctrico con picos en 60, 120 y 180 Hz.',1,'La red y sus armónicos.'],['El soplido de una radio sin estación.',2,'Es parecido al ruido blanco.'],['Una tecla de teléfono.',1,'Dos tonos a la vez.'],['Un rayo captado por la radio AM.',2,'El impulso contiene muchas frecuencias.']])],
['Descifra el teclado','Detective de frecuencias','Identifica tres teclas por sus tonos.','Cada tecla suma un tono de su renglón y uno de su columna. Usa esta tabla también con el audio misterioso del libro.',simular([
tecla('7','852 Hz es el tercer renglón y 1 209 Hz, la primera columna: 7.'),tecla('3','697 y 1 477 Hz: primer renglón, tercera columna.'),tecla('0','941 y 1 336 Hz: último renglón, segunda columna.')])],
['Reto final','Discípulo de Fourier','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Una onda cuadrada de 1 kHz tiene líneas en:','1, 3, 5 y 7 kHz','1, 2, 3 y 4 kHz','Solo 1 kHz','Todas las frecuencias','Solo aparecen armónicos impares.'],
['Para distinguir tonos muy cercanos conviene:','Observar más tiempo','Subir el volumen','Muestrear más rápido','Usar menos muestras','Δf es igual a 1 entre la duración.'],
['Analizas 2 000 muestras tomadas a 8 000 por segundo. La resolución es de:','4 Hz','8 Hz','0.25 Hz','2 000 Hz','8 000 ÷ 2 000 = 4.'],
['Un pulso más corto ocupa:','Más ancho de banda','Menos ancho de banda','El mismo ancho','Ninguna frecuencia','Tiempo y frecuencia se compensan.'],
['En una grabación aparecen picos en 60, 120 y 180 Hz. El origen probable es:','La instalación eléctrica','El micrófono apagado','Una estación de FM','El eco del salón','La red mexicana trabaja a 60 Hz.'],
['La FFT es valiosa porque:','Calcula el espectro con muchas menos operaciones','Elimina el ruido por sí sola','Convierte lo digital en analógico','Aumenta la frecuencia de muestreo','Pasa de N² a N log₂ N operaciones.']])]
] });
})(TEL);
