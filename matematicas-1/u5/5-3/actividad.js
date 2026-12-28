(() => {
const { actividad, cuestionario, rejilla, esc, N, azar, plano, punto, zona, texto, explorar, capturar } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Aplicaciones del Álgebra Lineal', tema: 'Aplicaciones geométricas', titulo: 'Topógrafo digital',
  intro: 'Solo tienes coordenadas. Con ellas basta para medir terrenos y mover figuras.',
  logro: 'Calculas áreas y volúmenes con determinantes y mueves figuras con matrices.',
  niveles: [
    ['Terreno a la medida', 'Lindero exacto', 'Mueve tres figuras.', 'Los primeros dos retos son de área. En el último mueves una figura con una matriz homogénea.', (() => {
      const ar = (A, B, C) => ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) / 2, A = [-3, -2], B = [3, 1];
      const c = [['x', 'x del vértice C', -5, 5, 1, 0], ['y', 'y del vértice C', -4, 5, 1, 1]], ver = v => plano([-6, 6, -5, 6], [zona([A, B, [v.x, v.y]]), punto(A, '#2b2b2e'), punto(B, '#2b2b2e'), punto([v.x, v.y]), texto(A, 'A', undefined, -18, 14), texto(B, 'B', undefined, 8, 14), texto([v.x, v.y], 'C')]) + rejilla(['Determinante', 'Área'], [[N(2 * ar(A, B, [v.x, v.y])), N(Math.abs(ar(A, B, [v.x, v.y])))]]);
      const F = [[0, 0], [2, 0], [1, 2]];
      return explorar([
        { t: 'Mueve C para que el triángulo tenga área 12', c, ver, meta: v => Math.abs(ar(A, B, [v.x, v.y])) === 12 ? '' : `El área es ${N(Math.abs(ar(A, B, [v.x, v.y])))}. El determinante debe valer 24 o -24.`, sol: { x: 1, y: 4 }, e: 'Todos los puntos de una paralela a AB dan la misma área.' },
        { t: 'Haz que A, B y C queden alineados', nota: 'No uses los propios puntos A o B.', c, ver, meta: v => (v.x === -3 && v.y === -2) || (v.x === 3 && v.y === 1) ? 'C coincide con otro vértice.' : ar(A, B, [v.x, v.y]) === 0 ? '' : 'El determinante debe ser 0.', sol: { x: 1, y: 0 }, e: 'Área cero significa puntos alineados.' },
        { t: 'Traslada el triángulo a la meta', c: [['h', 'h', -5, 5, 1, 0], ['k', 'k', -4, 4, 1, 0]], ver: v => plano([-6, 6, -5, 6], [zona(F.map(([x, y]) => [x - 4, y + 3]), 'none', '#2b2b2e', { guion: '6 5' }), zona(F.map(([x, y]) => [x + v.h, y + v.k]))]) + `<div style="display:flex;justify-content:center;font-size:20px">${esc(`⟦1 0 ${v.h}; 0 1 ${v.k}; 0 0 1⟧`)}</div>`, meta: v => v.h === -4 && v.k === 3 ? '' : 'h mueve a la derecha y k, hacia arriba.', sol: { h: -4, k: 3 }, e: 'La tercera columna guarda la traslación.' }]); })()],
    ['Cálculo de campo', 'Medidas exactas', 'Calcula siete resultados.', 'Usa determinantes y productos cruz.', capturar([
      { t: 'Área del triángulo (0, 0), (8, 2), (3, 6)', c: [['Área', 21]], pista: 'Mitad de 8 · 6 - 2 · 3.', e: '42/2.' },
      () => { const a = azar(3, 7), b = azar(1, 3), c = azar(1, 3), d = azar(3, 7); return { t: `Área del paralelogramo de lados (${a}, ${b}) y (${c}, ${d})`, c: [['Área', a * d - b * c]], pista: 'Valor absoluto del determinante.', e: `${a * d} - ${b * c} = ${a * d - b * c}.` }; },
      { t: 'Volumen de la caja de aristas (3, 0, 0), (1, 2, 0), (0, 1, 5)', c: [['Volumen', 30]], pista: 'La matriz es triangular.', e: '3 · 2 · 5.' },
      { t: '(1, 2, 3) × (0, 1, 1)', col: 3, c: [['Componente 1', -1], ['Componente 2', -1], ['Componente 3', 1]], pista: 'El primero es 2 · 1 - 3 · 1.', e: 'Es perpendicular a los dos: comprueba con el producto punto.' },
      { t: 'Terreno (0, 0), (20, 0), (25, 15), (5, 18)', nota: 'Divide en dos triángulos desde el origen.', c: [['Área', 337.5]], pista: '(20 · 15 - 0)/2 + (25 · 18 - 15 · 5)/2.', e: '150 + 187.5 = 337.5.' },
      { t: '⟦1 0 4; 0 1 -2; 0 0 1⟧ aplicada al punto (3, 5)', c: [['x =', 7], ['y =', 3]], pista: 'Suma 4 a x y -2 a y.', e: 'Es una traslación.' },
      { t: '¿Para qué y están alineados (0, 0), (2, 5) y (6, y)?', c: [['y =', 15]], pista: '2y - 5 · 6 = 0.', e: '(6, 15) es 3 veces (2, 5).' }])],
    ['Reto final', 'Topógrafo titulado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El valor absoluto de det[u v] es', 'El área del paralelogramo', 'El perímetro', 'El ángulo', 'El área del triángulo', 'El triángulo es la mitad.'],
      ['u × v es', 'Perpendicular a u y a v', 'Paralelo a u', 'Un número', 'Siempre cero', 'Su norma es el área del paralelogramo.'],
      ['v × u es igual a', '-(u × v)', 'u × v', '0', 'u · v', 'Cambia la orientación.'],
      ['¿Para qué se agregan coordenadas homogéneas?', 'Para trasladar con una matriz', 'Para calcular raíces', 'Para quitar una dimensión', 'Para evitar negativos', 'El 1 extra permite sumar una constante.'],
      ['Tres vectores de R^3 con determinante 0', 'Están en un mismo plano', 'Son perpendiculares', 'Miden cero', 'Son iguales', 'El volumen que forman es cero.'],
      ['En un videojuego, la normal de una cara sirve para', 'Calcular su iluminación', 'Guardar la partida', 'Medir el tiempo', 'Contar jugadores', 'Depende del ángulo con la luz.']])]] });
})();
