(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Administración de memoria y sistemas de archivos', tema: 'Entrada y salida', titulo: '¿Quién avisa?',
  intro: 'Asomarte a la puerta, esperar el timbre o dejarle el paquete al portero. Elige la mejor forma de atender a cada dispositivo.',
  logro: 'Eliges entre polling, interrupciones y DMA según el uso de CPU y la rapidez que hace falta.',
  niveles: [
    ['La técnica correcta', 'Portero digital', 'Atiende cuatro dispositivos.', 'Elige una técnica y observa cuánta CPU consume.', (() => {
      // costos: us de CPU por segundo de trabajo; sondeo ocupa toda la CPU, cada aviso cuesta 2 us, cada orden DMA 5 us por bloque
      const T = [['poll', 'Polling', 'La CPU pregunta sin parar'], ['int', 'Interrupciones', 'Un aviso por cada dato'], ['dma', 'DMA', 'Un aviso por cada bloque']];
      const caso = (t, nota, datos, bloques, lim, extra, sol, e) => ({ t, nota, e, sol: { x: sol }, g: [['x', 'Técnica', T]], ver: ({ x }) => { const c = x === 'poll' ? 100 : Math.min(100, (x === 'int' ? datos * 2 : bloques * 5) / 1e4), txt = c < .1 ? 'menos de 0.1%' : c.toFixed(1) + '%'; return { html: barra('CPU ocupada', Math.max(c, 1), 100, txt, c > lim), filas: [['Límite de CPU', lim + '%', c <= lim, x === 'poll' ? 'La CPU no hace otra cosa que preguntar.' : 'Son demasiados avisos por segundo.'], ...(extra ? [[extra[0], extra[1].includes(x) ? 'Sí' : 'No', extra[1].includes(x), extra[2]]] : [])] }; } });
      return simular([
        caso('Teclado', 'Llegan 10 teclas por segundo, en momentos imprevisibles. Límite: 1% de CPU.', 10, 10, 1, ['Avisa con cada tecla suelta', ['poll', 'int'], 'DMA espera a reunir un bloque. Una sola tecla debe atenderse ya.'], 'int', 'Son pocos eventos y nadie sabe cuándo llegarán.'),
        caso('Disco que entrega 500 MB por segundo', 'Son 500 millones de bytes por segundo, en 4 000 bloques. Límite: 5% de CPU.', 5e8, 4000, 5, null, 'dma', 'Un aviso por byte sería imposible. Con DMA la CPU ordena y recibe el aviso final.'),
        caso('Sensor de un juguete con un procesador dedicado', 'El procesador solo hace esto, no tiene circuito de interrupciones ni DMA y puede ocuparse al 100%.', 1000, 1000, 100, ['Funciona con ese hardware', ['poll'], 'El equipo no tiene ese circuito.'], 'poll', 'Si no hay otra tarea, preguntar sin parar no estorba a nadie.'),
        caso('Tarjeta de video que copia imágenes', 'Mueve 60 imágenes de 8 MB por segundo. Límite: 2% de CPU.', 4.8e8, 60, 2, null, 'dma', 'Son bloques grandes: el caso ideal para DMA.')]); })()],
    ['Detrás del aviso', 'Técnico de guardia', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['Pulsas una tecla', 'La CPU ejecuta otro programa', 'El programa sigue donde estaba', 'Antes de atender hay que guardar lo que se hacía.', [['El teclado envía la interrupción', 'Pide atención.'], ['La CPU guarda el estado del programa', 'Para poder regresar.'], ['Se ejecuta la rutina de servicio', 'Lee la tecla y la deja en un búfer. Debe ser breve.'], ['La CPU recupera el estado guardado', 'Como si nada hubiera pasado.']]],
      ['Leer un bloque del disco con DMA', 'Un proceso pide datos', 'El proceso continúa con sus datos', 'La CPU solo participa al principio y al final.', [['El driver indica destino y cantidad', 'Es la orden inicial.'], ['El proceso se bloquea y otro usa la CPU', 'No se desperdicia la espera.'], ['El dispositivo copia los datos a la memoria', 'Sin pasar por la CPU.'], ['El dispositivo envía una sola interrupción', 'Avisa que terminó.'], ['El proceso vuelve a la fila de listos', 'Cuando reciba la CPU encontrará sus datos.']]]])],
    ['Reto final', 'Sin esperas', 'Seis preguntas del subtema.', 'Piensa en qué se ocupa la CPU.', cuestionario([
      ['¿Qué es un driver?', 'El programa que sabe manejar un dispositivo', 'Una persona que conduce', 'El cable del disco', 'Un tipo de memoria', 'Traduce las operaciones del núcleo a ese dispositivo.'],
      ['En top, wa marca 60% y la CPU está casi libre. ¿Qué falta?', 'Velocidad en el almacenamiento', 'Más procesadores', 'Más usuarios', 'Un monitor', 'La CPU está esperando al disco.'],
      ['¿Qué dispositivo es de bloque?', 'Un SSD', 'Un teclado', 'Un ratón', 'Un micrófono', 'Se lee por bloques y en cualquier orden.'],
      ['¿Por qué la rutina de interrupción debe ser corta?', 'Porque retrasa a los demás mientras se ejecuta', 'Porque gasta tinta', 'Porque borra archivos', 'Porque usa la red', 'Hace lo mínimo y deja el resto para después.'],
      ['El punto de venta se congela al imprimir y la CPU llega al 100%. ¿Qué técnica usa?', 'Polling', 'DMA', 'Interrupciones', 'Spooling', 'Una cola de impresión evitaría la espera.'],
      ['¿Qué combina una tarjeta de red moderna?', 'DMA para copiar e interrupciones para avisar', 'Solo polling', 'Tarjetas perforadas', 'Segmentación', 'Con mucho tráfico, Linux agrupa además los avisos.']])]] });
})();
