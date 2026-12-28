(() => {
const { actividad, clasificar, cuestionario, simular } = BD;
actividad({ id: '2.3', unidad: 'Unidad II. Modelo Entidad-Relación', tema: 'Cardinalidad y participación', titulo: '¿Cuántos con cuántos?',
  intro: 'Una cardinalidad equivocada impide registrar casos reales. Configura tres relaciones y mira qué permite cada una.',
  logro: 'Obtienes la cardinalidad preguntando en los dos sentidos.',
  niveles: [
    ['Tres tipos', 'Contador', 'Clasifica nueve relaciones.', 'Pregunta en ambos sentidos antes de elegir.', clasificar(['1:1|Uno con uno', '1:N|Uno con muchos', 'N:M|Muchos con muchos'], [
      ['País y ciudad capital', 0, 'Se toma el caso general: una capital por país.'], ['Carrera y alumno, si cada alumno estudia una sola', 1, 'Una carrera tiene muchos alumnos.'], ['Alumno y materia', 2, 'Cada uno se relaciona con muchos del otro.'], ['Autor y libro', 2, 'Hay libros con varios autores.'], ['Cliente y pedido', 1, 'Un pedido es de un solo cliente.'],
      ['Persona y CURP', 0, 'A cada persona le corresponde una.'], ['Película y actor', 2, 'Un reparto tiene muchos actores y ellos hacen muchas películas.'], ['Edificio y habitación', 1, 'Una habitación está en un solo edificio.'], ['Pedido y producto', 2, 'Un producto aparece en muchos pedidos.']])],
    ['Configura la relación', 'Reglas claras', 'Ajusta tres relaciones reales.', 'Elige el mínimo y el máximo. La tabla dice si cada situación podría registrarse.', (() => {
      const op = [['0,1', '(0,1)', 'Ninguno o uno'], ['1,1', '(1,1)', 'Exactamente uno'], ['0,N', '(0,N)', 'Ninguno o muchos'], ['1,N', '(1,N)', 'Uno o muchos']];
      const cabe = (par, n) => { const [a, b] = par.split(','); return n >= +a && (b === 'N' || n <= +b); };
      const caso = (t, nota, [ta, sa], [tb, sb], pruebas, e) => ({ t, nota, e, sol: { a: sa, b: sb }, g: [['a', ta, op], ['b', tb, op]], ver: s => ({ filas: pruebas.map(([txt, k, n, debe]) => { const c = cabe(s[k], n); return [txt, c ? 'Se permite' : 'Se rechaza', c === debe, debe ? 'Tu modelo impide un caso real: ' + txt.toLowerCase() + '.' : 'Tu modelo acepta algo que no debe ocurrir: ' + txt.toLowerCase() + '.']; }) }) });
      return simular([
        caso('Venta y cajero', 'Toda venta la registra un cajero. Un cajero nuevo todavía no ha vendido.', ['Una venta, ¿cuántos cajeros tiene?', '1,1'], ['Un cajero, ¿cuántas ventas registra?', '0,N'], [['Venta sin cajero', 'a', 0, false], ['Venta con dos cajeros', 'a', 2, false], ['Cajero recién contratado', 'b', 0, true], ['Cajero con 40 ventas', 'b', 40, true]], 'La venta exige un cajero y el cajero puede tener ninguna o muchas ventas. Es 1:N.'),
        caso('Biblioteca: préstamos vigentes', 'Un socio puede tener varios ejemplares. Un ejemplar está con un socio o en el estante.', ['Un ejemplar, ¿con cuántos socios está hoy?', '0,1'], ['Un socio, ¿cuántos ejemplares tiene?', '0,N'], [['Ejemplar en el estante', 'a', 0, true], ['Ejemplar con dos socios a la vez', 'a', 2, false], ['Socio sin préstamos', 'b', 0, true], ['Socio con tres libros', 'b', 3, true]], 'Hoy es 1:N. Si guardaras el historial, sería N:M con fecha.'),
        caso('Autobuses: viaje y conductor', 'En los viajes largos manejan dos personas. Ningún viaje sale sin conductor. Hay conductores en capacitación.', ['Un viaje, ¿cuántos conductores tiene?', '1,N'], ['Un conductor, ¿cuántos viajes hace?', '0,N'], [['Viaje sin conductor', 'a', 0, false], ['Viaje largo con dos conductores', 'a', 2, true], ['Conductor en capacitación, sin viajes', 'b', 0, true], ['Conductor con 20 viajes', 'b', 20, true]], 'Es N:M. La relación necesitará guardar el turno de cada conductor.')]); })()],
    ['Reto final', 'Cardinalidad dominada', 'Seis preguntas del subtema.', 'Formula la pregunta con la palabra un.', cuestionario([
      ['¿Qué indica el mínimo del par?', 'Si la participación es obligatoria', 'El total de registros', 'El orden', 'El tipo de dato', 'Mínimo 1 es participación total. Mínimo 0 es parcial.'],
      ['¿Qué par corresponde a exactamente uno?', '(1,1)', '(0,1)', '(1,N)', '(0,N)', 'Ni cero ni más de uno.'],
      ['Los máximos son N y 1. ¿Qué relación es?', '1:N', 'N:M', '1:1', 'Unaria', 'La cardinalidad se forma con los máximos.'],
      ['Guardas solo la pareja actual de cada persona y luego decides guardar el historial. ¿Qué cambia?', 'La relación pasa a muchos', 'Nada', 'Desaparece la relación', 'Se borra la entidad', 'El tiempo multiplica las asociaciones.'],
      ['El modelo dice un docente por grupo y un grupo tendrá dos. ¿Qué ocurre?', 'El sistema no podrá registrar al segundo', 'El sistema lo agrega solo', 'Se borran las materias', 'Nada', 'Una regla demasiado estricta bloquea casos reales.'],
      ['¿Quién confirma una regla de negocio?', 'Quien conoce la operación', 'El programador, por intuición', 'El SGBD', 'El proveedor del servidor', 'Conviene anotar quién la confirmó y cuándo.']])]] });
})();
