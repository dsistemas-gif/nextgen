(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '2.7', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'Validación', titulo: 'Dato sospechoso',
  intro: 'Alguien escribió 250 años, un precio negativo y la palabra «hola». Detenlos en la puerta.',
  logro: 'Validas tipo, rango y coherencia antes de usar un dato.',
  niveles: [
    ['En la aduana', 'Aduana de datos', 'Revisa ocho datos.', '¿Pasa o qué filtro lo detiene?', clasificar(['Válido|Puede usarse', 'Error de tipo|No es lo que se pidió', 'Error de rango|Fuera de los límites', 'Error de coherencia|Contradice a otro dato'], [
      ['Nota: 8.5', 0, 'Está entre 0 y 10.'], ['Nota: 95', 2, 'La escala termina en 10.'], ['Edad: diecinueve', 1, 'Se esperaba un número.'], ['Entrada 10 de mayo, salida 8 de mayo', 3, 'Nadie sale antes de entrar.'],
      ['Mes: 13', 2, 'Solo hay 12 meses.'], ['Precio: gratis', 1, 'No es un número.'], ['Cantidad: 3', 0, 'Es un entero positivo.'], ['Nació en 2010 y se tituló en 2005', 3, 'Cada año es posible, pero juntos se contradicen.']])],
    ['Pon los filtros', 'Guardián', 'Programa dos validaciones.', 'Se probarán con datos buenos y malos.', programa([
      { t: 'Rango', guia: 'Lee una nota. Si está entre 0 y 10 muestra «Registrada». Si no, «Fuera de rango».', ini: 'double n;\nscanf("%lf", &n);\nif (n < 0 && n > 10) printf("Fuera de rango\\n");\nelse printf("Registrada\\n");', sol: 'double n;\nscanf("%lf", &n);\nif (n < 0 || n > 10) printf("Fuera de rango\\n");\nelse printf("Registrada\\n");', in: ['8.5', '95', '-1', '10'], pista: 'Ningún número es menor que 0 y mayor que 10 al mismo tiempo.', e: 'Basta con fallar por un lado: se usa ||.' },
      { t: 'Tipo y rango', guia: 'Lee una edad entera. Si no es un número: «Escribe un numero». Si no está entre 3 y 99: «Edad invalida». Si está bien: «Correcto».', ini: 'int e;\nif (scanf("%d", &e) != 1)\n    printf("Escribe un numero\\n");\n', sol: 'int e;\nif (scanf("%d", &e) != 1)\n    printf("Escribe un numero\\n");\nelse if (e < 3 || e > 99)\n    printf("Edad invalida\\n");\nelse\n    printf("Correcto\\n");', in: ['19', 'hola', '250', '3'], pista: 'Continúa con else if para el rango y else para el dato correcto.', e: 'Primero el tipo, después el rango.' }])],
    ['Reto final', 'Datos limpios', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué mensaje ayuda más?', 'La edad debe estar entre 3 y 99. Escribiste 250.', 'Error', 'Dato inválido', 'Intenta otra vez', 'Dice cuál dato, cuál regla y qué se recibió.'],
      ['¿Qué filtro va primero?', 'Tipo', 'Rango', 'Coherencia', 'Da igual', 'Sin un número no hay nada que comparar.'],
      ['¿Cómo sabes que no se escribió un número?', 'scanf no devuelve 1', 'La variable vale 0', 'printf falla', 'No se puede saber', 'scanf informa cuántos datos leyó.'],
      ['¿Qué condición detecta una opción distinta de s y n?', "op != 's' && op != 'n'", "op != 's' || op != 'n'", "op == 's' && op == 'n'", "op != 'sn'", 'Con || siempre sería verdadera.'],
      ['¿Se validan los datos de un archivo propio?', 'Sí, cualquier entrada puede fallar', 'No, son seguros', 'Solo si es grande', 'Solo los números', 'El archivo pudo dañarse o editarse.']])]] });
})();
