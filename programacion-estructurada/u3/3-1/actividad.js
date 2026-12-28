(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Estructuras iterativas', tema: 'Ciclo for', titulo: 'Cuenta las vueltas',
  intro: 'Un poste de más arruina la cerca. Cuenta con cuidado y corrige los límites.',
  logro: 'Controlas el inicio, la condición y el avance de un for.',
  niveles: [
    ['¿Cuántas vueltas?', 'Contador', 'Predice cinco ciclos.', 'Anota los valores de i.', cuestionario([
      [['¿Qué imprime?', 'for (int i = 1; i <= 5; i++) printf("%d", i);'], '12345', '1234', '012345', '5', 'De 1 a 5 inclusive.'],
      [['¿Qué imprime?', 'for (int i = 0; i < 4; i++) printf("*");'], '****', '***', '*****', '4', 'i vale 0, 1, 2 y 3.'],
      [['¿Qué imprime?', 'for (int i = 10; i > 0; i -= 3) printf("%d ", i);'], '10 7 4 1', '10 7 4', '10 7 4 1 -2', '10 9 8', 'Después del 1 sigue -2, que ya no es mayor que 0.'],
      [['¿Qué imprime?', 'int i;\nfor (i = 1; i <= 5; i++);\nprintf("%d", i);'], '6', '5', '12345', '1', 'El ciclo termina cuando i llega a 6. El punto y coma deja vacío el bloque.'],
      [['¿Qué imprime?', 'for (int i = 8; i < 8; i++) printf("X");\nprintf("fin");'], 'fin', 'Xfin', 'X', 'Nada', 'La condición es falsa desde el principio.']])],
    ['Ajusta el ciclo', 'Límite exacto', 'Programa tres ciclos.', 'Usa for en los tres.', programa([
      { t: 'Una etiqueta de más', guia: 'Lee n y muestra n asteriscos en un renglón. El programa imprime uno de más.', ini: 'int n;\nscanf("%d", &n);\nfor (int i = 0; i <= n; i++) printf("*");\nprintf("\\n");', sol: 'int n;\nscanf("%d", &n);\nfor (int i = 0; i < n; i++) printf("*");\nprintf("\\n");', in: ['3', '7'], usa: [[/for\s*\(/, 'Usa un ciclo for.']], pista: 'De 0 a n hay n + 1 valores.', e: 'Desde 0 se usa < n. Desde 1 se usa <= n.' },
      { t: 'Cuenta regresiva', guia: 'Lee n y muestra de n a 1, separados por espacios.', ini: 'int n;\nscanf("%d", &n);\n', sol: 'int n;\nscanf("%d", &n);\nfor (int i = n; i >= 1; i--) printf("%d ", i);\nprintf("\\n");', in: ['5', '10'], usa: [[/for\s*\(/, 'Usa un ciclo for.']], pista: 'Empieza en n y usa i--.', e: 'Inicio, condición y avance cambiaron de dirección juntos.' },
      { t: 'Tabla de multiplicar', guia: 'Lee n y muestra sus primeros cinco múltiplos, uno por renglón. Con 7: 7, 14, 21, 28 y 35.', ini: 'int n;\nscanf("%d", &n);\n', sol: 'int n;\nscanf("%d", &n);\nfor (int i = 1; i <= 5; i++) printf("%d\\n", n * i);', in: ['7', '12'], usa: [[/for\s*\(/, 'Usa un ciclo for.']], pista: 'El renglón i muestra n * i.', e: 'La variable de control también sirve para calcular.' }])],
    ['Reto final', 'Dueño del for', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuándo se ejecuta el inicio de un for?', 'Una sola vez', 'En cada vuelta', 'Al final', 'Nunca', 'Después solo se repiten condición, bloque e incremento.'],
      ['¿Qué ocurre después del incremento?', 'Se revisa la condición', 'Se ejecuta el inicio', 'Termina el ciclo', 'Se ejecuta el bloque sin revisar', 'La condición se revisa antes de cada vuelta.'],
      ['¿Cuántas vueltas da for (i = 2; i < 10; i += 2)?', '4', '5', '8', '3', 'i vale 2, 4, 6 y 8.'],
      ['Una cerca de 10 metros con un poste cada metro. ¿Cuántos postes?', '11', '10', '9', '12', 'Se cuenta también el del inicio.'],
      ['¿Cuándo conviene for?', 'Cuando se conoce el número de vueltas', 'Cuando no se sabe cuántas', 'Solo con texto', 'Nunca', 'Para lo demás está while.']])]] });
})();
