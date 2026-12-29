(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, punto, explorar, capturar, rk, traza, campo } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Introducción a las Ecuaciones Diferenciales', tema: 'Problemas de valor inicial', titulo: 'Elige tu curva',
  intro: 'El campo de direcciones marca el camino. Tú decides desde dónde empezar.',
  logro: 'Usas la condición inicial para elegir una solución y la aproximas con Euler.',
  niveles: [
    ['Navega el campo', 'Navegante', 'Consigue tres retos con controles.', 'Mueve el control y observa la curva roja. Debe pasar por el punto marcado.', (() => {
      const f = y => .5 * y * (1 - y / 4), g = (t, y) => t - y, meta1 = rk((t, z) => [f(z[0])], [.5], 4).at(-1), meta2 = rk((t, z) => [g(t, z[0])], [2], 1.5).at(-1);
      return explorar([
        { t: 'Elige y(0) para pasar por el punto', nota: 'Ecuación: y′ = 0.5y(1 - y/4).', c: [['a', 'y(0)', 0, 6, .1, 3]], ver: v => plano([0, 10, -.5, 6.5], [campo((x, y) => [1, f(y)]), traza(rk((t, z) => [f(z[0])], [v.a], 10)), punto([0, v.a], undefined, { r: 5 }), punto(meta1, '#2b2b2e')], { igual: false, paso: [2, 1] }), meta: v => v.a === .5 ? '' : v.a > .5 ? 'La curva pasa arriba del punto. Empieza más abajo.' : 'La curva pasa abajo del punto. Empieza más arriba.', sol: { a: .5 }, e: 'Con y(0) = 0.5 la solución pasa por el punto y después se acerca a 4.' },
        { t: 'Otro campo, otro inicio', nota: 'Ecuación: y′ = t - y.', c: [['a', 'y(0)', -2, 4, .5, -1]], ver: v => plano([0, 5, -2.5, 4.5], [campo((x, y) => [1, g(x, y)]), traza(rk((t, z) => [g(t, z[0])], [v.a], 5)), punto([0, v.a], undefined, { r: 5 }), punto(meta2, '#2b2b2e')], { igual: false }), meta: v => v.a === 2 ? '' : 'La curva no toca el punto. Compara su altura con la del punto en ese instante.', sol: { a: 2 }, e: 'La solución es y = t - 1 + 3e^{-t}. Todas se acercan a la recta t - 1.' },
        { t: 'Usa los pasos necesarios para que Euler falle menos de 10%', nota: 'Ecuación: y′ = 0.5y, y(0) = 1, hasta t = 4. La curva gris es exacta.', c: [['n', 'Número de pasos', 1, 40, 1, 2]], ver: v => { const h = 4 / v.n, P = [[0, 1]]; for (let i = 0; i < v.n; i++) P.push([(i + 1) * h, P[i][1] * (1 + .5 * h)]); return plano([0, 4, 0, 8], [curva(x => Math.exp(.5 * x), '#8b8d92'), traza(P), ...(v.n < 13 ? P.map(q => punto(q, undefined, { r: 4 })) : [])], { igual: false }) + rejilla(['Paso h', 'Euler', 'Exacto', 'Error'], [[N(h), N(P.at(-1)[1]), '7.389', N(Math.round((1 - P.at(-1)[1] / Math.exp(2)) * 1000) / 10) + '%']]); }, meta: v => 1 - (1 + 2 / v.n) ** v.n / Math.exp(2) < .1 ? '' : 'El error todavía es de 10% o más. Usa más pasos.', sol: { n: 25 }, e: 'Un paso más pequeño reduce el error, a cambio de más cálculos.' }]); })()],
    ['Paso a paso con Euler', 'Calculista', 'Calcula seis resultados.', 'y nueva = y actual + h · pendiente actual.', capturar([
      { t: 'y′ = 0.1y, y(0) = 1000, h = 1. Calcula dos pasos', c: [['y_1 =', 1100], ['y_2 =', 1210]], pista: 'Primera pendiente: 0.1 · 1000 = 100.', e: '1000 + 100 y luego 1100 + 110.' },
      () => { const a = azar(2, 6); return { t: `y′ = t + y, y(0) = ${a}, h = 0.1. Calcula y_1`, c: [['y_1 =', a * 1.1]], pista: 'En el inicio t = 0.', e: `${a} + 0.1(0 + ${a}).` }; },
      { t: 'y′ = 6 - 2y, y(0) = 1, h = 0.5. Calcula y_1', c: [['y_1 =', 3]], pista: 'Pendiente inicial: 6 - 2 = 4.', e: '1 + 0.5 · 4 = 3. Llegó de un salto al equilibrio: el paso es muy grande.' },
      { t: 'y = 3 + Ce^{-2t} y y(0) = 1. Encuentra C', c: [['C =', -2]], pista: '3 + C = 1.', e: 'Solución: y = 3 - 2e^{-2t}.' },
      { t: '¿Qué pendiente tiene el campo de y′ = t^2 - y en el punto (3, 5)?', c: [['Pendiente', 4]], pista: 'Sustituye t = 3 y y = 5.', e: '9 - 5 = 4.' },
      { t: 'y = c_1cos t + c_2sen t, y(0) = 4, y′(0) = -1. Encuentra las constantes', c: [['c_1 =', 4], ['c_2 =', -1]], pista: 'En t = 0 el coseno vale 1 y el seno, 0.', e: 'y(0) = c_1 y y′(0) = c_2.' }])],
    ['Reto final', 'Curva propia', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un problema de valor inicial reúne', 'La ecuación y un dato de partida', 'Dos ecuaciones sin datos', 'Una integral y una gráfica', 'Solo la solución general', 'El dato elige una curva de la familia.'],
      ['Si f y su derivada parcial son continuas, dos soluciones distintas', 'No se cruzan', 'Se cruzan una vez', 'Son paralelas', 'Son iguales', 'Lo garantiza la unicidad.'],
      ['En el campo de direcciones, un segmento horizontal significa', 'Derivada cero', 'Derivada infinita', 'y = 0', 'Que no hay solución', 'La pendiente ahí vale 0.'],
      ['Para una curva que se dobla hacia arriba, Euler suele quedar', 'Abajo del valor exacto', 'Arriba del valor exacto', 'Exacto', 'En cero', 'Las rectas tangentes quedan debajo de la curva.'],
      ['Si reduces el paso a la mitad y el resultado casi no cambia', 'El paso era adecuado', 'Hay un error', 'La ecuación no tiene solución', 'Debes duplicar el paso', 'Es una forma práctica de comprobarlo.'],
      ['¿Cuántos datos iniciales necesita y″ + y = 0?', 'Dos', 'Uno', 'Ninguno', 'Tres', 'La posición y la velocidad.']])]] });
})();
