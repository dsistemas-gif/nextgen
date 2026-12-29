(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Bases de datos para marketing', tema: 'Modelado de datos', titulo: 'Modela la campaña',
  intro: 'El modelo decide qué preguntas podrás contestar. Escucha a Renata y convierte sus frases en un modelo.',
  logro: 'Reconoces entidades, atributos y relaciones, y defines cardinalidades.',
  niveles: [
    ['Escucha y clasifica', 'Oído fino', 'Clasifica diez palabras.', 'Decide qué es lo que aparece entre asteriscos.', clasificar(['Entidad|Tiene datos propios', 'Atributo|Describe a una entidad', 'Relación|Une entidades'], [
      ['Cada *campaña* tiene nombre, canal y presupuesto', 0, 'Interesa guardar varios datos suyos.'], ['De la campaña se guarda el *canal*', 1, 'Describe a la campaña.'], ['Un contacto *realiza* pedidos', 2, 'Es el verbo entre dos entidades.'], ['El *contacto* deja su nombre y su correo', 0, 'Tiene datos propios.'], ['Anotamos la *fecha de alta*', 1, 'Describe al contacto.'],
      ['Un pedido *incluye* productos', 2, 'Une pedido y producto.'], ['El *producto* tiene precio', 0, 'Es algo de lo que se guardan datos.'], ['Se registra si *acepta* promociones', 1, 'Es un dato del contacto.'], ['Una campaña *atrae* contactos', 2, 'Explica el origen de cada contacto.'], ['Se guarda la *cantidad* de cada producto en el pedido', 1, 'Describe el detalle del pedido.']])],
    ['¿Cuántos con cuántos?', 'Reglas claras', 'Configura tres relaciones.', 'Elige el mínimo y el máximo de cada lado. La tabla dice qué situaciones podrían registrarse.', (() => {
      const op = [['0,1', 'Cero o uno'], ['1,1', 'Exactamente uno'], ['0,N', 'Cero o muchos'], ['1,N', 'Uno o muchos']];
      const cabe = (par, n) => { const [a, b] = par.split(','); return n >= +a && (b === 'N' || n <= +b); };
      const caso = (t, nota, [ta, sa], [tb, sb], pr, e) => ({ t, nota, e, sol: { a: sa, b: sb }, g: [['a', ta, op], ['b', tb, op]], ver: s => ({ filas: pr.map(([x, k, n, debe]) => { const c = cabe(s[k], n); return [x, c ? 'Se permite' : 'Se rechaza', c === debe, (debe ? 'Tu modelo impide un caso real: ' : 'Tu modelo acepta algo que no debe ocurrir: ') + x.toLowerCase() + '.']; }) }) });
      return simular([
        caso('Contacto y pedido', 'Todo pedido es de alguien. Hay contactos que todavía no compran.', ['Un pedido, ¿de cuántos contactos es?', '1,1'], ['Un contacto, ¿cuántos pedidos tiene?', '0,N'], [['Pedido sin contacto', 'a', 0, false], ['Pedido de dos contactos', 'a', 2, false], ['Elena, que aún no compra', 'b', 0, true], ['Ana, con tres pedidos', 'b', 3, true]], 'Es de uno a muchos. La clave foránea va en pedido.'),
        caso('Campaña y pedido', 'Algunos clientes llegan solos. Una campaña nueva todavía no vende.', ['Un pedido, ¿de cuántas campañas viene?', '0,1'], ['Una campaña, ¿cuántos pedidos genera?', '0,N'], [['Pedido que llegó sin campaña', 'a', 0, true], ['Pedido atribuido a dos campañas', 'a', 2, false], ['Campaña sin ventas', 'b', 0, true], ['Campaña con 200 pedidos', 'b', 200, true]], 'Por la regla de atribución, cada pedido tiene una campaña como máximo.'),
        caso('Pedido y producto', 'No existe un pedido vacío. Hay productos nuevos que nadie ha comprado.', ['Un pedido, ¿cuántos productos lleva?', '1,N'], ['Un producto, ¿en cuántos pedidos aparece?', '0,N'], [['Pedido vacío', 'a', 0, false], ['Pedido con cuatro productos', 'a', 4, true], ['Producto recién agregado', 'b', 0, true], ['Producto en 90 pedidos', 'b', 90, true]], 'Es de muchos a muchos. Se necesita la tabla detalle.')]); })()],
    ['Reto final', 'Modelo en regla', 'Seis preguntas del subtema.', 'Piensa en qué pregunta quieres responder después.', cuestionario([
      ['¿Dónde se guarda la campaña que motivó una compra?', 'En el pedido', 'En el producto', 'En una libreta', 'En ningún lado', 'Cada compra puede venir de una campaña distinta.'],
      ['¿Qué nivel del modelo usa el idioma del negocio?', 'El conceptual', 'El físico', 'El de red', 'El visual', 'Muestra entidades y relaciones, sin tipos de dato.'],
      ['¿Por qué se guarda el precio en el detalle?', 'Porque el del catálogo puede cambiar', 'Para ocupar espacio', 'Porque es obligatorio repetir', 'Para cifrarlo', 'El pedido conserva lo que se cobró.'],
      ['¿Qué es la atribución?', 'La regla que asigna una venta a una campaña', 'El nombre del autor', 'Un tipo de clave', 'Un impuesto', 'Cada plataforma usa la suya.'],
      ['Si el dato de origen no se guardó, ¿qué consulta lo recupera?', 'Ninguna', 'Un SELECT más largo', 'Un JOIN', 'Un respaldo', 'La base solo responde con lo que guarda.'],
      ['¿Quién confirma una regla de negocio?', 'Quien conoce la operación', 'El servidor', 'El diseñador gráfico', 'La base', 'Se pregunta y se deja por escrito.']])]] });
})();
