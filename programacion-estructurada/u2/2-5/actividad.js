(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'Condiciones lógicas', titulo: 'Verdadero o falso',
  intro: 'Convierte reglas en condiciones y descubre comparaciones que engañan.',
  logro: 'Combinas condiciones con &&, || y ! sin equivocarte.',
  niveles: [
    ['Evalúa', 'Lógica pura', 'Ocho condiciones.', 'Usa estos datos: edad = 20, nota = 8, socio = 0.', clasificar(['Verdadera|Vale 1', 'Falsa|Vale 0'], [
      ['edad >= 18 && nota >= 7', 0, 'Las dos partes son verdaderas.'], ['edad >= 18 && socio', 1, 'socio vale 0, así que la segunda parte es falsa.'], ['nota > 9 || edad == 20', 0, 'Basta con la segunda.'], ['!socio', 0, 'Lo contrario de 0 es 1.'],
      ['edad != 20', 1, 'edad sí es 20.'], ['nota < 5 || socio', 1, 'Las dos partes son falsas.'], ['!(edad < 18)', 0, 'No es menor de edad.'], ['nota >= 8 && nota <= 8', 0, 'Se cumple solo cuando nota es 8.']])],
    ['La regla de la beca', 'Reglas claras', 'Programa dos reglas.', 'Usa operadores lógicos.', programa([
      { t: 'Beca', guia: 'Lee promedio (double) y materias reprobadas (int). «Beca» si el promedio es 9 o más y no reprobó ninguna. Si no, «Sin beca».', ini: 'double p;\nint r;\nscanf("%lf %d", &p, &r);\nif (p >= 9 || r == 0) printf("Beca\\n");\nelse printf("Sin beca\\n");', sol: 'double p;\nint r;\nscanf("%lf %d", &p, &r);\nif (p >= 9 && r == 0) printf("Beca\\n");\nelse printf("Sin beca\\n");', in: ['9.5 0', '9.5 1', '8 0', '9 0'], pista: 'Las dos condiciones son obligatorias.', e: 'Con || bastaba cumplir una sola.' },
      { t: 'Entre 1 y 12', guia: 'Lee un mes. Muestra «Valido» si está entre 1 y 12 y «Invalido» si no.', ini: 'int m;\nscanf("%d", &m);\nif (1 <= m <= 12) printf("Valido\\n");\nelse printf("Invalido\\n");', sol: 'int m;\nscanf("%d", &m);\nif (m >= 1 && m <= 12) printf("Valido\\n");\nelse printf("Invalido\\n");', in: ['5', '13', '0', '12'], pista: 'Escribe dos comparaciones unidas con &&.', e: '1 <= m <= 12 siempre es verdadero en C.' }])],
    ['Reto final', 'Mente lógica', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      [['¿Qué imprime?', 'int x = 500;\nprintf("%d", 0 < x < 10);'], '1', '0', '500', 'Error', '0 < 500 da 1 y 1 < 10 también da 1.'],
      ['¿Cuál es la negación de a > 5?', 'a <= 5', 'a < 5', 'a == 5', 'a != 5', 'El 5 también es parte de lo contrario.'],
      ['¿A qué equivale !(a && b)?', '!a || !b', '!a && !b', 'a || b', '!a && b', 'Es una ley de De Morgan.'],
      ['¿Qué condición evita dividir entre cero?', 'b != 0 && a / b > 2', 'a / b > 2 && b != 0', 'b == 0 && a / b > 2', 'a / b != 0', 'Si b es 0, la segunda parte ya no se evalúa.'],
      ['Fuera del horario de 9 a 18. ¿Cuál es correcta?', 'h < 9 || h >= 18', 'h < 9 && h >= 18', 'h > 9 || h < 18', 'h == 9 || h == 18', 'Ninguna hora es menor que 9 y mayor que 18 a la vez.']])]] });
})();
