(() => {
const { actividad, cuestionario, rejilla, azar, elige, plano, curva, zona, explorar, capturar } = DIN;
const trap = (f, a, b, n) => { const h = (b - a) / n; let s = (f(a) + f(b)) / 2; for (let i = 1; i < n; i++) s += f(a + i * h); return s * h; };
const caja = (f, a, b, n) => Array.from({ length: n }, (_, i) => { const h = (b - a) / n, x = a + i * h; return zona([[x, 0], [x + h, 0], [x + h, f(x + h)], [x, f(x)]], i % 2 ? '#f6b9be' : '#fdecee'); });
const q41 = x => x * x, s41 = x => 3 * Math.sin(x);
actividad({ id: '4.1', unidad: 'Unidad IV. Integración Numérica y Ecuaciones Diferenciales Ordinarias', tema: 'Regla del trapecio', titulo: 'Suma de trapecios',
  intro: 'Corta el área en trapecios y observa cómo se cierran las rendijas.',
  logro: 'Integras funciones y tablas, y estimas cuántos intervalos necesitas.',
  niveles: [
    ['Cierra las rendijas', 'Medidor de áreas', 'Resuelve dos retos.', 'Aumenta el número de trapecios y mira el error.', explorar([
      { t: 'Área bajo x^2 de 0 a 2. Logra un error menor que 1% con la menor cantidad de trapecios', c: [['n', 'Trapecios', 1, 16, 1, 1]], ver: v => { const T = trap(q41, 0, 2, v.n); return plano([-.2, 2.3, -.3, 5], [...caja(q41, 0, 2, v.n), curva(q41, '#2b2b2e')], { igual: false }) + rejilla(['Trapecios', 'Exacta', 'Error'], [[T.toFixed(4), '2.6667', ((T / (8 / 3) - 1) * 100).toFixed(2) + '%']]); }, meta: v => v.n === 8 ? '' : v.n < 8 ? 'El error todavía es de 1% o más.' : 'Cumple, pero se puede con menos.', sol: { n: 8 }, e: 'Con 8 trapecios el error es de 0.78%. Con 7 es de 1.02%.' },
      { t: 'Área bajo 3 sen x de 0 a π. Busca el menor n con error menor que 0.1', nota: 'El valor exacto es 6. La curva se abre hacia abajo.', c: [['n', 'Trapecios', 1, 16, 1, 2]], ver: v => { const T = trap(s41, 0, Math.PI, v.n); return plano([-.2, 3.4, -.3, 3.6], [...caja(s41, 0, Math.PI, v.n), curva(s41, '#2b2b2e')], { igual: false }) + rejilla(['Trapecios', 'Error'], [[T.toFixed(4), (T - 6).toFixed(4)]]); }, meta: v => v.n === 8 ? '' : v.n < 8 ? 'Las rendijas todavía suman 0.1 o más.' : 'Cumple, pero se puede con menos.', sol: { n: 8 }, e: 'El resultado queda por debajo, porque los trapecios caben dentro de la curva.' }])],
    ['Integra datos', 'Hidrógrafo', 'Resuelve seis ejercicios.', 'Primero y último cuentan una vez. Los interiores, dos.', capturar([
      { t: 'Dos trapecios para el área bajo x^2 de 0 a 2', nota: 'Valores: 0, 1 y 4, con h = 1.', c: [['Área', 3]], pista: '{1/2}(0 + 2 · 1 + 4).', e: 'El valor exacto es 2.667.' },
      { t: 'Profundidades de un río cada 2 m: 0, 1.2, 2.0, 2.4, 1.6, 0', c: [['Área (m²)', 14.4]], pista: 'h/2 = 1. Duplica los valores interiores.', e: '2(7.2) = 14.4.' },
      { t: 'Esa agua corre a 0.5 m/s. Calcula el caudal', nota: 'Área: 14.4 m².', c: [['m³/s', 7.2]], pista: 'Multiplica área por velocidad.', e: '14.4 · 0.5.' },
      () => { const d = Array.from({ length: 4 }, () => azar(1, 9)), h = elige([2, 4]); return { t: `Integra los datos ${d.join(', ')} con h = ${h}`, c: [['=', h / 2 * (d[0] + 2 * d[1] + 2 * d[2] + d[3])]], pista: `${h / 2}(primero + 2 · interiores + último).`, e: `${h / 2}(${d[0]} + ${2 * d[1]} + ${2 * d[2]} + ${d[3]}).` }; },
      { t: 'El error es 0.08 con n = 5. ¿Cuánto será con n = 10?', c: [['Error', .02]], pista: 'Se divide entre 4.', e: 'Es un método de orden 2.' },
      { t: 'Potencia de un aparato: 100 W, 300 W y 200 W, medida cada hora. Energía en dos horas', c: [['Wh', 450]], pista: '{1/2}(100 + 600 + 200).', e: 'La energía es la integral de la potencia.' }])],
    ['Reto final', 'Área conquistada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La regla del trapecio une los puntos con', 'Rectas', 'Parábolas', 'Cúbicas', 'Circunferencias', 'Cada par de puntos forma un trapecio.'],
      ['Los valores interiores se multiplican por', '2', '1', '4', '3', 'Pertenecen a dos trapecios.'],
      ['Si la curva se abre hacia arriba, el resultado es', 'Mayor que el real', 'Menor que el real', 'Exacto', 'Negativo', 'Las rectas quedan por encima.'],
      ['La regla es exacta para', 'Rectas', 'Parábolas', 'Exponenciales', 'Senos', 'Su error depende de la segunda derivada.'],
      ['Si n se triplica, el error se divide cerca de', '9', '3', '6', '27', '3^2 = 9.'],
      ['Con datos a distancias desiguales', 'Se suma cada trapecio por separado', 'No se puede integrar', 'Se usa el promedio de h', 'Se eliminan datos', 'Ancho por promedio de alturas.']])]] });
})();
