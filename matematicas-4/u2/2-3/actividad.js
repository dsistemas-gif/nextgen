(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, punto, seguido, explorar, capturar, traza } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Ecuaciones Diferenciales de Primer Orden', tema: 'Ecuaciones exactas', titulo: 'Detector de exactitud',
  intro: 'Detrás de una ecuación exacta hay un mapa de curvas de nivel. Encuéntralo.',
  logro: 'Aplicas la prueba de exactitud y reconstruyes la función potencial.',
  niveles: [
    ['La prueba', 'Inspector', 'Examina ocho ecuaciones.', 'Compara la derivada de M respecto a y con la de N respecto a x.', clasificar(['Es exacta', 'No es exacta'], [
      ['y dx + x dy = 0', 0, '1 = 1. F = xy.'], ['y dx - x dy = 0', 1, '1 y -1.'], ['2xy dx + x^2 dy = 0', 0, '2x = 2x. F = x^2y.'], ['(2x + y)dx + (x + 2y)dy = 0', 0, '1 = 1.'], ['2y dx + x dy = 0', 1, '2 y 1. Se corrige al multiplicar por x.'], ['(3x^2 + y)dx + (x + 4)dy = 0', 0, '1 = 1.'], ['xy dx + x^2 dy = 0', 1, 'x y 2x.'], ['cos(x)dx + e^y dy = 0', 0, '0 = 0. Las separables escritas así siempre son exactas.']])],
    ['Sigue la curva', 'Explorador de niveles', 'Cumple dos retos y calcula cinco resultados.', 'F no debe cambiar mientras te mueves.', seguido(explorar([
      { t: 'Baja x hasta 2 sin cambiar el alcance', nota: 'Alcance: F = 4x + 6y + xy. Empiezas en (4, 6), con F = 76.', c: [['x', 'Gasto en video', 0, 8, .5, 4], ['y', 'Gasto en buscadores', 0, 12, .5, 6]], ver: v => plano([0, 9, 0, 12], [curva(x => (76 - 4 * x) / (6 + x)), punto([4, 6], '#8b8d92'), punto([v.x, v.y], '#2b2b2e', { r: 7 })], { igual: false, paso: [1, 2] }) + rejilla(['x', 'y', 'F'], [[N(v.x), N(v.y), N(4 * v.x + 6 * v.y + v.x * v.y)]]), meta: v => v.x !== 2 ? 'El reto pide x = 2.' : v.y === 8.5 ? '' : 'F ya no vale 76. Ajusta y.', sol: { x: 2, y: 8.5 }, e: '8 + 6y + 2y = 76, entonces y = 8.5.' },
      { t: 'Llega a x = -1 sin salir de la elipse, por la parte de arriba', nota: 'F = x^2 + xy + y^2 = 3. Empiezas en (1, 1).', c: [['x', 'x', -2, 2, .5, 1], ['y', 'y', -2, 2, .5, 1]], ver: v => plano([-3, 3, -2.5, 2.5], [traza(Array.from({ length: 91 }, (_, k) => { const a = k * Math.PI / 45, r = Math.sqrt(3 / (1 + Math.sin(a) * Math.cos(a))); return [r * Math.cos(a), r * Math.sin(a)]; })), punto([1, 1], '#8b8d92'), punto([v.x, v.y], '#2b2b2e', { r: 7 })]) + rejilla(['x', 'y', 'F'], [[N(v.x), N(v.y), N(v.x ** 2 + v.x * v.y + v.y ** 2)]]), meta: v => v.x !== -1 ? 'El reto pide x = -1.' : v.y === 2 ? '' : v.y === -1 ? 'Ese punto está en la curva, pero en la parte de abajo.' : 'F ya no vale 3. Ajusta y.', sol: { x: -1, y: 2 }, e: '1 - 2 + 4 = 3.' }]), capturar([
      { t: 'Encuentra a para que axy dx + 3x^2 dy = 0 sea exacta', c: [['a =', 6]], pista: 'ax debe ser igual a 6x.', e: 'La derivada de 3x^2 es 6x.' },
      { t: '(2xy + 3)dx + (x^2 + 4y)dy = 0. Al integrar M queda x^2y + 3x + g(y). Encuentra g(y) = ay^b', c: [['a =', 2], ['b =', 2]], pista: 'g′(y) = 4y.', e: 'g = 2y^2.' },
      { t: 'La solución es x^2y + 3x + 2y^2 = C y pasa por (0, 1). ¿Cuánto vale C?', c: [['C =', 2]], pista: 'Sustituye x = 0 y y = 1.', e: '0 + 0 + 2 = 2.' },
      () => { const x = azar(1, 4), y = azar(1, 4); return { t: `F = x^2 + xy. Calcula C para la curva que pasa por (${x}, ${y})`, c: [['C =', x * x + x * y]], pista: 'Evalúa F en el punto.', e: `${x * x} + ${x * y}.` }; },
      { t: '(4 + y)dx + (6 + x)dy = 0. ¿Qué pendiente dy/dx hay en (4, 6)?', c: [['Pendiente', -1]], pista: 'dy/dx = -M/N.', e: '-10/10 = -1.' }]))],
    ['Reto final', 'Exactitud total', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La solución de una ecuación exacta es', 'F(x, y) = C', 'M = N', 'F = 0 siempre', 'y = Mx + N', 'Son las curvas de nivel de F.'],
      ['Al integrar M respecto a x se agrega', 'Una función g(y)', 'Un número fijo', 'Una función de x', 'Nada', 'Al derivar en x, lo que solo tiene y desaparece.'],
      ['Si g′(y) todavía contiene x, entonces', 'Hay un error o no es exacta', 'Todo va bien', 'Hay que derivar otra vez', 'C = x', 'g solo puede depender de y.'],
      ['La prueba de exactitud compara', 'M_y con N_x', 'M_x con N_y', 'M con N', 'F con C', 'Son las derivadas cruzadas de F.'],
      ['Si no es exacta, a veces ayuda', 'Un factor integrante', 'Cambiar el signo de M', 'Borrar N', 'Sumar una constante', 'Multiplicar por μ puede hacerla exacta.'],
      ['Sobre una solución, el valor de F', 'No cambia', 'Crece', 'Decrece', 'Es cero', 'Es como caminar sobre una curva de nivel.']])]] });
})();
