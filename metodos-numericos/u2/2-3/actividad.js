(() => {
const { actividad, clasificar, cuestionario, ordenar, seguido, capturar } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Sistemas de Ecuaciones Lineales', tema: 'Método de Jacobi', titulo: 'Todos a la vez',
  intro: 'Adivina, corrige y repite. Con la diagonal correcta, siempre llegas.',
  logro: 'Aplicas Jacobi y preparas un sistema para que converja.',
  niveles: [
    ['Revisa la diagonal', 'Ojo diagonal', 'Clasifica siete matrices y ordena dos sistemas.', 'Cada elemento diagonal debe superar la suma de los demás de su renglón, sin signos.', seguido(clasificar(['Diagonal dominante', 'No es dominante'], [
      ['⟦5 -2; 3 4⟧', 0, '5 > 2 y 4 > 3.'], ['⟦1 5; 4 1⟧', 1, '1 < 5.'], ['⟦4 1 2; 1 6 -3; 2 1 5⟧', 0, '4 > 3, 6 > 4 y 5 > 3.'], ['⟦3 2 1; 1 4 1; 1 1 5⟧', 1, 'En el primer renglón, 3 no es mayor que 3.'], ['⟦-7 3; 2 -5⟧', 0, 'Se comparan valores absolutos.'], ['⟦10 1; 9 8⟧', 1, 'En el segundo renglón, 8 < 9.'], ['⟦2 0; 0 1⟧', 0, 'Los demás elementos suman cero.']]), ordenar([
      ['Ordena las ecuaciones para lograr diagonal dominante', 'Primera ecuación: domina x', 'Listo para iterar', 'La primera ecuación debe tener el coeficiente grande en x.', [['9x + y - 2z = 4', '9 > 3.'], ['2x + 7y + z = 10', '7 > 3.'], ['x - 3y + 8z = 6', '8 > 4.']]],
      ['Otro sistema', 'Primera ecuación: domina x', 'Listo para iterar', 'Busca en cada ecuación el coeficiente que supera a la suma de los otros.', [['-6x + 2y + z = 3', '6 > 3.'], ['x + 5y - 2z = 8', '5 > 3.'], ['x + y + 4z = 9', '4 > 2.']]]]))],
    ['Itera', 'Paso parejo', 'Calcula cinco resultados.', 'Usa solo los valores del paso anterior. Escribe dos decimales.', capturar([
      { t: '10x + y = 12, x + 5y = 11. Primer paso desde (0, 0)', c: [['x =', 1.2], ['y =', 2.2]], pista: 'x = 12/10 y y = 11/5.', e: 'Los otros valores eran cero.' },
      { t: 'Segundo paso del mismo sistema', nota: 'x = (12 - y)/10, y = (11 - x)/5. Valores anteriores: (1.2, 2.2).', c: [['x =', .98], ['y =', 1.96]], pista: 'Para y usa x = 1.2, no el valor nuevo.', e: 'La solución es (1, 2).' },
      { t: '5x - y + z = 8, x + 4y - z = 13, x + y + 5z = 10. Primer paso desde cero', c: [['x =', 1.6], ['y =', 3.25], ['z =', 2]], pista: 'Divide cada término independiente entre su diagonal.', e: 'La solución exacta es (2, 3, 1).' },
      { t: 'En una barra, T_2 es el promedio de sus vecinos. Si T_1 = 65 y T_3 = 25, ¿cuánto debe valer?', c: [['T_2 =', 45]], pista: '(65 + 25)/2.', e: 'Si el programa dice 30, falta iterar.' },
      { t: 'Los valores pasan de (2.017, 2.974) a (1.999, 2.990). ¿Cuál es el mayor cambio, en milésimas?', c: [['Milésimas', 18]], pista: 'Resta en cada posición.', e: '0.018 en la primera y 0.016 en la segunda.' }])],
    ['Reto final', 'Coro afinado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Jacobi actualiza las incógnitas', 'Todas a la vez', 'De la última a la primera', 'Solo una por programa', 'Al azar', 'Usa los valores del paso anterior.'],
      ['La diagonal dominante estricta', 'Garantiza la convergencia', 'Impide la convergencia', 'Es siempre necesaria', 'Solo sirve en 2×2', 'Es suficiente, no necesaria.'],
      ['Los métodos iterativos convienen en matrices', 'Muy grandes y dispersas', 'De 2×2', 'Con diagonal cero', 'Singulares', 'Conservan los ceros y ahorran memoria.'],
      ['¿Cuándo se detiene la iteración?', 'Cuando el cambio es menor que la tolerancia', 'Siempre en el paso 5', 'Cuando x = 0', 'Nunca', 'Además se fija un máximo de pasos.'],
      ['¿Por qué Jacobi funciona bien en paralelo?', 'Ningún cálculo espera a otro', 'Usa menos cifras', 'No usa la matriz', 'Resuelve en un paso', 'Cada incógnita se calcula por separado.'],
      ['Si el radio espectral de la iteración es 0.3', 'Converge', 'Diverge', 'Oscila sin fin', 'No hay solución', 'Debe ser menor que 1.']])]] });
})();
