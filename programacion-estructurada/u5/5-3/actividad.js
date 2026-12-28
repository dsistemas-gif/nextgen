(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Arreglos y estructuras', tema: 'Matrices', titulo: 'Filas y columnas',
  intro: 'Primero la fila, después la columna. Como los asientos del cine.',
  logro: 'Ubicas elementos y calculas totales por renglón y por columna.',
  niveles: [
    ['Encuentra el asiento', 'Acomodador', 'Resuelve cinco ubicaciones.', 'Los índices empiezan en 0.', cuestionario([
      [['¿Qué imprime?', 'int m[2][3] = {{5, 8, 1}, {4, 7, 9}};\nprintf("%d", m[1][2]);'], '9', '8', '7', '1', 'Segunda fila, tercera columna.'],
      [['¿Qué imprime?', 'int m[2][3] = {{5, 8, 1}, {4, 7, 9}};\nprintf("%d", m[0][1]);'], '8', '4', '5', '7', 'Primera fila, segunda columna.'],
      [['¿Qué imprime?', 'int m[2][3] = {{5, 8, 1}, {4, 7, 9}}, s = 0;\nfor (int c = 0; c < 3; c++) s += m[0][c];\nprintf("%d", s);'], '14', '20', '9', '34', 'Suma la primera fila.'],
      [['¿Qué imprime?', 'int m[2][3] = {{5, 8, 1}, {4, 7, 9}}, s = 0;\nfor (int f = 0; f < 2; f++) s += m[f][0];\nprintf("%d", s);'], '9', '14', '20', '5', 'Suma la primera columna: 5 + 4.'],
      ['¿Cuántos elementos tiene int m[4][6]?', '24', '10', '46', '20', '4 filas por 6 columnas.']])],
    ['Totales', 'Hoja de cálculo', 'Programa dos totales.', 'Lee una matriz de 2 filas y 3 columnas.', programa([
      { t: 'Por renglón', guia: 'Lee los 6 datos y muestra la suma de cada renglón, una por línea.', ini: 'int m[2][3];\nfor (int f = 0; f < 2; f++)\n    for (int c = 0; c < 3; c++) scanf("%d", &m[f][c]);\n', sol: 'int m[2][3];\nfor (int f = 0; f < 2; f++)\n    for (int c = 0; c < 3; c++) scanf("%d", &m[f][c]);\nfor (int f = 0; f < 2; f++) {\n    int s = 0;\n    for (int c = 0; c < 3; c++) s += m[f][c];\n    printf("%d\\n", s);\n}', in: ['5 8 1 4 7 9', '1 1 1 2 2 2'], pista: 'La suma empieza en 0 en cada renglón.', e: 'El ciclo exterior lleva las filas.' },
      { t: 'Por columna', guia: 'Ahora muestra la suma de cada columna, una por línea.', ini: 'int m[2][3];\nfor (int f = 0; f < 2; f++)\n    for (int c = 0; c < 3; c++) scanf("%d", &m[f][c]);\nint s = 0;\nfor (int c = 0; c < 3; c++) {\n    for (int f = 0; f < 2; f++) s += m[f][c];\n    printf("%d\\n", s);\n}', sol: 'int m[2][3];\nfor (int f = 0; f < 2; f++)\n    for (int c = 0; c < 3; c++) scanf("%d", &m[f][c]);\nfor (int c = 0; c < 3; c++) {\n    int s = 0;\n    for (int f = 0; f < 2; f++) s += m[f][c];\n    printf("%d\\n", s);\n}', in: ['5 8 1 4 7 9', '1 2 3 4 5 6'], pista: 'La primera columna sale bien. ¿Qué pasa con s después?', e: 's debe volver a 0 en cada columna.' }])],
    ['Reto final', 'Matriz dominada', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En m[f][c], ¿qué va primero?', 'La fila', 'La columna', 'Da igual', 'El valor', 'Fila y después columna.'],
      ['¿Qué elementos forman la diagonal principal?', 'Los que cumplen f == c', 'Los que cumplen f + c == 0', 'Los de la primera fila', 'Los de la última columna', 'm[0][0], m[1][1], m[2][2]…'],
      ['Ventas de 5 sucursales en 12 meses. ¿Qué declaración sirve?', 'double v[5][12];', 'double v[12];', 'double v[5 + 12];', 'char v[5][12];', 'Una fila por sucursal y una columna por mes.'],
      ['Para sumar una columna, ¿qué índice cambia?', 'El de la fila', 'El de la columna', 'Los dos', 'Ninguno', 'La columna queda fija.'],
      ['Al pasar una matriz a una función, ¿qué tamaño es obligatorio?', 'El de las columnas', 'El de las filas', 'Ninguno', 'El total', 'Así se calcula dónde empieza cada fila.']])]] });
})();
