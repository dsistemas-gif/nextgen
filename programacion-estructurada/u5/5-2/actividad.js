(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Arreglos y estructuras', tema: 'Operaciones con arreglos', titulo: 'Recorre y calcula',
  intro: 'Un solo recorrido basta para sumar, contar y encontrar el mayor.',
  logro: 'Programas funciones que recorren un arreglo.',
  niveles: [
    ['Sigue el recorrido', 'Paso firme', 'Predice cuatro salidas.', 'int v[5] = {6, 3, 9, 2, 5};', cuestionario([
      [['¿Qué imprime?', 'int v[5] = {6, 3, 9, 2, 5}, s = 0;\nfor (int i = 0; i < 5; i++) s += v[i];\nprintf("%d", s);'], '25', '20', '9', '5', 'Es la suma de los cinco.'],
      [['¿Qué imprime?', 'int v[5] = {6, 3, 9, 2, 5}, p = 0;\nfor (int i = 1; i < 5; i++)\n    if (v[i] < v[p]) p = i;\nprintf("%d", p);'], '3', '2', '1', '4', 'p guarda la posición del menor, no su valor.'],
      [['¿Qué imprime?', 'int v[5] = {6, 3, 9, 2, 5}, c = 0;\nfor (int i = 0; i < 5; i++)\n    if (v[i] >= 5) c++;\nprintf("%d", c);'], '3', '2', '20', '5', 'Son el 6, el 9 y el 5.'],
      [['¿Qué imprime?', 'int v[5] = {6, 3, 9, 2, 5};\nfor (int i = 0; i < 4; i++) v[i] = v[i + 1];\nprintf("%d %d", v[0], v[3]);'], '3 5', '6 2', '3 2', '6 5', 'Todo se recorrió un lugar a la izquierda.']])],
    ['Funciones para arreglos', 'Estadística', 'Programa tres funciones.', 'Escribe solo la función. main está oculto.', programa([
      { t: 'Promedio', guia: 'double promedio(int v[], int n) devuelve el promedio con decimales.', ini: 'double promedio(int v[], int n)\n{\n    int s = 0;\n\n    return s / n;\n}', sol: 'double promedio(int v[], int n)\n{\n    int s = 0;\n    for (int i = 0; i < n; i++) s += v[i];\n    return (double) s / n;\n}', main: 'int main(void) { int a[] = {8, 9, 10}, b[] = {7, 8}; printf("%.2f %.2f\\n", promedio(a, 3), promedio(b, 2)); return 0; }', pista: 'Suma en un ciclo y cuida la división entera.', e: 'n viaja como parámetro porque la función no conoce el tamaño.' },
      { t: 'Mayor', guia: 'int mayor(int v[], int n) devuelve el valor más grande. Hay casos con puros negativos.', ini: 'int mayor(int v[], int n)\n{\n    int m = 0;\n    for (int i = 0; i < n; i++)\n        if (v[i] > m) m = v[i];\n    return m;\n}', sol: 'int mayor(int v[], int n)\n{\n    int m = v[0];\n    for (int i = 1; i < n; i++)\n        if (v[i] > m) m = v[i];\n    return m;\n}', main: 'int main(void) { int a[] = {4, 19, 7}, b[] = {-8, -3, -5}; printf("%d %d\\n", mayor(a, 3), mayor(b, 3)); return 0; }', pista: '¿Con qué valor conviene empezar m?', e: 'Iniciar con v[0] funciona con cualquier conjunto de datos.' },
      { t: 'Posición', guia: 'int posicion(int v[], int n, int x) devuelve el primer índice donde está x, o -1 si no está.', ini: 'int posicion(int v[], int n, int x)\n{\n\n}', sol: 'int posicion(int v[], int n, int x)\n{\n    for (int i = 0; i < n; i++)\n        if (v[i] == x) return i;\n    return -1;\n}', main: 'int main(void) { int a[] = {5, 9, 2, 9}; printf("%d %d %d\\n", posicion(a, 4, 9), posicion(a, 4, 5), posicion(a, 4, 7)); return 0; }', pista: 'return i dentro del ciclo y return -1 después.', e: '-1 no puede ser un índice, por eso significa «no está».' }])],
    ['Reto final', 'Recorrido completo', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué recibe una función cuando le pasas un arreglo?', 'La dirección de su primera casilla', 'Una copia completa', 'Solo el tamaño', 'El último elemento', 'Por eso puede modificar el original.'],
      ['¿Por qué se pasa también n?', 'La función no conoce cuántas casillas hay', 'Es adorno', 'Para que sea double', 'Porque C lo suma solo', 'Dentro de la función sizeof no da el tamaño del arreglo.'],
      ['Para insertar en medio, ¿en qué orden se recorren los elementos?', 'Desde el final hacia la posición', 'Desde la posición hacia el final', 'Da igual', 'No se recorren', 'En el otro orden se sobrescriben datos.'],
      ['Se borra la posición 2 de 6 elementos. ¿Cuántos se recorren?', '3', '2', '4', '6', 'Los que estaban en 3, 4 y 5.'],
      ['¿Qué evita const int v[] en un parámetro?', 'Que la función cambie los datos', 'Que se lea el arreglo', 'Que se pase n', 'Que haya negativos', 'Es una promesa que el compilador vigila.']])]] });
})();
