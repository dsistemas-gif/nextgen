(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Funciones de biblioteca', titulo: 'La biblioteca ya lo hizo',
  intro: 'Alguien ya programó y probó esas funciones. Encuéntralas y úsalas.',
  logro: 'Eliges la función y el encabezado correctos.',
  niveles: [
    ['¿Dónde vive?', 'Bibliotecario', 'Relaciona ocho funciones.', '¿Qué encabezado necesita cada función?', clasificar(['stdio.h|Entrada y salida', 'math.h|Matemáticas', 'ctype.h|Caracteres', 'stdlib.h|Utilidades'], [
      ['printf', 0, 'Muestra datos.'], ['sqrt', 1, 'Raíz cuadrada.'], ['toupper', 2, 'Convierte a mayúscula.'], ['rand', 3, 'Número seudoaleatorio.'],
      ['pow', 1, 'Potencia.'], ['isdigit', 2, 'Pregunta si es una cifra.'], ['scanf', 0, 'Lee datos.'], ['abs', 3, 'Valor absoluto de un entero.']])],
    ['Úsalas', 'Caja de herramientas', 'Resuelve tres problemas.', 'Los encabezados ya están incluidos.', programa([
      { t: 'Hipotenusa', inc: 'math.h', guia: 'Lee los dos catetos (double). Muestra la hipotenusa con dos decimales.', ini: 'double a, b;\nscanf("%lf %lf", &a, &b);\n', sol: 'double a, b;\nscanf("%lf %lf", &a, &b);\nprintf("%.2f\\n", sqrt(a * a + b * b));', in: ['3 4', '5 5'], usa: [[/sqrt|hypot/, 'Usa sqrt.']], pista: 'Raíz de la suma de los cuadrados.', e: 'sqrt recibe un double y devuelve un double.' },
      { t: 'Responde s o S', inc: 'ctype.h', guia: 'Lee un carácter. Muestra «Si» cuando sea s, en minúscula o mayúscula. Si no, «No».', ini: 'char c;\nscanf(" %c", &c);\nif (c == \'s\') printf("Si\\n");\nelse printf("No\\n");', sol: 'char c;\nscanf(" %c", &c);\nif (tolower(c) == \'s\') printf("Si\\n");\nelse printf("No\\n");', in: ['s', 'S', 'n'], usa: [[/tolower|toupper/, 'Usa tolower o toupper.']], pista: 'Convierte el carácter antes de compararlo.', e: 'Convertir primero evita duplicar comparaciones.' },
      { t: 'Cajas necesarias', inc: 'math.h', guia: 'En cada caja caben 12 piezas. Lee las piezas y muestra cuántas cajas se necesitan.', ini: 'int p;\nscanf("%d", &p);\nprintf("%.0f\\n", floor(p / 12.0));', sol: 'int p;\nscanf("%d", &p);\nprintf("%.0f\\n", ceil(p / 12.0));', in: ['25', '24', '1'], usa: [[/ceil/, 'Usa ceil.']], pista: 'floor baja y otra función sube.', e: '25 piezas ocupan 3 cajas. Con floor faltaría una.' }])],
    ['Reto final', 'Experto en bibliotecas', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué da pow(2, 3)?', '8', '6', '9', '5', 'Es 2 elevado a 3.'],
      ['¿Qué rango da rand() % 6 + 1?', 'De 1 a 6', 'De 0 a 6', 'De 0 a 5', 'De 1 a 7', 'El módulo da de 0 a 5 y se suma 1.'],
      ['¿Para qué se llama a srand una vez?', 'Para que la serie cambie en cada ejecución', 'Para obtener decimales', 'Para ordenar', 'Para terminar el programa', 'Con la misma semilla sale siempre la misma serie.'],
      ['¿Qué agrega gcc -lm?', 'La biblioteca matemática', 'Los mensajes de error', 'Más memoria', 'El nombre del ejecutable', 'Hace falta en Linux al usar math.h.'],
      ['¿Qué devuelve round(2.5)?', '3', '2', '2.5', '0', 'Redondea la mitad alejándose de cero.']])]] });
})();
