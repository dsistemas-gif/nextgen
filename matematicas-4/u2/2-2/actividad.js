(() => {
const { actividad, clasificar, cuestionario, ordenar, azar, plano, curva, punto, seguido, explorar, capturar, rk, traza } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Ecuaciones Diferenciales de Primer Orden', tema: 'Ecuaciones lineales', titulo: 'El factor perfecto',
  intro: 'Un solo multiplicador convierte un lío en la derivada de un producto.',
  logro: 'Resuelves ecuaciones lineales y separas la parte transitoria de la permanente.',
  niveles: [
    ['Encuentra el factor', 'Llave maestra', 'Clasifica siete ecuaciones y ordena el método.', 'El factor es e elevado a la integral de P. Primero deja solo a y′.', seguido(clasificar(['e^{2x}', 'x^2', 'e^{x^2}', '1/x'], [
      ['y′ + 2y = x', 0, 'P = 2 y su integral es 2x.'], ['y′ + {2/x}y = 4x', 1, 'e^{2 ln x} = x^2.'], ['y′ + 2xy = x', 2, 'La integral de 2x es x^2.'], ['y′ - {1/x}y = x', 3, 'e^{-ln x} = 1/x.'], ['3y′ + 6y = 9', 0, 'Al dividir entre 3 queda P = 2.'], ['xy′ + 2y = 5', 1, 'Al dividir entre x queda P = 2/x.'], ['xy′ - y = x^3', 3, 'P = -1/x.']]), ordenar([
      ['Resuelve y′ + 3y = 6e^{-t} con y(0) = 0', 'Ya está en forma estándar', 'y = 3e^{-t} - 3e^{-3t}', 'Sin el factor no puedes integrar.', [['μ = e^{3t}', 'La integral de 3 es 3t.'], ['(e^{3t}y)′ = 6e^{2t}', 'El lado izquierdo es la derivada de un producto.'], ['e^{3t}y = 3e^{2t} + C', 'Se integra y se agrega la constante.'], ['y = 3e^{-t} + Ce^{-3t}', 'También se divide la constante.'], ['0 = 3 + C', 'Se usa la condición inicial.']]]]))],
    ['Ajusta y calcula', 'Domador de retrasos', 'Cumple dos retos y calcula cuatro resultados.', 'Primero mueve los controles. Después escribe.', (() => {
      const r = a => rk((t, z) => [6 * Math.exp(-t) - a * z[0]], [0], 6), ref = r(3), s = i => rk((t, z) => [200 + 10 * t - .1 * z[0]], [i], 40).map(q => [q[0], q[1] / 1000]);
      return seguido(explorar([
        { t: 'Ajusta el olvido para igualar la respuesta punteada', nota: 'Ecuación: y′ + ay = 6e^{-t}, con y(0) = 0. La curva gris es la campaña que se apaga.', c: [['a', 'Olvido a', .5, 6, .5, 1]], ver: v => plano([0, 6, 0, 6.2], [curva(t => 6 * Math.exp(-t), '#b9bbc0'), traza(ref, '#2b2b2e', { guion: '6 5' }), traza(r(v.a))], { igual: false }), meta: v => v.a === 3 ? '' : v.a < 3 ? 'Tu curva sube de más. La respuesta real olvida más rápido.' : 'Tu curva queda abajo. La respuesta real olvida más despacio.', sol: { a: 3 }, e: 'Con a = 3 la respuesta es 3e^{-t} - 3e^{-3t} y su máximo llega en t = 0.55.' },
        { t: 'Elige el inicio que no tiene parte transitoria', nota: 'Ecuación: S′ + 0.1S = 200 + 10t. La gráfica está en miles.', c: [['i', 'S(0)', 0, 5000, 500, 4000]], ver: v => plano([0, 40, 0, 6], [curva(t => 1 + .1 * t, '#8b8d92', { w: 2, guion: '6 5' }), traza(s(v.i)), punto([0, v.i / 1000], undefined, { r: 5 })], { igual: false, paso: [10, 1] }), meta: v => v.i === 1000 ? '' : 'La curva todavía se acerca a la recta punteada. Debe coincidir con ella desde el inicio.', sol: { i: 1000 }, e: 'S = 1000 + 100t + Ce^{-0.1t}. Con S(0) = 1000, C = 0.' }]), capturar([
        { t: 'Escribe 2y′ + 6y = 8 en forma estándar y′ + Py = Q', c: [['P =', 3], ['Q =', 4]], pista: 'Divide todo entre 2.', e: 'y′ + 3y = 4.' },
        () => { const a = azar(2, 5), e = azar(2, 6), y0 = azar(0, 1); return { t: `y′ + ${a}y = ${a * e}, y(0) = ${y0}. La solución es y = A + Ce^{-${a}t}`, c: [['A =', e], ['C =', y0 - e]], pista: 'A es el equilibrio. Después usa y(0) = A + C.', e: `y = ${e} + (${y0 - e})e^{-${a}t}.` }; },
        { t: 'x^2y = x^4 + C y además y(1) = 3. ¿Cuánto vale C?', c: [['C =', 2]], pista: 'Sustituye x = 1 y y = 3.', e: '3 = 1 + C.' },
        { t: 'y = 4 + 7e^{-0.5t}. ¿A qué valor se acerca?', c: [['y =', 4]], pista: 'La exponencial se apaga.', e: '4 es la parte permanente.' }])); })()],
    ['Reto final', 'Factor decisivo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En la forma estándar, el coeficiente de y′ es', '1', '0', 'P(x)', 'Cualquiera', 'Por eso primero se divide.'],
      ['El factor integrante es', 'e^{∫P dx}', '∫P dx', 'P · Q', 'e^{Q}', 'Convierte el lado izquierdo en la derivada de μy.'],
      ['Después de multiplicar por μ, el lado izquierdo es', '(μy)′', 'μ + y', 'μ′y′', 'Q', 'Es la regla del producto al revés.'],
      ['La parte transitoria', 'Depende del inicio y se apaga', 'Depende solo de la entrada', 'Crece siempre', 'Es la entrada', 'Es el término Ce^{-at} con a positiva.'],
      ['Una cuenta baja las primeras semanas de una buena campaña. Una causa posible es', 'La parte transitoria', 'Un error en la derivada', 'Que Q es cero', 'Que μ es negativo', 'Pesa el inicio, no la campaña.'],
      ['¿Qué ocurre si olvidas dividir C entre μ?', 'La función deja de ser solución', 'Nada', 'Solo cambia el dibujo', 'La ecuación se vuelve exacta', 'La constante va dentro del paréntesis.']])]] });
})();
