(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, seguido, explorar, capturar } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Matrices y Sistemas de Ecuaciones Lineales', tema: 'Sistemas de ecuaciones', titulo: 'Punto de encuentro',
  intro: 'Dos rectas pueden cruzarse, evitarse o ser la misma. Aprende a saberlo antes de resolver.',
  logro: 'Clasificas y resuelves sistemas de dos ecuaciones.',
  niveles: [
    ['Una, ninguna o infinitas', 'Diagnóstico', 'Clasifica siete sistemas.', 'Compara los coeficientes sin resolver.', clasificar(['Una solución|Las rectas se cruzan', 'Ninguna|Son paralelas distintas', 'Infinitas|Son la misma recta'], [
      ['x + y = 4 ; x - y = 2', 0, 'Las pendientes son -1 y 1.'], ['x + 2y = 3 ; 2x + 4y = 6', 2, 'La segunda es el doble de la primera.'], ['x + 2y = 3 ; 2x + 4y = 7', 1, 'Los coeficientes son proporcionales y los términos, no.'], ['3x - y = 1 ; 6x - 2y = 1', 1, 'Duplicar la primera daría 2, no 1.'], ['2x = 6 ; x + y = 5', 0, 'x = 3 y y = 2.'], ['y = 4x - 1 ; 4x - y = 1', 2, 'La segunda es la primera reordenada.'], ['5x + y = 0 ; x + 5y = 0', 0, 'Es homogéneo y solo se cruzan en el origen.']])],
    ['Mueve y resuelve', 'Encuentro exacto', 'Mueve una recta y resuelve tres sistemas.', 'Primero consigue lo que se pide en la gráfica.', (() => {
      const ver = v => plano([-6, 6, -6, 6], [curva(x => .5 * x + 1, '#2b2b2e'), curva(x => v.m * x + v.b)]) + rejilla(['Recta fija', 'Tu recta'], [['y = 0.5x + 1', `y = ${N(v.m)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}`]]);
      const c = [['m', 'Pendiente', -2, 2, .5, 0], ['b', 'Corte con el eje y', -5, 5, 1, -2]];
      return seguido(explorar([
        { t: 'Consigue que el sistema no tenga solución', c, ver, meta: v => v.m !== .5 ? 'Las rectas todavía se cruzan. Iguala las pendientes.' : v.b === 1 ? 'Son la misma recta: hay infinitas soluciones.' : '', sol: { m: .5, b: -2 }, e: 'Misma pendiente y distinto corte: paralelas.' },
        { t: 'Consigue que la solución sea (2, 2)', c, ver: v => ver(v), meta: v => v.m === .5 && v.b === 1 ? 'Es la misma recta. Así hay infinitas soluciones.' : 2 * v.m + v.b === 2 ? '' : 'Tu recta debe pasar por (2, 2).', sol: { m: -1, b: 4 }, e: 'El punto (2, 2) cumple las dos ecuaciones.' }]), capturar([
        () => { const x = azar(1, 6), y = azar(1, 6); return { t: `x + y = ${x + y} ; x - y = ${x - y}`, c: [['x =', x], ['y =', y]], pista: 'Suma las dos ecuaciones: la y se cancela.', e: `2x = ${2 * x}.` }; },
        () => { const x = azar(-3, 4), y = azar(1, 5); return { t: `2x + 3y = ${2 * x + 3 * y} ; x - 2y = ${x - 2 * y}`, c: [['x =', x], ['y =', y]], pista: 'Despeja x de la segunda y sustituye.', e: `7y = ${7 * y}, entonces y = ${y}.` }; },
        { t: 'Tres cafés y dos panes cuestan 135 pesos. Un café y dos panes cuestan 75. ¿Cuánto cuesta cada uno?', c: [['Café', 30], ['Pan', 22.5]], pista: 'Resta los dos pedidos: solo quedan cafés.', e: 'Dos cafés cuestan 60. Entonces 2 panes cuestan 45.' }])); })()],
    ['Reto final', 'Sistema resuelto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Al resolver aparece 0 = 0. El sistema tiene', 'Infinitas soluciones', 'Ninguna', 'Solo x = 0', 'Un error', 'Una ecuación no aportó información nueva.'],
      ['Un sistema homogéneo siempre', 'Tiene al menos la solución cero', 'Es inconsistente', 'Tiene dos soluciones', 'Es cuadrado', 'Con ceros se cumplen todas las ecuaciones.'],
      ['En Ax = b, la matriz A contiene', 'Los coeficientes', 'Las incógnitas', 'Los resultados', 'Las soluciones', 'x guarda las incógnitas y b los términos independientes.'],
      ['¿Es posible un sistema lineal con dos soluciones exactas?', 'No, nunca', 'Sí, si es de 2×2', 'Sí, si es homogéneo', 'Sí, si b = 0', 'Si hay dos, todos los puntos de la recta que las une también lo son.'],
      ['El método de reducción busca', 'Cancelar una incógnita', 'Dibujar las rectas', 'Multiplicar por cero', 'Sumar incógnitas', 'Se suman ecuaciones con coeficientes opuestos.'],
      ['¿Qué punto resuelve x + y = 5 ; 2x - y = 1?', '(2, 3)', '(3, 2)', '(1, 4)', '(5, 0)', '2 + 3 = 5 y 4 - 3 = 1.']])]] });
})();
