(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, seguido, explorar, capturar, rk, traza } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Ecuaciones Diferenciales Lineales de Segundo Orden', tema: 'Dinámica de campañas publicitarias', titulo: 'Pulso de campaña',
  intro: 'Ni tan lento que nadie lo note, ni tan fuerte que se desborde. Encuentra el punto justo.',
  logro: 'Clasificas el amortiguamiento de una campaña y calculas metas, sobrepasos y tiempos.',
  niveles: [
    ['Sala de control', 'Operador', 'Cumple tres metas.', 'La línea punteada es la meta. Todas las campañas parten de cero.', (() => {
      const s = z => rk((t, x) => [x[1], 1 - x[0] - 2 * z * x[1]], [0, 0], 16, 480), inf = z => { const P = s(z), mx = Math.max(...P.map(q => q[1])), k = P.find(q => q[1] >= .9); return { so: Math.max(0, mx - 1), t: k ? k[0] : 99, P }; };
      const ver = z => { const r = inf(z); return plano([0, 16, 0, 1.8], [curva(() => 1, '#8b8d92', { w: 2, guion: '6 5' }), traza(r.P)], { igual: false, paso: [4, .5] }) + rejilla(['Sobrepaso', 'Tiempo al 90%'], [[N(Math.round(r.so * 1000) / 10) + '%', N(Math.round(r.t * 10) / 10)]]); };
      return explorar([
        { t: 'Llega al 90% antes de la semana 3 con sobrepaso menor que 10%', c: [['z', 'Amortiguamiento ζ', .1, 2, .1, .2]], ver: v => ver(v.z), meta: v => { const r = inf(v.z); return r.so >= .1 ? 'El sobrepaso es de 10% o más. Falta amortiguamiento.' : r.t >= 3 ? 'Ya no se pasa, pero tarda demasiado.' : ''; }, sol: { z: .6 }, e: 'Con ζ cercano a 0.6 se logra un buen equilibrio entre rapidez y calma.' },
        { t: 'Ahora el inventario es limitado: no te pases ni un poco y llega lo antes posible', c: [['z', 'Amortiguamiento ζ', .1, 2, .1, 2]], ver: v => ver(v.z), meta: v => v.z === 1 ? '' : v.z < 1 ? 'Rebasa la meta. Aunque sea poco, no hay inventario.' : 'No se pasa, pero hay una opción más rápida.', sol: { z: 1 }, e: 'ζ = 1 es el amortiguamiento crítico.' },
        { t: 'Elige el gasto que lleva las ventas adicionales a 10', nota: 'Dos etapas en cadena: V″ + 3V′ + 2V = 4a.', c: [['a', 'Gasto a', 1, 10, 1, 2]], ver: v => plano([0, 8, 0, 22], [curva(() => 10, '#8b8d92', { w: 2, guion: '6 5' }), traza(rk((t, x) => [x[1], 4 * v.a - 2 * x[0] - 3 * x[1]], [0, 0], 8))], { igual: false, paso: [2, 5] }), meta: v => v.a === 5 ? '' : v.a < 5 ? 'El equilibrio queda abajo de 10.' : 'El equilibrio rebasa 10.', sol: { a: 5 }, e: 'Equilibrio: 4a/2 = 2a. Con a = 5 llega a 10 sin rebotar.' }]); })()],
    ['Diagnóstico', 'Diagnosticador', 'Clasifica cinco sistemas y calcula cuatro resultados.', 'Compara b^2 con 4c en x″ + bx′ + cx = g.', seguido(clasificar(['Sobreamortiguado', 'Crítico', 'Subamortiguado', 'Sin amortiguamiento'], [
      ['x″ + 5x′ + 4x = 8', 0, '25 - 16 > 0.'], ['x″ + 4x′ + 4x = 8', 1, '16 - 16 = 0.'], ['x″ + 2x′ + 5x = 10', 2, '4 - 20 < 0.'], ['x″ + 9x = 18', 3, 'No hay término con x′.'], ['x″ + x′ + x = 1', 2, '1 - 4 < 0.']]), capturar([
      () => { const c = azar(2, 9), k = azar(2, 9); return { t: `V″ + 6V′ + ${c}V = ${c * k}. ¿Cuál es el equilibrio?`, c: [['V* =', k]], pista: 'Las derivadas son cero en el equilibrio.', e: `${c * k}/${c}.` }; },
      { t: 'β = 1, δ = 2, γ = 4, a = 5. Escribe V″ + bV′ + cV = g', c: [['b =', 3], ['c =', 2], ['g =', 20]], pista: 'b = β + δ, c = βδ y g = γa.', e: 'V″ + 3V′ + 2V = 20.' },
      { t: 'La meta era 2000 socios y el máximo fue 2416. ¿De qué porcentaje fue el sobrepaso?', c: [['%', 20.8]], pista: '416/2000.', e: '20.8% sobre la meta.' },
      { t: '¿Qué valor de b da amortiguamiento crítico en x″ + bx′ + 9x = 9?', c: [['b =', 6]], pista: 'b^2 = 4 · 9.', e: 'b = 6.' }]))],
    ['Reto final', 'Pulso firme', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Dos etapas en cadena sin retroalimentación producen', 'Retraso sin rebotes', 'Oscilaciones', 'Crecimiento sin límite', 'Respuesta inmediata', 'Las raíces son reales y negativas.'],
      ['El amortiguamiento crítico es', 'El más rápido que no se pasa', 'El que más oscila', 'El más lento', 'El que nunca llega', 'Corresponde a ζ = 1.'],
      ['Una campaña que se pasa de la meta y después baja tiene', 'ζ menor que 1', 'ζ mayor que 1', 'ζ igual a 1', 'Raíces positivas', 'Es subamortiguada.'],
      ['El sobrepaso depende de', 'ζ', 'La meta M', 'La fecha', 'El nombre de la campaña', 'Desde el reposo, solo de ζ.'],
      ['Si las correcciones de presupuesto son demasiado fuertes', 'El gasto puede oscilar', 'Todo se estabiliza antes', 'No pasa nada', 'La ecuación se vuelve de orden 1', 'Se corrige de más en cada sentido.'],
      ['Para planear personal en una campaña subamortiguada conviene mirar', 'El máximo esperado', 'Solo el equilibrio', 'El primer día', 'La vida media', 'El pico rebasa el valor final.']])]] });
})();
