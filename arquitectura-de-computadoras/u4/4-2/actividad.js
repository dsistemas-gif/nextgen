(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Sistemas de entrada y salida', tema: 'USB, PCI y SATA', titulo: 'Conector correcto',
  intro: 'Que el cable entre no significa que sea el adecuado. Encuentra el eslabón más lento de cada conexión.',
  logro: 'Eliges la interfaz adecuada y localizas el cuello de botella.',
  niveles: [
    ['Cada uno en su puerto', 'Manos de técnico', 'Clasifica nueve pistas.', 'Asocia cada pista con una interfaz.', clasificar(['USB|Dispositivos externos', 'PCI Express|Enlaces por líneas', 'SATA|Discos internos'], [
      ['Tarjeta gráfica de 16 líneas', 1, 'Ocupa una ranura x16.'], ['Disco duro interno de escritorio', 2, 'SATA alcanza para su velocidad.'], ['Teclado con cable', 0, 'Es un dispositivo externo.'], ['SSD NVMe', 1, 'Suele usar cuatro líneas.'], ['Su límite útil ronda los 560 MB/s', 2, 'Son 6 Gb/s menos la codificación.'],
      ['También entrega energía al teléfono', 0, 'Lleva datos y carga.'], ['Reemplazó a un bus paralelo de los años noventa', 1, 'Tomó el lugar de PCI.'], ['Puede usar un conector tipo C', 0, 'La forma no indica la velocidad.'], ['Cada generación duplica la velocidad por línea', 1, 'La versión 7.0 se publicó en 2025.']])],
    ['Caza el cuello de botella', 'Vía libre', 'Resuelve tres conexiones.', 'La conexión va al ritmo de su parte más lenta. Los precios son de ejemplo.', (() => {
      const V = { a: ['USB 2.0', 40, 60], b: ['USB de 5 Gb/s', 450, 130], c: ['USB de 20 Gb/s', 1800, 380] };
      const caso = (t, nota, disp, vel, gb, meta, max, sol, e) => ({ t, nota, e, sol, g: [['k', 'Cable', Object.entries(V).map(([k, x]) => [k, x[0], x[2] + ' pesos'])], ['p', 'Puerto', Object.entries(V).map(([k, x]) => [k, x[0], x[1].toLocaleString('es-MX').replace(/,/g, ' ') + ' MB/s'])]], ver: ({ k, p }) => { const c = V[k][1], u = V[p][1], r = Math.min(vel, c, u), s = gb * 1000 / r, q = r === vel ? disp : c <= u ? 'El cable' : 'El puerto'; return { html: barra(disp, vel, 2000, vel + ' MB/s', false) + barra('Cable', c, 2000, c + ' MB/s', c === r && c < vel) + barra('Puerto', u, 2000, u + ' MB/s', u === r && u < vel), filas: [['Lo más lento', q], ['Copiar ' + gb + ' GB', s < 60 ? s.toFixed(0) + ' s' : (s / 60).toFixed(1) + ' min', s <= meta, q + ' limita la copia. La meta es ' + (meta < 60 ? meta + ' segundos.' : meta / 60 + ' minutos.')], ['Costo del cable', V[k][2] + ' pesos', V[k][2] <= max, 'Pagas por una velocidad que no se usará.']] }; } });
      return simular([
        caso('SSD externo de un fotógrafo', 'Lee a 2 000 MB/s. Debe copiar 20 GB en 15 segundos o menos.', 'El SSD', 2000, 20, 15, 400, { k: 'c', p: 'c' }, 'Cable y puerto deben ser rápidos los dos.'),
        caso('Disco duro de respaldo', 'Lee a 200 MB/s. Debe copiar 20 GB en 2 minutos y el cable no debe pasar de 150 pesos.', 'El disco', 200, 20, 120, 150, { k: 'b', p: 'b' }, 'El disco pone el límite. Un cable más caro no lo acelera.'),
        caso('Memoria de 100 MB/s', 'Debe copiar 3 GB en 40 segundos y el cable no debe pasar de 150 pesos.', 'La memoria', 100, 3, 40, 150, { k: 'b', p: 'b' }, 'USB 2.0 tardaría 75 segundos.')]); })()],
    ['Reto final', 'Sin cuellos', 'Seis preguntas del subtema.', 'Recuerda: 8 bits son un byte.', cuestionario([
      ['¿Cuántos MB/s teóricos son 5 Gb/s?', '625', '5 000', '500', '40', '5 000 ÷ 8 = 625. La codificación reduce el valor útil.'],
      ['¿Qué indica USB-C?', 'La forma del conector', 'La velocidad', 'La marca', 'La cantidad de memoria', 'Por esa forma pueden pasar desde 480 Mb/s hasta 80 Gb/s.'],
      ['Un SSD externo copia a 40 MB/s. ¿Qué revisas primero?', 'El cable y el puerto', 'La pantalla', 'La marca de la CPU', 'El color del disco', 'Esa velocidad es típica de USB 2.0.'],
      ['¿Cuántas líneas suele usar un SSD NVMe?', '4', '1', '16', '40', 'Se escribe x4.'],
      ['Un SSD de 7 000 MB/s va en una ranura limitada a 985. ¿A cuánto leerá?', 'A menos de 985 MB/s', 'A 7 000 MB/s', 'A 7 985 MB/s', 'No funcionará nunca', 'La ranura pone el límite.'],
      ['¿Para qué sirven algunos bits adicionales en una transmisión?', 'Para sincronizar y detectar errores', 'Para gastar energía', 'Para cambiar el color', 'Para cargar la batería', 'Es la codificación.']])]] });
})();
