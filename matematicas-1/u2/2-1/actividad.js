(() => {
const { actividad, clasificar, cuestionario, azar, capturar } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Matrices y Sistemas de Ecuaciones Lineales', tema: 'Matrices', titulo: 'Almacén de matrices',
  intro: 'Revisa qué matrices encajan entre sí y calcula productos celda por celda.',
  logro: 'Operas con matrices y sabes cuándo existe un producto.',
  niveles: [
    ['¿Se puede?', 'Control de medidas', 'Decide si ocho operaciones existen.', 'A es 2×3, B es 3×2, C es 2×2 y D es 2×3.', clasificar(['Existe y es 2×2', 'Existe y es 2×3', 'Existe y es 3×3', 'No existe'], [
      ['AB', 0, '2×3 por 3×2 da 2×2.'], ['BA', 2, '3×2 por 2×3 da 3×3.'], ['A + D', 1, 'Tienen el mismo orden.'], ['A + B', 3, 'Los órdenes son distintos.'], ['CA', 1, '2×2 por 2×3 da 2×3.'], ['AC', 3, 'A tiene 3 columnas y C tiene 2 filas.'], ['AD^T', 0, 'D^T es 3×2.'], ['C^2', 0, 'Una matriz cuadrada puede multiplicarse por sí misma.']])],
    ['Celda por celda', 'Producto exacto', 'Completa cinco resultados.', 'Llena cada casilla de la matriz resultado.', capturar([
      { t: '⟦2 -1; 0 3⟧ + ⟦4 5; -2 1⟧', col: 2, c: [['Fila 1, columna 1', 6], ['Fila 1, columna 2', 4], ['Fila 2, columna 1', -2], ['Fila 2, columna 2', 4]], pista: 'Suma los elementos que ocupan el mismo lugar.', e: 'Se suma elemento por elemento.' },
      () => { const [a, b, c, d, x, y] = Array.from({ length: 6 }, () => azar(1, 5)); return { t: `⟦${a} ${b}; ${c} ${d}⟧ ⟦${x}; ${y}⟧`, col: 1, c: [['Fila 1', a * x + b * y], ['Fila 2', c * x + d * y]], pista: 'Multiplica cada fila por la columna y suma.', e: `${a}·${x} + ${b}·${y} = ${a * x + b * y} y ${c}·${x} + ${d}·${y} = ${c * x + d * y}.` }; },
      { t: '⟦1 2; 3 0⟧ ⟦2 1; -1 4⟧', col: 2, c: [['Fila 1, columna 1', 0], ['Fila 1, columna 2', 9], ['Fila 2, columna 1', 6], ['Fila 2, columna 2', 3]], pista: 'Fila 1 con columna 1: 1·2 + 2·(-1).', e: 'Cada celda combina una fila de la primera con una columna de la segunda.' },
      { t: 'Escribe la transpuesta de ⟦1 5; 2 6; 3 7⟧', col: 3, c: [['Fila 1, columna 1', 1], ['Fila 1, columna 2', 2], ['Fila 1, columna 3', 3], ['Fila 2, columna 1', 5], ['Fila 2, columna 2', 6], ['Fila 2, columna 3', 7]], pista: 'La primera columna se convierte en la primera fila.', e: 'De 3×2 pasa a 2×3.' },
      { t: 'Escribe la inversa de ⟦3 5; 1 2⟧', col: 2, c: [['Fila 1, columna 1', 2], ['Fila 1, columna 2', -5], ['Fila 2, columna 1', -1], ['Fila 2, columna 2', 3]], pista: 'ad - bc = 1. Intercambia la diagonal y cambia el signo de los otros dos.', e: 'Al multiplicarlas se obtiene la identidad.' }])],
    ['Reto final', 'Jefe de almacén', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué elemento es a_{21}?', 'Fila 2, columna 1', 'Fila 1, columna 2', 'El número 21', 'La suma de 2 y 1', 'Primero se nombra la fila.'],
      ['¿Qué matriz cumple AI = A?', 'La identidad', 'La de ceros', 'La transpuesta', 'La de unos', 'Es el neutro del producto.'],
      ['¿Cuándo existe AB?', 'Columnas de A = filas de B', 'Filas de A = filas de B', 'Siempre', 'Solo si son cuadradas', 'Cada fila de A debe emparejarse con una columna de B.'],
      ['(AB)^T es igual a', 'B^T A^T', 'A^T B^T', 'AB', 'BA', 'La transpuesta invierte el orden.'],
      ['Una matriz simétrica cumple', 'A = A^T', 'A = A^{-1}', 'A = 0', 'A = I', 'Es igual a su reflejo en la diagonal.'],
      ['En NumPy, el producto de matrices se escribe', 'A @ B', 'A * B', 'A x B', 'A . B', 'El asterisco multiplica elemento por elemento.']])]] });
})();
