(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.5', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'GPU, FPGA y otros', titulo: 'El chip adecuado',
  intro: 'Navaja suiza o herramienta a la medida. Elige el chip correcto sin gastar de más ni quedarte corto.',
  logro: 'Relacionas tareas con aceleradores y justificas cuándo conviene cada uno.',
  niveles: [
    ['¿Qué chip es?', 'Cazatalentos de silicio', 'Clasifica nueve pistas.', 'Asocia cada pista con su procesador.', clasificar(['GPU|Miles de unidades iguales', 'FPGA|Circuito configurable', 'ASIC|Una sola tarea', 'DSP|Señales en tiempo real'], [
      ['Entrena redes neuronales en un centro de datos', 0, 'Multiplica matrices enormes.'], ['Su circuito se cambia con VHDL', 1, 'Se configura sin fabricar otro chip.'], ['Se fabrica por millones y no se puede modificar', 2, 'Es el más eficiente en su tarea.'], ['Cancela el ruido en unos audífonos', 3, 'Procesa audio sin pausas.'], ['Calcula el color de millones de puntos', 0, 'Para eso nació.'],
      ['La TPU de Google', 2, 'Está hecha solo para inteligencia artificial.'], ['Prototipo de un circuito nuevo', 1, 'Permite probar antes de fabricar.'], ['Procesa la señal de radio de un módem', 3, 'Son operaciones con señales.'], ['La NPU de un teléfono', 2, 'Es un circuito especializado en IA.']])],
    ['Diseña tres sistemas', 'Arquitecto de chips', 'Elige un chip para cada cliente.', 'Compara tiempo, potencia y costo. Los valores son de ejemplo.', (() => {
      const N = { cpu: 'CPU', gpu: 'GPU', fpga: 'FPGA', npu: 'NPU', asic: 'ASIC a la medida' };
      const caso = (t, nota, u, D, mt, mw, mc, sol, e) => ({ t, nota, e, sol: { c: sol }, g: [['c', 'Procesador', Object.keys(N).map(k => [k, N[k], ''])]], ver: ({ c }) => { const [s, w, p] = D[c]; return { html: barra(u[0], s, Math.max(...Object.values(D).map(x => x[0])), s.toLocaleString('es-MX').replace(/,/g, ' ') + ' ' + u[1], s > mt), filas: [[u[0], s.toLocaleString('es-MX').replace(/,/g, ' ') + ' ' + u[1], s <= mt, 'El máximo es ' + mt + ' ' + u[1] + '.'], ['Potencia', w + ' W', w <= mw, 'El máximo es ' + mw + ' W.'], ['Desarrollo y equipo', p.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', p <= mc, 'Se pasa del presupuesto.']] }; } });
      return simular([
        caso('Empacadora de aguacates', 'Tres líneas. Respuesta en el peor caso: 10 ms. Presupuesto: 500 000 pesos.', ['Peor caso', 'ms'], { cpu: [120, 65, 40000], gpu: [40, 200, 90000], fpga: [3, 15, 300000], npu: [25, 5, 60000], asic: [1, 2, 40000000] }, 10, 300, 500000, 'fpga', 'Responde en un tiempo casi constante. Un ASIC no se paga con tres líneas.'),
        caso('Universidad que entrena un modelo', 'Debe terminar en 48 horas. Presupuesto: 500 000 pesos.', ['Entrenamiento', 'horas'], { cpu: [2000, 200, 80000], gpu: [40, 700, 350000], fpga: [500, 90, 400000], npu: [1500, 5, 30000], asic: [20, 300, 40000000] }, 48, 1000, 500000, 'gpu', 'Es cálculo masivo y programable, ideal para una GPU.'),
        caso('Cámara de un teléfono', 'Mejora una foto en 50 ms con 2 W. El módulo debe costar menos de 1 000 pesos.', ['Por foto', 'ms'], { cpu: [400, 6, 0], gpu: [60, 5, 0], fpga: [45, 8, 2500], npu: [30, 1, 200], asic: [15, .5, 40000000] }, 50, 2, 1000, 'npu', 'Ya viene en el chip del teléfono y gasta poca energía.')]); })()],
    ['Reto final', 'Chip a la medida', 'Seis preguntas del subtema.', 'No olvides la parte que no se acelera.', cuestionario([
      ['Un programa tarda 50 s. El 80% se acelera 20 veces. ¿Cuánto tarda, sin contar copias?', '12 s', '2.5 s', '40 s', '10 s', '10 + 40 ÷ 20 = 12.'],
      ['Un cálculo de 4 s baja a 1 s en la GPU, pero copiar datos toma 4 s. ¿Conviene?', 'No, tardaría 5 s', 'Sí, tardaría 1 s', 'Sí, tardaría 3 s', 'Da igual', '1 + 4 = 5 segundos, más que al inicio.'],
      ['¿Cuándo se justifica un ASIC?', 'Con una tarea estable y millones de piezas', 'Con tres piezas', 'Cuando la tarea cambia cada mes', 'Nunca', 'Su desarrollo cuesta mucho y se reparte entre las piezas.'],
      ['¿Qué ventaja da la inferencia en el teléfono?', 'Los datos personales no salen de él', 'Gasta más internet', 'Necesita un centro de datos', 'Entrena más rápido', 'También funciona sin conexión.'],
      ['¿Qué tarea aprovecha poco la GPU?', 'Un árbol con decisiones distintas', 'Multiplicar matrices', 'Aplicar un filtro a una foto', 'Dibujar una escena', 'La GPU rinde cuando todos hacen lo mismo.'],
      ['¿Qué es la computación heterogénea?', 'Usar juntos procesadores de distinto tipo', 'Usar solo CPU', 'Un tipo de disco', 'Una red social', 'Los chips actuales combinan CPU, GPU, NPU y más.']])]] });
})();
