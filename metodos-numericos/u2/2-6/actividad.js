(() => {
const { actividad, cuestionario, rejilla, plano, curva, tramo, punto, explorar, capturar } = DIN;
const E26 = [[-3, 9.6], [-2, 3.2], [-1, 1.9], [0, -.4], [1, 1.8], [2, 3.3], [3, 9.5]], P26 = [[-2.5, 6.4], [-.5, .4], [1.5, 2.1], [2.6, 6.9]];
const ajusta = (D, g) => { const n = g + 1, M = Array.from({ length: n }, (_, i) => [...Array.from({ length: n }, (_, j) => D.reduce((s, [x]) => s + x ** (i + j), 0)), D.reduce((s, [x, y]) => s + y * x ** i, 0)]); for (let k = 0; k < n; k++) { let p = k; for (let i = k; i < n; i++) if (Math.abs(M[i][k]) > Math.abs(M[p][k])) p = i; [M[k], M[p]] = [M[p], M[k]]; for (let i = 0; i < n; i++) if (i !== k) { const q = M[i][k] / M[k][k]; for (let j = k; j <= n; j++) M[i][j] -= q * M[k][j]; } } const c = M.map((f, i) => f[n] / f[i]); return x => c.reduce((s, a, i) => s + a * x ** i, 0); };
const rmc = (f, D) => Math.sqrt(D.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0) / D.length);
actividad({ id: '2.6', unidad: 'Unidad II. Sistemas de Ecuaciones Lineales', tema: 'Regresión polinomial', titulo: 'Elige el grado',
  intro: 'Más grado no siempre es mejor. Aprende a detenerte a tiempo.',
  logro: 'Ajustas parábolas y eliges un grado que no copie el ruido.',
  niveles: [
    ['El grado justo', 'Ni más ni menos', 'Resuelve dos retos de ajuste.', 'Puntos negros: datos de ajuste. Círculos: datos de prueba que el modelo no conoce.', explorar([
      { t: 'Elige el grado con menor error en los datos de prueba', c: [['g', 'Grado', 1, 6, 1, 6]], ver: v => { const f = ajusta(E26, v.g); return plano([-3.4, 3.4, -4, 12], [curva(f), ...E26.map(p => punto(p, '#2b2b2e')), ...P26.map(p => punto(p, '#2b2b2e', { hueco: true, r: 5 }))], { igual: false, paso: [1, 4] }) + rejilla(['Error de ajuste', 'Error de prueba'], [[rmc(f, E26).toFixed(2), rmc(f, P26).toFixed(2)]]); }, meta: v => v.g === 2 ? '' : v.g === 1 ? 'La recta no sigue la forma de los datos. Hay subajuste.' : 'El ajuste mejora, pero la prueba empeora. Baja el grado.', sol: { g: 2 }, e: 'El grado 6 pasa por todos los puntos de ajuste y falla más con los nuevos.' },
      { t: 'Lleva la parábola y = c + a(x - 1)^2 a los datos', c: [['a', 'a', -2, 3, .5, -1], ['c', 'c', -2, 5, .5, 3]], ver: v => { const D = [[-1, 5.2], [0, 1.3], [1, 1.1], [2, 1.4], [3, 5.0]], f = x => v.c + v.a * (x - 1) ** 2; return plano([-2, 4, -3, 8], [curva(f), ...D.map(([x, y]) => tramo([x, y], [x, f(x)], '#8b8d92', { w: 2, guion: '4 4' })), ...D.map(p => punto(p, '#2b2b2e'))], { igual: false, paso: [1, 2] }) + rejilla(['Suma de cuadrados'], [[D.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0).toFixed(2)]]); }, meta: v => v.a !== 1 ? 'Revisa a: controla qué tan abierta es la parábola.' : v.c !== .5 && v.c !== 1 ? 'Revisa c: es la altura del vértice.' : '', sol: { a: 1, c: .5 }, e: 'Con a = 1 y c = 0.5 o 1, los residuos son pequeños.' }])],
    ['Ecuaciones normales', 'Constructor de modelos', 'Resuelve cinco ejercicios.', 'Datos: (-2, 9), (-1, 3), (0, 0), (1, 3), (2, 8).', capturar([
      { t: 'Datos (-2, 9), (-1, 3), (0, 0), (1, 3), (2, 8). Calcula las sumas', c: [['Σx^2 =', 10], ['Σx^4 =', 34], ['Σy =', 23], ['Σx^2y =', 74]], pista: 'Σx^2y = 36 + 3 + 0 + 3 + 32.', e: 'Σx y Σx^3 valen cero, porque los datos están centrados.' },
      { t: 'Resuelve 5a_0 + 10a_2 = 23, 10a_0 + 34a_2 = 74', c: [['a_0 =', .6], ['a_2 =', 2]], pista: 'Resta el doble de la primera a la segunda.', e: '14a_2 = 28.' },
      { t: 'Con y = 0.6 - 0.2x + 2x^2, calcula el valor del modelo en x = 2', c: [['y =', 8.2]], pista: '0.6 - 0.4 + 8.', e: 'El dato era 8: el residuo es -0.2.' },
      { t: '¿Cuántas ecuaciones normales tiene un ajuste de grado 4?', c: [['Ecuaciones', 5]], pista: 'Una por cada coeficiente.', e: 'De a_0 a a_4.' },
      { t: 'El modelo de rendimiento es y = 16 + 0.4u - 2u^2. ¿En qué u está el máximo?', c: [['u =', .1]], pista: 'Deriva: 0.4 - 4u = 0.', e: 'u = 0.4/4.' }])],
    ['Reto final', 'Buen modelista', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El sobreajuste ocurre cuando el modelo', 'Copia el ruido', 'Es demasiado simple', 'No tiene datos', 'Usa enteros', 'Falla con datos nuevos.'],
      ['Los datos de prueba', 'No se usan para ajustar', 'Son los más exactos', 'Se eliminan', 'Son los primeros', 'Sirven para evaluar el modelo.'],
      ['Con 7 puntos, un polinomio de grado 6', 'Pasa por todos', 'No existe', 'Es una recta', 'Tiene residuos grandes', 'Ya es interpolación.'],
      ['La regresión polinomial es lineal en', 'Los coeficientes', 'La variable x', 'Los residuos', 'El grado', 'Por eso basta resolver un sistema lineal.'],
      ['Al subir el grado, el error de ajuste', 'Nunca aumenta', 'Siempre aumenta', 'Se vuelve negativo', 'Es igual al de prueba', 'El de prueba sí puede aumentar.'],
      ['Centrar los datos ayuda a', 'Mejorar la condición del sistema', 'Cambiar los residuos', 'Quitar datos', 'Subir el grado', 'Reduce problemas de redondeo.']])]] });
})();
