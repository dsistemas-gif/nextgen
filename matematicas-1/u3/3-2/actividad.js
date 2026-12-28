(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, punto, vector, seguido, explorar, capturar } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Espacios Vectoriales', tema: 'Subespacios', titulo: 'Dentro o fuera',
  intro: 'Un subespacio siempre pasa por el origen. Compruébalo con rectas y planos.',
  logro: 'Aplicas la prueba del subespacio y describes subespacios de R^2 y R^3.',
  niveles: [
    ['La prueba', 'Tres condiciones', 'Clasifica ocho conjuntos.', 'Revisa primero si contienen al vector cero.', clasificar(['Subespacio', 'Falta el cero', 'Tiene el cero, pero falla otra condición'], [
      ['La recta y = 7x', 0, 'Pasa por el origen.'], ['La recta y = 7', 1, '(0, 0) no está.'], ['El plano 2x - y + 3z = 0', 0, 'Son las soluciones de un sistema homogéneo.'], ['El plano x + y + z = 1', 1, '0 + 0 + 0 no es 1.'], ['La parábola y = x^2', 2, '(1, 1) + (1, 1) = (2, 2) no está en la curva.'], ['Los vectores (a, 0, b)', 0, 'Es el plano y = 0.'], ['Los puntos del círculo x^2 + y^2 ≤ 1', 2, '2 · (1, 0) se sale.'], ['Las soluciones de Ax = b, con b ≠ 0', 1, 'A0 = 0, que no es b.']])],
    ['Gira y completa', 'En el plano', 'Mueve una recta y completa cinco vectores.', 'Primero la gráfica. Después encuentra los componentes que faltan.', seguido(explorar([
      { t: 'Haz que la recta sea un subespacio y contenga a (2, 3)', c: [['m', 'Pendiente', -3, 3, .5, -1], ['b', 'Corte con el eje y', -4, 4, 1, 2]], ver: v => plano([-5, 5, -5, 5], [curva(x => v.m * x + v.b), punto([0, 0], '#2b2b2e', { hueco: true }), punto([2, 3], '#2b2b2e'), v.b === 0 ? vector([2, 2 * v.m], '#2b2b2e') : null]) + rejilla(['Recta', '¿Contiene al cero?'], [[`y = ${N(v.m)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`, v.b === 0 ? 'Sí' : 'No']]),
        meta: v => v.b !== 0 ? 'La recta no pasa por el origen, así que no es un subespacio.' : v.m === 1.5 ? '' : 'Ya es un subespacio. Falta que pase por (2, 3).', sol: { m: 1.5, b: 0 }, e: 'y = 1.5x contiene al cero, a (2, 3) y a todos sus múltiplos.' }]), capturar([
      { t: 'Completa (2, 5, z) para que esté en x + y - z = 0', c: [['z =', 7]], pista: 'Despeja z = x + y.', e: '2 + 5 - 7 = 0.' },
      () => { const y = azar(1, 5), z = azar(-4, 4); return { t: `Completa (x, ${y}, ${z}) para que esté en x - 2y + 3z = 0`, c: [['x =', 2 * y - 3 * z]], pista: 'Despeja x = 2y - 3z.', e: `2(${y}) - 3(${z}) = ${2 * y - 3 * z}.` }; },
      { t: 'La intersección de y = x + z con z = 0. Completa (4, y, 0)', c: [['y =', 4]], pista: 'Sustituye z = 0 en la primera ecuación.', e: 'La intersección es la recta de vectores (t, t, 0).' },
      { t: 'x + y = 0 ; y + z = 0. Completa la solución (3, y, z)', c: [['y =', -3], ['z =', 3]], pista: 'De la primera, y = -x. De la segunda, z = -y.', e: 'Todas las soluciones son múltiplos de (1, -1, 1).' },
      { t: 'u = (1, 2, 3) y v = (0, 1, 1) están en un subespacio H. ¿Qué vector 2u - v también está?', col: 3, c: [['Componente 1', 2], ['Componente 2', 3], ['Componente 3', 5]], pista: 'H contiene todas las combinaciones de sus vectores.', e: '(2, 4, 6) - (0, 1, 1).' }]))],
    ['Reto final', 'Guardián del origen', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuáles son los subespacios de R^2?', 'El origen, las rectas por el origen y R^2', 'Todas las rectas', 'Solo el origen', 'Los cuadrantes', 'No hay otros.'],
      ['Las soluciones de Ax = 0 forman', 'Un subespacio', 'Un punto siempre', 'Una recta siempre', 'Nada especial', 'Se llama espacio nulo de A.'],
      ['¿Por qué no se revisan los diez axiomas?', 'Los demás se heredan del espacio grande', 'Porque no importan', 'Porque son falsos', 'Porque hay un atajo con determinantes', 'La conmutatividad, por ejemplo, ya se cumple en V.'],
      ['La intersección de dos subespacios es', 'Un subespacio', 'Siempre vacía', 'Nunca un subespacio', 'Siempre un plano', 'Al menos contiene al cero.'],
      ['¿La unión de dos rectas por el origen es un subespacio?', 'No, si las rectas son distintas', 'Sí, siempre', 'Solo en R^3', 'Sí, porque contiene al cero', 'La suma de vectores de rectas distintas se sale.'],
      ['Un plano de R^3 es subespacio si', 'Pasa por el origen', 'Es horizontal', 'Contiene al (1, 1, 1)', 'Corta a los tres ejes', 'Debe contener al vector cero.']])]] });
})();
