(() => {
const { actividad, clasificar, cuestionario, simular, barra, esc } = BD;
actividad({ id: '6.1', unidad: 'Unidad VI. Diseño físico e implementación', tema: 'Índices y optimización', titulo: 'Acelera la consulta',
  intro: 'Cada índice acelera algunas lecturas y encarece todas las escrituras. Encuentra el equilibrio en tres sistemas.',
  logro: 'Propones índices útiles y reconoces los que estorban.',
  niveles: [
    ['El precio de cada índice', 'Equilibrio', 'Ajusta tres sistemas.', 'Activa índices y observa las páginas leídas por cada consulta y el costo de insertar. Los números son un modelo simplificado.', (() => {
      const caso = (t, nota, paginas, cols, cons, lim, e, sol) => ({ t, nota, e, sol: { x: sol }, g: [['x', 'Índices', cols.map(([k, d]) => [k, k, d]), 'opcional']], ver: ({ x }) => {
        const ins = 2 + x.length * 3, r = cons.map(([n, c, p]) => [n, x.includes(c) ? p : paginas]);
        return { html: r.map(([n, p]) => barra(esc(n), Math.log10(p), Math.log10(paginas), p.toLocaleString('es-MX') + ' páginas', p === paginas)).join('') + barra('Insertar una fila', ins, 20, ins + ' escrituras', ins > lim), filas: [...r.map(([n, p]) => [n, p === paginas ? 'Lee toda la tabla' : 'Usa el índice', p < paginas, 'Lee toda la tabla en: ' + n.toLowerCase() + '.']), ['Costo de insertar', ins <= lim ? 'Aceptable' : 'Excesivo', ins <= lim, 'Hay índices que ninguna consulta importante necesita.']] }; } });
      return simular([
        caso('Paquetería: tabla envio con 1 000 000 de filas', 'Los clientes rastrean por número de guía miles de veces al día.', 10000, [['num_guia', 'Distinto en cada envío'], ['peso', 'Nunca se busca'], ['entregado', 'Solo sí o no'], ['color_caja', 'Nunca se busca']], [['Rastrear una guía', 'num_guia', 4]], 6, 'Un solo índice resuelve el problema sin castigar las altas.', ['num_guia']),
        caso('Tienda: tabla venta con 400 000 filas', 'Se consulta el historial de cada cliente y las ventas del día.', 4000, [['id_cliente', 'Clave foránea'], ['fecha', 'Muchos valores'], ['forma_pago', 'Tres valores'], ['notas', 'Texto libre']], [['Historial de un cliente', 'id_cliente', 12], ['Ventas de hoy', 'fecha', 30]], 8, 'Se indexan las columnas que aparecen en WHERE y JOIN.', ['id_cliente', 'fecha']),
        caso('Sensores: 5 000 lecturas por segundo', 'La captura no puede retrasarse. Solo se consulta por fecha, para la gráfica del día.', 20000, [['fecha', 'Se consulta siempre'], ['temperatura', 'Consulta mensual'], ['id_sensor', 'Consulta rara']], [['Gráfica del día', 'fecha', 60]], 6, 'Cuando se escribe tanto, cada índice adicional cuesta mucho.', ['fecha'])]); })()],
    ['¿Se aprovecha el índice?', 'Ojo de optimizador', 'Clasifica nueve condiciones.', 'Supón una tabla de un millón de filas con índice en la columna mencionada.', clasificar(['Sí ayuda|Descarta casi todo', 'No ayuda|Lee casi toda la tabla'], [
      ["correo = 'ana@correo.example'", 0, 'Solo una fila cumple.'], ['YEAR(fecha) = 2026', 1, 'La función oculta la columna. Un índice normal no sirve.'], ["fecha >= '2026-12-01', para un mes entre diez años", 0, 'El rango es pequeño frente al total.'], ["nombre LIKE '%ez'", 1, 'El comodín inicial impide usar el orden del índice.'], ["nombre LIKE 'Gar%'", 0, 'El principio del texto sí permite buscar en orden.'],
      ['activo = 1, cuando 95% está activo', 1, 'Casi todas las filas cumplen.'], ['JOIN por id_cliente para un solo cliente', 0, 'Localiza sus filas directamente.'], ['folio = 88213, clave primaria', 0, 'La clave primaria ya tiene índice.'], ['precio * 1.16 > 100', 1, 'Mejor: precio > 100 / 1.16.']])],
    ['Reto final', 'Alto rendimiento', 'Seis preguntas del subtema.', 'Calcula cuando haga falta.', cuestionario([
      ['¿Qué se busca reducir al optimizar?', 'Las páginas leídas', 'El número de usuarios', 'El nombre de las tablas', 'Los respaldos', 'Leer del disco es lo más lento.'],
      ['200 000 filas, 50 por página. ¿Cuántas páginas lee un recorrido completo?', '4 000', '200 000', '50', '10 000', '200 000 ÷ 50 = 4 000.'],
      ['Índice de tres niveles más la lectura de la fila. ¿Cuántas páginas son?', '4', '3', '1 000', '12', 'Tres del índice y una de la tabla.'],
      ['¿Qué muestra EXPLAIN?', 'El plan que eligió el optimizador', 'Los datos borrados', 'La contraseña', 'El respaldo', 'Permite comprobar si se usa un índice.'],
      ['En el EXPLAIN tradicional de MySQL, ¿qué significa type: ALL?', 'Lee toda la tabla', 'Usa todos los índices', 'Todo está bien', 'No hay filas', 'En tablas grandes suele ser una señal de alerta.'],
      ['¿Por qué no indexar todas las columnas?', 'Cada escritura se vuelve más lenta', 'Está prohibido', 'Los datos se borran', 'Se pierde la clave primaria', 'Además, los índices ocupan espacio.']])]] });
})();
