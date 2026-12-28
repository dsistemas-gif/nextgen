(() => {
const { actividad, clasificar, cuestionario, ordenar } = BD;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción a las bases de datos', tema: 'Arquitectura', titulo: 'Tres niveles',
  intro: 'Entra al SGBD por la puerta de arriba y baja hasta el disco. Ubica cada elemento y acompaña a una consulta.',
  logro: 'Reconoces los tres niveles y sabes por qué un cambio en uno no debe afectar a los demás.',
  niveles: [
    ['¿En qué nivel vive?', 'Buena ubicación', 'Ubica nueve elementos.', 'Elige el nivel de cada elemento.', clasificar(['Externo|Lo que ve cada usuario', 'Conceptual|Tablas y reglas', 'Interno|Cómo se guarda'], [
      ['Vista con nombre y adeudo para la caja', 0, 'Cada vista muestra solo una parte.'], ['Índice sobre el correo', 2, 'Es una estructura de almacenamiento.'], ['La tabla alumno y sus columnas', 1, 'Forma parte del esquema general.'], ['Tamaño de las páginas en disco', 2, 'Es un detalle físico.'], ['Regla: todo alumno tiene nombre', 1, 'Las restricciones pertenecen al nivel conceptual.'],
      ['Pantalla de horario de un estudiante', 0, 'Se alimenta de una vista externa.'], ['Relación entre alumno y carrera', 1, 'Es parte del esquema de toda la organización.'], ['Archivo donde se guardan las filas', 2, 'Solo el SGBD lo toca.'], ['Listado del docente sin correos personales', 0, 'Es una forma de ver los mismos datos.']])],
    ['El viaje de una consulta', 'Guía interno', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['SELECT nombre FROM alumno WHERE id_alumno = 1', 'La consulta llega al SGBD', 'Recibes: Ana Ruiz', 'No se puede ejecutar algo que no se ha revisado ni planeado.', [['Analizar la sintaxis y comprobar las tablas', 'Lo hace el analizador.'], ['Comparar caminos y elegir el de menor costo', 'Lo hace el optimizador.'], ['Realizar el plan elegido', 'Lo hace el ejecutor.'], ['Leer las páginas necesarias', 'Las entrega el gestor de almacenamiento.']]],
      ['Portal escolar en tres capas', 'Pulsas Ver calificaciones', 'Ves tu boleta', 'El navegador nunca habla directamente con la base.', [['El navegador envía la petición al servidor', 'Es la capa de presentación.'], ['El servidor comprueba quién eres', 'Es la capa de aplicación.'], ['El servidor consulta al SGBD', 'Usa su propia cuenta.'], ['El SGBD devuelve las filas', 'Es la capa de datos.'], ['El servidor arma la página', 'Tú recibes solo el resultado.']]]])],
    ['Reto final', 'Tres niveles, una base', 'Seis preguntas del subtema.', 'Piensa a quién afecta cada cambio.', cuestionario([
      ['Agregas un índice y ninguna app cambia. ¿Qué lo permite?', 'La independencia física', 'La independencia lógica', 'La redundancia', 'La vista', 'Cambió el nivel interno sin tocar el conceptual.'],
      ['¿Qué es una vista?', 'Una consulta guardada que se usa como tabla', 'Una copia de seguridad', 'Un archivo de imagen', 'Un usuario', 'No duplica datos. Los consulta cada vez.'],
      ['¿Qué es la instancia de una base?', 'Su contenido en un momento dado', 'Su estructura', 'Su manual', 'Su precio', 'Cambia con cada inserción. El esquema casi no cambia.'],
      ['Una app móvil guarda la contraseña de MySQL. ¿Qué falta?', 'Una capa intermedia', 'Más memoria', 'Otra contraseña', 'Un índice', 'El servidor de aplicación debe ser el único que se conecta.'],
      ['¿Qué arquitectura usa SQLite en un teléfono?', 'Integrada en la aplicación', 'Tres capas', 'Distribuida', 'De red', 'El motor vive dentro de la app.'],
      ['¿Qué independencia es más difícil de lograr?', 'La lógica', 'La física', 'La eléctrica', 'Ninguna', 'Quitar un campo sí afecta a quien lo consulta.']])]] });
})();
