(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, texto, seguido, explorar, capturar } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Espacios Vectoriales', tema: 'Independencia lineal', titulo: 'Mezclador de vectores',
  intro: 'Dos vectores y dos perillas. Mezcla hasta llegar a la meta y descubre cuándo es imposible.',
  logro: 'Escribes combinaciones lineales y detectas vectores de sobra.',
  niveles: [
    ['Mezcla hasta llegar', 'Buena mezcla', 'Alcanza tres puntos.', 'Cambia los coeficientes. La flecha roja es la mezcla y el círculo, la meta.', (() => {
      const r = (u, w, a, b, x = 8, y = 6) => { const q = [a * u[0] + b * w[0], a * u[1] + b * w[1]]; return { t: `Llega a (${q.join(', ')}) con u = (${u.join(', ')}) y w = (${w.join(', ')})`, c: [['a', 'Coeficiente de u', -4, 4, .5, 1], ['b', 'Coeficiente de w', -4, 4, .5, 1]],
        ver: v => { const p = [v.a * u[0], v.a * u[1]], s = [p[0] + v.b * w[0], p[1] + v.b * w[1]]; return plano([-x, x, -y, y], [tramo(p, s, '#8b8d92', { guion: '6 5' }), vector(u, '#8b8d92'), vector(w, '#2b2b2e'), vector(s), punto(q, '#2b2b2e', { r: 9, hueco: true }), texto(u, 'u', '#5f6166'), texto(w, 'w')], { paso: 2 }) + rejilla(['Mezcla', 'Resultado'], [[`${N(v.a)}u ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)}w`, `(${N(s[0])}, ${N(s[1])})`]]); },
        meta: v => v.a * u[0] + v.b * w[0] === q[0] && v.a * u[1] + v.b * w[1] === q[1] ? '' : `La mezcla llega a (${N(v.a * u[0] + v.b * w[0])}, ${N(v.a * u[1] + v.b * w[1])}). Plantea el sistema con las dos coordenadas.`, sol: { a, b }, e: `(${q.join(', ')}) = ${N(a)}u + ${N(b)}w.` }; };
      return explorar([r([2, 1], [1, 3], 2, 1), r([1, 1], [2, -1], -1, 3), r([3, 1], [-1, 2], 1.5, -.5)]); })()],
    ['¿Sobra alguno?', 'Detector de copias', 'Clasifica siete conjuntos y calcula cuatro coeficientes.', 'Busca múltiplos, ceros y conjuntos demasiado grandes.', seguido(clasificar(['Independientes', 'Dependientes'], [
      ['(1, 3) y (-2, -6)', 1, 'El segundo es -2 veces el primero.'], ['(1, 3) y (3, 1)', 0, 'No son múltiplos.'], ['(1, 0, 0), (0, 1, 0) y (0, 0, 1)', 0, 'Es la base canónica.'], ['(2, 5), (0, 0)', 1, 'El vector cero siempre provoca dependencia.'], ['(1, 2), (3, 4) y (5, 6)', 1, 'Hay tres vectores en R^2.'], ['(1, 1, 0), (0, 1, 1) y (1, 2, 1)', 1, 'El tercero es la suma de los otros dos.'], ['1, x y x^2', 0, 'Ningún polinomio se obtiene con los otros.']]), capturar([
      { t: '(7, 5) = a(1, 1) + b(2, 1)', c: [['a =', 3], ['b =', 2]], pista: 'a + 2b = 7 ; a + b = 5.', e: 'Al restar, b = 2.' },
      () => { const a = azar(1, 4), b = azar(-3, 3); return { t: `(${a}, ${a + b}, ${b}) = a(1, 1, 0) + b(0, 1, 1)`, c: [['a =', a], ['b =', b]], pista: 'El primer componente solo depende de a.', e: 'El tercer componente da b y el segundo sirve para comprobar.' }; },
      { t: '¿Para qué k son dependientes (2, 3) y (8, k)?', c: [['k =', 12]], pista: 'El segundo debe ser múltiplo del primero.', e: '4(2, 3) = (8, 12).' },
      { t: '(5, 1, 4) = 2(1, 2, 0) + c(3, -3, 4)', c: [['c =', 1]], pista: 'Mira el tercer componente.', e: '(2, 4, 0) + (3, -3, 4) = (5, 1, 4).' }]))],
    ['Reto final', 'Mezcla perfecta', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El espacio generado por un vector no nulo de R^3 es', 'Una recta por el origen', 'Un plano', 'Un punto', 'Todo R^3', 'Son todos sus múltiplos.'],
      ['Vectores independientes: c_1 u + c_2 v = 0 implica', 'c_1 = c_2 = 0', 'u = v', 'c_1 = -c_2', 'u = 0', 'Es la definición.'],
      ['Al escalonar, los vectores son independientes si', 'Cada columna tiene pivote', 'Hay una fila de ceros', 'No hay pivotes', 'La matriz es cuadrada', 'Una columna sin pivote es combinación de las anteriores.'],
      ['¿Cuántos vectores independientes puede haber como máximo en R^4?', '4', '3', '5', 'Infinitos', 'Con cinco, alguno sobra.'],
      ['En una tabla de datos, una columna dependiente', 'Repite información', 'Tiene un error', 'Es la más importante', 'Está vacía', 'Puede calcularse con las demás.'],
      ['Si det[u v w] ≠ 0, los vectores son', 'Independientes', 'Dependientes', 'Perpendiculares', 'Iguales', 'La matriz tiene un pivote por columna.']])]] });
})();
