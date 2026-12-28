(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Estructuras iterativas', tema: 'Bucles anidados', titulo: 'Tablas y triángulos',
  intro: 'Un ciclo dentro de otro dibuja tablas, triángulos y tableros.',
  logro: 'Controlas filas y columnas con ciclos anidados.',
  niveles: [
    ['Vueltas dentro de vueltas', 'Doble vista', 'Predice cuatro salidas.', 'Por cada vuelta del exterior, el interior se completa.', cuestionario([
      [['¿Qué imprime?', 'int c = 0;\nfor (int i = 1; i <= 3; i++)\n    for (int j = 1; j <= 4; j++) c++;\nprintf("%d", c);'], '12', '7', '3', '4', '3 × 4 vueltas.'],
      [['¿Qué imprime?', 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++) printf("*");\n    printf("\\n");\n}'], '*\n**\n***', '***\n***\n***', '***\n**\n*', '******', 'El renglón i lleva i asteriscos.'],
      [['¿Qué imprime?', 'for (int i = 1; i <= 2; i++)\n    for (int j = 1; j <= 3; j++)\n        printf("%d", i);'], '111222', '123123', '121212', '112233', 'Se muestra i, que no cambia mientras gira el interior.'],
      [['¿Qué imprime?', 'int c = 0;\nfor (int i = 1; i <= 4; i++)\n    for (int j = 1; j <= i; j++) c++;\nprintf("%d", c);'], '10', '16', '8', '4', '1 + 2 + 3 + 4.']])],
    ['Dibuja con ciclos', 'Artista del código', 'Programa dos figuras.', 'Usa ciclos anidados.', programa([
      { t: 'Tablero', guia: 'Lee f y c. Dibuja f renglones con c signos #.', ini: 'int f, c;\nscanf("%d %d", &f, &c);\nfor (int i = 0; i < f; i++) {\n\n}', sol: 'int f, c;\nscanf("%d %d", &f, &c);\nfor (int i = 0; i < f; i++) {\n    for (int j = 0; j < c; j++) printf("#");\n    printf("\\n");\n}', in: ['3 5', '2 2', '1 4'], pista: 'Un ciclo para las columnas y después un salto de línea.', e: 'El salto va después del ciclo interior y dentro del exterior.' },
      { t: 'Triángulo invertido', guia: 'Lee n. El primer renglón lleva n asteriscos, el siguiente uno menos, hasta llegar a 1.', ini: 'int n;\nscanf("%d", &n);\nfor (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= i; j++) printf("*");\n    printf("\\n");\n}', sol: 'int n;\nscanf("%d", &n);\nfor (int i = n; i >= 1; i--) {\n    for (int j = 1; j <= i; j++) printf("*");\n    printf("\\n");\n}', in: ['4', '2'], pista: 'El triángulo ya sale, pero al derecho. Cambia el ciclo exterior.', e: 'Bastó con invertir el recorrido del exterior.' }])],
    ['Reto final', 'Maestro de tablas', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Dónde va el salto de línea de una tabla?', 'Después del interior y dentro del exterior', 'Dentro del interior', 'Antes de los dos ciclos', 'Después de los dos ciclos', 'Uno por cada renglón.'],
      ['Una imagen de 4 000 por 3 000 puntos. ¿Cuántas vueltas del interior?', '12 millones', '7 000', '12 000', '1 200', 'Se multiplican.'],
      ['¿Qué ciclo avanza más despacio?', 'El exterior', 'El interior', 'Igual los dos', 'El que tenga menos vueltas', 'Espera a que el interior termine.'],
      ['En el renglón i de un triángulo alineado a la derecha de altura n, ¿cuántos espacios van antes?', 'n - i', 'i', 'n + i', 'i - n', 'Espacios más asteriscos suman n.'],
      ['¿Cuántos asteriscos tiene un triángulo de cinco renglones?', '15', '25', '10', '5', '1 + 2 + 3 + 4 + 5.']])]] });
})();
