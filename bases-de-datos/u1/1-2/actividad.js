(() => {
const { actividad, clasificar, cuestionario, simular } = BD;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a las bases de datos', tema: 'SGBD', titulo: 'Elige el SGBD',
  intro: 'Reparte el trabajo entre el sistema gestor y la aplicación. Después asesora a tres clientes con necesidades muy distintas.',
  logro: 'Sabes qué hace un SGBD y puedes recomendar uno con argumentos.',
  niveles: [
    ['¿Quién hace qué?', 'Roles claros', 'Asigna ocho tareas.', 'Decide quién se encarga de cada tarea.', clasificar(['SGBD|Administra los datos', 'Aplicación|Atiende a la persona', 'DBA|Persona que administra'], [
      ['Mostrar un botón para inscribirse', 1, 'La interfaz pertenece a la aplicación.'], ['Impedir que dos cajeros vendan la última pieza', 0, 'Es control de concurrencia.'], ['Deshacer una transferencia que quedó a la mitad', 0, 'Es la atomicidad de las transacciones.'], ['Decidir cada cuándo se hacen respaldos', 2, 'Es una decisión de administración.'],
      ['Rechazar una calificación de 95', 0, 'Las reglas de integridad viven en el SGBD.'], ['Enviar una notificación al teléfono', 1, 'Es una función de la aplicación.'], ['Autorizar el acceso de un empleado nuevo', 2, 'El DBA lo autoriza y el SGBD lo hace cumplir.'], ['Buscar una fila entre un millón', 0, 'El motor localiza los datos.']])],
    ['Consultoría exprés', 'Buen consejo', 'Recomienda un SGBD a tres clientes.', 'Elige el producto y el motivo. Mira cómo cumple cada requisito.', (() => {
      const P = [['sqlite', 'SQLite', 'Sin servidor, dentro de la app'], ['postgres', 'PostgreSQL', 'Libre, cliente-servidor'], ['mongo', 'MongoDB', 'Documentos flexibles'], ['oracle', 'Oracle Database', 'Licencia comercial']];
      const caso = (t, nota, bien, req, e) => ({ t, nota, e, sol: { p: bien[0] }, g: [['p', 'Producto', P]], ver: ({ p }) => ({ filas: req.map(([n, si, msg]) => [n, si.includes(p) ? 'Cumple' : 'No cumple', si.includes(p), msg]) }) });
      return simular([
        caso('App de notas para el teléfono, sin internet', 'Una sola persona usa los datos y todo vive en el dispositivo.', ['sqlite'], [['Funciona sin servidor', ['sqlite'], 'Un teléfono no debe depender de instalar un servidor.'], ['Sin costo de licencia', ['sqlite', 'postgres', 'mongo']]], 'SQLite se integra en la app y guarda todo en un archivo.'),
        caso('Clínica con ocho consultorios y 25 000 pesos', 'Agenda, expedientes y pagos con reglas estrictas y muchos usuarios a la vez.', ['postgres'], [['Muchos usuarios escribiendo', ['postgres', 'mongo', 'oracle'], 'SQLite no está pensado para muchos usuarios que escriben a la vez en red.'], ['Relaciones y reglas estrictas', ['sqlite', 'postgres', 'oracle'], 'Citas, pacientes y pagos están muy relacionados.'], ['Cabe en el presupuesto', ['sqlite', 'postgres', 'mongo'], 'La licencia comercial consume el dinero de respaldos y capacitación.']], 'PostgreSQL cubre concurrencia, reglas y presupuesto. MySQL también serviría.'),
        caso('Catálogo con 200 tipos de productos muy distintos', 'Cada producto tiene atributos propios y cambian cada semana. No hay pagos en este sistema.', ['mongo'], [['Estructura variable por producto', ['mongo', 'postgres'], 'Con tablas fijas habría que cambiar la estructura cada semana.'], ['Modelo principal de documentos', ['mongo'], 'También podría hacerse con JSON en PostgreSQL. Aquí el cliente quiere que ese sea el modelo principal.']], 'Una base de documentos permite que cada producto tenga sus propios campos.')]); })()],
    ['Reto final', 'Gestor certificado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuál de estos es un SGBD?', 'MySQL', 'SQL', 'La tabla alumno', 'Un navegador', 'SQL es el lenguaje y MySQL es el sistema que lo entiende.'],
      ['¿Qué garantiza la atomicidad?', 'Que la transacción se completa entera o no se realiza', 'Que los datos son pequeños', 'Que nadie más entra', 'Que todo es rápido', 'Es la A de ACID.'],
      ['¿Qué propiedad asegura que lo confirmado no se pierde?', 'Durabilidad', 'Aislamiento', 'Atomicidad', 'Redundancia', 'Un COMMIT sobrevive a una falla de energía.'],
      ['¿Cómo llega una app a los datos?', 'Envía una solicitud al SGBD', 'Abre directamente los archivos', 'Los copia al teléfono', 'Los pide al sistema operativo', 'Así el SGBD puede revisar permisos y reglas.'],
      ['¿Cuál no es relacional?', 'MongoDB', 'PostgreSQL', 'SQLite', 'SQL Server', 'MongoDB trabaja con documentos.'],
      ['¿Qué criterio pesa menos al elegir un SGBD?', 'El color de su logotipo', 'El personal disponible', 'El soporte', 'El costo total', 'La decisión se basa en necesidades y recursos.']])]] });
})();
