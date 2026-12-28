(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'switch', titulo: 'Menú de la cafetería',
  intro: 'Descubre qué pasa cuando falta un break y pon en marcha el menú de una cafetería.',
  logro: 'Usas switch, break y default con seguridad.',
  niveles: [
    ['El break perdido', 'Sin caídas', 'Predice cuatro salidas.', 'Busca dónde hay break y dónde no.', cuestionario([
      [['¿Qué imprime?', 'int op = 1;\nswitch (op) {\n    case 1: printf("A");\n    case 2: printf("B"); break;\n    case 3: printf("C");\n}'], 'AB', 'A', 'ABC', 'B', 'Al caso 1 le falta break y continúa en el 2.'],
      [['¿Qué imprime?', 'int op = 9;\nswitch (op) {\n    case 1: printf("A"); break;\n    default: printf("Otro");\n}'], 'Otro', 'A', 'Nada', 'AOtro', 'Ningún caso coincide y responde default.'],
      [['¿Qué imprime?', 'int d = 6;\nswitch (d) {\n    case 6:\n    case 7: printf("Descanso"); break;\n    default: printf("Clase");\n}'], 'Descanso', 'Clase', 'Nada', 'DescansoClase', '6 y 7 comparten la respuesta a propósito.'],
      [['¿Qué imprime?', 'char c = \'b\';\nswitch (c) {\n    case \'a\': printf("1"); break;\n    case \'b\': printf("2"); break;\n}\nprintf("fin");'], '2fin', '12fin', 'fin', '2', 'break sale del switch y el programa continúa.']])],
    ['Abre la cafetería', 'Barista', 'Programa dos menús.', 'Usa switch en los dos.', programa([
      { t: 'Precio de la bebida', guia: 'Lee la opción. 1: «Cafe 25», 2: «Te 20», 3: «Jugo 30». Otra: «Opcion invalida».', ini: 'int op;\nscanf("%d", &op);\nswitch (op) {\n    case 1: printf("Cafe 25\\n"); break;\n\n}', sol: 'int op;\nscanf("%d", &op);\nswitch (op) {\n    case 1: printf("Cafe 25\\n"); break;\n    case 2: printf("Te 20\\n"); break;\n    case 3: printf("Jugo 30\\n"); break;\n    default: printf("Opcion invalida\\n");\n}', in: ['1', '2', '3', '8'], usa: [[/switch/, 'Resuélvelo con switch.']], pista: 'Agrega los casos 2 y 3 y termina con default.', e: 'default atiende todo lo que no está en el menú.' },
      { t: 'Calculadora', guia: 'Lee dos enteros y un operador entre ellos, como 8 * 3. Atiende + - y *. Otro: «Error».', ini: 'int a, b;\nchar op;\nscanf("%d %c %d", &a, &op, &b);\n', sol: 'int a, b;\nchar op;\nscanf("%d %c %d", &a, &op, &b);\nswitch (op) {\n    case \'+\': printf("%d\\n", a + b); break;\n    case \'-\': printf("%d\\n", a - b); break;\n    case \'*\': printf("%d\\n", a * b); break;\n    default: printf("Error\\n");\n}', in: ['8 * 3', '5 + 9', '4 - 7', '6 ? 2'], usa: [[/switch/, 'Resuélvelo con switch.']], pista: 'Los casos son caracteres: case \'+\':', e: 'switch acepta caracteres porque se guardan como enteros.' }])],
    ['Reto final', 'Selección múltiple', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué no puede evaluar un switch?', 'Un double', 'Un int', 'Un char', 'Una opción de menú entera', 'Solo acepta enteros y caracteres.'],
      ['Rangos de calificación de 0 a 10 con decimales. ¿Qué conviene?', 'else if', 'switch', 'Un solo if', 'default', 'switch no compara rangos.'],
      ['¿Para qué sirve default?', 'Atiende los valores no previstos', 'Es el primer caso', 'Termina el programa', 'Repite el menú', 'Conviene incluirlo siempre.'],
      ['¿Qué hace break dentro de un switch?', 'Sale del switch', 'Cierra el programa', 'Pasa al caso siguiente', 'Regresa al inicio', 'La ejecución sigue después de la llave.'],
      ['¿Cómo comparten respuesta los casos 6 y 7?', 'Escribiendo uno bajo otro sin break entre ellos', 'Con case 6, 7:', 'Con case 6 && 7:', 'No se puede', 'La caída se aprovecha a propósito.']])]] });
})();
