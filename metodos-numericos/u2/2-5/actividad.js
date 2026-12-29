(() => {
const { actividad, cuestionario, rejilla, azar, elige, plano, curva, tramo, punto, explorar, capturar } = DIN;
const D25 = [[1, 3], [2, 5], [3, 6], [4, 8], [5, 8]], sr = (m, b, D) => D.reduce((s, [x, y]) => s + (y - b - m * x) ** 2, 0);
actividad({ id: '2.5', unidad: 'Unidad II. Sistemas de Ecuaciones Lineales', tema: 'Regresión lineal', titulo: 'Ajusta la recta',
  intro: 'Ningún punto está de acuerdo con los demás. Encuentra la recta que los concilia.',
  logro: 'Ajustas rectas de mínimos cuadrados e interpretas R^2.',
  niveles: [
    ['A ojo y con números', 'Buen ojo', 'Ajusta dos rectas.', 'Las líneas punteadas son los residuos. Reduce la suma de sus cuadrados.', explorar([
      { t: 'Consigue una suma de cuadrados de 1.15 o menos', nota: 'La mejor recta pasa por el punto promedio, (3, 6).', c: [['m', 'Pendiente', 0, 3, .1, .5], ['b', 'Ordenada', 0, 6, .1, 2]], ver: v => plano([0, 6, 0, 10], [curva(x => v.b + v.m * x), ...D25.map(([x, y]) => tramo([x, y], [x, v.b + v.m * x], '#8b8d92', { w: 2, guion: '4 4' })), ...D25.map(p => punto(p, '#2b2b2e')), punto([3, 6], '#e30613', { r: 10, hueco: true }), punto([3, 6], '#2b2b2e')], { igual: false, paso: [1, 2] }) + rejilla(['Suma de cuadrados', 'R²'], [[sr(v.m, v.b, D25).toFixed(2), (1 - sr(v.m, v.b, D25) / 18).toFixed(3)]]), meta: v => sr(v.m, v.b, D25) <= 1.15 ? '' : Math.abs(v.b + 3 * v.m - 6) > .15 ? 'La recta no pasa por el punto promedio, (3, 6).' : 'Pasa por el promedio. Ahora ajusta la inclinación.', sol: { m: 1.3, b: 2.1 }, e: 'La mejor recta es y = 2.1 + 1.3x, con suma 1.10.' },
      { t: 'Calibra un sensor: ajusta y = mx con los datos (1, 2.1), (2, 3.9), (3, 6.1)', c: [['m', 'Pendiente', 0, 4, .1, 1]], ver: v => { const D = [[1, 2.1], [2, 3.9], [3, 6.1]]; return plano([0, 4, 0, 8], [curva(x => v.m * x), ...D.map(([x, y]) => tramo([x, y], [x, v.m * x], '#8b8d92', { w: 2, guion: '4 4' })), ...D.map(p => punto(p, '#2b2b2e'))], { igual: false }) + rejilla(['Suma de cuadrados'], [[sr(v.m, 0, D).toFixed(3)]]); }, meta: v => v.m === 2 ? '' : v.m < 2 ? 'La recta queda por debajo de los puntos.' : 'La recta queda por encima de los puntos.', sol: { m: 2 }, e: 'La pendiente exacta es Σxy/Σx² = 28.2/14 = 2.014.' }])],
    ['Calcula el ajuste', 'Mínimo exacto', 'Resuelve seis ejercicios.', 'Datos: (0, 1), (1, 2), (2, 6). Escribe dos decimales si hace falta.', capturar([
      { t: 'Datos (0, 1), (1, 2), (2, 6). Calcula las sumas', c: [['Σx =', 3], ['Σy =', 9], ['Σxy =', 14], ['Σx^2 =', 5]], pista: 'Σxy = 0 + 2 + 12.', e: 'Con n = 3 ya tienes todo.' },
      { t: 'Calcula la pendiente', nota: 'n = 3, Σx = 3, Σy = 9, Σxy = 14, Σx² = 5.', c: [['a_1 =', 2.5]], pista: '(3 · 14 - 3 · 9)/(3 · 5 - 9).', e: '15/6 = 2.5.' },
      { t: 'Calcula la ordenada', nota: 'El promedio de x es 1 y el de y, 3.', c: [['a_0 =', .5]], pista: 'a_0 = promedio de y - a_1 · promedio de x.', e: '3 - 2.5 = 0.5.' },
      () => { const x = azar(2, 6), d = elige([-2, -1, 1, 2]); return { t: `Modelo y = 3 + 2x. ¿Cuál es el residuo del punto (${x}, ${3 + 2 * x + d})?`, c: [['Residuo', d]], pista: 'Valor medido menos valor del modelo.', e: `${3 + 2 * x + d} - ${3 + 2 * x} = ${d}.` }; },
      { t: 'S_r = 6 y S_t = 40. Calcula R^2', c: [['R^2 =', .85]], pista: '1 - 6/40.', e: 'La recta explica 85% de la variación.' },
      { t: 'Ventas de helado: y = -77.2 + 4.9x, con datos de 24 a 32 °C. Predice con 30 °C', c: [['Helados', 69.8]], pista: '4.9 · 30 = 147.', e: 'Está dentro del intervalo de los datos, así que es razonable.' }])],
    ['Reto final', 'Tendencia clara', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Los mínimos cuadrados minimizan', 'La suma de los residuos al cuadrado', 'La pendiente', 'El número de datos', 'El valor de y', 'Al cuadrado, los signos no se cancelan.'],
      ['La recta ajustada siempre pasa por', 'El punto promedio', 'El primer dato', 'El origen', 'Todos los datos', 'Por el promedio de x y el de y.'],
      ['R^2 = 0.9 significa que el modelo', 'Explica 90% de la variación', 'Acierta 9 de cada 10 veces', 'Tiene 90 datos', 'Prueba una causa', 'No demuestra que x cause y.'],
      ['Usar el modelo fuera de los datos se llama', 'Extrapolar', 'Interpolar', 'Calibrar', 'Pivotear', 'Es arriesgado aunque el ajuste sea bueno.'],
      ['Si los residuos forman una U', 'La recta no es el modelo adecuado', 'El ajuste es perfecto', 'Faltan cifras', 'La pendiente es cero', 'Conviene probar una curva.'],
      ['Para ajustar y = ae^{bx} con una recta se usa', 'El logaritmo de y', 'El cuadrado de y', 'El recíproco de x', 'La raíz de x', 'ln y = ln a + bx.']])]] });
})();
