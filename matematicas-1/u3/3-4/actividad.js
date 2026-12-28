(() => {
const { actividad, clasificar, cuestionario, simular, azar, seguido, capturar } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Espacios Vectoriales', tema: 'Bases y dimensión', titulo: 'Equipo mínimo',
  intro: 'Forma equipos de vectores sin faltantes ni sobrantes.',
  logro: 'Construyes bases y calculas dimensión, rango y nulidad.',
  niveles: [
    ['Arma la base', 'Ni uno más', 'Elige los vectores de tres bases.', 'Marca los vectores que formen una base. La tabla revisa si generan y si alguno sobra.', (() => {
      const rango = M => { M = M.map(f => [...f]); let r = 0; for (let c = 0; c < (M[0] || []).length && r < M.length; c++) { let p = r; for (let i = r; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i; if (Math.abs(M[p][c]) < 1e-9) continue; [M[r], M[p]] = [M[p], M[r]]; for (let i = r + 1; i < M.length; i++) { const k = M[i][c] / M[r][c]; M[i] = M[i].map((x, j) => x - k * M[r][j]); } r++; } return r; };
      const caso = (t, nota, V, dim, sol, e) => ({ t, nota, e, sol: { b: sol.map(String) }, g: [['b', 'Vectores', V.map((x, i) => [String(i), `(${x.join(', ')})`]), true]], ver: ({ b }) => { const r = rango(b.map(i => V[+i])); return { filas: [['Vectores elegidos', String(b.length)], ['Genera el espacio', r === dim ? 'Sí' : 'No', r === dim, 'Falta alguna dirección. Agrega un vector que no sea combinación de los otros.'], ['Independientes', r === b.length ? 'Sí' : 'No', r === b.length, 'Sobra un vector: puede obtenerse con los demás.']] }; } });
      return simular([
        caso('Base de R^2', '', [[1, 2], [2, 4], [0, 0], [3, 1]], 2, [0, 3], '(1, 2) y (3, 1) no son múltiplos.'),
        caso('Base de R^3', 'Hay varias respuestas correctas.', [[1, 0, 0], [1, 1, 0], [2, 1, 0], [0, 0, 5], [0, 1, 0]], 3, [0, 1, 3], 'Cualquier trío con (0, 0, 5) y dos vectores no paralelos del piso funciona.'),
        caso('Base del plano x + y + z = 0', 'Todos estos vectores están en el plano. Su dimensión es 2.', [[1, -1, 0], [-2, 2, 0], [0, 1, -1], [1, 0, -1]], 2, [0, 2], 'Bastan dos vectores que no sean múltiplos.')]); })()],
    ['Mide el espacio', 'Dimensión correcta', 'Relaciona seis espacios y calcula cinco valores.', 'Cuenta los parámetros libres de cada espacio.', seguido(clasificar(['Dimensión 1', 'Dimensión 2', 'Dimensión 3', 'Dimensión 4'], [
      ['La recta y = 5x', 0, 'Basta (1, 5).'], ['El plano x = 0 en R^3', 1, 'Base: (0, 1, 0) y (0, 0, 1).'], ['Los polinomios de grado 2 o menor', 2, 'Base: 1, x, x^2.'], ['Las matrices de 2×2', 3, 'Cuatro posiciones libres.'], ['Las matrices simétricas de 2×2', 2, 'Hay tres valores libres: a, b y d.'], ['Las matrices diagonales de 2×2', 1, 'Dos valores libres.']]), capturar([
      { t: 'Rango y nulidad de ⟦1 2 3; 0 1 4; 0 0 0⟧', c: [['Rango', 2], ['Nulidad', 1]], pista: 'Cuenta columnas con pivote y sin pivote.', e: '2 + 1 = 3 columnas.' },
      () => { const n = azar(5, 9), r = azar(2, 4); return { t: `Una matriz de ${n} columnas tiene rango ${r}. ¿Cuál es su nulidad?`, c: [['=', n - r]], pista: 'Rango más nulidad es igual al número de columnas.', e: `${n} - ${r} = ${n - r}.` }; },
      { t: 'Rango de ⟦1 2; 2 4; 3 6⟧', c: [['=', 1]], pista: 'Todas las filas son múltiplos de la primera.', e: 'Solo queda un pivote.' },
      { t: 'Coordenadas de (5, 3) en la base (1, 1), (1, -1)', c: [['c_1 =', 4], ['c_2 =', 1]], pista: 'c_1 + c_2 = 5 ; c_1 - c_2 = 3.', e: '4(1, 1) + 1(1, -1) = (5, 3).' }]))],
    ['Reto final', 'Equipo completo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Una base debe', 'Generar el espacio y ser independiente', 'Tener muchos vectores', 'Incluir al cero', 'Ser única', 'Ni faltantes ni sobrantes.'],
      ['¿Cuántas bases tiene R^2?', 'Infinitas', 'Una', 'Dos', 'Ninguna', 'Cualquier par no paralelo sirve. Todas tienen dos vectores.'],
      ['Tres vectores independientes de R^3', 'Son una base', 'Pueden no generar', 'Son la base canónica', 'Son perpendiculares', 'Hay tantos como la dimensión.'],
      ['La dimensión del espacio nulo es', 'El número de columnas sin pivote', 'El número de filas', 'El número de pivotes', 'Siempre cero', 'Cada variable libre aporta un vector.'],
      ['Un plano por el origen en R^3 tiene dimensión', '2', '3', '1', '0', 'Se describe con dos direcciones.'],
      ['¿Qué se gana con una base?', 'Escribir cada vector de una sola manera', 'Más vectores', 'Evitar los números negativos', 'Que todo valga uno', 'Los coeficientes son las coordenadas.']])]] });
})();
