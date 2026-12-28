(() => {
const { actividad, cuestionario, ordenar, rejilla, N, plano, curva, tramo, punto, seguido, explorar, capturar } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Aplicaciones del Álgebra Lineal', tema: 'Mínimos cuadrados', titulo: 'La recta más justa',
  intro: 'Ninguna recta pasa por todos los puntos. Encuentra la que menos se equivoca.',
  logro: 'Ajustas rectas con mínimos cuadrados e interpretas los residuos.',
  niveles: [
    ['Ajuste manual', 'Error mínimo', 'Ajusta dos rectas.', 'Mueve los controles hasta que la suma de cuadrados sea la menor posible.', (() => {
      const r = (P, m, b, E, v0, vista) => ({ t: `Ajusta la recta a ${P.length} puntos`, c: [['m', 'Pendiente m', -2, 3, .1, v0[0]], ['b', 'Ordenada b', -2, 8, .1, v0[1]]], ver: v => { const S = P.reduce((a, [x, y]) => a + (y - v.m * x - v.b) ** 2, 0); return plano(vista, [curva(x => v.m * x + v.b, '#2b2b2e'), ...P.map(([x, y]) => tramo([x, y], [x, v.m * x + v.b], undefined, { w: 5 })), ...P.map(q => punto(q, '#2b2b2e', { r: 5 }))]) + rejilla(['Suma de cuadrados', 'La mejor posible'], [[S.toFixed(2), E.toFixed(2)]]); },
        meta: v => { const S = P.reduce((a, [x, y]) => a + (y - v.m * x - v.b) ** 2, 0); return S <= E + .06 ? '' : `La suma es ${S.toFixed(2)}. Puedes bajarla hasta cerca de ${E.toFixed(2)}.`; }, sol: { m, b }, e: `La recta óptima es y = ${N(m)}x + ${N(b)}, con redondeo a décimas.` });
      return explorar([r([[1, 2], [2, 3], [3, 5]], 1.5, .3, 1 / 6, [.5, 3], [-.5, 5.5, -.5, 6.5]), r([[0, 6], [1, 5], [2, 5], [3, 3], [4, 1]], -1.2, 6.4, 1.6, [0, 2], [-.5, 6.5, -.5, 7.5])]); })()],
    ['Ajuste exacto', 'Ecuaciones normales', 'Ordena el método y calcula cinco resultados.', 'Primero ordena los pasos. Después escribe cada resultado.', seguido(ordenar([
      ['Ajusta y = mx + b a unos datos', 'Tienes una tabla de datos', 'Tienes el modelo y sabes qué tan bueno es', 'Primero se arma A, después se multiplica por su transpuesta.', [['Escribir una fila [x 1] por cada dato', 'Así se forma la matriz A.'], ['Escribir las y en el vector b', 'Son los valores observados.'], ['Calcular A^TA y A^Tb', 'El sistema se reduce a dos ecuaciones.'], ['Resolver A^TA x = A^Tb', 'Da m y b.'], ['Calcular los residuos', 'Muestran cuánto falla el modelo.']]]]), capturar([
      { t: 'Datos (0, 1), (1, 3), (2, 4), (3, 4). Calcula A^TA', nota: 'Los elementos son: suma de x^2, suma de x, suma de x y número de datos.', col: 2, c: [['Fila 1, columna 1', 14], ['Fila 1, columna 2', 6], ['Fila 2, columna 1', 6], ['Fila 2, columna 2', 4]], pista: '0 + 1 + 4 + 9 = 14.', e: 'Siempre es simétrica.' },
      { t: 'Con los mismos datos, calcula A^Tb', nota: 'Datos (0, 1), (1, 3), (2, 4), (3, 4). Son la suma de xy y la suma de y.', col: 1, c: [['Fila 1', 23], ['Fila 2', 12]], pista: '0 + 3 + 8 + 12.', e: 'Las sumas son 23 y 12.' },
      { t: 'Resuelve 14m + 6b = 23 ; 6m + 4b = 12', c: [['m =', 1], ['b =', 1.5]], pista: 'El determinante es 20. Usa Cramer.', e: 'm = (92 - 72)/20 = 1 y b = (168 - 138)/20 = 1.5.' },
      { t: 'Con y = x + 1.5, ¿cuál es el residuo del dato (1, 3)?', c: [['=', .5]], pista: 'Dato menos valor de la recta.', e: '3 - 2.5 = 0.5.' },
      { t: 'La mejor constante para los datos 12, 15, 9 y 20', c: [['=', 14]], pista: 'Con una constante, mínimos cuadrados da el promedio.', e: '56/4 = 14.' }]))],
    ['Reto final', 'Ajuste fino', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es un residuo?', 'Dato observado menos valor calculado', 'El dato más grande', 'La pendiente', 'Un dato que se borra', 'Puede ser positivo o negativo.'],
      ['Un sistema sobredeterminado tiene', 'Más ecuaciones que incógnitas', 'Más incógnitas que ecuaciones', 'Determinante 1', 'Una solución siempre', 'Casi nunca tiene solución exacta.'],
      ['Las ecuaciones normales son', 'A^TA x = A^Tb', 'Ax = b', 'AA^T = I', 'A^2x = b', 'Salen de exigir que el residuo sea ortogonal a las columnas.'],
      ['¿Qué efecto tiene elevar al cuadrado?', 'Los errores grandes pesan más', 'Los errores desaparecen', 'Solo cuentan los positivos', 'Ninguno', 'Un error de 4 pesa 16 veces lo que uno de 1.'],
      ['Si todos los residuos son cero', 'La recta pasa por todos los puntos', 'El ajuste falló', 'No hay datos', 'La pendiente es cero', 'El sistema tenía solución exacta.'],
      ['Para ajustar una parábola, cada fila de A es', '[x^2 x 1]', '[x 1]', '[1]', '[x^3 1]', 'Una columna por cada incógnita.']])]] });
})();
