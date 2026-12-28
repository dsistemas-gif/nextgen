(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.6', unidad: 'Unidad III. Estructuras iterativas', tema: 'break y continue', titulo: 'Salida de emergencia',
  intro: 'A veces conviene salir y a veces solo saltarse una vuelta. Aprende a distinguirlo.',
  logro: 'Usas break y continue con un propósito claro.',
  niveles: [
    ['¿Sale o se salta?', 'Buen reflejo', 'Predice cuatro salidas.', 'Sigue los valores de i.', cuestionario([
      [['¿Qué imprime?', 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) break;\n    printf("%d", i);\n}'], '12', '1245', '123', '12345', 'Al llegar a 3 el ciclo termina.'],
      [['¿Qué imprime?', 'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    printf("%d", i);\n}'], '1245', '12', '12345', '345', 'Solo se omite el 3.'],
      [['¿Qué imprime?', 'for (int i = 1; i <= 2; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == 2) break;\n        printf("%d%d ", i, j);\n    }\n}'], '11 21', '11', '11 13 21 23', '11 12 21 22', 'break solo sale del interior.'],
      [['¿Qué imprime?', 'int s = 0;\nfor (int i = 1; i <= 6; i++) {\n    if (i % 2 != 0) continue;\n    s += i;\n}\nprintf("%d", s);'], '12', '21', '9', '6', 'Suma solo los pares: 2 + 4 + 6.']])],
    ['Úsalos bien', 'Salida limpia', 'Programa dos ciclos.', 'Se probarán con varios datos.', programa([
      { t: 'El primero que aparezca', guia: 'Lee n y después n enteros. Muestra solo el primer negativo. Si no hay, muestra «Ninguno».', ini: 'int n, x, hay = 0;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    scanf("%d", &x);\n    if (x < 0) {\n        printf("%d\\n", x);\n        hay = 1;\n    }\n}\nif (!hay) printf("Ninguno\\n");', sol: 'int n, x, hay = 0;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    scanf("%d", &x);\n    if (x < 0) {\n        printf("%d\\n", x);\n        hay = 1;\n        break;\n    }\n}\nif (!hay) printf("Ninguno\\n");', in: ['5\n4 -2 7 -9 1', '3\n1 2 3'], pista: 'Al encontrarlo ya no hay que seguir.', e: 'break detiene la búsqueda en el primer hallazgo.' },
      { t: '¿Es primo?', guia: 'Lee un entero mayor que 1. Muestra «Primo» o «Compuesto».', ini: 'int n, primo = 1;\nscanf("%d", &n);\n\nif (primo) printf("Primo\\n");\nelse printf("Compuesto\\n");', sol: 'int n, primo = 1;\nscanf("%d", &n);\nfor (int d = 2; d * d <= n; d++) {\n    if (n % d == 0) {\n        primo = 0;\n        break;\n    }\n}\nif (primo) printf("Primo\\n");\nelse printf("Compuesto\\n");', in: ['91', '13', '2', '49'], pista: 'Prueba divisores desde 2. Si uno divide exacto, primo = 0.', e: 'Un solo divisor basta y d * d <= n evita pruebas inútiles.' }])],
    ['Reto final', 'Control total', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué hace continue en un for?', 'Pasa al incremento y a la siguiente vuelta', 'Termina el ciclo', 'Reinicia desde el principio', 'Termina el programa', 'Omite solo el resto de esa vuelta.'],
      ['Quieres ignorar las muestras negativas y seguir. ¿Qué usas?', 'continue', 'break', 'return', 'exit', 'break descartaría las que siguen.'],
      ['¿De cuántos ciclos sale un break?', 'Del más cercano', 'De todos', 'De dos', 'De ninguno', 'Para salir de varios se usa una bandera o una función.'],
      ['¿Por qué basta probar divisores hasta la raíz de n?', 'Porque un divisor mayor tiene una pareja menor', 'Porque los demás son pares', 'Por falta de memoria', 'No basta', 'La pareja menor ya se habría encontrado.'],
      ['¿Qué riesgo tiene continue en un while?', 'Saltarse el avance y no terminar nunca', 'Borrar variables', 'Salir del programa', 'Ninguno', 'La variable debe cambiar antes del continue.']])]] });
})();
