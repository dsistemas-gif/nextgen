(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '10.2', unidad: 'Unidad X. Plan de negocio', tema: 'Estrategias de marketing y ventas', titulo: 'Embudo de ventas',
  intro: 'Muchas vistas no son muchas ventas. Ordena el proceso y gasta donde de verdad se consiguen clientes.',
  logro: 'Usas tasas de conversión y costo por cliente para repartir un presupuesto.',
  niveles: [
  ['Paso a paso hasta la venta', 'Proceso de venta', 'Ordena dos procesos.', 'Elige siempre el paso que sigue.', ordenar([
    ['Vender a una empresa', 'Tienes una lista de oficinas', 'El cliente recomienda tu servicio', 'Primero se pregunta y después se propone.', [['Identificar las oficinas que encajan', 'No todas tienen la necesidad.'], ['Contactar a quien decide', 'Una cita vale más que diez correos.'], ['Diagnosticar qué necesita', 'Se escucha antes de ofrecer.'], ['Presentar una propuesta a la medida', 'Responde a lo que dijo.'], ['Negociar y cerrar', 'Se acuerdan precio y entrega.'], ['Dar seguimiento', 'Aquí nace la recompra.']]],
    ['El embudo de una cafetería', 'Alguien pasa por la calle', 'La persona trae a sus amistades', 'Va de conocer a volver.', [['Ve el anuncio del café del día', 'Conoce el lugar.'], ['Pide el menú por mensaje', 'Muestra interés.'], ['Compra su primer café', 'Es la conversión.'], ['Recibe una tarjeta de seis sellos', 'Hay motivo para regresar.'], ['Vuelve la semana siguiente', 'Es la retención.']]]])],
  ['Reparte el presupuesto', 'Campaña rentable', 'Planea tres campañas.', 'Elige una o varias acciones. No rebases el presupuesto y llega a la meta de clientes.', simular([
    ['Nopalia en oficinas', 5000, 130, { deg: ['Degustaciones', 3000, 100], men: ['Mensajes a clientes', 1000, 40], fam: ['Persona famosa en redes', 5000, 30], rad: ['Radio local', 4000, 60] }, ['deg', 'men']], ['Clínica veterinaria', 6000, 55, { con: ['Convenio con refugios', 2000, 35], esp: ['Espectacular', 6000, 20], cha: ['Charla gratuita', 1500, 25], vol: ['Volantes en semáforos', 3000, 12] }, ['con', 'cha']], ['Curso de fotografía', 4000, 28, { ali: ['Alianza con una escuela', 1500, 18], tal: ['Clase muestra', 1200, 12], rev: ['Anuncio en revista', 3500, 5], reg: ['Regalar una cámara', 4000, 20] }, ['ali', 'tal']]].map(([t, pre, meta, op, sol]) => {
      const G = l => l.reduce((x, k) => x + op[k][1], 0), C = l => l.reduce((x, k) => x + op[k][2], 0);
      return { t, nota: `Presupuesto: ${pre} pesos. Meta: ${meta} clientes nuevos.`, e: `${sol.map(k => op[k][0]).join(' y ')}: ${G(sol)} pesos y ${C(sol)} clientes, es decir, ${Math.round(G(sol) / C(sol))} pesos por cliente.`, sol: { a: sol }, g: [['a', 'Acciones', Object.keys(op).map(k => [k, op[k][0], `${op[k][1]} pesos, ${op[k][2]} clientes`]), true]],
        ver: s => { const g = G(s.a), c = C(s.a); return { html: barra('Gasto', g, Math.max(g, pre), g + ' pesos', g > pre) + barra('Clientes', c, Math.max(c, meta), String(c), c < meta), filas: [['Presupuesto', `${g} de ${pre}`, g <= pre, 'Gastas más de lo disponible.'], ['Clientes', `${c} de ${meta}`, c >= meta, 'No llegas a la meta. Divide costo entre clientes y elige las acciones más eficientes.'], ['Costo por cliente', Math.round(g / c) + ' pesos']] }; } }; }))],
  ['Reto final', 'Estratega comercial', 'Seis preguntas del subtema.', 'Calcula tasas y costos.', cuestionario([
    ['De 800 mensajes compran 40. ¿Conversión?', '5%', '20%', '40%', '2%', '40 ÷ 800 = 5%.'],
    ['Campaña de 2 400 y 60 clientes que dejan 90 cada uno. ¿Conviene?', 'Sí, cada cliente cuesta 40', 'No, cuesta 90', 'No, cuesta 2 400', 'Sí, porque es gratis', '2 400 ÷ 60 = 40, menos que 90.'],
    ['Ofrecer algo valioso que otros no tienen es:', 'Diferenciación', 'Liderazgo en costo', 'Descuento', 'Enfoque', 'El cliente percibe una razón para pagar.'],
    ['Muchos preguntan y pocos compran. ¿Qué etapa revisas?', 'De interés a compra', 'De conocer a interés', 'La retención', 'La contratación', 'El embudo muestra dónde se pierde gente.'],
    ['Conservar a un cliente suele costar:', 'Menos que conseguir uno nuevo', 'Más', 'Lo mismo', 'Nada', 'Por eso se cuida la recompra.'],
    ['¿Por qué elegir una acción principal por mes?', 'Para saber qué funcionó', 'Para gastar más', 'Por ley', 'Para evitar clientes', 'Si todo cambia a la vez, nada se aprende.']])]] });
})();
