(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Estructuras iterativas', tema: 'Ciclos definidos', titulo: 'Suma y sigue',
  intro: 'Sigue la pista de los acumuladores y pon a trabajar tu dinero.',
  logro: 'Usas contadores, acumuladores y comparaciones dentro de un ciclo.',
  niveles: [
    ['Sigue el acumulador', 'Rastreador', 'Predice cuatro resultados.', 'Haz una tabla con una columna por variable.', cuestionario([
      [['¿Qué imprime?', 'int s = 0;\nfor (int i = 1; i <= 4; i++) s += i;\nprintf("%d", s);'], '10', '4', '24', '6', '1 + 2 + 3 + 4.'],
      [['¿Qué imprime?', 'int p = 0;\nfor (int i = 1; i <= 5; i++) p *= i;\nprintf("%d", p);'], '0', '120', '15', '1', 'Empezó en 0 y todo producto con 0 es 0.'],
      [['¿Qué imprime?', 'int c = 0;\nfor (int i = 1; i <= 10; i++)\n    if (i % 3 == 0) c++;\nprintf("%d", c);'], '3', '10', '18', '4', 'Son múltiplos de 3: el 3, el 6 y el 9.'],
      [['¿Qué imprime?', 'int s = 0;\nfor (int i = 1; i <= 3; i++) {\n    s = 0;\n    s += i;\n}\nprintf("%d", s);'], '3', '6', '0', '1', 's se reinicia en cada vuelta y solo queda la última.']])],
    ['Cálculos con ciclos', 'Analista', 'Programa tres cálculos.', 'Se probarán con varios datos.', programa([
      { t: 'Promedio de n notas', guia: 'Lee n y después n notas. Muestra el promedio con dos decimales.', ini: 'int n;\ndouble x, s = 0;\nscanf("%d", &n);\n\nprintf("%.2f\\n", s / n);', sol: 'int n;\ndouble x, s = 0;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) {\n    scanf("%lf", &x);\n    s += x;\n}\nprintf("%.2f\\n", s / n);', in: ['3\n8.5 9 7.4', '2\n10 5'], pista: 'Lee y suma dentro del ciclo.', e: 'La división se hace una sola vez, al final.' },
      { t: 'Factorial', guia: 'Lee n, hasta 10, y muestra su factorial.', ini: 'int n;\nscanf("%d", &n);\nint f = 0;\nfor (int i = 1; i <= n; i++) f *= i;\nprintf("%d\\n", f);', sol: 'int n;\nscanf("%d", &n);\nint f = 1;\nfor (int i = 1; i <= n; i++) f *= i;\nprintf("%d\\n", f);', in: ['5', '1', '10'], pista: '¿Con qué valor empieza un producto?', e: 'El valor neutro del producto es 1.' },
      { t: 'Ahorro', guia: 'Lee el saldo inicial y los meses. Cada mes gana 1% sobre el saldo. Muestra el saldo final con dos decimales.', ini: 'double saldo;\nint meses;\nscanf("%lf %d", &saldo, &meses);\n', sol: 'double saldo;\nint meses;\nscanf("%lf %d", &saldo, &meses);\nfor (int i = 1; i <= meses; i++) saldo += saldo * 0.01;\nprintf("%.2f\\n", saldo);', in: ['1000 3', '500 12'], pista: 'En cada vuelta: saldo += saldo * 0.01;', e: 'El interés se calcula sobre un saldo que va creciendo.' }])],
    ['Reto final', 'Reporte listo', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Con qué valor debe empezar la variable menor?', 'Con el primer dato', 'Con 0', 'Con 1', 'Con -1', 'Si todos los datos son positivos, el 0 daría un mínimo falso.'],
      ['¿Dónde se declara e inicia un acumulador?', 'Antes del ciclo', 'Dentro del ciclo', 'Después del ciclo', 'En el printf', 'Dentro se reiniciaría en cada vuelta.'],
      ['¿Cuánto vale 6!?', '720', '36', '21', '120', '1 × 2 × 3 × 4 × 5 × 6.'],
      ['¿Qué patrón responde «cuántos días vendimos más de 1 000»?', 'Contador con if', 'Producto', 'Mayor', 'Suma de ventas', 'Se cuenta solo cuando se cumple.'],
      ['¿Qué diferencia hay entre contador y acumulador?', 'El contador suma 1 y el acumulador suma valores', 'Ninguna', 'El contador es decimal', 'El acumulador empieza en 1', 'Uno cuenta casos y otro reúne cantidades.']])]] });
})();
