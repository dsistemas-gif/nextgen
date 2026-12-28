(() => {
const { actividad, clasificar, cuestionario, azar, capturar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Fundamentos del Álgebra', tema: 'Números reales', titulo: 'Taller de números',
  intro: 'Clasifica números, opera sin errores de signo y demuestra que respetas la jerarquía.',
  logro: 'Distingues los conjuntos de números y operas respetando la jerarquía.',
  niveles: [
    ['¿De qué conjunto es?', 'Clasificador', 'Ubica nueve números.', 'Elige el conjunto más pequeño al que pertenece cada número.', clasificar(['Natural|Sirve para contar', 'Entero|Cero o negativo sin decimales', 'Racional|Fracción no entera', 'Irracional|No es fracción de enteros'], [
      ['27', 0, 'Es un número para contar.'], ['-14', 1, 'Es negativo y no tiene decimales.'], ['0.75', 2, 'Es 3/4.'], ['√7', 3, '7 no es un cuadrado perfecto.'], ['√49', 0, 'Vale 7. Simplifica antes de clasificar.'],
      ['0.3333…', 2, 'El decimal se repite: es 1/3.'], ['π', 3, '3.1416 es solo una aproximación.'], ['0', 1, 'En este libro, los naturales empiezan en 1.'], ['-12/5', 2, 'Es una fracción que no da un entero.']])],
    ['Manos a la obra', 'Cálculo limpio', 'Escribe siete resultados.', 'Usa papel si lo necesitas. Las respuestas pueden ser fracciones como 3/4.', capturar([
      () => { const a = azar(2, 9), b = azar(2, 6), c = azar(2, 5); return { t: `${a} + ${b} · ${c}`, c: [['=', a + b * c]], pista: 'El producto va antes que la suma.', e: `Primero ${b} · ${c} = ${b * c} y luego se suma ${a}.` }; },
      () => { const a = azar(2, 9), b = azar(3, 9); return { t: `-${a} - (-${b})`, c: [['=', b - a]], pista: 'Restar un negativo es sumar.', e: `-${a} + ${b} = ${b - a}.` }; },
      { t: '-3^2 + (-2)^2', c: [['=', -5]], pista: 'En -3^2 el exponente afecta solo al 3.', e: '-9 + 4 = -5.' },
      { t: '{2/3} + {1/4}', c: [['=', 11 / 12]], pista: 'El denominador común es 12.', e: '8/12 + 3/12 = 11/12.' },
      { t: '{3/5} ÷ {9/10}', c: [['=', 2 / 3]], pista: 'Multiplica por el recíproco: 10/9.', e: '30/45 = 2/3.' },
      { t: '20 - 2[3 + (4 - 6)^2]', c: [['=', 6]], pista: 'Empieza por el paréntesis de adentro.', e: '(4 - 6)^2 = 4, luego 3 + 4 = 7 y 20 - 14 = 6.' },
      { t: 'Un precio de 500 pesos baja 10% y luego sube 10%. ¿Cuánto cuesta ahora?', c: [['Pesos', 495]], pista: 'Multiplica por 0.90 y después por 1.10.', e: '500 · 0.90 · 1.10 = 495. No regresa a 500.' }])],
    ['Reto final', 'Bases sólidas', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué propiedad permite escribir 7(x + 2) = 7x + 14?', 'Distributiva', 'Conmutativa', 'Asociativa', 'Neutro', 'El 7 se reparte a cada término.'],
      ['¿Cuál es el valor de x^0 si x ≠ 0?', '1', '0', 'x', 'No existe', 'x^n entre x^n es 1, y los exponentes se restan.'],
      ['¿Qué número no tiene recíproco?', '0', '1', '-1', '1/2', 'Ningún número multiplicado por 0 da 1.'],
      ['Simplifica a^3 · a^4', 'a^7', 'a^{12}', '2a^7', 'a', 'Con la misma base se suman los exponentes.'],
      ['¿Qué afirmación es verdadera?', 'Todo entero es racional', 'Todo racional es entero', 'Todo real es racional', 'Un número puede ser racional e irracional', 'Un entero n puede escribirse como n/1.'],
      ['2^{-3} es igual a', '1/8', '-8', '-6', '8', 'El exponente negativo indica recíproco, no signo negativo.']])]] });
})();
