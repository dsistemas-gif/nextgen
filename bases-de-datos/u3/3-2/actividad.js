(() => {
const { actividad, clasificar, cuestionario, simular } = BD;
actividad({ id: '3.2', unidad: 'Unidad III. Modelo relacional', tema: 'Restricciones de integridad', titulo: 'Guardián de los datos',
  intro: 'Hoy tú eres el SGBD. Acepta o rechaza registros y decide qué pasa cuando alguien borra datos relacionados.',
  logro: 'Aplicas las tres integridades y eliges bien la acción al borrar.',
  niveles: [
    ['¿Pasa o no pasa?', 'Portero estricto', 'Revisa nueve registros.', 'Existen los alumnos 1 a 6 y las materias BD1, PR1, ES1 y ET1. La calificación va de 0 a 10. Ya está guardada la fila (1, BD1, 2026-3).', clasificar(['Se acepta|Cumple todo', 'Entidad|Clave repetida o nula', 'Referencial|Apunta a algo inexistente', 'Dominio|Valor no permitido'], [
      ['(2, PR1, 2026-3, 8.0)', 0, 'Alumno y materia existen, y la clave es nueva.'], ['(1, BD1, 2026-3, 7.0)', 1, 'Esa clave ya existe.'], ['(9, BD1, 2026-3, 8.0)', 2, 'No existe el alumno 9.'], ['(3, BD1, 2026-3, 11)', 3, 'La calificación pasa de 10.'], ['(3, XX9, 2026-3, 8.0)', 2, 'No existe la materia XX9.'],
      ['(1, BD1, 2027-1, 9.0)', 0, 'Cambia el periodo, así que la clave es distinta.'], ['(nulo, PR1, 2026-3, 8.0)', 1, 'Una parte de la clave primaria es nula.'], ['(4, PR1, 2026-3, "muy bien")', 3, 'Se espera un número.'], ['(5, PR1, 2026-3, nulo)', 0, 'La calificación puede estar pendiente.']])],
    ['Efecto dominó', 'Decisión segura', 'Elige qué hacer en tres borrados.', 'Selecciona la acción ON DELETE y observa cómo quedan los datos.', (() => {
      const ops = [['r', 'RESTRICT', 'Impide el borrado'], ['c', 'CASCADE', 'Borra también lo relacionado'], ['n', 'SET NULL', 'Conserva y desconecta']];
      const caso = (t, nota, hijo, n, bien, msgs, e) => ({ t, nota, e, sol: { a: bien }, g: [['a', 'ON DELETE', ops]], ver: ({ a }) => ({ filas: [['Registro borrado', a === 'r' ? 'No' : 'Sí'], [hijo + ' conservados', a === 'c' ? 0 : n], [hijo + ' sin conexión', a === 'n' ? n : 0], ['Cumple lo que pide el negocio', a === bien ? 'Sí' : 'No', a === bien, msgs[a]]] }) });
      return simular([
        caso('Borrar un cliente con 35 facturas', 'Contabilidad exige conservar cada factura con su cliente.', 'Facturas', 35, 'r', { c: 'Desaparecieron 35 documentos fiscales.', n: 'Quedaron 35 facturas sin saber de quién son.' }, 'El borrado se impide. Lo correcto es marcar al cliente como inactivo.'),
        caso('Borrar un pedido en borrador con 6 renglones', 'Los renglones no tienen sentido sin el pedido.', 'Renglones', 6, 'c', { r: 'El usuario no puede descartar su propio borrador.', n: 'Quedaron 6 renglones huérfanos que nadie verá.' }, 'Los renglones son parte del pedido. CASCADE es adecuado.'),
        caso('Se va un asesor que atendía a 12 clientes', 'Los clientes siguen y mañana se les asignará otro asesor.', 'Clientes', 12, 'n', { r: 'La baja del asesor queda bloqueada y el negocio pidió liberarla.', c: 'Se borraron 12 clientes. Mañana habrá una junta difícil.' }, 'Los clientes permanecen y quedan pendientes de asignación.')]); })()],
    ['Reto final', 'Integridad total', 'Seis preguntas del subtema.', 'Piensa en qué regla actúa.', cuestionario([
      ['¿Qué restricción exige una condición como precio > 0?', 'CHECK', 'UNIQUE', 'DEFAULT', 'FOREIGN KEY', 'Evalúa la condición en cada fila.'],
      ['¿Qué restricción impide dos correos iguales?', 'UNIQUE', 'NOT NULL', 'CHECK', 'DEFAULT', 'Permite que no sea clave primaria y aun así no se repita.'],
      ['¿Qué es un registro huérfano?', 'Uno cuya clave foránea apunta a algo que ya no existe', 'Uno sin nombre', 'El primero de la tabla', 'Uno repetido', 'La integridad referencial evita que aparezcan.'],
      ['¿Por qué no basta validar en el formulario?', 'Otros programas pueden escribir en la base', 'Porque los formularios son lentos', 'Porque es más caro', 'Sí basta', 'La base es la última defensa común a todos.'],
      ['¿Qué acción pudo borrar 640 productos al eliminar una categoría?', 'CASCADE', 'RESTRICT', 'SET NULL', 'CHECK', 'Propagó el borrado a los productos.'],
      ['Para conservar el historial de un cliente que se va, conviene:', 'Marcarlo como inactivo', 'Borrarlo con CASCADE', 'Cambiar su nombre', 'Duplicarlo', 'Es un borrado lógico.']])]] });
})();
