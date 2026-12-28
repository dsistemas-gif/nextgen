(() => {
const { actividad, cuestionario, esc, azar, plano, vector, zona, explorar, capturar } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Transformaciones Lineales', tema: 'Representación matricial', titulo: 'Pilota la matriz',
  intro: 'Cuatro números controlan todo el plano. Toma los mandos.',
  logro: 'Construyes la matriz de una transformación y compones movimientos.',
  niveles: [
    ['A los mandos', 'Piloto', 'Lleva tres figuras a su meta.', 'La primera columna (a, c) es la imagen de e_1 y la segunda (b, d), la de e_2.', (() => {
      const F = [[0, 0], [1, 0], [1, .5], [.5, .5], [.5, 1], [1, 1], [1, 1.5], [0, 1.5]], ap = (A, P) => P.map(([x, y]) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y]);
      const c = [['a', 'a', -2, 2, 1, 1], ['b', 'b', -2, 2, 1, 0], ['c', 'c', -2, 2, 1, 0], ['d', 'd', -2, 2, 1, 1]];
      const r = (t, S, e) => ({ t, c, ver: v => { const A = [v.a, v.b, v.c, v.d]; return plano([-4, 4, -3.5, 3.5], [zona(ap(S, F), 'none', '#2b2b2e', { guion: '6 5' }), zona(ap(A, F)), vector([v.a, v.c]), vector([v.b, v.d], '#2b2b2e')]) + `<div style="text-align:center;font-size:20px;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap">${esc(`A = ⟦${v.a} ${v.b}; ${v.c} ${v.d}⟧ det A = ${v.a * v.d - v.b * v.c}`)}</div>`; }, meta: v => [v.a, v.b, v.c, v.d].every((x, i) => x === S[i]) ? '' : v.a !== S[0] || v.c !== S[2] ? 'Revisa la primera columna: ¿a dónde llega la base de la figura?' : 'Revisa la segunda columna: ¿hacia dónde apunta la altura?', sol: { a: S[0], b: S[1], c: S[2], d: S[3] }, e });
      return explorar([r('Gira la figura 90° a la izquierda', [0, -1, 1, 0], 'e_1 va a (0, 1) y e_2 a (-1, 0).'), r('Refleja en el eje y y duplica la altura', [-1, 0, 0, 2], 'El área se duplica y cambia la orientación: det = -2.'), r('Consigue la figura inclinada', [2, 1, 0, 2], 'e_1 va a (2, 0) y e_2 a (1, 2).')]); })()],
    ['Escribe y compón', 'Constructor', 'Escribe seis resultados.', 'Recuerda: la primera transformación queda a la derecha.', capturar([
      { t: 'Matriz de T(x, y) = (4x - y, 2x + 5y)', col: 2, c: [['Fila 1, columna 1', 4], ['Fila 1, columna 2', -1], ['Fila 2, columna 1', 2], ['Fila 2, columna 2', 5]], pista: 'Cada renglón contiene los coeficientes de una salida.', e: 'T(1, 0) = (4, 2) y T(0, 1) = (-1, 5) son las columnas.' },
      { t: 'Matriz de T(x, y, z) = (x + 3z, y - z)', col: 3, c: [['Fila 1, columna 1', 1], ['Fila 1, columna 2', 0], ['Fila 1, columna 3', 3], ['Fila 2, columna 1', 0], ['Fila 2, columna 2', 1], ['Fila 2, columna 3', -1]], pista: 'Va de R^3 a R^2: la matriz es de 2×3.', e: 'Cada columna es la imagen de un vector de la base.' },
      { t: 'Refleja en el eje x y después gira 90°. Escribe la matriz total', nota: 'Reflexión: ⟦1 0; 0 -1⟧. Giro: ⟦0 -1; 1 0⟧.', col: 2, c: [['Fila 1, columna 1', 0], ['Fila 1, columna 2', 1], ['Fila 2, columna 1', 1], ['Fila 2, columna 2', 0]], pista: 'Multiplica giro por reflexión.', e: 'Es la reflexión en y = x.' },
      { t: 'Ahora gira primero y refleja después', nota: 'Las mismas matrices en el otro orden.', col: 2, c: [['Fila 1, columna 1', 0], ['Fila 1, columna 2', -1], ['Fila 2, columna 1', -1], ['Fila 2, columna 2', 0]], pista: 'Multiplica reflexión por giro.', e: 'El orden cambia el resultado: es la reflexión en y = -x.' },
      () => { const x = azar(-5, 5), y = azar(1, 6); return { t: `¿A dónde lleva el giro de 90° al punto (${x}, ${y})?`, c: [['x =', -y], ['y =', x]], pista: '(x, y) va a (-y, x).', e: `Multiplica ⟦0 -1; 1 0⟧ por (${x}, ${y}).` }; },
      { t: 'Una figura tiene área 6. ¿Qué área tiene después de aplicar ⟦2 1; 0 4⟧?', c: [['Área', 48]], pista: 'Multiplica por el valor absoluto del determinante.', e: '6 · 8 = 48.' }])],
    ['Reto final', 'Comandante', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Las columnas de la matriz de T son', 'Las imágenes de la base', 'Los vectores de la base', 'Los determinantes', 'Las soluciones', 'Primera columna: T(e_1).'],
      ['Si T va de R^4 a R^2, su matriz es de', '2×4', '4×2', '4×4', '2×2', 'Salidas por entradas.'],
      ['Primero A y después B se escribe', 'BA', 'AB', 'A + B', 'A - B', 'A queda junto al vector.'],
      ['Un determinante negativo indica que', 'Se invierte la orientación', 'El área es negativa', 'No es lineal', 'La figura desaparece', 'Ocurre en las reflexiones.'],
      ['La matriz ⟦3 0; 0 3⟧', 'Agranda tres veces cada lado', 'Gira 3 grados', 'Traslada 3 unidades', 'Refleja', 'El área se multiplica por 9.'],
      ['¿Qué transformación no tiene matriz de 2×2?', 'Una traslación', 'Un giro', 'Un corte', 'Una proyección', 'No es lineal. Requiere coordenadas homogéneas.']])]] });
})();
