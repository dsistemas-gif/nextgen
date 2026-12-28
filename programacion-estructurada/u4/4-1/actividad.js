(() => {
const { actividad, cuestionario, ordenar, programa } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Definición y llamada', titulo: 'Llama a la función',
  intro: 'Sigue el viaje de una llamada: sale de main, trabaja y regresa con un resultado.',
  logro: 'Defines una función, la llamas y usas su resultado.',
  niveles: [
    ['El viaje', 'Viajero', 'Ordena el recorrido.', 'Elige en orden lo que hace la computadora.', ordenar([
      ['La línea: int r = doble(4);', 'El programa llega a esa línea de main.', 'r vale 8 y main continúa.', 'La función no puede trabajar antes de recibir su dato.', [['main llega a la llamada', 'Se detiene en esa línea.'], ['El 4 se copia en el parámetro n', 'Así entra el dato.'], ['Se calcula n * 2', 'Es el cuerpo de la función.'], ['return entrega el 8', 'La función termina.'], ['El 8 se guarda en r', 'main usa el resultado.']]]])],
    ['Tus primeras funciones', 'Autor de funciones', 'Escribe dos funciones.', 'Escribe solo la función. Un main oculto la llamará con varios valores.', programa([
      { t: 'Doble', guia: 'Escribe la función int doble(int n), que devuelve el doble de n.', ini: 'int doble(int n)\n{\n    printf("%d", n * 2);\n    return 0;\n}', sol: 'int doble(int n)\n{\n    return n * 2;\n}', main: 'int main(void) { printf("%d %d %d\\n", doble(4), doble(-3), doble(0)); return 0; }', pista: 'No muestres el resultado: entrégalo con return.', e: 'Una función que devuelve puede usarse dentro de cualquier expresión.' },
      { t: 'El mayor de dos', guia: 'Escribe int mayor(int a, int b), que devuelve el mayor de los dos.', ini: 'int mayor(int a, int b)\n{\n\n}', sol: 'int mayor(int a, int b)\n{\n    if (a > b) return a;\n    return b;\n}', main: 'int main(void) { printf("%d %d %d\\n", mayor(3, 9), mayor(9, 3), mayor(mayor(1, 7), 5)); return 0; }', pista: 'Si a es mayor devuelve a. En otro caso, devuelve b.', e: 'Se puede llamar a una función con el resultado de otra llamada.' }])],
    ['Reto final', 'Sin errores', 'Cinco preguntas.', 'Encuentra el problema de cada función.', cuestionario([
      [['¿Qué está mal?', 'int suma(int a, int b);\n{\n    return a + b;\n}'], 'Sobra el punto y coma del encabezado', 'Falta un parámetro', 'Debe ser void', 'Falta printf', 'El prototipo lo lleva, pero la definición no.'],
      [['¿Qué está mal?', 'void cuadrado(int n)\n{\n    return n * n;\n}'], 'Una función void no devuelve un valor', 'n debe ser double', 'Falta el prototipo', 'Falta un ciclo', 'El tipo debe ser int.'],
      [['¿Qué está mal?', 'int triple(int n)\n{\n    int r = n * 3;\n}'], 'Falta return', 'Falta printf', 'r ya existe', 'Nada', 'Calcula el resultado, pero no lo entrega.'],
      ['¿Para qué sirve el prototipo?', 'Avisa al compilador cómo es la función', 'Ejecuta la función', 'Guarda el resultado', 'Es un comentario', 'Permite llamarla antes de su definición.'],
      ['¿Cuántas veces puede llamarse una función?', 'Las que hagan falta', 'Una', 'Dos', 'Una por programa', 'Se escribe una vez y se usa muchas.']])]] });
})();
