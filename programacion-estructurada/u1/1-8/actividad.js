(() => {
const { actividad, cuestionario, ordenar, programa } = DIN;
actividad({ id: '1.8', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Resolución de problemas', titulo: 'Un método, tres problemas',
  intro: 'Aplica los cuatro pasos y resuelve tres problemas completos en C.',
  logro: 'Conviertes un enunciado en un programa que funciona.',
  niveles: [
    ['El método', 'Estratega', 'Ordena los pasos.', '¿Qué va primero?', ordenar([
      ['Repartir una cuenta con propina', 'Recibes el enunciado.', 'El programa está comprobado.', 'No se puede planear lo que no se ha entendido.', [['Anotar entradas y salidas', 'Entender.'], ['Resolver un caso a mano', 'Entender: 600 entre 4 con 10% da 165.'], ['Escribir el pseudocódigo', 'Planear.'], ['Programar en C', 'Ejecutar.'], ['Comparar con el caso hecho a mano', 'Revisar.']]]])],
    ['Manos a la obra', 'Resolutor', 'Programa tres problemas.', 'Lee los datos con scanf e imprime solo el resultado, con dos decimales.', programa([
      { t: 'Área de un triángulo', guia: 'Lee base y altura. Muestra el área.', ini: 'double b, h;\n', sol: 'double b, h;\nscanf("%lf %lf", &b, &h);\nprintf("%.2f\\n", b * h / 2);', in: ['6 5', '3 7'], pista: 'Área = base por altura entre 2.', e: 'Entradas: b y h. Proceso: b * h / 2. Salida: el área.' },
      { t: 'Celsius a Fahrenheit', guia: 'Lee los grados Celsius. Muestra los Fahrenheit. A mano: 100 °C son 212 °F.', ini: 'double c;\nscanf("%lf", &c);\nprintf("%.2f\\n", 9 / 5 * c + 32);', sol: 'double c;\nscanf("%lf", &c);\nprintf("%.2f\\n", c * 9 / 5 + 32);', in: ['100', '0', '25'], pista: '9 / 5 entre enteros vale 1. Cambia el orden.', e: 'Al empezar con c, que es double, toda la operación conserva los decimales.' },
      { t: 'Repartir la cuenta', guia: 'Lee la cuenta (double) y las personas (int). Agrega 10% de propina y muestra cuánto paga cada una.', ini: 'double cuenta;\nint personas;\n', sol: 'double cuenta;\nint personas;\nscanf("%lf %d", &cuenta, &personas);\nprintf("%.2f\\n", cuenta * 1.10 / personas);', in: ['600 4', '350 3'], pista: 'Multiplica por 1.10 y divide entre las personas.', e: 'El caso hecho a mano, 165 pesos, confirma el programa.' }])],
    ['Reto final', 'Método', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué se hace primero?', 'Entender qué entra y qué sale', 'Escribir código', 'Compilar', 'Buscar un programa parecido', 'Sin eso, el código responde otra pregunta.'],
      ['Un precio de 200 con 16% de IVA. ¿Qué expresión da el total?', 'precio * 1.16', 'precio * 0.16', 'precio + 16', 'precio / 1.16', '0.16 daría solo el impuesto.'],
      ['¿Para qué sirve el caso resuelto a mano?', 'Para comprobar el resultado', 'Para no programar', 'Para compilar', 'Para decorar', 'Es la respuesta segura con la cual comparar.'],
      ['El enunciado no dice si la propina va antes o después del IVA. ¿Qué haces?', 'Preguntar', 'Suponer sin avisar', 'Calcular ambas y mostrar la mayor', 'Omitir la propina', 'Un enunciado incompleto se aclara antes de programar.'],
      ['¿Cuántos grados Fahrenheit son 10 °C?', '50', '42', '18', '90', '10 × 9 / 5 es 18, más 32 da 50.']])]] });
})();
