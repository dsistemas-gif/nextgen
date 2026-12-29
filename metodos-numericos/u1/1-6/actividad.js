(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, tramo, punto, seguido, explorar, capturar } = DIN;
const g16 = x => x * x - 6, corte = (a, b) => b - g16(b) * (b - a) / (g16(b) - g16(a));
const vista16 = v => { const s = corte(v.a, v.b), w = [-4.5, 5, -8, 14], m = v.a + v.b; return plano(w, [curva(g16, '#2b2b2e'), v.a !== v.b ? tramo([-4.5, g16(v.a) + m * (-4.5 - v.a)], [5, g16(v.a) + m * (5 - v.a)]) : null, punto([v.a, g16(v.a)], '#2b2b2e'), punto([v.b, g16(v.b)], '#2b2b2e'), isFinite(s) && s > -4.5 && s < 5 ? punto([s, 0]) : null], { igual: false, paso: [1, 4] }) + rejilla(['f(x_0)', 'f(x_1)', 'x_2'], [[N(g16(v.a)), N(g16(v.b)), isFinite(s) ? N(s) : 'No existe']]); };
actividad({ id: '1.6', unidad: 'Unidad I. Introducción a los Métodos Numéricos', tema: 'Método de la secante', titulo: 'Dos puntos, una recta',
  intro: 'Sin derivada también se puede. Bastan dos puntos y una regla.',
  logro: 'Aplicas la secante y eliges el mejor método para cada caso.',
  niveles: [
    ['Traza la secante', 'Buen trazo', 'Mueve dos puntos en dos retos.', 'La recta por los dos puntos corta el eje en x_2.', explorar([
      { t: 'f(x) = x^2 - 6. Logra que la secante corte el eje en 2.4', nota: 'La raíz es 2.449. Usa puntos cercanos a ella.', c: [['a', 'x_0', -4, 4, .5, 0], ['b', 'x_1', -4, 4, .5, 4]], ver: vista16, meta: v => v.a === v.b ? 'Los dos puntos deben ser distintos.' : Math.abs(corte(v.a, v.b) - 2.4) < .001 ? '' : 'x_2 todavía no es 2.4. Prueba con los enteros que rodean la raíz.', sol: { a: 2, b: 3 }, e: '3 - 3 · {1/5} = 2.4.' },
      { t: 'Haz fallar el método: que la secante nunca corte el eje', c: [['a', 'x_0', -4, 4, .5, 1], ['b', 'x_1', -4, 4, .5, 3]], ver: vista16, meta: v => v.a === v.b ? 'Los dos puntos deben ser distintos.' : v.a === -v.b ? '' : 'La recta todavía está inclinada. Busca dos puntos a la misma altura.', sol: { a: -2, b: 2 }, e: 'Si f(x_0) = f(x_1), el denominador es cero y la recta es horizontal.' }])],
    ['Calcula y elige', 'Estratega', 'Resuelve cuatro ejercicios y clasifica seis situaciones.', 'Primero calcula. Después elige el método más conveniente.', seguido(capturar([
      { t: 'f(x) = x^2 - 5, x_0 = 2, x_1 = 3. Calcula x_2', c: [['x_2 =', 2.2]], pista: 'f(2) = -1 y f(3) = 4.', e: '3 - 4 · 1/5 = 2.2.' },
      { t: 'f(x_0) = -3, f(x_1) = 3, x_0 = 1, x_1 = 5. Calcula x_2', c: [['x_2 =', 3]], pista: 'Los valores son simétricos.', e: 'La recta cruza justo a la mitad.' },
      { t: 'Un horno llega a 160 °C en la marca 3 y a 200 °C en la marca 5. ¿Qué marca propone la secante para 190 °C?', c: [['Marca', 4.5]], pista: 'Cada marca aporta 20 °C.', e: '5 - 10/20 = 4.5.' },
      () => { const k = azar(2, 5); return { t: `f(x) = x^2 - ${k * k + 1}, x_0 = ${k}, x_1 = ${k + 1}. Calcula x_2`, c: [['x_2 =', k + 1 / (2 * k + 1)]], pista: `f(${k}) = -1 y f(${k + 1}) = ${2 * k}.`, e: `${k} + 1/${2 * k + 1}.` }; }]), clasificar(['Bisección', 'Newton-Raphson', 'Secante'], [
      ['Necesitas garantía y conoces un cambio de signo', 0, 'Es la única que no puede fallar.'], ['La derivada es fácil y tienes un buen inicio', 1, 'Aprovecha la convergencia cuadrática.'], ['La función es un programa sin derivada y cada evaluación es costosa', 2, 'Una evaluación por paso y sin derivada.'], ['Quieres saber de antemano cuántos pasos harás', 0, 'n es al menos log_2 de la longitud entre la tolerancia.'], ['Un aparato solo entrega mediciones y quieres pocas pruebas', 2, 'Usa las dos últimas mediciones.'], ['Calcular √a en un procesador', 1, 'El promedio de x y a/x converge muy rápido.']]))],
    ['Reto final', 'Trío completo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La secante aproxima la derivada con', 'La pendiente entre dos puntos', 'El punto medio', 'Una integral', 'La segunda derivada', 'Usa las dos últimas aproximaciones.'],
      ['Su orden de convergencia es cercano a', '1.618', '1', '2', '4', 'Está entre la bisección y Newton.'],
      ['¿Cuántas evaluaciones nuevas hace por paso?', 'Una', 'Dos', 'Tres', 'Ninguna', 'La otra ya se había calculado.'],
      ['¿Los puntos iniciales deben encerrar la raíz?', 'No', 'Sí, siempre', 'Solo si f es lineal', 'Solo si f es positiva', 'Por eso también puede divergir.'],
      ['Un método híbrido como Brent combina', 'Seguridad y rapidez', 'Dos funciones', 'Dos raíces', 'Integrales y derivadas', 'Usa la bisección cuando algo sale mal.'],
      ['Si f(x_0) y f(x_1) son casi iguales', 'El siguiente punto queda muy lejos', 'Se encontró la raíz', 'El método termina bien', 'Conviene restar más', 'El denominador se acerca a cero.']])]] });
})();
