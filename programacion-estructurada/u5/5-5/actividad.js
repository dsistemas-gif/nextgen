(() => {
const { actividad, cuestionario, ordenar, programa } = DIN;
actividad({ id: '5.5', unidad: 'Unidad V. Arreglos y estructuras', tema: 'Algoritmos de búsqueda', titulo: 'Encuentra el número',
  intro: 'En una lista ordenada puedes descartar la mitad con cada pregunta.',
  logro: 'Programas las dos búsquedas y sabes cuándo usar cada una.',
  niveles: [
    ['A la mitad', 'Detective binario', 'Ordena dos búsquedas.', 'Lista: 3 8 12 19 27 34 41 56 63, índices de 0 a 8. El centro es (ini + fin) / 2.', ordenar([
      ['Buscar el 41', 'ini = 0, fin = 8.', 'El 41 está en el índice 6.', 'Compara con el centro y descarta la mitad que no sirve.', [['Centro 4: vale 27, es menor', 'Se descarta la izquierda.'], ['ini = 5', 'Queda del 5 al 8.'], ['Centro 6: vale 41, encontrado', 'Bastaron dos comparaciones.']]],
      ['Buscar el 8', 'ini = 0, fin = 8.', 'El 8 está en el índice 1.', 'Esta vez se descarta la derecha.', [['Centro 4: vale 27, es mayor', 'Se descarta la derecha.'], ['fin = 3', 'Queda del 0 al 3.'], ['Centro 1: vale 8, encontrado', 'Es (0 + 3) / 2 en enteros.']]]])],
    ['Programa las búsquedas', 'Buscador', 'Escribe dos funciones.', 'Devuelven el índice o -1. main está oculto.', programa([
      { t: 'Lineal', guia: 'int lineal(int v[], int n, int x). El arreglo no está ordenado.', ini: 'int lineal(int v[], int n, int x)\n{\n    for (int i = 0; i < n; i++) {\n        if (v[i] == x) return i;\n        else return -1;\n    }\n    return -1;\n}', sol: 'int lineal(int v[], int n, int x)\n{\n    for (int i = 0; i < n; i++) {\n        if (v[i] == x) return i;\n    }\n    return -1;\n}', main: 'int main(void) { int v[] = {7, 2, 9, 4}; printf("%d %d %d\\n", lineal(v, 4, 7), lineal(v, 4, 4), lineal(v, 4, 5)); return 0; }', pista: 'El else se rinde en la primera casilla.', e: 'Solo se puede decir «no está» después de revisar todo.' },
      { t: 'Binaria', guia: 'int binaria(int v[], int n, int x). El arreglo está ordenado de menor a mayor.', ini: 'int binaria(int v[], int n, int x)\n{\n    int ini = 0, fin = n - 1;\n    while (ini <= fin) {\n        int c = (ini + fin) / 2;\n        if (v[c] == x) return c;\n        /* descarta una mitad */\n        break;\n    }\n    return -1;\n}', sol: 'int binaria(int v[], int n, int x)\n{\n    int ini = 0, fin = n - 1;\n    while (ini <= fin) {\n        int c = (ini + fin) / 2;\n        if (v[c] == x) return c;\n        if (v[c] < x) ini = c + 1;\n        else fin = c - 1;\n    }\n    return -1;\n}', main: 'int main(void) { int v[] = {3, 8, 12, 19, 27, 34, 41, 56, 63}; printf("%d %d %d %d %d\\n", binaria(v, 9, 41), binaria(v, 9, 3), binaria(v, 9, 63), binaria(v, 9, 27), binaria(v, 9, 20)); return 0; }', pista: 'Si v[c] es menor que x, ini = c + 1. Si es mayor, fin = c - 1.', e: 'El + 1 y el - 1 evitan revisar otra vez el centro y caer en un ciclo infinito.' }])],
    ['Reto final', 'Búsqueda experta', 'Cinco preguntas.', 'Compara los intentos.', cuestionario([
      ['¿Qué exige la búsqueda binaria?', 'Que los datos estén ordenados', 'Que sean pocos', 'Que sean pares', 'Nada', 'Sin orden no se puede descartar una mitad.'],
      ['1 000 datos ordenados. ¿Cuántas comparaciones hace la binaria como máximo?', '10', '1 000', '500', '100', '2 elevado a 10 es 1 024.'],
      ['Si los datos se duplican, ¿cuánto crece la binaria?', 'Una comparación más', 'El doble', 'La mitad', 'Diez más', 'Esa es su gran ventaja.'],
      ['Buscas una sola vez en 20 datos sin ordenar. ¿Qué conviene?', 'Lineal', 'Binaria', 'Ordenar y después binaria', 'Ninguna', 'Ordenar costaría más que buscar.'],
      ['La lineal no encuentra el dato entre 500. ¿Cuántas comparaciones hizo?', '500', '250', '9', '1', 'Tuvo que revisarlos todos.']])]] });
})();
