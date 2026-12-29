(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, plano, curva, tramo, punto, explorar, capturar } = DIN;
const itera = (f, d, x, n) => { const s = [x]; for (let i = 0; i < n; i++) s.push(s.at(-1) - f(s.at(-1)) / d(s.at(-1))); return s; };
const tang = (f, d, s, v) => s.slice(0, -1).flatMap((x, i) => [tramo([x, 0], [x, f(x)], '#8b8d92', { w: 2, guion: '5 5' }), isFinite(s[i + 1]) ? tramo([x, f(x)], [Math.max(v[0], Math.min(v[1], s[i + 1])), f(x) + d(x) * (Math.max(v[0], Math.min(v[1], s[i + 1])) - x)]) : null, punto([x, f(x)])]);
actividad({ id: '1.5', unidad: 'Unidad I. Introducción a los Métodos Numéricos', tema: 'Método de Newton-Raphson', titulo: 'Baja por la tangente',
  intro: 'Elige dónde empezar y deja que la tangente te lleve a la raíz.',
  logro: 'Aplicas Newton-Raphson y reconoces sus fallas.',
  niveles: [
    ['Lanza la tangente', 'Puntería', 'Resuelve dos retos con el punto inicial.', 'Cada tangente corta el eje en la siguiente aproximación.', explorar([
      { t: 'f(x) = x^2 - 4. Empieza a la derecha de la raíz y logra que x_1 sea 2.5', c: [['x', 'x_0', 2.5, 6, .5, 6]], ver: v => { const f = x => x * x - 4, d = x => 2 * x, s = itera(f, d, v.x, 1), w = [0, 6.5, -8, 34]; return plano(w, [curva(f, '#2b2b2e'), ...tang(f, d, s, w), punto([s[1], 0], '#2b2b2e')], { igual: false, paso: [1, 10] }) + rejilla(['x_0', 'x_1'], [[N(v.x), N(s[1])]]); }, meta: v => v.x === 4 ? '' : v.x > 4 ? 'La tangente corta más a la derecha. Acércate a la raíz.' : 'La tangente corta más cerca de 2. Aléjate un poco.', sol: { x: 4 }, e: '4 - 12/8 = 2.5.' },
      { t: 'f(x) = x^3 - x tiene raíces en -1, 0 y 1. Empieza con un número positivo y termina en -1', nota: 'Parece imposible. Busca dónde la tangente es casi horizontal.', c: [['x', 'x_0', .1, 2, .1, 1.5]], ver: v => { const f = x => x ** 3 - x, d = x => 3 * x * x - 1, s = itera(f, d, v.x, 30), w = [-2, 2.2, -3, 6]; return plano(w, [curva(f, '#2b2b2e'), ...tang(f, d, s.slice(0, 2), w), punto([Math.max(-2, Math.min(2.2, s[1])), 0], '#2b2b2e'), ...[-1, 0, 1].map(r => punto([r, 0], '#8b8d92', { r: 4 }))], { igual: false }) + rejilla(['x_0', 'x_1', 'Termina en'], [[N(v.x), N(s[1]), N(s[30])]]); }, meta: v => Math.abs(itera(x => x ** 3 - x, x => 3 * x * x - 1, v.x, 30).at(-1) + 1) < 1e-6 ? '' : 'Terminó en otra raíz. Prueba cerca de 0.577, donde la derivada vale cero.', sol: { x: .5 }, e: 'Con x_0 = 0.5, la tangente cruza al otro lado y llega exactamente a -1.' }])],
    ['Calcula iteraciones', 'Doble cifra', 'Resuelve seis ejercicios.', "Usa x_{n+1} = x_n - {f(x_n)/f'(x_n)}. Escribe al menos dos decimales.", capturar([
      { t: "f(x) = x^2 - 10, x_0 = 3. Calcula f(x_0) y f'(x_0)", c: [['f(3) =', -1], ["f'(3) =", 6]], pista: "f'(x) = 2x.", e: '9 - 10 = -1 y 2 · 3 = 6.' },
      { t: 'Ahora calcula x_1', nota: 'f(3) = -1 y la derivada es 6.', c: [['x_1 =', 19 / 6]], pista: '3 - (-1)/6.', e: 'x_1 = 3.1667. La raíz es 3.1623.' },
      () => { const a = azar(3, 6), r = a * a + elige([2, 4]); return { t: `f(x) = x^2 - ${r}, x_0 = ${a}. Calcula x_1`, c: [['x_1 =', a - (a * a - r) / (2 * a)]], pista: `f(${a}) = ${a * a - r} y la derivada es ${2 * a}.`, e: `${a} + ${r - a * a}/${2 * a}.` }; },
      { t: 'f(x) = x^3 - 8, x_0 = 1. Calcula x_1', c: [['x_1 =', 10 / 3]], pista: 'f(1) = -7 y la derivada es 3.', e: '1 + 7/3 = 3.33. Se pasó, pero después regresa a 2.' },
      { t: 'El error es 0.01 y la convergencia es cuadrática con C = 1. ¿Cuántos ceros hay entre el punto y el 1 en el siguiente error?', c: [['Ceros', 3]], pista: '0.01^2 = 0.0001.', e: 'De dos decimales correctos se pasa a cuatro.' },
      { t: 'Para f(x) = x^2 - 6x + 5, ¿en qué x_0 no se puede usar Newton?', c: [['x_0 =', 3]], pista: 'Iguala la derivada a cero: 2x - 6 = 0.', e: 'La tangente es horizontal y nunca corta el eje.' }])],
    ['Reto final', 'Descenso veloz', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Newton sustituye la curva por', 'Su tangente', 'Una parábola', 'Su punto medio', 'Una secante', 'Busca dónde la tangente corta el eje.'],
      ['Cerca de una raíz simple, su convergencia es', 'Cuadrática', 'Lineal', 'Nula', 'De orden 1.618', 'Las cifras correctas casi se duplican.'],
      ['Si la derivada es casi cero, el siguiente punto', 'Queda muy lejos', 'Es la raíz', 'No cambia', 'Es el punto medio', 'Se divide entre un número muy pequeño.'],
      ['Frente a la bisección, Newton', 'Es más rápido y menos seguro', 'Es más lento y más seguro', 'No usa la función', 'Siempre converge', 'Su éxito depende del inicio.'],
      ['Con una raíz múltiple, Newton', 'Se vuelve lento', 'Falla siempre', 'Se acelera', 'Da dos raíces', 'La convergencia pasa a ser lineal.'],
      ['Aplicado a x^2 - a = 0, sirve para calcular', 'Raíces cuadradas', 'Logaritmos', 'Áreas', 'Senos', 'x_{n+1} es el promedio de x_n y a/x_n.']])]] });
})();
