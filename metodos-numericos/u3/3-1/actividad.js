(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, plano, curva, punto, explorar, capturar } = DIN;
const lag = (X, Y) => x => X.reduce((s, a, i) => s + Y[i] * X.reduce((p, b, j) => j === i ? p : p * (x - b) / (a - b), 1), 0);
const runge = x => 1 / (1 + 25 * x * x), nod = n => Array.from({ length: n }, (_, i) => -1 + 2 * i / (n - 1));
const peor = n => { const P = lag(nod(n), nod(n).map(runge)); let m = 0; for (let i = 0; i <= 400; i++) m = Math.max(m, Math.abs(P(-1 + i / 200) - runge(-1 + i / 200))); return m; };
actividad({ id: '3.1', unidad: 'Unidad III. Interpolación y Diferenciación Numérica', tema: 'Interpolación de Lagrange', titulo: 'Pasa por todos los puntos',
  intro: 'Con las piezas correctas, un polinomio obedece a todos los datos.',
  logro: 'Interpolas valores faltantes y reconoces el riesgo de los grados altos.',
  niveles: [
    ['Mueve la curva', 'Domador de curvas', 'Resuelve dos retos.', 'El polinomio siempre pasa por los puntos negros.', explorar([
      { t: 'Mueve el dato de en medio para que P(2) sea 4', c: [['y', 'Altura del dato en x = 1', -2, 6, .5, 1]], ver: v => { const P = lag([0, 1, 3], [1, v.y, 1]); return plano([-.5, 3.5, -3, 8], [curva(P), ...[[0, 1], [1, v.y], [3, 1]].map(p => punto(p, '#2b2b2e')), punto([2, 4], '#8b8d92', { hueco: true, r: 9 }), punto([2, P(2)])], { igual: false, paso: [1, 2] }) + rejilla(['P(2)'], [[N(P(2))]]); }, meta: v => v.y === 4 ? '' : v.y < 4 ? 'P(2) todavía es menor que 4.' : 'P(2) ya pasó de 4.', sol: { y: 4 }, e: 'En x = 2 las piezas valen -1/3, 1 y 1/3. P(2) = -1/3 + y + 1/3 = y.' },
      { t: '¿Con cuántos nodos es menor el error máximo?', nota: 'La curva negra es {1/1 + 25x^2}. Prueba todos los valores.', c: [['n', 'Nodos', 3, 13, 1, 3]], ver: v => { const X = nod(v.n); return plano([-1, 1, -.8, 2], [curva(runge, '#2b2b2e'), curva(lag(X, X.map(runge))), ...X.map(x => punto([x, runge(x)], '#2b2b2e', { r: 4 }))], { igual: false, paso: .5 }) + rejilla(['Nodos', 'Error máximo'], [[String(v.n), peor(v.n).toFixed(3)]]); }, meta: v => { const m = Math.min(...Array.from({ length: 11 }, (_, i) => peor(i + 3))); return peor(v.n) <= m + 1e-9 ? '' : v.n > 8 ? 'Con tantos nodos, los extremos oscilan.' : 'Hay otro número de nodos con menos error.'; }, sol: { n: 8 }, e: 'Después de 8 nodos, agregar datos empeora la aproximación. Es el fenómeno de Runge.' }])],
    ['Calcula las piezas', 'Pieza por pieza', 'Resuelve seis ejercicios.', 'Una pieza vale 1 en su nodo y 0 en los demás. Puedes escribir fracciones.', capturar([
      { t: 'Interpolación lineal entre (8, 14) y (10, 20). Calcula el valor en 9', c: [['=', 17]], pista: 'Está justo a la mitad.', e: '(14 + 20)/2 = 17.' },
      () => { const a = azar(1, 5), m = azar(2, 6), h = elige([4, 5]), k = azar(1, 3); return { t: `Interpola entre (0, ${a}) y (${h}, ${a + m * h}). Calcula el valor en ${k}`, c: [['=', a + m * k]], pista: `La pendiente es ${m}.`, e: `${a} + ${m} · ${k}.` }; },
      { t: 'Nodos 0, 1 y 2. Calcula L_1(0.5)', c: [['L_1 =', .75]], pista: '(0.5 - 0)(0.5 - 2) entre (1 - 0)(1 - 2).', e: '-0.75/-1 = 0.75.' },
      { t: 'Nodos 0, 1 y 2. Calcula L_0(0.5) y L_2(0.5)', c: [['L_0 =', 3 / 8], ['L_2 =', -1 / 8]], pista: 'L_0 = (0.5 - 1)(0.5 - 2)/2.', e: '3/8 + 3/4 - 1/8 = 1. Las piezas siempre suman 1.' },
      { t: 'Con los datos (0, 0), (1, 2), (2, 2), calcula P(0.5)', nota: 'Usa L_1 = 3/4 y L_2 = -1/8.', c: [['P(0.5) =', 1.25]], pista: '2 · 3/4 - 2 · 1/8.', e: '1.5 - 0.25 = 1.25.' },
      { t: 'Temperaturas: 14 °C a las 8, 20 a las 10 y 26 a las 14. Calcula la de las 12', nota: 'Las piezas valen -1/3, 1 y 1/3.', c: [['°C', 24]], pista: '-14/3 + 20 + 26/3.', e: 'El promedio simple de 20 y 26 daría 23.' }])],
    ['Reto final', 'Punto por punto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Interpolar es estimar un valor', 'Entre datos conocidos', 'Fuera de los datos', 'Sin datos', 'Al azar', 'Fuera de ellos se llama extrapolar.'],
      ['Por 5 puntos con distinta x pasa un único polinomio de grado', '4 a lo más', '5 exactamente', '6 a lo más', '2 exactamente', 'Uno menos que el número de puntos.'],
      ['L_i vale 0', 'En los demás nodos', 'En su propio nodo', 'En todos lados', 'Solo en el origen', 'Y vale 1 en el suyo.'],
      ['La suma de todas las piezas vale siempre', '1', '0', 'El grado', 'El número de nodos', 'Sirve para comprobar.'],
      ['El fenómeno de Runge aparece con', 'Muchos nodos igualmente espaciados', 'Dos nodos', 'Datos con ruido', 'Rectas', 'Las oscilaciones crecen en los extremos.'],
      ['A diferencia de la regresión, la interpolación', 'Pasa por todos los puntos', 'Supone ruido', 'Usa siempre rectas', 'No usa datos', 'Conviene cuando los datos son exactos.']])]] });
})();
