(() => {
const { actividad, cuestionario, encontrar, lineas, programa } = DIN;
actividad({ id: '1.6', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Entrada y salida', titulo: 'Habla con el programa',
  intro: 'Revisa el código de alguien que empieza y luego haz tus primeros programas que preguntan.',
  logro: 'Lees y muestras datos con el formato correcto.',
  niveles: [
    ['Revisión de código', 'Ojo de compilador', 'Encuentra seis errores.', 'Toca cada línea que tenga un problema.', encontrar([
      { t: 'Edad y estatura', bien: 'Esta línea es correcta.', html: lineas(['int edad;', 'double estatura;', 'printf("Edad: ");', 'a:scanf("%d", edad);', 'printf("Estatura: ");', 'b:scanf("%f", &estatura);', 'c:printf("%d m", estatura);']),
        fallas: { a: { n: 'Falta el &', e: 'scanf necesita la dirección: &edad.' }, b: { n: 'Formato incorrecto', e: 'Un double se lee con %lf.' }, c: { n: 'Formato incorrecto', e: 'Un double se muestra con %f.' } } },
      { t: 'Descuento', bien: 'Esta línea es correcta.', html: lineas(['double precio;', 'a:prinft("Precio: ");', 'scanf("%lf", &precio);', 'double total = precio * 0.9;', 'b:printf("Pagas %f\\n");', 'c:printf("Ahorro: 10%\\n");']),
        fallas: { a: { n: 'Nombre mal escrito', e: 'La función se llama printf.' }, b: { n: 'Falta el valor', e: 'Hay un %f, pero no se indicó total.' }, c: { n: 'El signo %', e: 'Para imprimir un % se escribe %%.' } } }])],
    ['Pregunta y responde', 'Conversación', 'Escribe dos programas.', 'Imprime solo el resultado, sin mensajes para pedir los datos.', programa([
      { t: 'Suma de dos enteros', guia: 'Lee dos enteros y muestra su suma.', ini: 'int a, b;\n', sol: 'int a, b;\nscanf("%d %d", &a, &b);\nprintf("%d\\n", a + b);', in: ['5 8', '-3 10'], pista: 'Un scanf puede leer dos datos: "%d %d".', e: 'Leer, calcular y mostrar: los tres pasos de todo programa.' },
      { t: 'Pesos a dólares', guia: 'Lee pesos y tipo de cambio, ambos double. Muestra los dólares con dos decimales.', ini: 'double pesos, tipo;\n', sol: 'double pesos, tipo;\nscanf("%lf %lf", &pesos, &tipo);\nprintf("%.2f\\n", pesos / tipo);', in: ['500 20', '1000 17.5'], pista: 'double se lee con %lf y se muestra con %.2f.', e: 'Recuerda: %lf al leer y %f al mostrar.' }])],
    ['Reto final', 'Entrada y salida', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué significa el & en scanf?', 'La dirección de la variable', 'Que se suman dos datos', 'Que es decimal', 'Que es obligatorio escribir algo', 'scanf necesita saber dónde guardar el dato.'],
      ['¿Con qué se lee un double?', '%lf', '%f', '%d', '%c', 'Con printf basta %f, pero scanf exige %lf.'],
      [['¿Qué imprime?', 'printf("A\\nB");'], 'A\nB', 'AB', 'A\\nB', 'A B', '\\n pasa al renglón siguiente.'],
      ['El programa está detenido con el cursor parpadeando. ¿Qué ocurre?', 'Espera un dato', 'Se descompuso', 'Terminó', 'Está compilando', 'scanf espera hasta recibir el dato y Enter.'],
      [['¿Qué imprime?', 'int a = 3, b = 8;\nprintf("%d y %d", b, a);'], '8 y 3', '3 y 8', 'b y a', '11', 'Los valores ocupan los % en el orden en que se escriben.']])]] });
})();
