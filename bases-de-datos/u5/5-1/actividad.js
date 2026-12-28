(() => {
const { actividad, cuestionario, sql } = BD;
actividad({ id: '5.1', unidad: 'Unidad V. Lenguaje SQL', tema: 'Sintaxis y comandos básicos', titulo: 'Primeras consultas',
  intro: 'Aquí se ejecuta SQL de verdad. Escribe tu consulta, pulsa Ejecutar y mira el resultado sobre la base escolar.',
  logro: 'Escribes consultas con SELECT, WHERE y ORDER BY, y tratas bien los nulos.',
  niveles: [
    ['Pide y recibe', 'Hola, SQL', 'Escribe cuatro consultas.', 'Abre la lista de tablas para ver nombres y columnas.', sql([
      { t: 'Muestra el nombre y el correo de todos los alumnos', guia: 'Usa la tabla alumno. El orden de las columnas importa: nombre, correo.', sol: 'SELECT nombre, correo FROM alumno;', pista: 'SELECT columna1, columna2 FROM tabla;', e: 'Diego aparece con un correo nulo: todavía no lo registra.' },
      { t: 'Muestra el nombre de quienes cursan el quinto tetramestre', guia: 'Solo una columna: nombre.', sol: 'SELECT nombre FROM alumno WHERE tetramestre = 5;', pista: 'Agrega WHERE con la condición tetramestre = 5.', e: 'WHERE filtró las filas y quedaron cuatro.' },
      { t: 'Muestra nombre y créditos de las materias, de más a menos créditos', guia: 'En empate no importa el orden.', sol: 'SELECT nombre, creditos FROM materia ORDER BY creditos DESC;', pista: 'ORDER BY creditos DESC ordena de mayor a menor.', usa: [[/order\s+by\s+(creditos|2)\s+desc/i, 'Los datos son correctos. Usa ORDER BY con DESC para asegurar el orden.']], e: 'Sin ORDER BY, el SGBD puede entregar las filas en cualquier orden.' },
      { t: 'Muestra el nombre de los alumnos cuyo nombre empieza con S', guia: 'Usa LIKE con el comodín %.', sol: "SELECT nombre FROM alumno WHERE nombre LIKE 'S%';", pista: "'S%' significa: empieza con S y sigue cualquier cosa.", usa: [[/like/i, 'El resultado es correcto. Resuélvelo con LIKE.']], e: 'Los textos van entre comillas simples.' }])],
    ['Condiciones con cuidado', 'Filtro fino', 'Resuelve tres casos con trampa.', 'Lee dos veces lo que se pide. Los nulos tienen sus propias reglas.', sql([
      { t: 'Muestra el nombre de los alumnos sin correo registrado', guia: 'La consulta de inicio no devuelve nada. Corrígela.', ini: 'SELECT nombre FROM alumno WHERE correo = NULL;', sol: 'SELECT nombre FROM alumno WHERE correo IS NULL;', pista: 'Un nulo no es igual a nada, ni siquiera a otro nulo.', e: 'IS NULL es la única forma correcta de buscar nulos.' },
      { t: 'Muestra id_alumno, id_materia y calificación de las notas entre 7 y 9', guia: 'Incluye el 7 y el 9. Tabla: inscripcion.', sol: 'SELECT id_alumno, id_materia, calificacion FROM inscripcion WHERE calificacion BETWEEN 7 AND 9;', pista: 'BETWEEN 7 AND 9 incluye los extremos.', e: 'Son cuatro filas. El nulo de Sofía no entra en ningún rango.' },
      { t: 'Muestra el nombre de todos los que no son de la carrera 1', guia: 'Diego todavía no tiene carrera y también debe aparecer.', ini: 'SELECT nombre FROM alumno WHERE id_carrera <> 1;', sol: 'SELECT nombre FROM alumno WHERE id_carrera <> 1 OR id_carrera IS NULL;', pista: 'Agrega con OR la condición de los nulos.', e: 'Un nulo comparado con 1 da desconocido, y WHERE solo acepta lo verdadero.' }])],
    ['Reto final', 'Habla SQL', 'Seis preguntas del subtema.', 'Imagina el resultado antes de responder.', cuestionario([
      ['¿Qué significa que SQL sea declarativo?', 'Dices qué quieres y el SGBD decide cómo obtenerlo', 'Hay que declarar impuestos', 'Se escribe en mayúsculas', 'Solo sirve para leer', 'El optimizador elige el camino.'],
      ['¿A qué grupo pertenece CREATE TABLE?', 'DDL', 'DML', 'DCL', 'TCL', 'Define la estructura.'],
      ['¿Qué hace SELECT *?', 'Pide todas las columnas', 'Multiplica', 'Borra la tabla', 'Cuenta filas', 'En programas conviene nombrar las columnas.'],
      ["¿Qué encuentra LIKE '%z'?", 'Textos que terminan en z', 'Textos que empiezan con z', 'Solo la letra z', 'Textos sin z', 'El comodín está antes de la z.'],
      ["¿Cuál está bien escrita?", "WHERE nombre = 'Ana Ruiz'", 'WHERE nombre = Ana Ruiz', 'WHERE nombre == Ana', 'WHERE Ana Ruiz', 'El texto lleva comillas simples.'],
      ['¿Qué devuelve WHERE correo = NULL?', 'Ninguna fila', 'Las filas sin correo', 'Todas las filas', 'Un respaldo', 'La comparación nunca es verdadera.']])]] });
})();
