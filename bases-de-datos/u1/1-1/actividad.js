(() => {
const { actividad, clasificar, cuestionario, encontrar, ficha } = BD;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a las bases de datos', tema: 'Conceptos básicos', titulo: 'Detective de datos',
  intro: 'La base de la escuela tiene pistas y errores. Reconoce cada pieza y encuentra lo que está mal capturado.',
  logro: 'Distingues campos, registros y metadatos, y sabes detectar datos inconsistentes.',
  niveles: [
    ['Cada cosa por su nombre', 'Ojo clínico', 'Clasifica ocho elementos de una base escolar.', 'Decide qué es cada elemento.', clasificar(['Campo|Una columna', 'Registro|Una fila completa', 'Tabla|Un conjunto de filas del mismo tipo', 'Metadato|Describe la estructura'], [
      ['correo', 0, 'Es una característica de cada alumno.'],
      ['1, Ana Ruiz, ana@correo.example, carrera 1, quinto tetramestre', 1, 'Reúne todos los valores de una persona.'],
      ['alumno, con 850 filas', 2, 'Describe un solo tipo de cosa: alumnos.'],
      ['La columna nombre admite hasta 80 caracteres', 3, 'Habla de la estructura y no de una persona.'],
      ['fecha_nacimiento', 0, 'Es una columna.'],
      ['BD1, Bases de datos, 5 créditos', 1, 'Es una fila de la tabla materia.'],
      ['La tabla inscripcion tiene cuatro columnas', 3, 'Es un dato sobre los datos.'],
      ['materia, con 42 filas', 2, 'Guarda todas las materias.']])],
    ['Lista bajo sospecha', 'Caza errores', 'Encuentra siete fallas en dos listas.', 'Toca cada celda que tenga un problema.', encontrar([
      { t: 'Deudas de la cafetería', bien: 'Este dato no tiene problema.', html: ficha([['alumno', 'teléfono', 'fecha', 'importe'], ['Ana Ruiz', '55 0000 1111', '2026-10-02', '45.00'], ['a:Ruiz, Ana', 'b:55 0000 9999', '2026-10-03', '30.00'], ['Luis Soto', '55 0000 2222', 'c:ayer', '25.50'], ['Marta Gil', '55 0000 3333', '2026-10-03', 'd:-18.00']]),
        fallas: { a: { n: 'Nombre escrito de otra forma', e: 'Parece otra persona. Una clave evitaría la confusión.' }, b: { n: 'Teléfono inconsistente', e: 'Ana ya tiene otro teléfono registrado.' }, c: { n: 'No es una fecha', e: 'Mañana, ayer significará otro día.' }, d: { n: 'Importe negativo', e: 'Una regla debe exigir importes mayores que cero.' } } },
      { t: 'Catálogo de materias', bien: 'Este dato es correcto.', html: ficha([['id_materia', 'nombre', 'créditos'], ['BD1', 'Bases de datos', '5'], ['a:BD1', 'Programación', '6'], ['ES1', 'Estadística', 'b:cinco'], ['ET1', 'c:Ética, Filosofía', '4']]),
        fallas: { a: { n: 'Clave repetida', e: 'BD1 ya identifica a otra materia.' }, b: { n: 'Tipo incorrecto', e: 'Los créditos son un número. Con texto no se pueden sumar.' }, c: { n: 'Dos valores en una celda', e: 'Cada materia necesita su propio registro.' } } }])],
    ['Reto final', 'Bases firmes', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué es una base de datos?', 'Una colección organizada de datos relacionados', 'Un programa para hacer cálculos', 'Una computadora muy rápida', 'Cualquier carpeta con archivos', 'Lo esencial es que los datos estén relacionados y sirvan a un propósito.'],
      ['El mismo teléfono se guarda en cinco archivos. ¿Cómo se llama?', 'Redundancia', 'Integridad', 'Concurrencia', 'Metadato', 'Es repetición innecesaria. Si una copia cambia, aparece la inconsistencia.'],
      ['¿Dónde guarda el sistema la descripción de las tablas?', 'En el catálogo', 'En la clave primaria', 'En cada registro', 'En el teclado', 'El catálogo contiene los metadatos.'],
      ['¿Cuál es un dato semiestructurado?', 'Un archivo JSON', 'Una tabla de calificaciones', 'Una fotografía', 'Un audio', 'Tiene etiquetas, pero su forma puede variar.'],
      ['¿Qué convierte un dato en información?', 'El contexto', 'El tamaño', 'El color', 'La copia', '9.5 no dice nada. Ana obtuvo 9.5 en Bases de datos, sí.'],
      ['¿Por qué conviene una clave numérica para los alumnos?', 'Porque el nombre puede repetirse', 'Porque es más bonita', 'Porque los números no se guardan', 'Porque así no hay tablas', 'Dos personas pueden llamarse igual, pero no compartir clave.']])]] });
})();
