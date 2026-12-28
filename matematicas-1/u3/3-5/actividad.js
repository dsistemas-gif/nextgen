(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, explorar, capturar } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Espacios Vectoriales', tema: 'Cambio de base', titulo: 'Traductor de coordenadas',
  intro: 'El punto no se mueve. Lo que cambia es la cuadrícula con la que lo miras.',
  logro: 'Traduces coordenadas entre bases con matrices.',
  niveles: [
    ['Cuadrícula inclinada', 'Lector de mapas', 'Encuentra tres puntos.', 'Mueve las coordenadas en la base B hasta llegar al círculo.', (() => {
      const r = (p, q, a, b) => { const M = [a * p[0] + b * q[0], a * p[1] + b * q[1]]; return { t: `Encuentra las coordenadas de (${M.join(', ')}) en la base B`, nota: `B está formada por b_1 = (${p.join(', ')}) y b_2 = (${q.join(', ')}).`, c: [['a', 'Pasos en b_1', -4, 4, 1, 1], ['b', 'Pasos en b_2', -4, 4, 1, 0]],
        ver: v => { const G = []; for (let k = -12; k <= 12; k++) { G.push(tramo([k * q[0] - 20 * p[0], k * q[1] - 20 * p[1]], [k * q[0] + 20 * p[0], k * q[1] + 20 * p[1]], '#d4d6da', { w: 1 }), tramo([k * p[0] - 20 * q[0], k * p[1] - 20 * q[1]], [k * p[0] + 20 * q[0], k * p[1] + 20 * q[1]], '#d4d6da', { w: 1 })); } const u = [v.a * p[0], v.a * p[1]], s = [u[0] + v.b * q[0], u[1] + v.b * q[1]]; return plano([-7, 7, -6, 6], [...G, vector(u, '#2b2b2e'), vector(s, '#8b8d92', u), vector(s), punto(M, '#2b2b2e', { r: 9, hueco: true })], { paso: 20, num: false }) + rejilla(['Base B', 'Base canónica'], [[`(${N(v.a)}, ${N(v.b)})`, `(${N(s[0])}, ${N(s[1])})`]]); },
        meta: v => v.a === a && v.b === b ? '' : 'Todavía no llegas al círculo. Sigue las líneas de la cuadrícula inclinada.', sol: { a, b }, e: `${N(a)}b_1 + ${N(b)}b_2 = (${M.join(', ')}).` }; };
      return explorar([r([1, 1], [1, 2], 3, 1), r([2, 1], [-1, 1], 2, -1), r([1, -1], [2, 1], -1, 3)]); })()],
    ['Matriz traductora', 'Traducción exacta', 'Arma matrices y traduce cinco veces.', 'Los vectores de la base son las columnas de P.', capturar([
      { t: 'Escribe la matriz P de la base (2, 1), (5, 3)', nota: 'P pasa de la base B a la canónica.', col: 2, c: [['Fila 1, columna 1', 2], ['Fila 1, columna 2', 5], ['Fila 2, columna 1', 1], ['Fila 2, columna 2', 3]], pista: 'Cada vector ocupa una columna, no una fila.', e: 'P = ⟦2 5; 1 3⟧.' },
      { t: 'Con esa base, traduce (2, -1) a la canónica', nota: 'Base (2, 1), (5, 3).', c: [['x =', -1], ['y =', -1]], pista: '2(2, 1) - 1(5, 3).', e: '(4 - 5, 2 - 3).' },
      { t: 'Escribe la inversa de ⟦2 5; 1 3⟧', col: 2, c: [['Fila 1, columna 1', 3], ['Fila 1, columna 2', -5], ['Fila 2, columna 1', -1], ['Fila 2, columna 2', 2]], pista: 'El determinante es 1.', e: 'Esta matriz traduce de la canónica a B.' },
      { t: 'Traduce (4, 1) a la base (2, 1), (5, 3)', c: [['c_1 =', 7], ['c_2 =', -2]], pista: 'Multiplica ⟦3 -5; -1 2⟧ por (4, 1).', e: '7(2, 1) - 2(5, 3) = (4, 1).' },
      () => { const a = azar(1, 5), b = azar(-4, 4); return { t: `Coordenadas de (${a + b}, ${a - b}) en la base (1, 1), (1, -1)`, c: [['c_1 =', a], ['c_2 =', b]], pista: 'La suma de las dos coordenadas es 2c_1.', e: `${a}(1, 1) + (${b})(1, -1).` }; }])],
    ['Reto final', 'Bilingüe', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Al cambiar de base, el vector', 'Es el mismo; cambian sus coordenadas', 'Cambia de longitud', 'Se vuelve cero', 'Gira', 'Solo cambia la descripción.'],
      ['Para pasar de la canónica a B se multiplica por', 'P^{-1}', 'P', 'P^T', '2P', 'P hace el camino contrario.'],
      ['Las coordenadas de b_1 en la base B son', '(1, 0)', '(0, 1)', '(1, 1)', 'Depende de B', 'b_1 = 1b_1 + 0b_2.'],
      ['¿Por qué P es invertible?', 'Sus columnas son independientes', 'Es simétrica', 'Tiene unos', 'Es diagonal', 'Las columnas forman una base.'],
      ['Para pasar de B a C se usa', 'P_C^{-1} P_B', 'P_B P_C', 'P_B^{-1} P_C', 'P_C + P_B', 'Primero a la canónica con P_B y luego a C.'],
      ['Si b_1 se hace el doble de largo, la primera coordenada', 'Se hace la mitad', 'Se duplica', 'No cambia', 'Se hace cero', 'Hacen falta menos pasos más largos.']])]] });
})();
