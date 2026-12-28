(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Sistemas de memoria', tema: 'Memoria RAM y ROM', titulo: 'Fila y columna',
  intro: 'Unas memorias olvidan en milésimas de segundo y otras recuerdan por años. Elige la adecuada para cada trabajo.',
  logro: 'Diferencias los tipos de memoria e interpretas los datos de un módulo.',
  niveles: [
    ['¿Qué memoria es?', 'Memoria de elefante', 'Clasifica nueve pistas.', 'Asocia cada pista con un tipo de memoria.', clasificar(['SRAM|Seis transistores por bit', 'DRAM|Transistor y capacitor', 'Flash|Conserva sin energía'], [
      ['Necesita refresco', 1, 'Sus capacitores se descargan.'], ['Forma la caché', 0, 'Es la más rápida.'], ['Guarda el firmware UEFI', 2, 'Debe conservarse apagado el equipo.'], ['Módulos DDR5', 1, 'Son la memoria principal.'], ['Es la base de un SSD', 2, 'Usa celdas NAND.'],
      ['Se lee abriendo una fila completa', 1, 'La fila pasa a un búfer.'], ['Es la que ocupa más área por bit', 0, 'Usa seis transistores.'], ['Se borra por bloques', 2, 'Y cada celda admite un número limitado de borrados.'], ['Guarda la configuración de una cámara apagada', 2, 'No depende de la energía.']])],
    ['Elige los módulos', 'Buen canal', 'Configura tres equipos.', 'Cada canal mueve 8 bytes por transferencia. Mira capacidad, ancho de banda y costo.', (() => {
      const K = { a: ['1 × 8 GB', 8, 1, 900], b: ['2 × 8 GB', 16, 2, 1760], c: ['1 × 16 GB', 16, 1, 1700], d: ['2 × 16 GB', 32, 2, 3400] }, V = { 4: ['DDR4-3200', 3200], 5: ['DDR5-5600', 5600] };
      const caso = (t, nota, ran, cap, bw, max, sol, e) => ({ t, nota, e, sol, g: [['v', 'Generación', [['4', 'DDR4-3200', ''], ['5', 'DDR5-5600', '']]], ['k', 'Módulos', Object.entries(K).map(([k, [n, , , p]]) => [k, n, p.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos'])]], ver: ({ v, k }) => { const [, c, ch, p] = K[k], b = V[v][1] * 8 * ch / 1000; return { filas: [['Entra en la ranura', v === ran ? 'Sí' : 'No', v === ran, 'La ranura es DDR' + ran + ' y ese módulo no entra.'], ['Capacidad', c + ' GB', c >= cap, 'Se necesitan al menos ' + cap + ' GB.'], ['Ancho de banda', b.toFixed(1) + ' GB/s', b >= bw, 'Los gráficos necesitan al menos ' + bw + ' GB/s. Usa dos canales.'], ['Costo', p.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', p <= max, 'Se pasa del presupuesto.']] }; } });
      return simular([
        caso('Ciber con gráficos integrados', 'Tarjeta DDR5 de dos canales. Pide 16 GB, 80 GB/s y hasta 2 000 pesos por equipo.', '5', 16, 80, 2000, { v: '5', k: 'b' }, 'Dos módulos trabajan en paralelo: 89.6 GB/s.'),
        caso('Oficina con equipo de 2020', 'Tarjeta DDR4. Pide 8 GB, 20 GB/s y hasta 1 000 pesos.', '4', 8, 20, 1000, { v: '4', k: 'a' }, 'Un módulo da 25.6 GB/s, suficiente para oficina.'),
        caso('Máquinas virtuales', 'Tarjeta DDR5. Pide 32 GB, 80 GB/s y hasta 3 500 pesos.', '5', 32, 80, 3500, { v: '5', k: 'd' }, 'Cada máquina virtual necesita su propia memoria.')]); })()],
    ['Reto final', 'Arranque seguro', 'Seis preguntas del subtema.', 'Recuerda la cuadrícula de celdas.', cuestionario([
      ['Al encender, ¿de dónde sale la primera instrucción?', 'De la memoria flash con el firmware', 'De la RAM', 'Del monitor', 'De internet', 'La RAM está vacía en ese momento.'],
      ['¿Cuántos GB/s entrega un módulo de 6 000 MT/s y 8 bytes?', '48', '6', '750', '4.8', '6 000 millones × 8 = 48 GB/s.'],
      ['¿Qué ventaja tiene la memoria ECC?', 'Detecta y corrige errores de un bit', 'Es de color', 'No usa energía', 'Duplica la CPU', 'Por eso se usa en servidores.'],
      ['¿Qué pasa con una fila de DRAM después de leerla?', 'Se vuelve a escribir', 'Se borra para siempre', 'Se envía al disco', 'Se congela', 'La lectura descarga los capacitores.'],
      ['¿Por qué leer otra columna de la misma fila es más rápido?', 'La fila ya está abierta en el búfer', 'Es más corta', 'No usa dirección', 'Está en el disco', 'Se ahorra el paso de abrirla.'],
      ['¿Se puede instalar un módulo DDR4 en una ranura DDR5?', 'No, el conector es distinto', 'Sí, siempre', 'Sí, si es de 8 GB', 'Solo en laptops', 'Cada generación tiene su propia ranura.']])]] });
})();
