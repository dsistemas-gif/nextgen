(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Estructuras iterativas', tema: 'while y do-while', titulo: '¿Una vez o ninguna?',
  intro: 'Uno pregunta antes y el otro después. Descubre cuándo importa.',
  logro: 'Eliges entre while y do-while y evitas ciclos infinitos.',
  niveles: [
    ['Antes o después', 'Comparador', 'Predice cinco salidas.', 'Fíjate dónde se revisa la condición.', cuestionario([
      [['¿Qué imprime?', 'int n = 10;\nwhile (n < 5) { printf("A"); n++; }\nprintf("fin");'], 'fin', 'Afin', 'A', 'AAAAAfin', 'La condición es falsa y el bloque no se ejecuta.'],
      [['¿Qué imprime?', 'int n = 10;\ndo { printf("A"); n++; } while (n < 5);\nprintf("fin");'], 'Afin', 'fin', 'AAfin', 'A', 'do-while trabaja una vez antes de preguntar.'],
      [['¿Qué imprime?', 'int n = 3;\nwhile (n > 0) { printf("%d", n); n--; }'], '321', '3210', '123', '333', 'Cuando n llega a 0 termina.'],
      [['¿Qué imprime?', 'int n = 1;\nwhile (n < 50) n *= 2;\nprintf("%d", n);'], '64', '32', '50', '100', '1, 2, 4, 8, 16, 32 y 64, el primero que no es menor que 50.'],
      [['¿Qué imprime?', 'int n = 0;\ndo n += 4; while (n < 10);\nprintf("%d", n);'], '12', '8', '10', '4', '4, 8 y 12.']])],
    ['Insiste', 'Paciencia', 'Programa dos ciclos.', 'Elige el ciclo adecuado.', programa([
      { t: 'Hasta que sea válida', guia: 'Lee notas hasta recibir una entre 0 y 10. Muestra solo la nota válida con un decimal.', ini: 'double n;\nscanf("%lf", &n);\nprintf("%.1f\\n", n);', sol: 'double n;\ndo {\n    scanf("%lf", &n);\n} while (n < 0 || n > 10);\nprintf("%.1f\\n", n);', in: ['95 -3 9.5', '8', '11 10'], pista: 'Repite la lectura mientras la nota sea inválida.', e: 'Hay que preguntar al menos una vez: es trabajo de do-while.' },
      { t: 'El ciclo que no termina', guia: 'Debe sumar n + (n - 1) + ... + 1. Ejecútalo, lee el mensaje y corrígelo.', ini: 'int n, s = 0;\nscanf("%d", &n);\nwhile (n > 0) {\n    s += n;\n}\nprintf("%d\\n", s);', sol: 'int n, s = 0;\nscanf("%d", &n);\nwhile (n > 0) {\n    s += n;\n    n--;\n}\nprintf("%d\\n", s);', in: ['4', '10', '0'], pista: 'Algo dentro del ciclo debe cambiar n.', e: 'n-- acerca la condición a falso en cada vuelta.' }])],
    ['Reto final', 'Ciclo bajo control', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué ciclo puede ejecutarse cero veces?', 'while', 'do-while', 'Ninguno', 'Todos', 'Pregunta antes de entrar. for también puede dar cero vueltas.'],
      ['¿Qué ciclo conviene para mostrar un menú?', 'do-while', 'for', 'if', 'switch', 'El menú se muestra al menos una vez.'],
      ['¿Qué causa un ciclo infinito?', 'Que la condición nunca llegue a ser falsa', 'Usar muchas variables', 'Un printf dentro', 'Compilar con -Wall', 'Algo debe cambiar en cada vuelta.'],
      ['¿Qué lleva al final do { } while (condición)?', 'Punto y coma', 'Dos puntos', 'Una llave', 'Nada', 'Es de los pocos while que terminan en punto y coma.'],
      [['¿Qué imprime?', 'int x = 5;\nwhile (x > 2) {\n    x--;\n    printf("%d", x);\n}'], '432', '543', '5432', '43', 'Primero resta y después muestra.']])]] });
})();
