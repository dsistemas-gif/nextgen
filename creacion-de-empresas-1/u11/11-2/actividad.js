(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '11.2', unidad: 'Unidad XI. Simulador empresarial', tema: 'Evaluación de escenarios de negocio', titulo: '¿Qué pasa si…?',
  intro: 'No puedes predecir el futuro, pero sí prepararte. Reconoce señales y encuentra la variable que más pesa.',
  logro: 'Construyes escenarios y sabes qué variable vigilar.',
  niveles: [
  ['Señales a la vista', 'Radar de futuros', 'Clasifica nueve señales.', '¿Qué escenario empieza a ocurrir?', clasificar(['Pesimista|Se juntan problemas', 'Probable|Sigue la tendencia', 'Optimista|Coincide lo favorable'], [
    ['Dos semanas seguidas con ventas 30% abajo', 0, 'Activa el plan de respuesta.'], ['La recompra sigue en 40%', 1, 'Es la meta prevista.'], ['Una cadena pide surtir 20 tiendas', 2, 'Hay que revisar la capacidad.'], ['Sube 25% el nopal y baja la demanda', 0, 'Dos problemas ocurren juntos.'], ['Las ventas crecen 1% al mes, como se esperaba', 1, 'No hay sorpresa.'], ['Un reportaje multiplica los pedidos', 2, 'Conviene aprovecharlo con orden.'], ['El cliente más grande avisa que se va', 0, 'Es una señal de alerta.'], ['La merma se mantiene cerca de 5%', 1, 'Está dentro de lo planeado.'], ['Baja la renta y sube la venta', 2, 'Coinciden dos hechos favorables.']])],
  ['La variable que más pesa', 'Sensibilidad afinada', 'Analiza tres negocios.', 'Empeora 10% cada variable, una por una. Elige la que más baja la utilidad y calcula cuánto baja.', simular([['Librería Tinta', 200, 120, 400, 20000, 1], ['Comedor escolar', 100, 70, 500, 10000, 0], ['Renta de bicicletas', 200, 20, 100, 15000, 0]].map(([t, p, v, q, f, libre]) => {
    const E = { p: ['Precio', p * q * .1], v: ['Costo variable', v * q * .1], q: ['Volumen', (p - v) * q * .1], f: ['Costos fijos', f * .1] }, K = Object.keys(E).filter(k => libre || k !== 'p'), ok = K.reduce((a, b) => E[b][1] > E[a][1] ? b : a), u = (p - v) * q - f, $ = x => Math.round(x).toLocaleString('es-MX').replace(/,/g, ' ');
    return { t, nota: `Precio ${p}, variable ${v}, ${$(q)} unidades y fijos de ${$(f)}. Utilidad: ${$(u)} pesos.${libre ? '' : ' El precio está fijado por contrato y no cambia.'}`, e: K.map(k => `${E[k][0]}: −${$(E[k][1])}`).join('. ') + `. La más sensible es ${E[ok][0].toLowerCase()}.`, sol: { k: ok, d: String(Math.round(E[ok][1])) },
      g: [['k', 'Variable más sensible', K.map(k => [k, E[k][0], ''])], ['d', 'La utilidad baja', [...new Set(K.map(k => Math.round(E[k][1])))].sort((a, b) => a - b).map(x => [String(x), $(x) + ' pesos', ''])]],
      ver: s => { const w = u - +s.d; return { html: barra('Utilidad de hoy', u, u, $(u)) + barra('Con tu cambio', Math.max(0, w), u, $(Math.abs(w)) + (w < 0 ? ' de pérdida' : ''), w < u * .5), filas: [['Efecto', '−' + $(+s.d), +s.d === Math.round(E[s.k][1]), 'Esa cifra no corresponde a la variable elegida. Calcula 10% de su total.'], ['Más sensible', E[s.k][0], s.k === ok, 'Otra variable baja más la utilidad. Compara todas.']] }; } }; }))],
  ['Reto final', 'Vigía del negocio', 'Seis preguntas del subtema.', 'Calcula y prepara respuestas.', cuestionario([
    ['¿Qué hace creíble a un escenario?', 'Una historia coherente con cifras', 'Un porcentaje al azar', 'Un nombre elegante', 'Un color', 'Explica por qué ocurre.'],
    ['30% de ganar 20 000 y 70% de ganar 5 000. ¿Valor esperado?', '9 500', '12 500', '25 000', '6 000', '6 000 + 3 500 = 9 500.'],
    ['En la sensibilidad se cambia:', 'Una variable y las demás quedan igual', 'Todo junto', 'Solo el nombre', 'La historia', 'Así se aísla su efecto.'],
    ['Un pesimista con 1% menos de ventas es:', 'Demasiado amable', 'Muy severo', 'Correcto', 'Ilegal', 'Debe incluir problemas que pueden ocurrir juntos.'],
    ['Si dos semanas bajan de 450 bolsas, Omar activa la degustación. Es:', 'Un plan de respuesta', 'Una meta', 'Una misión', 'Un estado financiero', 'Tiene señal, acción y responsable.'],
    ['En Nopalia, ¿qué variable mueve más la utilidad?', 'El precio', 'La renta', 'El color de la bolsa', 'El correo', 'Bajar 10% el precio quita 11 250 pesos.']])]] });
})();
