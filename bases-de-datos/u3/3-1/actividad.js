(() => {
const { actividad, clasificar, cuestionario, simular, rejilla } = BD;
actividad({ id: '3.1', unidad: 'Unidad III. Modelo relacional', tema: 'Tablas y claves', titulo: 'Conecta las tablas',
  intro: 'Prueba combinaciones de columnas hasta encontrar la clave y descubre dónde va cada clave foránea.',
  logro: 'Reconoces claves candidatas y conectas tablas con claves foráneas.',
  niveles: [
    ['Buscador de claves', 'Llave maestra', 'Encuentra la clave de tres tablas.', 'Activa columnas. La vista muestra qué filas quedan repetidas. Busca el grupo más pequeño que nunca se repita, también con datos futuros.', (() => {
      const caso = (t, nota, cols, filas, clave, e) => ({ t, nota, e, sol: { c: clave }, g: [['c', 'Columnas de la clave', cols.map(c => [c, c, '']), true]], ver: ({ c }) => {
        const k = f => JSON.stringify(cols.map((n, i) => c.includes(n) ? f[i] : 0)), rep = filas.filter(f => filas.filter(x => k(x) === k(f)).length > 1).length, contiene = clave.every(x => c.includes(x));
        return { html: rejilla(cols, filas, (i, f) => filas.filter(x => k(x) === k(f)).length > 1), filas: [['Filas que se confunden', rep, rep === 0, 'Hay filas que comparten los mismos valores. Agrega o cambia columnas.'], ['Sirve con datos futuros', contiene ? 'Sí' : 'No', contiene, 'Hoy no se repite, pero podría repetirse mañana.'], ['Sin columnas de sobra', contiene && c.length > clave.length ? 'No' : 'Sí', !(contiene && c.length > clave.length), 'Es superclave, pero le sobran columnas. La candidata es mínima.']] }; } });
      return simular([
        caso('Tabla alumno', 'Dos personas pueden llamarse igual.', ['id_alumno', 'nombre', 'tetramestre'], [[1, 'Ana Ruiz', 5], [2, 'Luis Soto', 5], [3, 'Ana Ruiz', 3], [4, 'Iván Cruz', 5]], ['id_alumno'], 'La matrícula basta para identificar a cada persona.'),
        caso('Tabla inscripción', 'Un alumno puede repetir una materia en otro periodo.', ['id_alumno', 'id_materia', 'periodo', 'calificacion'], [[1, 'BD1', '2026-3', 9], [1, 'PR1', '2026-3', 8], [2, 'BD1', '2026-2', 5], [2, 'BD1', '2026-3', 8], [3, 'PR1', '2026-3', 8]], ['id_alumno', 'id_materia', 'periodo'], 'Es una clave compuesta de tres columnas.'),
        caso('Tabla habitación', 'El hotel tiene varios edificios y numera desde 101 en cada uno.', ['edificio', 'numero', 'tipo'], [['A', 101, 'Sencilla'], ['A', 102, 'Doble'], ['B', 101, 'Doble'], ['B', 102, 'Doble']], ['edificio', 'numero'], 'Habitación es una entidad débil: necesita a su edificio.')]); })()],
    ['¿Dónde va la foránea?', 'Buen enlace', 'Resuelve ocho relaciones.', 'Recuerda: en 1:N va del lado de muchos.', clasificar(['En la primera tabla|', 'En la segunda tabla|', 'En una tabla nueva|Relación N:M'], [
      ['carrera (1) y alumno (N)', 1, 'alumno recibe id_carrera.'], ['alumno (N) y materia (M)', 2, 'Se crea inscripcion.'], ['pedido (N) y cliente (1)', 0, 'pedido recibe id_cliente.'], ['película (N) y género (M)', 2, 'Se crea pelicula_genero.'], ['edificio (1) y habitación (N)', 1, 'habitación recibe id_edificio.'],
      ['mascota (N) y dueño (1)', 0, 'mascota recibe id_dueño.'], ['libro (N) y autor (M)', 2, 'Se crea autoria.'], ['departamento (1) y empleado (N)', 1, 'empleado recibe id_departamento.']])],
    ['Reto final', 'Relación perfecta', 'Seis preguntas del subtema.', 'Usa el vocabulario formal.', cuestionario([
      ['¿Cómo se llama formalmente una fila?', 'Tupla', 'Atributo', 'Dominio', 'Grado', 'La columna es un atributo.'],
      ['¿Qué no puede ser una clave primaria?', 'Nula', 'Numérica', 'Compuesta', 'Corta', 'Cada fila debe poder identificarse.'],
      ['El correo no se repite, pero la clave es id_alumno. ¿Qué es el correo?', 'Clave alterna', 'Clave foránea', 'Superclave con sobrantes', 'Un nulo', 'Es una candidata que no fue elegida como primaria.'],
      ['¿Qué significa un nulo en id_carrera?', 'Desconocido o que no aplica', 'La carrera cero', 'Un texto vacío', 'Un error del disco', 'El nulo no es un valor.'],
      ['¿Por qué no usar el teléfono como clave?', 'Se repite entre familiares y cambia', 'Tiene muchos dígitos', 'No se puede guardar', 'Es un número par', 'Una clave debe ser única y estable.'],
      ['¿Puede una clave foránea apuntar a su propia tabla?', 'Sí, como el jefe de un empleado', 'No, nunca', 'Solo en Oracle', 'Solo si es nula', 'Es la relación recursiva o unaria.']])]] });
})();
