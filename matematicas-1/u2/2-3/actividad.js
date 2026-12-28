(() => {
const { actividad, clasificar, cuestionario, seguido, capturar, gauss } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Matrices y Sistemas de Ecuaciones Lineales', tema: 'Eliminación gaussiana', titulo: 'Laboratorio de filas',
  intro: 'Tú eliges las operaciones y el laboratorio hace las cuentas. Llega a la escalera.',
  logro: 'Escalonas matrices y lees la solución de un sistema.',
  niveles: [
    ['Construye la escalera', 'Operador de filas', 'Escalona tres matrices.', 'En la primera casilla de operación, la fila de la izquierda cambia. Los pivotes se marcan en rosa.', gauss([
      { t: 'Haz cero el elemento debajo del primer pivote', nota: 'Usa la operación F2 + k · F1.', m: [[1, 2, 5], [3, 4, 11]], meta: 'escalonada', sol: [['a', 2, 1, '-3']], pista: 'El 3 se cancela con k = −3.', e: 'Queda −2y = −4, así que y = 2 y x = 1.' },
      { t: 'Lleva la matriz a forma escalonada', nota: 'Necesitas ceros debajo de los dos primeros pivotes.', m: [[1, 1, 1, 6], [2, 3, 1, 11], [1, -1, 2, 5]], meta: 'escalonada', sol: [['a', 2, 1, '-2'], ['a', 3, 1, '-1'], ['a', 3, 2, '2']], pista: 'F2 − 2·F1, F3 − 1·F1 y luego F3 + 2·F2.', e: 'Es el ejemplo del libro: z = 3, y = 2, x = 1.' },
      { t: 'Llega a la forma reducida con Gauss-Jordan', nota: 'Los pivotes deben valer 1 y estar solos en su columna.', m: [[2, 4, 10], [1, 5, 11]], meta: 'reducida', sol: [['m', 1, '1/2'], ['a', 2, 1, '-1'], ['m', 2, '1/3'], ['a', 1, 2, '-2']], pista: 'Empieza con (1/2)·F1 para que el primer pivote sea 1.', e: 'La última columna es la solución: x = 1, y = 2.' }])],
    ['Lee la solución', 'Lectura precisa', 'Interpreta cinco matrices y resuelve tres.', 'Decide qué dice cada matriz y luego calcula.', seguido(clasificar(['Una solución', 'Ninguna', 'Infinitas'], [
      ['⟦1 3 | 7; 0 1 | 2⟧', 0, 'Hay un pivote por cada incógnita.'], ['⟦1 2 | 4; 0 0 | 3⟧', 1, 'La segunda fila dice 0 = 3.'], ['⟦1 2 | 4; 0 0 | 0⟧', 2, 'y es una variable libre.'], ['⟦1 0 2 | 5; 0 1 -1 | 3⟧', 2, 'z no tiene pivote.'], ['⟦1 0 | 4; 0 1 | 6; 0 0 | 0⟧', 0, 'La fila de ceros solo indica una ecuación repetida.']]), capturar([
      { t: '⟦1 2 | 8; 0 1 | 3⟧', c: [['x =', 2], ['y =', 3]], pista: 'La segunda fila da y. Sustituye en la primera.', e: 'x = 8 - 2(3).' },
      { t: '⟦1 1 -1 | 2; 0 1 2 | 8; 0 0 3 | 9⟧', c: [['x =', 3], ['y =', 2], ['z =', 3]], pista: 'Empieza por la última fila: 3z = 9.', e: 'z = 3, y = 8 - 6 = 2, x = 2 - 2 + 3 = 3.' },
      { t: '¿Qué valor de k en F2 + k·F1 hace cero el 6 de ⟦4 1 | 2; 6 5 | 9⟧?', c: [['k =', -1.5]], pista: 'Resuelve 6 + 4k = 0.', e: 'k = -6/4 = -3/2.' }]))],
    ['Reto final', 'Maestro de Gauss', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué operación no está permitida?', 'Multiplicar una fila por 0', 'Intercambiar filas', 'Sumar a una fila otra multiplicada por -2', 'Multiplicar una fila por 1/3', 'Se perdería una ecuación.'],
      ['¿En qué se distingue Gauss-Jordan?', 'También hace ceros arriba de los pivotes', 'No usa pivotes', 'Solo sirve para 2×2', 'Usa determinantes', 'Llega a la forma reducida.'],
      ['Una variable libre es', 'Una incógnita sin pivote', 'Una fila de ceros', 'El último pivote', 'Una solución negativa', 'Puede tomar cualquier valor.'],
      ['[0 0 0 | 5] significa que', 'No hay solución', 'Hay infinitas', 'z = 5', 'x = 5', 'Dice 0 = 5.'],
      ['La sustitución hacia atrás empieza en', 'La última ecuación', 'La primera', 'Cualquier columna', 'El término mayor', 'Es la que tiene menos incógnitas.'],
      ['Reducir [A | I] permite encontrar', 'La inversa de A', 'La transpuesta de A', 'La traza de A', 'El orden de A', 'A la derecha queda A^{-1}.']])]] });
})();
