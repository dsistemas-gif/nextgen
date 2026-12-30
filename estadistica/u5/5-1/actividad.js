(() => {
const { actividad, clasificar, cuestionario, rejilla, N, plano, curva, tramo, punto, seguido, explorar, capturar } = DIN;
const D1 = [[1, 3], [2, 4], [3, 8], [4, 9], [5, 11]], D2 = [[1, 12], [2, 9], [3, 9], [4, 5], [5, 5]];
const sce = (P, a, b) => P.reduce((t, [x, y]) => t + (y - a - b * x) ** 2, 0);
const recta = (P, v, w) => plano(w, [...P.map(([x, y]) => tramo([x, y], [x, v.a + v.b * x], '#8b8d92', { w: 2, guion: '4 4' })), curva(x => v.a + v.b * x), ...P.map(q => punto(q, '#2b2b2e', { r: 5 }))], { igual: false, paso: [1, 2] }) + rejilla(['Modelo', 'Suma de cuadrados'], [[`ŷ = ${N(v.a)} ${v.b < 0 ? '−' : '+'} ${N(Math.abs(v.b))}x`, sce(P, v.a, v.b).toFixed(2)]]);
actividad({ id: '5.1', unidad: 'Unidad V. Regresión lineal simple y múltiple', tema: 'Regresión lineal simple', titulo: 'Traza la mejor recta',
  intro: 'De todas las rectas posibles, solo una se equivoca lo menos posible.',
  logro: 'Ajustas una recta por mínimos cuadrados y la interpretas.',
  niveles: [
    ['Mueve la recta', 'Trazo firme', 'Ajusta dos rectas a mano.', 'Las líneas punteadas son los residuos. Haz pequeña la suma de sus cuadrados.', explorar([
      { t: 'Anuncios y ventas: logra una suma de cuadrados de 2.2 o menos', c: [['a', 'Ordenada, b_0', -2, 6, .1, 5], ['b', 'Pendiente, b_1', -1, 4, .1, 0]], ver: v => recta(D1, v, [0, 6, 0, 14]), meta: v => sce(D1, v.a, v.b) <= 2.2 ? '' : v.b < 1.8 ? 'La recta sube muy poco. Aumenta la pendiente.' : v.b > 2.4 ? 'La recta sube demasiado.' : 'La pendiente va bien. Mueve la ordenada.', sol: { a: .7, b: 2.1 }, e: 'La mejor recta es ŷ = 0.7 + 2.1x, con una suma de 1.90.' },
      { t: 'Precio y demanda: logra una suma de cuadrados de 3.8 o menos', nota: 'Cuando el precio sube, la demanda baja.', c: [['a', 'Ordenada, b_0', 6, 18, .1, 8], ['b', 'Pendiente, b_1', -4, 2, .1, 0]], ver: v => recta(D2, v, [0, 6, 0, 16]), meta: v => sce(D2, v.a, v.b) <= 3.8 ? '' : v.b > -1.5 ? 'La recta debe bajar más.' : v.b < -2.1 ? 'La recta baja demasiado.' : 'La pendiente va bien. Mueve la ordenada.', sol: { a: 13.4, b: -1.8 }, e: 'La mejor recta es ŷ = 13.4 - 1.8x. Cada peso más se asocia con 1.8 unidades menos.' }])],
    ['Calcula los coeficientes', 'Mínimos cuadrados', 'Resuelve seis ejercicios.', 'b_1 = S_{xy}/S_{xx} y b_0 = ȳ - b_1 x̄.', capturar([
      { t: 'S_{xy} = 60 y S_{xx} = 20. Calcula la pendiente', c: [['b_1 =', 3]], pista: 'Divide.', e: '60/20 = 3.' },
      { t: 'Con b_1 = 3, x̄ = 4 y ȳ = 17, calcula la ordenada', c: [['b_0 =', 5]], pista: '17 - 3(4).', e: '17 - 12 = 5.' },
      { t: 'Con ŷ = 5 + 3x, predice y para x = 6', c: [['ŷ =', 23]], pista: '5 + 3(6).', e: '5 + 18 = 23.' },
      { t: 'El valor real en x = 6 fue 21. Calcula el residuo', c: [['e =', -2]], pista: 'Real menos estimado.', e: '21 - 23 = -2: quedó abajo de la recta.' },
      { t: 'Puntos (1, 2), (2, 4) y (3, 9). Calcula S_{xx}, S_{xy} y la pendiente', c: [['S_{xx} =', 2], ['S_{xy} =', 7], ['b_1 =', 3.5]], pista: 'x̄ = 2 y ȳ = 5.', e: '(-1)(-3) + 0 + (1)(4) = 7 y 7/2 = 3.5.' },
      { t: 'S_{xy} = 24, S_{xx} = 16 y S_{yy} = 49. Calcula r', c: [['r =', 24 / 28]], pista: '√(16 · 49) = 28.', e: '24/28 = 0.86: relación positiva y fuerte.' }])],
    ['¿Qué dice la recta?', 'Intérprete de modelos', 'Clasifica ocho lecturas y responde seis preguntas.', 'Modelo: calificación = 50.9 + 4.38 · horas, con datos de 2 a 9 horas.', seguido(clasificar(['Lectura correcta', 'Lectura incorrecta'], [
      ['Una hora más se asocia con 4.38 puntos más, en promedio', 0, 'Es el significado de la pendiente.'], ['Todo alumno sube 4.38 puntos por hora', 1, 'Es un promedio, no una regla para cada persona.'], ['Con 20 horas se obtienen 138.5 puntos', 1, 'Está fuera de los datos y pasa de 100.'], ['Con 5 horas se estima una calificación de 72.8', 0, '50.9 + 21.9 = 72.8.'], ['La recta pasa por el punto de los promedios', 0, 'Siempre pasa por (x̄, ȳ).'], ['Un residuo negativo indica un error de cálculo', 1, 'Solo indica un punto abajo de la recta.'], ['Los datos demuestran que estudiar es la única causa', 1, 'La regresión muestra asociación.'], ['Si r = 0, puede existir una relación curva', 0, 'r solo mide relación lineal.']]), cuestionario([
      ['La variable que se quiere predecir es', 'La dependiente, y', 'La independiente, x', 'El residuo', 'La pendiente', 'x es la que explica.'],
      ['¿Por qué se elevan los residuos al cuadrado?', 'Para que no se cancelen', 'Para que sean más', 'Para quitar decimales', 'Por costumbre', 'Los positivos y negativos se anularían.'],
      ['r = -0.95 indica una relación', 'Fuerte y negativa', 'Débil y negativa', 'Fuerte y positiva', 'Inexistente', 'Cuando una sube, la otra baja.'],
      ['Predecir fuera del rango de los datos se llama', 'Extrapolar', 'Interpolar', 'Redondear', 'Estimar puntualmente', 'Es riesgoso: la relación puede cambiar.'],
      ['La suma de los residuos de la mejor recta es', '0', '1', 'S_{xx}', 'El promedio', 'Lo que sobra arriba falta abajo.'],
      ['Si la pendiente vale 0', 'x no ayuda a predecir y con una recta', 'y vale 0', 'x vale 0', 'La relación es perfecta', 'La recta es horizontal.']]))]] });
})();
