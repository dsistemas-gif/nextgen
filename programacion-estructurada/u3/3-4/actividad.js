(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Estructuras iterativas', tema: 'Ciclos indefinidos', titulo: 'Hasta que digas basta',
  intro: 'Nadie sabe cuántos datos vienen. Tu programa debe reconocer la señal para detenerse.',
  logro: 'Terminas ciclos con centinelas, metas y límites de intentos.',
  niveles: [
    ['Reconoce la señal', 'Centinela', 'Sigue cuatro ciclos.', 'Haz la prueba de escritorio.', cuestionario([
      [['Entradas: 5 8 2 0. ¿Qué muestra?', 'int x, s = 0;\nscanf("%d", &x);\nwhile (x != 0) {\n    s += x;\n    scanf("%d", &x);\n}\nprintf("%d", s);'], '15', '13', '0', '5', '5 + 8 + 2. El 0 es la señal y no se procesa.'],
      [['¿Qué imprime?', 'int n = 472, c = 0;\nwhile (n > 0) {\n    n /= 10;\n    c++;\n}\nprintf("%d", c);'], '3', '472', '2', '13', 'Cuenta las cifras del número.'],
      [['¿Qué imprime?', 'int n = 472, s = 0;\nwhile (n > 0) {\n    s += n % 10;\n    n /= 10;\n}\nprintf("%d", s);'], '13', '3', '274', '472', '2 + 7 + 4.'],
      [['¿Qué imprime?', 'int ahorro = 0, mes = 0;\nwhile (ahorro < 1000) {\n    ahorro += 300;\n    mes++;\n}\nprintf("%d", mes);'], '4', '3', '1000', '1200', '300, 600, 900 y 1 200: cuatro meses.']])],
    ['Señal recibida', 'Cajero incansable', 'Programa dos ciclos.', 'Imprime solo lo que se pide.', programa([
      { t: 'Corte de caja', guia: 'Lee ventas (double) hasta recibir 0. Muestra cuántas fueron y el total con dos decimales, separados por un espacio.', ini: 'double v, total = 0;\nint n = 0;\nscanf("%lf", &v);\n\nprintf("%d %.2f\\n", n, total);', sol: 'double v, total = 0;\nint n = 0;\nscanf("%lf", &v);\nwhile (v != 0) {\n    total += v;\n    n++;\n    scanf("%lf", &v);\n}\nprintf("%d %.2f\\n", n, total);', in: ['120 80 0', '0', '10.5 20 30 0'], pista: 'Dentro del ciclo: suma, cuenta y vuelve a leer.', e: 'La lectura anticipada evita procesar el centinela.' },
      { t: 'Adivina', guia: 'El secreto es 37. Lee números hasta acertar. Para cada fallo muestra «Mas alto» o «Mas bajo». Al final muestra los intentos.', ini: 'int x, n = 0;\ndo {\n    scanf("%d", &x);\n\n} while (x != 37);\nprintf("%d\\n", n);', sol: 'int x, n = 0;\ndo {\n    scanf("%d", &x);\n    n++;\n    if (x < 37) printf("Mas alto\\n");\n    else if (x > 37) printf("Mas bajo\\n");\n} while (x != 37);\nprintf("%d\\n", n);', in: ['50 25 37', '37', '10 20 30 40 37'], pista: 'Cuenta el intento y compara con 37. Si x es menor, el secreto está más alto.', e: 'El último intento, el acierto, también se cuenta.' }])],
    ['Reto final', 'Fin de datos', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué centinela sirve para edades?', '-1', '0', '18', '50', 'No existe una edad negativa.'],
      ['¿Por qué -1 no sirve para temperaturas en °C?', 'Porque es una temperatura posible', 'Porque es negativo', 'Porque es entero', 'Porque es pequeño', 'El centinela no puede ser un dato válido.'],
      ['¿Qué comprobación va antes de calcular el promedio?', 'Que haya al menos un dato', 'Que haya diez datos', 'Que la suma sea par', 'Ninguna', 'Si no hay datos se dividiría entre cero.'],
      ['Máximo tres contraseñas. ¿Qué condición repite?', '!acerto && n < 3', 'acerto && n < 3', '!acerto || n < 3', 'n == 3', 'Sigue mientras no acierte y le queden intentos.'],
      ['¿Qué deja n / 10 cuando n vale 472?', '47', '2', '472', '4', 'Elimina la última cifra.']])]] });
})();
