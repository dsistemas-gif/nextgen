(() => {
const { actividad, clasificar, cuestionario } = BD;
actividad({ id: '4.2', unidad: 'Unidad IV. Normalización', tema: 'Formas normales', titulo: 'Escalera de formas normales',
  intro: 'Sube peldaño a peldaño: 1FN, 2FN, 3FN y BCNF. Diagnostica tablas y coloca cada columna en su sitio.',
  logro: 'Diagnosticas la forma normal de una tabla y la llevas a 3FN.',
  niveles: [
    ['Diagnóstico', 'Peldaño a peldaño', 'Diagnostica ocho tablas.', 'La clave primaria va entre corchetes. ¿Cuál es la primera forma normal que no cumple?', clasificar(['No cumple 1FN|Varios valores en una celda', 'No cumple 2FN|Algo depende de media clave', 'No cumple 3FN|Algo depende de una columna no clave', 'Cumple 3FN|Está bien'], [
      ['cliente [id], nombre, teléfonos: "111, 222"', 0, 'Hay dos teléfonos en una celda.'], ['inscripcion [id_alumno, id_materia], nombre_alumno, calificacion', 1, 'El nombre depende solo de id_alumno.'], ['empleado [id], nombre, id_depto, nombre_depto', 2, 'nombre_depto depende de id_depto.'], ['producto [id], nombre, precio', 3, 'Todo depende de la clave.'],
      ['detalle [folio, id_producto], cantidad, nombre_producto', 1, 'El nombre depende solo de id_producto.'], ['curso [id], nombre, alumno1, alumno2, alumno3', 0, 'Hay un grupo de columnas repetido.'], ['pedido [folio], fecha, id_cliente, ciudad_cliente', 2, 'La ciudad depende del cliente.'], ['detalle [folio, id_producto], cantidad, precio_cobrado', 3, 'Ambos datos dependen de toda la clave.']])],
    ['Cada columna a su tabla', 'Mudanza ordenada', 'Normaliza una boleta de laboratorio.', 'Tabla original: resultado [id_orden, id_estudio], fecha, id_paciente, paciente, nacimiento, estudio, unidad, id_area, area, valor. Llévala a 3FN.', clasificar(['orden|clave id_orden', 'paciente|clave id_paciente', 'estudio|clave id_estudio', 'area|clave id_area', 'resultado|clave id_orden, id_estudio'], [
      ['fecha de la orden', 0, 'Depende solo de id_orden.'], ['nombre del paciente', 1, 'Depende de id_paciente. En orden sería transitiva.'], ['fecha de nacimiento', 1, 'Describe al paciente.'], ['nombre del estudio', 2, 'Depende solo de id_estudio.'], ['unidad de medida', 2, 'Describe al estudio.'],
      ['nombre del área', 3, 'Depende de id_area, que no es clave en estudio.'], ['valor obtenido', 4, 'Depende de la orden y del estudio.'], ['id_paciente como foránea', 0, 'Cada orden es de un paciente.'], ['id_area como foránea', 2, 'Cada estudio pertenece a un área.'], ['observaciones de ese valor', 4, 'Describen un resultado concreto.']])],
    ['Reto final', 'Tercera forma', 'Seis preguntas del subtema.', 'La clave, toda la clave y nada más que la clave.', cuestionario([
      ['¿Qué exige la 1FN?', 'Un solo valor por celda', 'Claves numéricas', 'Tres tablas', 'Ningún nulo', 'Tampoco admite grupos de columnas repetidos.'],
      ['Una tabla en 1FN con clave de una sola columna:', 'Ya cumple 2FN', 'No cumple 2FN', 'Siempre está en BCNF', 'No tiene clave', 'No existe media clave de la cual depender.'],
      ['¿Qué elimina la 3FN?', 'Dependencias transitivas', 'Claves foráneas', 'Nulos', 'Índices', 'Son columnas que dependen de otra que no es clave.'],
      ['¿Qué exige BCNF?', 'Que todo determinante sea superclave', 'Que no haya claves compuestas', 'Que haya cuatro tablas', 'Que no haya foráneas', 'Es un poco más estricta que 3FN.'],
      ['¿Cuál es la meta habitual en sistemas de operación?', '3FN', '1FN', 'Ninguna', 'Una sola tabla', 'Evita casi todas las anomalías y siempre es alcanzable.'],
      ['¿Es incorrecto guardar precio_cobrado en detalle si producto tiene precio_lista?', 'No, son hechos distintos', 'Sí, es redundancia', 'Sí, viola 1FN', 'Solo si son iguales', 'Uno es el precio vigente y otro el que se pagó.']])]] });
})();
