(() => {
const { actividad, cuestionario, sql } = BD;
actividad({ id: '5.5', unidad: 'Unidad V. Lenguaje SQL', tema: 'Agregación y agrupamiento', titulo: 'Tablero de indicadores',
  intro: 'La dirección quiere números y no listas. Resume la base escolar en indicadores confiables.',
  logro: 'Resumes información con GROUP BY, HAVING y funciones de agregación.',
  niveles: [
    ['Muchas filas, un número', 'Buen resumen', 'Calcula tres indicadores.', 'Los decimales se comparan con dos cifras. No hace falta redondear.', sql([
      { t: '¿Cuántos alumnos hay?', guia: 'Una fila con una columna.', sol: 'SELECT COUNT(*) FROM alumno;', pista: 'COUNT(*) cuenta filas.', e: 'Son seis alumnos.' },
      { t: 'Para BD1, muestra inscritos, calificados y promedio', guia: 'Tres columnas, en ese orden. Tabla: inscripcion.', sol: "SELECT COUNT(*), COUNT(calificacion), AVG(calificacion)\nFROM inscripcion\nWHERE id_materia = 'BD1';", pista: 'COUNT(*) cuenta filas y COUNT(calificacion) ignora los nulos.', e: 'Hay 4 inscritos, 3 calificados y un promedio de 7.5. El nulo no se toma como cero.' },
      { t: '¿Cuántos alumnos hay por tetramestre?', guia: 'Columnas: tetramestre, cantidad.', sol: 'SELECT tetramestre, COUNT(*)\nFROM alumno\nGROUP BY tetramestre;', pista: 'Agrupa por la misma columna que muestras.', e: 'Una fila por grupo: tetramestres 1, 3 y 5.' }])],
    ['Tablero de dirección', 'Analista', 'Responde tres preguntas de negocio.', 'WHERE filtra filas. HAVING filtra grupos.', sql([
      { t: 'Muestra id_materia y promedio de las materias con dos o más inscritos', guia: 'Usa HAVING.', sol: 'SELECT id_materia, AVG(calificacion)\nFROM inscripcion\nGROUP BY id_materia\nHAVING COUNT(*) >= 2;', pista: 'HAVING COUNT(*) >= 2 va después de GROUP BY.', e: 'BD1 con 7.5 y ES1 con 7.67.' },
      { t: 'Muestra nombre y promedio de los alumnos con 8.5 o más', guia: 'Une alumno con inscripcion y agrupa por alumno.', sol: 'SELECT a.nombre, AVG(i.calificacion)\nFROM alumno a\nJOIN inscripcion i ON i.id_alumno = a.id_alumno\nGROUP BY a.id_alumno, a.nombre\nHAVING AVG(i.calificacion) >= 8.5;', pista: 'La condición es sobre el promedio, así que va en HAVING.', e: 'Ana, Marta y Sofía.' },
      { t: 'Muestra cada carrera y cuántos alumnos tiene, incluida la que tiene cero', guia: 'Columnas: nombre de la carrera, cantidad. Ordena de mayor a menor cantidad y, en empate, por nombre.', orden: true, sol: 'SELECT c.nombre, COUNT(a.id_alumno) AS total\nFROM carrera c\nLEFT JOIN alumno a ON a.id_carrera = c.id_carrera\nGROUP BY c.id_carrera, c.nombre\nORDER BY total DESC, c.nombre;', pista: 'LEFT JOIN desde carrera y COUNT(a.id_alumno). Con COUNT(*) Arquitectura saldría con 1.', e: 'COUNT(a.id_alumno) ignora el nulo y por eso Arquitectura aparece con cero.' }])],
    ['Reto final', 'Indicador confiable', 'Seis preguntas del subtema.', 'Cuidado con los nulos.', cuestionario([
      ['Notas: 10, 8 y nulo. ¿Qué da AVG?', '9', '6', '18', 'Nulo', '(10 + 8) ÷ 2. El nulo no se cuenta.'],
      ['¿Qué cuenta COUNT(*)?', 'Filas, aunque tengan nulos', 'Solo valores distintos', 'Columnas', 'Tablas', 'COUNT(columna) ignora los nulos.'],
      ['¿Dónde va la condición AVG(calificacion) < 7?', 'HAVING', 'WHERE', 'FROM', 'ORDER BY', 'El promedio existe después de agrupar.'],
      ["¿Dónde conviene poner periodo = '2026-3'?", 'WHERE', 'HAVING', 'SELECT', 'GROUP BY', 'Es una condición sobre filas y se aplica antes de agrupar.'],
      ['¿Por qué falla SELECT nombre, AVG(calificacion) ... GROUP BY id_materia?', 'nombre no está agrupado ni resumido', 'AVG no existe', 'Falta ORDER BY', 'Sobra el promedio', 'En cada materia hay varios nombres.'],
      ['El promedio por mesa es 480, pero casi nadie gasta eso. ¿Qué haces?', 'Agrupar por día y horario', 'Subir precios', 'Borrar los extremos', 'Usar solo SUM', 'Un promedio puede mezclar dos grupos distintos.']])]] });
})();
