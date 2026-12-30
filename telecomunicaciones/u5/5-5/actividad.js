/* Actividad 5.5 · Báscula de archivos */
(({ actividad, clasificar, cuestionario, calcular, laboratorio, tabla, barra, svg, azar, num, R, K, P }) => {
const q = v => { const px = { 480: .41, 720: .92, 1080: 2.07 }[v.r]; const nec = px * v.f / 30 * (v.m ? 2.6 : 1.0); return Math.max(5, Math.min(100, Math.round(100 * (1 - Math.exp(-2.2 * v.b / nec))))); };
const nit = r => ({ 480: 'Texto borroso', 720: 'Texto legible', 1080: 'Texto muy nítido' })[r], RR = i => [480, 720, 1080][i];
const vid = v => { const r = RR(v.ri), z = q({ ...v, r }), tot = v.b * v.al, mb = v.b * v.min * 60 / 8, raw = r * Math.round(r * 16 / 9) * 24 * v.f / 1e6, Q = Math.max(2, Math.round((100 - z) / 9)); let c = ''; const r0 = azar(4); for (let i = 0; i < 46; i++) for (let j = 0; j < 12; j++) { const l = (i > 4 && i < 26 && j % 3 == 1 && i % 7) || (i > 30 && i < 42 && j > 2 && j < 10); const n = r0() < (100 - z) / 160; c += `<rect x="${10 + i * 10}" y="${10 + j * 10}" width="10.4" height="10.4" fill="${n ? '#b5b6ba' : l ? (i > 28 ? R : K) : '#f4f4f5'}"/>`; } return svg(480, 140, c) + barra('Calidad estimada', z, 100, z + '%', z < 80) + tabla([['Resolución', nit(r)], ['Razón de compresión', num(raw / v.b, 0) + ' a 1'], ['Tamaño de ' + v.min + ' minutos', num(mb, 0) + ' MB'], ['Para ' + v.al + ' personas a la vez', num(tot, 0) + ' Mb/s', v.lim ? tot <= v.lim : undefined]]) + '<p class="nota">La calidad es un modelo simplificado para comparar opciones.</p>'; };
const cc = (ri, f, b) => [['ri', 'Resolución', 0, 2, 1, ri, '', i => RR(i) + ' líneas'], ['f', 'Cuadros por segundo', 5, 60, 5, f, ''], ['b', 'Tasa de bits', .25, 10, .25, b, 'Mb/s']];
actividad({ id: "5.5", unidad: "Unidad V. Codificación y teoría de la información", tema: "Compresión de datos (audio, video, texto)", titulo: "Báscula de archivos",
  intro: "Decide qué se puede perder y qué no, equilibra calidad y tamaño, y consigue que la clase llegue a todos.",
  logro: "Distingues compresión con y sin pérdida, calculas tamaños y eliges formatos.",
  niveles: [
['¿Qué se puede perder?','Pesador de archivos','Decide ocho casos.','Con pérdida: lo eliminado no regresa. Sin pérdida: se recupera cada bit.',clasificar(['Sin pérdida|Cada bit importa','Con pérdida|Basta que se perciba bien'],[
['La contabilidad del año.',0,'Un número distinto es un error grave.'],['Una llamada de voz.',1,'Opus elimina lo que no se nota.'],['El maestro de una entrevista histórica.',0,'Se guarda en FLAC para poder editarlo.'],['Una fotografía para redes sociales.',1,'JPEG o AVIF reducen mucho.'],['El código de un programa.',0,'Una letra cambiada lo rompe.'],['Una película por internet.',1,'Sin pérdida no cabría en ningún enlace doméstico.'],['La captura de pantalla de un manual.',0,'PNG conserva el texto nítido.'],['Un pódcast que se escucha en el camión.',1,'La voz se comprime bien.']])],
['Salva la clase','Productora de video','Ajusta dos transmisiones.','Busca al menos 80% de calidad sin saturar el enlace.',laboratorio([
{t:'Clase con pantalla casi fija para 30 alumnos. El enlace reserva 45 Mb/s y el texto debe ser muy nítido.',guia:'Una pantalla fija no necesita muchos cuadros por segundo.',c:cc(2,30,5),b:{al:30,lim:45,min:50,m:0},ver:vid,meta:v=>v.b*30>45?'El enlace se satura.':v.ri<2?'El texto pierde nitidez.':q({...v,r:RR(v.ri)})>=80||'La calidad no llega a 80%.',sol:{ri:2,f:15,b:1.5},pista:'45 ÷ 30 alumnos da la tasa máxima. Después baja los cuadros.',e:'1080 líneas, 15 cuadros y 1.5 Mb/s: 563 MB por clase en lugar de 1 875.'},
{t:'Ahora es un partido de futbol para 10 personas, con 40 Mb/s. Necesita al menos 30 cuadros por segundo.',guia:'El movimiento cuesta bits.',c:cc(2,60,10),b:{al:10,lim:40,min:90,m:1},ver:vid,meta:v=>v.f<30?'Con pocos cuadros el balón salta.':v.b*10>40?'El enlace se satura.':v.ri<1?'La imagen es demasiado pequeña.':q({...v,r:RR(v.ri)})>=80||'La calidad no llega a 80%.',sol:{ri:1,f:30,b:4},pista:'¿Y si bajas un escalón la resolución?',e:'720 líneas a 30 cuadros y 4 Mb/s. Mejor una imagen menor y limpia que una grande llena de bloques.'}])],
['Pesa los archivos','Contador de megabytes','Resuelve cinco cálculos.','Tamaño = tasa × segundos ÷ 8.',calcular([
['Audio de una entrevista','Una hora a 32 kb/s.','¿Cuántos MB ocupa?',14.4,'3 600 segundos.','32 000 × 3 600 ÷ 8 = 14.4 millones de bytes.'],
['El maestro','Un audio sin comprimir de 1 152 kb/s pasa a FLAC, con razón 2:1.','¿Cuántos kb/s quedan?',576,'Divide entre 2.','1 152 ÷ 2 = 576.'],
['Razón','Un video de 1 200 Mb/s se comprime a 4 Mb/s.','¿Cuál es la razón de compresión?',300,'Divide.','1 200 ÷ 4 = 300 a 1.'],
['Imagen','Una foto de 4 000 × 3 000 puntos usa 24 bits por punto.','¿Cuántos MB ocupa sin comprimir?',36,'24 bits son 3 bytes.','12 millones × 3 = 36 MB.'],
['Personas','Un enlace tiene 60 Mb/s libres y cada video usa 2.5 Mb/s.','¿Cuántas personas pueden verlo a la vez?',24,'Divide.','60 ÷ 2.5 = 24.']])],
['Reto final','Maestro de la báscula','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Conviertes un MP3 a WAV. La calidad:','No mejora','Vuelve a ser la original','Se duplica','Se pierde por completo','Lo eliminado no regresa.'],
['El enmascaramiento permite eliminar:','Sonidos débiles cercanos a otro fuerte','Las voces graves','Todos los agudos','El silencio','El oído no los percibe.'],
['En video, un cuadro P guarda:','Solo diferencias y movimientos','La imagen completa','El audio','La clave','El cuadro completo es el I.'],
['Para una captura con texto conviene:','PNG','JPEG de baja calidad','MP3','H.264','JPEG ensucia los bordes de las letras.'],
['Comprimir un ZIP dentro de otro ZIP:','Casi no reduce nada','Lo reduce a la mitad cada vez','Lo cifra','Lo convierte en audio','Ya no quedan repeticiones que aprovechar.'],
['El archivo histórico debe guardar:','Un maestro sin pérdida y publicar una copia comprimida','Solo el MP3','Solo la transcripción','El video a la menor tasa','Con el maestro se puede volver a editar.']])]
] });
})(TEL);
