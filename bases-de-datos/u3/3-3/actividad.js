(() => {
const { actividad, clasificar, cuestionario, simular, rejilla } = BD;
actividad({ id: '3.3', unidad: 'Unidad III. Modelo relacional', tema: 'Álgebra relacional', titulo: 'Máquina de tablas',
  intro: 'Combina operaciones y mira cómo se transforma la tabla en vivo.',
  logro: 'Construyes consultas con selección, proyección, reunión y diferencia.',
  niveles: [
    ['Transforma la tabla', 'Operador hábil', 'Obtén tres resultados.', 'Elige la selección (σ) y la proyección (π). La vista muestra el resultado y cuántas filas quedan.', (() => {
      const A = [[1, 'Ana', 'Sistemas', 5], [2, 'Luis', 'Sistemas', 5], [3, 'Marta', 'Administración', 3], [4, 'Iván', 'Psicología', 5], [5, 'Sofía', 'Administración', 5], [6, 'Diego', null, 1]], C = ['id', 'nombre', 'carrera', 'tetramestre'];
      const F = { todo: ['Sin condición', () => true], t5: ['tetramestre = 5', f => f[3] === 5], sis: ["carrera = 'Sistemas'", f => f[2] === 'Sistemas'], adm5: ["carrera = 'Administración' ∧ tetramestre = 5", f => f[2] === 'Administración' && f[3] === 5], men: ['tetramestre < 5', f => f[3] < 5] };
      const P = { todas: ['Todas las columnas', [0, 1, 2, 3]], nom: ['nombre', [1]], car: ['carrera', [2]], nt: ['nombre, tetramestre', [1, 3]] };
      const eje = (s, p) => { const ix = P[p][1], v = new Set(), r = []; A.filter(F[s][1]).forEach(f => { const x = ix.map(i => f[i]), k = JSON.stringify(x); if (!v.has(k)) { v.add(k); r.push(x); } }); return r; };
      const g = [['s', 'Selección σ', Object.entries(F).map(([k, v]) => [k, 'σ ' + v[0], ''])], ['p', 'Proyección π', Object.entries(P).map(([k, v]) => [k, 'π ' + v[0], ''])]];
      const caso = (t, s, p, e, nota) => ({ t, nota, e, g, sol: { s, p }, ver: x => { const r = eje(x.s, x.p), ok = JSON.stringify(r) === JSON.stringify(eje(s, p)) && x.p === p; return { html: rejilla(P[x.p][1].map(i => C[i]), r), filas: [['Filas', r.length], ['Columnas', P[x.p][1].length], ['Responde la pregunta', ok ? 'Sí' : 'No', ok, x.p !== p ? 'Las columnas no son las que se piden.' : 'Las filas no son las que se piden. Revisa la condición.']] }; } });
      return simular([
        caso('Nombres de quienes cursan el quinto tetramestre', 't5', 'nom', 'π nombre (σ tetramestre = 5 (alumno)). Primero se filtra y luego se elige la columna.'),
        caso('Nombre y tetramestre de quienes aún no llegan al quinto', 'men', 'nt', 'La selección deja dos filas y la proyección, dos columnas.'),
        caso('Lista de carreras que aparecen entre los alumnos, sin repetir', 'todo', 'car', 'La proyección elimina repetidos, por eso salen cuatro filas, con el nulo de Diego, y no seis.')]); })()],
    ['¿Qué operación es?', 'Álgebra en mente', 'Relaciona nueve necesidades.', 'Elige la operación principal.', clasificar(['σ Selección|Filtra filas', 'π Proyección|Elige columnas', '⋈ Reunión|Combina tablas', '∪ Unión|Junta dos listas', '− Diferencia|Lo que falta'], [
      ['Alumnos con calificación mayor que 8', 0, 'Es una condición sobre filas.'], ['Solo los correos', 1, 'Es una columna.'], ['Nombre del alumno junto con el nombre de su carrera', 2, 'Están en tablas distintas.'], ['Alumnos que no tienen inscripciones', 4, 'Todos menos los inscritos.'], ['Correos de alumnos y de docentes en una sola lista', 3, 'Dos listas compatibles.'],
      ['Ventas de la sucursal Centro', 0, 'Se filtran filas.'], ['Carreras sin alumnos', 4, 'Todas las carreras menos las que aparecen en alumno.'], ['Cada pedido con los datos de su cliente', 2, 'Coincide id_cliente.'], ['Quitar de la vista las columnas de contacto', 1, 'Se eligen las columnas restantes.']])],
    ['Reto final', 'Mente relacional', 'Seis preguntas del subtema.', 'Puedes usar lápiz y papel.', cuestionario([
      ['6 alumnos × 4 carreras en producto cartesiano. ¿Cuántas filas?', '24', '10', '6', '4', 'Se combina cada fila con todas las de la otra tabla.'],
      ['¿A qué cláusula de SQL equivale la selección?', 'WHERE', 'SELECT', 'FROM', 'ORDER BY', 'El nombre engaña: SELECT corresponde a la proyección.'],
      ['{1, 2, 3, 4} − {2, 4, 6} =', '{1, 3}', '{6}', '{2, 4}', '{1, 2, 3, 4, 6}', 'Quedan los del primero que no están en el segundo.'],
      ['¿Qué exige la unión de dos tablas?', 'Mismo número de columnas y dominios equivalentes', 'La misma cantidad de filas', 'El mismo nombre', 'Una clave foránea', 'Se llama compatibilidad.'],
      ['¿Por qué conviene filtrar antes de unir?', 'Se combinan menos filas', 'Cambia el resultado', 'Es obligatorio', 'Evita usar claves', 'El resultado es el mismo con menos trabajo.'],
      ['La reunión es equivalente a:', 'Un producto seguido de una selección', 'Una unión y una resta', 'Dos proyecciones', 'Un ordenamiento', 'Se conservan solo las combinaciones que coinciden.']])]] });
})();
