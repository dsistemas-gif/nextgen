(() => {
const { actividad, clasificar, cuestionario } = BD;
actividad({ id: '4.1', unidad: 'Unidad IV. Normalización', tema: 'Concepto y objetivos', titulo: 'Caza de anomalías',
  intro: 'Esta papelería guarda todo en una sola tabla. Descubre qué se rompe cuando alguien inserta, cambia o borra.',
  logro: 'Reconoces las tres anomalías y su causa.',
  niveles: [
    ['¿Qué anomalía es?', 'Diagnóstico', 'Clasifica nueve situaciones.', 'Todas ocurren en una tabla única con pedido, cliente, teléfono, producto y precio.', clasificar(['Inserción|No puedo registrar', 'Actualización|Quedan datos contradictorios', 'Borrado|Se pierde algo más', 'Sin anomalía|Operación normal'], [
      ['Llega un producto nuevo y no se puede guardar hasta que alguien lo pida', 0, 'El producto depende de que exista un pedido.'], ['Rosa cambió de teléfono y solo se corrigió un pedido', 1, 'Ahora tiene dos teléfonos.'], ['Se canceló el único pedido de Raúl y se perdió su teléfono', 2, 'Se borraron datos que nadie pidió borrar.'], ['Se registra un pedido de un cliente y un producto conocidos', 3, 'No falta ni se pierde nada.'], ['El cuaderno cuesta 45 en unas filas y 48 en otras', 1, 'El precio está repetido.'],
      ['Un cliente quiere registrarse sin comprar todavía', 0, 'No hay pedido donde anotarlo.'], ['Al borrar el pedido 200 desapareció la única mención de la pluma azul', 2, 'El catálogo perdió un producto.'], ['Se consulta la lista de pedidos de hoy', 3, 'Leer no causa anomalías.'], ['Se corrigió el nombre de una clienta en 79 de sus 80 filas', 1, 'La fila restante la contradice.']])],
    ['Una tabla, muchos temas', 'Separador', 'Reparte diez columnas.', 'Decide a qué tabla pertenece cada columna después de separar los temas.', clasificar(['cliente|Quién compra', 'producto|Qué se vende', 'pedido|La compra', 'detalle|Producto dentro del pedido'], [
      ['teléfono del cliente', 0, 'Describe al cliente.'], ['precio de lista', 1, 'Describe al producto.'], ['fecha del pedido', 2, 'Es una por pedido.'], ['cantidad comprada', 3, 'Depende del pedido y del producto.'], ['correo de facturación', 0, 'Es un dato del cliente.'],
      ['marca', 1, 'Describe al producto.'], ['precio cobrado ese día', 3, 'Es un hecho de esa venta y de ese producto.'], ['domicilio de entrega de esta compra', 2, 'Puede cambiar en cada pedido.'], ['nombre del cliente', 0, 'Se guarda una vez.'], ['existencias', 1, 'Describe al producto.']])],
    ['Reto final', 'Orden en casa', 'Seis preguntas del subtema.', 'Busca la causa y no solo el síntoma.', cuestionario([
      ['¿Cuál es la causa común de las tres anomalías?', 'La tabla mezcla hechos de temas distintos', 'Hay pocas filas', 'El servidor es lento', 'Falta un respaldo', 'Cada tema necesita su propia tabla.'],
      ['5 000 pedidos de 200 clientes. ¿Cuántas veces sobra el teléfono en la tabla única?', '4 800', '200', '5 000', '25', 'Bastaba escribirlo 200 veces.'],
      ['¿Repetir id_cliente en pedido es redundancia dañina?', 'No, es la clave foránea que conecta', 'Sí, siempre', 'Sí, si hay muchos', 'Solo en MySQL', 'No repite un hecho: señala dónde está.'],
      ['¿Cuándo se justifica desnormalizar?', 'Cuando una medición muestra lecturas lentas', 'Al empezar el diseño', 'Para tener menos tablas', 'Nunca', 'Primero se normaliza y luego se mide.'],
      ['¿Qué sistemas aceptan más redundancia?', 'Los almacenes de datos para análisis', 'Los puntos de venta', 'Las nóminas', 'Los de inscripción', 'Casi solo se leen, así que se actualizan poco.'],
      ['producto1, producto2 y producto3 como columnas son señal de:', 'Un grupo repetido que necesita otra tabla', 'Un buen diseño', 'Un índice', 'Una vista', '¿Qué harías con el cuarto producto?']])]] });
})();
