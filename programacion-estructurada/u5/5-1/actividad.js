(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Arreglos y estructuras', tema: 'Declaración y acceso', titulo: 'Casillas numeradas',
  intro: 'Las casillas empiezan en cero. Acostúmbrate y evitarás el error más común de los arreglos.',
  logro: 'Accedes a cada elemento sin salirte del arreglo.',
  niveles: [
    ['¿Qué hay en la casilla?', 'Buen cartero', 'Relaciona ocho expresiones.', 'int v[5] = {4, 8, 15, 16, 23};', clasificar(['Vale 4', 'Vale 15', 'Vale 23', 'Fuera del arreglo'], [
      ['v[0]', 0, 'El primer índice es 0.'], ['v[2]', 1, 'Es la tercera casilla.'], ['v[5]', 3, 'El último índice es 4.'], ['v[4]', 2, 'Es la última casilla.'],
      ['v[1 + 1]', 1, 'El índice puede ser una expresión.'], ['v[-1]', 3, 'No hay casillas negativas.'], ['v[5 - 1]', 2, 'El último índice es n - 1.'], ['v[1] / 2', 0, 'v[1] vale 8 y su mitad es 4.']])],
    ['Llena las casillas', 'Almacén', 'Programa dos arreglos.', 'Usa ciclos para recorrerlos.', programa([
      { t: 'Al revés', guia: 'Lee cinco enteros y muéstralos en orden inverso, separados por espacios.', ini: 'int v[5];\nfor (int i = 0; i < 5; i++) scanf("%d", &v[i]);\n', sol: 'int v[5];\nfor (int i = 0; i < 5; i++) scanf("%d", &v[i]);\nfor (int i = 4; i >= 0; i--) printf("%d ", v[i]);\nprintf("\\n");', in: ['4 8 15 16 23', '1 2 3 4 5'], pista: 'Recorre desde el índice 4 hasta el 0.', e: 'Sin arreglo habría que recordar cada dato en una variable distinta.' },
      { t: 'Una casilla de más', guia: 'Lee cuatro enteros y muéstralos. El programa se sale del arreglo. Ejecútalo y corrígelo.', ini: 'int v[4];\nfor (int i = 1; i <= 4; i++) scanf("%d", &v[i]);\nfor (int i = 1; i <= 4; i++) printf("%d ", v[i]);', sol: 'int v[4];\nfor (int i = 0; i < 4; i++) scanf("%d", &v[i]);\nfor (int i = 0; i < 4; i++) printf("%d ", v[i]);', in: ['7 5 9 2'], pista: 'Los índices válidos son 0, 1, 2 y 3.', e: 'La forma segura es: desde 0 y mientras i < n.' }])],
    ['Reto final', 'Dentro de los límites', 'Cinco preguntas.', 'Cuida los índices.', cuestionario([
      ['¿Cuál es el último índice de double x[30]?', '29', '30', '31', '28', 'Se cuenta desde 0.'],
      ['¿Qué pasa en C al escribir en v[10] si v tiene 5 casillas?', 'Se altera otra memoria y el resultado es impredecible', 'El arreglo crece', 'Siempre hay un aviso', 'Se guarda en v[0]', 'El compilador no siempre lo detecta.'],
      [['¿Qué imprime?', 'int v[4] = {7, 2};\nprintf("%d %d", v[1], v[3]);'], '2 0', '7 2', '2 2', '7 0', 'Lo que falta en la lista se llena con 0.'],
      [['¿Qué ciclo se sale del arreglo?', 'int v[6];'], 'for (i = 0; i <= 6; i++) v[i] = 0;', 'for (i = 0; i < 6; i++) v[i] = 0;', 'for (i = 5; i >= 0; i--) v[i] = 0;', 'for (i = 1; i < 6; i++) v[i] = 0;', 'Con <= llega a v[6].'],
      ['¿Pueden mezclarse int y double en un arreglo?', 'No, todas las casillas son del mismo tipo', 'Sí', 'Solo si hay más de 10', 'Solo en matrices', 'Para mezclar tipos está struct.']])]] });
})();
