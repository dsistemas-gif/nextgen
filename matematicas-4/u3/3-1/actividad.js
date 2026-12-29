(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, tramo, seguido, explorar, capturar, rk, traza } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Ecuaciones Diferenciales Lineales de Segundo Orden', tema: 'Ecuaciones homogéneas', titulo: 'Raíces que mandan',
  intro: 'Dos raíces deciden si algo se apaga, rebota o se sale de control.',
  logro: 'Resuelves ecuaciones homogéneas y anticipas su comportamiento con las raíces.',
  niveles: [
    ['Taller de rebotes', 'Mecánico', 'Ajusta dos sistemas y clasifica seis casos.', 'Todos parten de x(0) = 1 en reposo.', (() => {
      const s = (b, c) => rk((t, z) => [z[1], -b * z[1] - c * z[0]], [1, 0], 12, 360).map(q => [q[0], q[1]]);
      return seguido(explorar([
        { t: 'Usa el menor amortiguamiento que evita el rebote', nota: 'Ecuación: x″ + bx′ + 4x = 0.', c: [['b', 'Amortiguamiento b', 0, 8, .5, .5]], ver: v => plano([0, 12, -1.1, 1.1], [traza(s(v.b, 4))], { igual: false, paso: [2, .5] }) + rejilla(['b^2 - 4c', 'Raíces'], [[N(v.b * v.b - 16), v.b * v.b > 16 ? 'reales distintas' : v.b * v.b === 16 ? 'repetida' : 'complejas']]), meta: v => v.b === 4 ? '' : v.b < 4 ? 'Todavía cruza el cero. El discriminante es negativo.' : 'No rebota, pero tarda de más. Busca un valor menor.', sol: { b: 4 }, e: 'b^2 = 16: raíz repetida -2. Es el caso crítico.' },
        { t: 'Haz que cada ciclo dure π, cerca de 3.14', nota: 'Ecuación: x″ + cx = 0.', c: [['c', 'Rigidez c', 1, 9, 1, 1]], ver: v => plano([0, 12, -1.1, 1.1], [tramo([Math.PI, -1.1], [Math.PI, 1.1], '#8b8d92', { w: 2, guion: '6 5' }), traza(s(0, v.c))], { igual: false, paso: [2, .5] }), meta: v => v.c === 4 ? '' : v.c < 4 ? 'El ciclo dura más que π. Hace falta más rigidez.' : 'El ciclo dura menos que π.', sol: { c: 4 }, e: 'Las raíces son ±2i y el periodo es 2π/2 = π.' }]), clasificar(['Se apaga sin oscilar', 'Oscila y se apaga', 'Oscila sin parar', 'Crece'], [
        ['Raíces -1 y -3', 0, 'Dos exponenciales decrecientes.'], ['Raíces -1 ± 3i', 1, 'La parte real es negativa.'], ['Raíces ±2i', 2, 'La parte real es cero.'], ['Raíces 2 y 5', 3, 'Las dos exponenciales crecen.'], ['Raíz repetida -2', 0, 'e^{-2x} vence al factor x.'], ['Raíces 1 ± i', 3, 'Oscila con amplitud cada vez mayor.']])); })()],
    ['Encuentra las constantes', 'Calculadora de raíces', 'Calcula seis resultados.', 'Escribe primero la ecuación característica.', capturar([
      () => { const a = azar(-4, -1), b = azar(1, 5), s = -(a + b), p = a * b; return { t: `Encuentra las raíces de y″ ${s ? (s < 0 ? '- ' : '+ ') + (Math.abs(s) === 1 ? '' : Math.abs(s)) + 'y′ ' : ''}- ${p === -1 ? '' : -p}y = 0`, c: [['r_1 =', a], ['r_2 =', b]], libre: true, pista: `Busca dos números que sumen ${a + b} y multiplicados den ${p}.`, e: `(r - ${b})(r + ${-a}) = 0.` }; },
      { t: 'Raíces de y″ + 4y′ + 13y = 0 en la forma α ± βi', c: [['α =', -2], ['β =', 3]], pista: '√(16 - 52) = 6i.', e: '(-4 ± 6i)/2.' },
      { t: 'y = c_1e^{2x} + c_2e^{3x}, y(0) = 1, y′(0) = 4', c: [['c_1 =', -1], ['c_2 =', 2]], pista: 'c_1 + c_2 = 1 y 2c_1 + 3c_2 = 4.', e: 'Resta dos veces la primera ecuación: c_2 = 2.' },
      { t: 'y″ + by′ + 25y = 0 tiene raíz repetida negativa. Encuentra b', c: [['b =', 10]], pista: 'b^2 = 4 · 25.', e: 'b = 10 y la raíz es -5.' },
      { t: 'Las soluciones son e^x y e^{-5x}. Escribe b y c en y″ + by′ + cy = 0', c: [['b =', 4], ['c =', -5]], pista: 'Desarrolla (r - 1)(r + 5).', e: 'r^2 + 4r - 5.' },
      { t: 'Wronskiano de e^x y e^{4x} en x = 0', c: [['W =', 3]], pista: 'W = y_1y_2′ - y_2y_1′.', e: '4 - 1 = 3. No es cero: son independientes.' }])],
    ['Reto final', 'Raíz fuerte', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La ecuación característica se obtiene al probar', 'y = e^{rx}', 'y = x^r', 'y = rx', 'y = sen(r)', 'La exponencial se cancela y queda una cuadrática.'],
      ['Con raíz repetida r, la segunda solución es', 'xe^{rx}', 'e^{-rx}', '2e^{rx}', 'e^{r}', 'Se multiplica por x para que sea independiente.'],
      ['La parte real de las raíces complejas indica', 'Si crece o se apaga', 'El periodo', 'La condición inicial', 'El orden', 'Aparece en e^{αx}.'],
      ['Si el discriminante es negativo, la solución', 'Oscila', 'Es una recta', 'No existe', 'Es constante', 'Aparecen senos y cosenos.'],
      ['Las ventas rebotan solas cada 6 semanas. Un nuevo pico en la semana 6', 'Puede no deberse a la última campaña', 'Prueba que la campaña funcionó', 'Es imposible', 'Indica raíces reales', 'El sistema ya iba a rebotar.'],
      ['La superposición permite', 'Sumar soluciones de la homogénea', 'Multiplicar soluciones', 'Ignorar las condiciones', 'Usar una sola constante', 'c_1y_1 + c_2y_2 también es solución.']])]] });
})();
