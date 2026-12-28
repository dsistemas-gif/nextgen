(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Operadores y expresiones', titulo: 'Calculadora mental',
  intro: 'Adivina el resultado antes que la computadora. Después escribe tus propias fórmulas.',
  logro: 'Dominas la división entera, el módulo y la precedencia.',
  niveles: [
    ['Adelántate', 'Cálculo rápido', 'Predice seis resultados.', 'Resuelve cada expresión como lo haría C.', cuestionario([
      [['¿Qué imprime?', 'printf("%d", 7 / 2);'], '3', '3.5', '4', '1', 'Entre enteros se descarta la fracción.'],
      [['¿Qué imprime?', 'printf("%d", 17 % 5);'], '2', '3', '3.4', '0', '17 entre 5 da 3 y sobran 2.'],
      [['¿Qué imprime?', 'printf("%d", 2 + 3 * 4);'], '14', '20', '24', '9', 'La multiplicación va primero.'],
      [['¿Qué imprime?', 'printf("%.1f", 9 / 2 + 0.5);'], '4.5', '5.0', '4.0', '9.5', '9 / 2 es 4 porque ambos son enteros. Luego se suma 0.5.'],
      [['¿Qué imprime?', 'printf("%d", (22 + 5) % 24);'], '3', '27', '1', '0', 'Son las 22 h y pasan 5 horas: las 3 de la mañana.'],
      [['¿Qué imprime?', 'printf("%d", 10 - 4 - 3);'], '3', '9', '17', '-3', 'La resta se evalúa de izquierda a derecha.']])],
    ['Fórmulas en C', 'Matemática en código', 'Programa tres fórmulas.', 'El programa ya lee los datos. Escribe la expresión.', programa([
      { t: 'Promedio sin perder decimales', guia: 'Muestra el promedio de tres enteros con dos decimales.', ini: 'int a, b, c;\nscanf("%d %d %d", &a, &b, &c);\nprintf("%.2f\\n", (double)(a + b + c / 3));', sol: 'int a, b, c;\nscanf("%d %d %d", &a, &b, &c);\nprintf("%.2f\\n", (a + b + c) / 3.0);', in: ['8 9 10', '7 7 8'], pista: 'Primero la suma entre paréntesis. Después divide entre 3.0.', e: 'Los paréntesis suman primero y el 3.0 obliga a usar decimales.' },
      { t: 'Horas y minutos', guia: 'Convierte minutos totales. Con 137 debe mostrar: 2 h 17 min', ini: 'int t;\nscanf("%d", &t);\nprintf("%d h %d min\\n", 0, 0);', sol: 'int t;\nscanf("%d", &t);\nprintf("%d h %d min\\n", t / 60, t % 60);', in: ['137', '60', '45'], pista: 'La división da las horas y el módulo los minutos que sobran.', e: 'La pareja / y % sirve para toda conversión de unidades.' },
      { t: 'Última cifra', guia: 'Muestra la última cifra del número leído.', ini: 'int n;\nscanf("%d", &n);\n', sol: 'int n;\nscanf("%d", &n);\nprintf("%d\\n", n % 10);', in: ['472', '90', '5'], pista: '¿Qué sobra al dividir entre 10?', e: 'El residuo entre 10 siempre es la última cifra.' }])],
    ['Reto final', 'Precedencia', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cómo se sabe si n es par?', 'n % 2 vale 0', 'n / 2 vale 0', 'n % 2 vale 1', 'n * 2 es par', 'Un número par no deja residuo entre 2.'],
      ['¿Qué hace (double) suma?', 'Convierte el valor a decimal en ese momento', 'Duplica la suma', 'Cambia el tipo de la variable para siempre', 'Redondea', 'Se llama conversión explícita o cast.'],
      [['¿Qué imprime?', 'int hechas = 45, total = 60;\nprintf("%d", hechas / total * 100);'], '0', '75', '45', '100', '45 / 60 es 0 en enteros y 0 por 100 sigue siendo 0.'],
      ['¿Qué operador se evalúa primero en a + b * c?', '*', '+', 'Los dos a la vez', 'El de la izquierda', 'La multiplicación tiene mayor precedencia.'],
      ['¿Cómo se escribe x al cuadrado en C?', 'x * x', 'x ^ 2', 'x ** 2', 'x2', 'El símbolo ^ existe, pero no es potencia.']])]] });
})();
