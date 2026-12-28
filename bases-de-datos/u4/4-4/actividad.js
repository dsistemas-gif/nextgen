(() => {
const { actividad, cuestionario, ordenar, simular, rejilla } = BD;
actividad({ id: '4.4', unidad: 'Unidad IV. Normalización', tema: 'Descomposición y síntesis', titulo: 'Divide sin perder',
  intro: 'Parte una tabla en dos, vuelve a unirla y cuenta las filas. Si aparecen filas nuevas, inventaste datos.',
  logro: 'Divides tablas sin pérdida y sintetizas esquemas en 3FN.',
  niveles: [
    ['Parte y reúne', 'Corte limpio', 'Encuentra la división correcta en tres tablas.', 'Elige la columna que comparten las dos partes. La vista reúne las partes y resalta las filas falsas.', (() => {
      const caso = (t, nota, cols, filas, ops, bien, e) => ({ t, nota, e, sol: { d: bien }, g: [['d', 'División', ops.map(([k, a, b]) => [k, `(${a.join(', ')}) y (${b.join(', ')})`, '']) ]], ver: ({ d }) => {
        const [, a, b] = ops.find(o => o[0] === d), ix = l => l.map(c => cols.indexOf(c)), uni = (l) => [...new Set(filas.map(f => JSON.stringify(ix(l).map(i => f[i]))))].map(x => JSON.parse(x));
        const com = a.filter(c => b.includes(c)), R = []; uni(a).forEach(x => uni(b).forEach(y => { if (com.every(c => x[a.indexOf(c)] === y[b.indexOf(c)])) R.push(cols.map(c => a.includes(c) ? x[a.indexOf(c)] : y[b.indexOf(c)])); }));
        const orig = new Set(filas.map(f => JSON.stringify(f))), falsas = R.filter(f => !orig.has(JSON.stringify(f))).length;
        return { html: '<p class="etq">Al reunir las dos partes:</p>' + rejilla(cols, R, (i, f) => !orig.has(JSON.stringify(f))), filas: [['Columna común', com.join(', ')], ['Filas originales', filas.length], ['Filas al reunir', R.length], ['Filas falsas', falsas, falsas === 0, `La columna ${com.join(', ')} se repite en las dos partes y mezcla datos.`]] }; } });
      return simular([
        caso('Personas', 'Cada id pertenece a una persona.', ['id', 'ciudad', 'telefono'], [[1, 'Puebla', '111'], [2, 'Puebla', '222'], [3, 'Mérida', '333']], [['c', ['id', 'ciudad'], ['ciudad', 'telefono']], ['i', ['id', 'ciudad'], ['id', 'telefono']]], 'i', 'id es clave de las dos partes, así que no hay mezcla.'),
        caso('Empleados', 'Cada departamento tiene un jefe. Una persona puede dirigir dos departamentos.', ['empleado', 'depto', 'jefe'], [['Eva', 'Ventas', 'Rosa'], ['Joel', 'Compras', 'Rosa'], ['Iris', 'Ventas', 'Rosa'], ['Hugo', 'Sistemas', 'Raúl']], [['j', ['empleado', 'jefe'], ['jefe', 'depto']], ['d', ['empleado', 'depto'], ['depto', 'jefe']]], 'd', 'depto determina a jefe, por lo que es clave de la segunda parte.'),
        caso('Viajes', 'id_viaje determina todo lo demás.', ['id_viaje', 'chofer', 'ruta'], [[1, 'Beto', 'Norte'], [2, 'Lola', 'Norte'], [3, 'Beto', 'Sur']], [['r', ['chofer', 'ruta'], ['ruta', 'id_viaje']], ['h', ['id_viaje', 'chofer'], ['chofer', 'ruta']], ['v', ['id_viaje', 'chofer'], ['id_viaje', 'ruta']]], 'v', 'Solo id_viaje es superclave de una de las partes.')]); })()],
    ['Algoritmo de síntesis', 'Constructor', 'Ordena dos procedimientos.', 'Elige el paso que sigue.', ordenar([
      ['Sintetizar tablas en 3FN', 'Tienes la lista de dependencias', 'Esquema en 3FN', 'No se crean tablas con dependencias repetidas.', [['Obtener la cobertura mínima', 'Sin repeticiones ni atributos sobrantes.'], ['Agrupar por lado izquierdo', 'Cada grupo describe un tema.'], ['Crear una tabla por grupo', 'El lado izquierdo es la clave.'], ['Agregar una tabla con la clave candidata, si falta', 'Asegura que la reunión sea sin pérdida.'], ['Eliminar tablas contenidas en otras', 'No aportan nada nuevo.']]],
      ['Migrar una tabla antigua sin inventar datos', 'Tabla con 1 200 filas', 'Migración aprobada', 'No se borra lo antiguo hasta comprobar lo nuevo.', [['Contar las filas originales', 'Es la referencia.'], ['Crear las tablas nuevas y copiar los datos', 'Sin filas repetidas.'], ['Reunir las tablas nuevas', 'Con JOIN por la columna común.'], ['Comparar el número de filas y su contenido', 'Deben ser 1 200.'], ['Retirar la tabla antigua', 'Con un respaldo guardado.']]]])],
    ['Reto final', 'Sin pérdida', 'Seis preguntas del subtema.', 'Haz la prueba con tablas pequeñas.', cuestionario([
      ['¿Cuándo es sin pérdida una división en dos tablas?', 'Si la columna común es superclave de una de las partes', 'Si tienen el mismo tamaño', 'Si no comparten columnas', 'Siempre', 'Así cada fila encuentra una sola pareja.'],
      ['Al reunir obtienes más filas que al inicio. ¿Qué pasó?', 'Aparecieron filas espurias', 'Mejoró la base', 'Se duplicó el disco', 'Se creó un índice', 'Hay más filas y menos certeza.'],
      ['¿Qué forma normal se alcanza siempre conservando dependencias?', '3FN', 'BCNF', 'Ninguna', '5FN', 'En BCNF a veces se pierde alguna.'],
      ['Con isbn → titulo, id_ed y id_ed → editorial, la síntesis produce:', '2 tablas', '1 tabla', '3 tablas', '4 tablas', 'libro (isbn, titulo, id_ed) y editorial (id_ed, editorial).'],
      ['1 200 filas originales y 4 700 al reunir. ¿Qué haces?', 'Detener la migración y revisar la división', 'Continuar, hay más datos', 'Borrar las sobrantes al azar', 'Cambiar de servidor', 'Las filas falsas no se distinguen a simple vista.'],
      ['¿Cuál es el punto de partida de la síntesis?', 'Las dependencias funcionales', 'Una tabla vacía', 'Las pantallas', 'Los usuarios', 'La descomposición parte de una tabla grande.']])]] });
})();
