(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, punto, explorar, capturar, rk, traza } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Ecuaciones Diferenciales de Primer Orden', tema: 'Crecimiento de audiencias', titulo: 'Techo de audiencia',
  intro: 'Toda curva que se dispara encuentra su techo. Calcula dónde está.',
  logro: 'Pronosticas una audiencia con el modelo logístico y reconoces su punto de inflexión.',
  niveles: [
    ['Lee la curva', 'Vigía', 'Encuentra una inflexión y ajusta dos curvas.', 'Las audiencias están en miles.', (() => {
      const L = (K, r, P0) => t => K / (1 + (K / P0 - 1) * Math.exp(-r * t)), f = t => 50 / (1 + Math.exp(-.5 * (t - 8)));
      const datos = (g, T) => T.map((t, i) => punto([t, g(t) + [.4, -.5, .6, -.4, .5, -.6, .3, -.3][i]], '#2b2b2e', { r: 5 }));
      return explorar([
        { t: 'Coloca el punto donde el crecimiento es más rápido', nota: 'K = 50. Observa la velocidad en la tabla.', c: [['t', 'Semana', 0, 20, 1, 2]], ver: v => plano([0, 20, 0, 55], [curva(() => 50, '#8b8d92', { w: 2, guion: '6 5' }), curva(f), punto([v.t, f(v.t)], '#2b2b2e', { r: 7 })], { igual: false, paso: [5, 10] }) + rejilla(['Semana', 'Audiencia', 'Velocidad'], [[String(v.t), N(Math.round(f(v.t) * 10) / 10), N(Math.round(.5 * f(v.t) * (1 - f(v.t) / 50) * 100) / 100)]]), meta: v => v.t === 8 ? '' : v.t < 8 ? 'La velocidad todavía sube si avanzas.' : 'La velocidad ya viene bajando. Regresa.', sol: { t: 8 }, e: 'En la semana 8 la audiencia es 25, la mitad del techo.' },
        { t: 'Ajusta el techo y la tasa a los datos', nota: 'La audiencia comenzó en 2 mil.', c: [['K', 'Techo K', 20, 100, 10, 100], ['r', 'Tasa r', .1, 1, .1, .3]], ver: v => plano([0, 16, 0, 100], [curva(L(v.K, v.r, 2)), ...datos(L(60, .5, 2), [0, 3, 5, 7, 9, 11, 13, 16])], { igual: false, paso: [4, 20] }), meta: v => v.K !== 60 ? 'Mira los últimos datos: ahí se nota el techo.' : v.r === .5 ? '' : 'El techo es correcto. Ajusta la rapidez de la subida.', sol: { K: 60, r: .5 }, e: 'K = 60 y r = 0.5. Los primeros datos no bastaban para conocer el techo.' },
        { t: 'Hay abandono. Encuentra el valor que deja la audiencia en 30 mil', nota: 'P′ = 0.5P(1 - P/50) - cP.', c: [['c', 'Abandono c', 0, .6, .05, 0]], ver: v => plano([0, 40, 0, 55], [curva(() => 30, '#8b8d92', { w: 2, guion: '6 5' }), traza(rk((t, z) => [.5 * z[0] * (1 - z[0] / 50) - v.c * z[0]], [5], 40))], { igual: false, paso: [10, 10] }), meta: v => Math.abs(v.c - .2) < 1e-6 ? '' : v.c < .2 ? 'La audiencia se estabiliza arriba de 30.' : 'La audiencia queda abajo de 30.', sol: { c: .2 }, e: 'Techo real: 50(1 - 0.2/0.5) = 30.' }]); })()],
    ['Pronostica', 'Pronóstico confiable', 'Calcula seis resultados.', 'Usa ln 2 = 0.6931 cuando haga falta.', capturar([
      () => { const P = azar(1, 4) * 500, m = azar(4, 9); return { t: `K = ${P * m} y P(0) = ${P}. Calcula A en P = K/(1 + Ae^{-rt})`, c: [['A =', m - 1]], pista: 'A = (K - P_0)/P_0.', e: `${P * m - P}/${P} = ${m - 1}.` }; },
      { t: 'P′ = 0.4P(1 - P/6000). ¿Con qué audiencia crece más rápido y a qué velocidad?', c: [['P =', 3000], ['P′ =', 600]], pista: 'En K/2. La velocidad máxima es rK/4.', e: '0.4 · 6000/4 = 600.' },
      { t: 'Una cuenta pasa de 200 a 800 en 6 días. ¿Cada cuántos días se duplica?', c: [['Días', 3]], pista: 'De 200 a 800 hay dos duplicaciones.', e: '6/2 = 3 días.' },
      { t: 'r = 0.07 por día. Tiempo de duplicación con dos decimales', c: [['Días', 9.9]], pista: '0.6931/0.07.', e: 'Cerca de 9.90 días.' },
      { t: 'P = 9000/(1 + 8e^{-0.5t}). Calcula P(0) y el techo', c: [['P(0) =', 1000], ['K =', 9000]], pista: 'En t = 0 el denominador es 9.', e: '9000/9 = 1000.' },
      { t: 'r = 0.4, c = 0.1 y K = 8000. ¿Dónde se estabiliza con abandono?', c: [['P =', 6000]], pista: 'K(1 - c/r).', e: '8000 · 0.75 = 6000.' }])],
    ['Reto final', 'Cazador de techos', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué modelo tiene forma de S?', 'El logístico', 'El exponencial', 'El limitado', 'El lineal', 'Acelera y luego frena.'],
      ['El punto de inflexión logístico ocurre en', 'K/2', 'K', 'r', 'P_0', 'Ahí la velocidad es máxima.'],
      ['Con pocos datos iniciales es difícil distinguir', 'Exponencial y logístico', 'Logístico y constante', 'Lineal y negativo', 'Ninguno', 'Al principio casi coinciden.'],
      ['Si las altas nuevas por semana dejaron de aumentar', 'Tal vez vas a la mitad del mercado', 'La cuenta va a desaparecer', 'El techo es infinito', 'El modelo es exponencial', 'Es la señal del punto de inflexión.'],
      ['El alcance de anuncios pagados se parece más al modelo', 'Limitado', 'Exponencial', 'Logístico', 'Cúbico', 'Es rápido al inicio y solo se frena.'],
      ['Si el abandono c es mayor que r', 'La audiencia desaparece', 'La audiencia se duplica', 'El techo sube', 'No pasa nada', 'Se pierden más de los que llegan.']])]] });
})();
