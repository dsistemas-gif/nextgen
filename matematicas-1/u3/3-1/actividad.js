(() => {
const { actividad, clasificar, cuestionario, azar, seguido, capturar } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Espacios Vectoriales', tema: 'Espacios vectoriales', titulo: '¿Es un espacio vectorial?',
  intro: 'Diez conjuntos dicen ser espacios vectoriales. Algunos mienten. Descubre cuáles.',
  logro: 'Reconoces espacios vectoriales y encuentras contraejemplos.',
  niveles: [
    ['El veredicto', 'Juez de espacios', 'Clasifica diez conjuntos.', 'Usa las operaciones usuales. ¿La suma y los múltiplos se quedan dentro?', clasificar(['Sí es espacio vectorial', 'No lo es'], [
      ['Las ternas de números reales', 0, 'Es R^3.'], ['Las matrices de 2×2', 0, 'Se suman y se multiplican por un número sin salir.'], ['Los polinomios de grado 2 o menor', 0, 'Es P_2.'], ['Los polinomios de grado exactamente 3', 1, 'x^3 + (-x^3) = 0, que no es de grado 3.'], ['Los números enteros, con escalares reales', 1, '0.5 · 3 = 1.5 no es entero.'],
      ['Los puntos con x ≥ 0 y y ≥ 0', 1, 'Al multiplicar por -1 se salen.'], ['Las funciones continuas en [0, 1]', 0, 'La suma de continuas es continua.'], ['Los pares (x, y) con y = 2x + 1', 1, 'No contiene al vector cero.'], ['El conjunto formado solo por el vector cero', 0, 'Es el espacio más pequeño.'], ['Las matrices de 2×2 con determinante 1', 1, 'La matriz de ceros no está.']])],
    ['¿Qué regla falla?', 'Buscador de fallas', 'Encuentra cinco fallas y calcula tres vectores.', 'Primero di qué falla. Después opera componente a componente.', seguido(clasificar(['Suma|El resultado se sale al sumar', 'Escalar|El resultado se sale al multiplicar', 'Todo se cumple'], [
      ['Pares con xy = 0', 0, '(1, 0) + (0, 1) = (1, 1), y 1 · 1 no es 0. Los múltiplos sí se quedan.'], ['Pares con y ≥ 0', 1, 'Las sumas se quedan, pero -1 · (0, 1) se sale.'], ['Pares con y = -4x', 2, 'Es una recta por el origen.'], ['Pares de números enteros', 1, 'La suma de enteros es entera, pero 0.5 · (1, 1) se sale.'], ['Pares con |x| = |y|', 0, '(1, 1) + (1, -1) = (2, 0) se sale.']]), capturar([
      () => { const u = [azar(-4, 4), azar(-4, 4), azar(1, 5)], v = [azar(1, 5), azar(-4, 4), azar(-4, 4)]; return { t: `(${u.join(', ')}) + (${v.join(', ')})`, col: 3, c: [0, 1, 2].map(k => ['Componente ' + (k + 1), u[k] + v[k]]), pista: 'Suma los componentes que ocupan el mismo lugar.', e: 'La suma se hace componente a componente.' }; },
      { t: '2(3, -1, 0) - 3(1, 2, -1)', col: 3, c: [['Componente 1', 3], ['Componente 2', -8], ['Componente 3', 3]], pista: 'Calcula (6, -2, 0) y (3, 6, -3). Luego resta.', e: '(6 - 3, -2 - 6, 0 + 3).' },
      { t: 'Suma x^2 - 3x + 2 y 4x^2 + 3x - 7', nota: 'Escribe los coeficientes de x^2, x y el término independiente.', col: 3, c: [['x^2', 5], ['x', 0], ['1', -5]], pista: 'Los polinomios se suman como listas: (1, -3, 2) + (4, 3, -7).', e: '5x^2 - 5.' }]))],
    ['Reto final', 'Ciudadano del espacio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuántos contraejemplos bastan para descartar un conjunto?', 'Uno', 'Diez, uno por axioma', 'Dos', 'Ninguno', 'Los axiomas deben cumplirse siempre.'],
      ['0 · u es igual a', 'El vector cero', 'El número cero', 'u', '-u', 'El escalar cero convierte cualquier vector en el vector cero.'],
      ['¿Cuál es el vector cero de las matrices de 2×2?', '⟦0 0; 0 0⟧', '⟦1 0; 0 1⟧', '⟦1 1; 1 1⟧', 'No existe', 'Sumarla no cambia la matriz.'],
      ['¿Qué significa cerradura bajo la suma?', 'La suma de dos elementos queda en el conjunto', 'El conjunto es finito', 'No se puede sumar', 'La suma siempre es cero', 'Operar no te saca del conjunto.'],
      ['¿Pueden ser vectores las funciones?', 'Sí, se suman y se multiplican por escalares', 'No, solo las flechas', 'Solo las lineales', 'Solo si tienen gráfica recta', 'Lo importante son las operaciones.'],
      ['El opuesto de (2, -5) es', '(-2, 5)', '(5, -2)', '(1/2, -1/5)', '(2, 5)', 'Sumados dan (0, 0).']])]] });
})();
