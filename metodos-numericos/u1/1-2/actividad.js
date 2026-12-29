(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, punto, zona, explorar, capturar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a los Métodos Numéricos', tema: 'Propagación de errores', titulo: 'Efecto en cadena',
  intro: 'Un error pequeño entra en una fórmula. Averigua de qué tamaño sale.',
  logro: 'Calculas cuánto crece un error y evitas la pérdida de cifras.',
  niveles: [
    ['El amplificador', 'Control fino', 'Resuelve dos retos con controles.', 'El error del resultado depende del error de entrada y de la pendiente.', explorar([
      { t: 'Una lámina mide 10 cm de lado. ¿Qué error de medida permite un error de área de 4 cm²?', nota: 'Usa la regla ΔA ≈ 2L · ΔL.', c: [['d', 'Error del lado (cm)', .05, 1, .05, .8]], ver: v => { const s = 10 + v.d * 1, q = 10 - v.d; return plano([0, 12, 0, 12], [zona([[0, 0], [s, 0], [s, s], [0, s]], '#f6b9be'), zona([[0, 0], [q, 0], [q, q], [0, q]], '#fff', '#e30613', { op: 1 }), zona([[0, 0], [10, 0], [10, 10], [0, 10]], 'none', '#2b2b2e', { guion: '6 5' })], { paso: 2 }) + rejilla(['Área', 'Error aproximado'], [['100 cm²', '± ' + N(20 * v.d) + ' cm²']]); }, meta: v => Math.abs(20 * v.d - 4) < 1e-6 ? '' : 20 * v.d > 4 ? 'El área varía demasiado. Mide con más cuidado.' : 'Es más exacto de lo que se pide. Busca justo 4 cm².', sol: { d: .2 }, e: '2 · 10 · 0.2 = 4. Un 2% en el lado produce 4% en el área.' },
      { t: 'En f(x) = {x^2/2}, encuentra dónde el error se multiplica por 3', nota: 'La franja del eje x siempre mide lo mismo. Observa la del eje y.', c: [['x', 'x', 0, 4, .5, 1]], ver: v => { const f = x => x * x / 2, a = Math.max(0, v.x - .2), b = v.x + .2; return plano([-.5, 5, -.5, 10], [zona([[a, 0], [b, 0], [b, f(b)], [a, f(a)]], '#d4d6da', '#8b8d92'), zona([[0, f(a)], [a, f(a)], [b, f(b)], [0, f(b)]]), curva(f, '#2b2b2e'), punto([v.x, f(v.x)])], { igual: false, paso: [1, 2] }) + rejilla(['Pendiente', 'Error de x', 'Error de f'], [[N(v.x), '0.2', N(.2 * v.x)]]); }, meta: v => v.x === 3 ? '' : v.x < 3 ? 'La pendiente todavía es menor que 3.' : 'La pendiente ya pasó de 3.', sol: { x: 3 }, e: "f'(x) = x, así que en x = 3 el error se triplica." }])],
    ['Calcula la cadena', 'Calibrador', 'Resuelve seis ejercicios.', 'En sumas y restas se suman los errores absolutos. En productos, los relativos.', capturar([
      () => { const a = azar(2, 9) / 10, b = azar(1, 9) / 10; return { t: `x = 40 ± ${a}, y = 15 ± ${b}. Error máximo de x - y`, c: [['±', a + b]], pista: 'También en la resta se suman.', e: `${a} + ${b} = ${N(a + b)}.` }; },
      { t: 'La base tiene 2% de error y la altura, 3%. ¿Cuánto tiene el área?', c: [['%', 5]], pista: 'Es un producto.', e: '2% + 3%.' },
      { t: 'El radio de una esfera tiene 1% de error. ¿Cuánto tiene su volumen?', c: [['%', 3]], pista: 'El volumen depende de r^3.', e: 'El exponente multiplica el error relativo.' },
      { t: 'f(x) = x^3, con x = 2 ± 0.05. Estima el error de f', c: [['±', .6]], pista: "f'(2) = 12.", e: '12 · 0.05 = 0.6.' },
      { t: 'Con cinco cifras, √10001 = 100.00. Calcula √10001 - √10000 de forma directa', c: [['Resultado', 0]], pista: 'Resta 100.00 - 100.00.', e: 'Se perdieron todas las cifras. Es la cancelación.' },
      { t: 'Ahora usa {1/√10001 + √10000}. ¿Cuántas milésimas da?', nota: 'La suma de las dos raíces vale 200.', c: [['Milésimas', 5]], pista: '1/200 = 0.005.', e: 'La expresión reescrita conserva las cifras.' }])],
    ['Reto final', 'Eslabón fuerte', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Al restar dos medidas, sus errores absolutos', 'Se suman en el peor caso', 'Se restan', 'Se cancelan', 'Se multiplican', 'Un error puede ir hacia arriba y el otro hacia abajo.'],
      ['Al multiplicar dos medidas se suman los errores', 'Relativos', 'Absolutos', 'De redondeo', 'De truncamiento', 'De forma aproximada.'],
      ['¿Qué indica cuánto amplifica una función el error?', 'Su derivada', 'Su dominio', 'Su raíz', 'Su integral', "Δf ≈ |f'(x)| Δx."],
      ['La cancelación ocurre al', 'Restar números casi iguales', 'Sumar números grandes', 'Multiplicar por cero', 'Dividir entre dos', 'Quedan solo las cifras dudosas.'],
      ['El radio pesa 4% en el error y la altura, 1%. ¿Qué conviene medir mejor?', 'El radio', 'La altura', 'Las dos igual', 'Ninguna', 'Se mejora primero lo que más aporta.'],
      ['Para evitar la cancelación conviene', 'Reescribir la expresión', 'Usar menos cifras', 'Restar dos veces', 'Redondear antes', 'Por ejemplo, multiplicando por el conjugado.']])]] });
})();
