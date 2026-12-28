(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'Asignación', titulo: 'Cambio exacto',
  intro: 'Sigue cada variable renglón por renglón y ayuda a un cajero a entregar billetes.',
  logro: 'Sigues el valor de las variables y usas división y módulo para repartir.',
  niveles: [
    ['Sigue la variable', 'Seguimiento', 'Predice cinco salidas.', 'Haz la prueba de escritorio en papel.', cuestionario([
      [['¿Qué imprime?', 'int x = 10;\nx -= 3;\nx *= 2;\nprintf("%d", x);'], '14', '4', '17', '20', '10 - 3 es 7 y 7 * 2 es 14.'],
      [['¿Qué imprime?', 'int a = 5, b = 8;\na = b;\nb = a;\nprintf("%d %d", a, b);'], '8 8', '8 5', '5 8', '5 5', 'El 5 se perdió al hacer a = b.'],
      [['¿Qué imprime?', 'int n = 7;\nn++;\nn++;\nn--;\nprintf("%d", n);'], '8', '7', '9', '10', 'Dos incrementos y un decremento.'],
      [['¿Qué imprime?', 'int x = 10;\nx /= 4;\nprintf("%d", x);'], '2', '2.5', '3', '0', 'x es entero y pierde la fracción.'],
      [['¿Qué imprime?', 'int m = 870;\nm %= 500;\nm %= 200;\nprintf("%d", m);'], '170', '370', '70', '870', '870 deja 370 y 370 deja 170.']])],
    ['El cajero', 'Cambio perfecto', 'Programa dos soluciones.', 'Completa cada programa.', programa([
      { t: 'Intercambio', guia: 'Lee a y b, intercámbialos con una variable auxiliar y muéstralos.', ini: 'int a, b, aux;\nscanf("%d %d", &a, &b);\n\nprintf("%d %d\\n", a, b);', sol: 'int a, b, aux;\nscanf("%d %d", &a, &b);\naux = a;\na = b;\nb = aux;\nprintf("%d %d\\n", a, b);', in: ['5 8', '1 2'], usa: [[/aux\s*=/, 'Usa la variable aux para guardar uno de los valores.']], pista: 'Guarda primero a en aux.', e: 'aux conserva el valor que la primera asignación iba a borrar.' },
      { t: 'Billetes', guia: 'Lee un monto múltiplo de 50. Muestra cuántos billetes de 200, de 100 y de 50 se entregan, usando los menos posibles.', ini: 'int m;\nscanf("%d", &m);\nint b200 = 0, b100 = 0, b50 = 0;\n\nprintf("%d %d %d\\n", b200, b100, b50);', sol: 'int m;\nscanf("%d", &m);\nint b200 = 0, b100 = 0, b50 = 0;\nb200 = m / 200;\nm %= 200;\nb100 = m / 100;\nm %= 100;\nb50 = m / 50;\nprintf("%d %d %d\\n", b200, b100, b50);', in: ['750', '400', '150'], pista: 'La división dice cuántos caben. El módulo deja lo que falta.', e: 'Se empieza por el billete mayor para entregar los menos posibles.' }])],
    ['Reto final', 'Secuencia', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué significa x = x + 1?', 'Suma 1 a x y guarda el resultado', 'Es una ecuación sin solución', 'Compara x con x + 1', 'Es un error', 'El signo = asigna, no compara.'],
      ['¿Qué instrucción es inválida?', 'a + b = c;', 'c = a + b;', 'c += a;', 'c++;', 'A la izquierda debe ir una variable.'],
      ['¿Con qué valor empieza un acumulador de suma?', '0', '1', 'Cualquiera', '10', 'Si no se inicia, arrastra un valor desconocido.'],
      ['¿Qué equivale a total += precio?', 'total = total + precio', 'total = precio', 'precio = total', 'total == precio', 'Es la forma abreviada.'],
      ['¿Importa el orden de las instrucciones?', 'Sí, puede cambiar el resultado', 'No, nunca', 'Solo con decimales', 'Solo en main', 'Aplicar el descuento antes o después del impuesto no es igual.']])]] });
})();
