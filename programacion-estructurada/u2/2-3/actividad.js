(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'if y if-else', titulo: 'Aprobado o no',
  intro: 'Descubre qué camino toma cada programa y escribe tus primeras decisiones.',
  logro: 'Escribes decisiones simples, dobles y en cascada.',
  niveles: [
    ['¿Por dónde se va?', 'Explorador de caminos', 'Predice cinco salidas.', 'Evalúa la condición antes de responder.', cuestionario([
      [['¿Qué imprime?', 'int n = 7;\nif (n >= 7) printf("A");\nelse printf("B");'], 'A', 'B', 'AB', 'Nada', '7 es mayor o igual a 7.'],
      [['¿Qué imprime?', 'double n = 9.5;\nif (n >= 7) printf("Aprobado");\nelse if (n >= 9) printf("Excelente");'], 'Aprobado', 'Excelente', 'AprobadoExcelente', 'Nada', 'Se ejecuta el primer bloque verdadero. Había que empezar por la condición más exigente.'],
      [['¿Qué imprime?', 'int x = 4;\nif (x > 2) printf("A");\nif (x > 3) printf("B");'], 'AB', 'A', 'B', 'Nada', 'Son dos if independientes y ambos se cumplen.'],
      [['¿Qué imprime?', 'int x = 1;\nif (x > 5)\n    printf("A");\n    printf("B");'], 'B', 'AB', 'A', 'Nada', 'Sin llaves, solo la primera instrucción depende del if.'],
      [['¿Qué imprime?', 'int a = 14, b = 27, m = a;\nif (b > m) m = b;\nprintf("%d", m);'], '27', '14', '41', '0', 'm guarda el mayor.']])],
    ['Decide tú', 'Buenas decisiones', 'Programa dos decisiones.', 'Se probarán con varios datos, incluidos los límites.', programa([
      { t: 'Envío gratis', guia: 'Lee una compra. Muestra «Gratis» desde 500 pesos y «Paga envio» en otro caso.', ini: 'double c;\nscanf("%lf", &c);\nif (c > 500) printf("Gratis\\n");\nelse printf("Paga envio\\n");', sol: 'double c;\nscanf("%lf", &c);\nif (c >= 500) printf("Gratis\\n");\nelse printf("Paga envio\\n");', in: ['500', '499.99', '800'], pista: 'Desde 500 incluye el 500.', e: 'El valor límite distingue > de >=.' },
      { t: 'Desempeño', guia: 'Lee una nota. Muestra «Excelente» desde 9, «Aprobado» desde 7 y «Reprobado» en otro caso.', ini: 'double n;\nscanf("%lf", &n);\n', sol: 'double n;\nscanf("%lf", &n);\nif (n >= 9) {\n    printf("Excelente\\n");\n} else if (n >= 7) {\n    printf("Aprobado\\n");\n} else {\n    printf("Reprobado\\n");\n}', in: ['9.5', '9', '7', '6.9'], pista: 'Empieza por la condición más exigente y usa else if.', e: 'La cascada evita repetir el límite superior de cada rango.' }])],
    ['Reto final', 'Condiciones claras', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué hace if (nota = 7)?', 'Asigna 7 y siempre resulta verdadero', 'Compara nota con 7', 'No compila', 'Resulta falso', 'Para comparar se escribe ==.'],
      [['¿Qué imprime?', 'int n = 3;\nif (n >= 7);\n{\n    printf("Aprobado");\n}'], 'Aprobado', 'Nada', 'Error', '3', 'El punto y coma termina el if y el bloque se ejecuta siempre.'],
      ['¿Cuándo se ejecuta else?', 'Cuando la condición es falsa', 'Siempre', 'Cuando es verdadera', 'Nunca', 'Es el otro camino.'],
      ['La regla es «más de 60 años». ¿Qué condición corresponde?', 'edad > 60', 'edad >= 60', 'edad < 60', 'edad == 60', 'Más de 60 no incluye el 60.'],
      ['¿Qué valores conviene probar para el límite 500?', '499, 500 y 501', 'Solo 500', '1, 2 y 3', '1 000 y 2 000', 'Uno menor, el límite y uno mayor.']])]] });
})();
