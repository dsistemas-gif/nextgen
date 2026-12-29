(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'Naturaleza y dimensión de la empresa', titulo: 'A la medida',
  intro: 'Ni muy grande ni muy chica. Encuentra la dimensión que corresponde a lo que hace cada empresa.',
  logro: 'Relacionas el giro con su tamaño y calculas la utilización.',
  niveles: [
  ['¿Con qué se mide?', 'A la medida', 'Clasifica ocho medidas.', '¿Qué naturaleza de negocio usa esa medida?', clasificar(['Industrial|Produce', 'Comercial|Compra y vende', 'Servicios|Atiende personas'], [
    ['Piezas por hora de máquina', 0, 'Mide producción.'], ['Citas disponibles por día', 2, 'Las horas no se almacenan.'], ['Rotación de inventario', 1, 'Mide qué tan rápido se vende.'], ['Metros de anaquel', 1, 'El espacio exhibe productos.'], ['Toneladas por turno', 0, 'Es capacidad de planta.'], ['Cuartos ocupados', 2, 'Una noche vacía se pierde.'], ['Productos distintos en tienda', 1, 'Es la variedad del comercio.'], ['Horas de asesoría vendidas', 2, 'El servicio depende del tiempo de su gente.']])],
  ['Usa bien lo que tienes', 'Capacidad justa', 'Resuelve tres casos.', 'Calcula la utilización y elige qué hacer.', simular([
    ['Consultorio Sonríe', 16, 7, 'citas al día', [44, 63, 9], 'dem', 'Usa 44%. Falta demanda, no sillones.'], ['Taller Hilo Rojo', 200, 196, 'prendas por semana', [98, 80, 104], 'amp', 'Usa 98%. Sin margen, cualquier falla retrasa entregas.'], ['Nopalia', 3000, 2500, 'bolsas al mes', [120, 83, 50], 'man', 'Usa 83%. Aprovecha bien y conserva margen para imprevistos.']].map(([t, c, u, un, op, r, e]) => {
      const p = Math.round(u / c * 100), D = { dem: ['Atraer más clientes', 'Llenar lo que ya existe'], man: ['Mantener y vigilar', 'La capacidad es suficiente'], amp: ['Ampliar o maquilar', 'Agregar capacidad'] };
      return { t, nota: `Capacidad: ${c} ${un}. Uso real: ${u}.`, e, sol: { p: String(p), d: r }, g: [['p', 'Utilización', op.map(x => [String(x), x + '%', ''])], ['d', 'Decisión', Object.keys(D).map(k => [k, ...D[k]])]],
        ver: s => ({ html: barra('Uso de la capacidad', u, c, `${u} de ${c}`, p < 60 || p > 95), filas: [['Tu cálculo', s.p + '%', +s.p === p, 'Divide el uso real entre la capacidad.'], ['Decisión', D[s.d][0], s.d === r, 'Mira cuánta capacidad queda libre.']] }) }; }))],
  ['Reto final', 'Dimensión ideal', 'Seis preguntas del subtema.', 'Calcula y razona.', cuestionario([
    ['Fijos de 20 000, variable de 30 y 1 000 piezas. ¿Costo por pieza?', '50 pesos', '30 pesos', '20 pesos', '60 pesos', '20 000 ÷ 1 000 + 30 = 50.'],
    ['Con 2 000 piezas, ¿cuánto baja a ser?', '40 pesos', '25 pesos', '50 pesos', '35 pesos', '20 000 ÷ 2 000 + 30 = 40.'],
    ['¿Cómo se llama ese efecto?', 'Economía de escala', 'Inflación', 'Depreciación', 'Rotación', 'El costo fijo se reparte entre más piezas.'],
    ['¿Qué servicio no se puede almacenar?', 'Una hora de consulta', 'Una camisa', 'Un cuaderno', 'Una lata', 'La hora vacía se pierde.'],
    ['Antes de comprar otra máquina, ¿qué puedes probar?', 'Un segundo turno', 'Cerrar un mes', 'Subir la renta', 'Reducir ventas', 'Aprovecha lo que ya tienes.'],
    ['Utilización de 100% todo el año. ¿Qué riesgo hay?', 'No hay margen para fallas', 'Sobra inventario', 'No hay clientes', 'Ninguno', 'Un paro detiene entregas.']])]] });
})();
