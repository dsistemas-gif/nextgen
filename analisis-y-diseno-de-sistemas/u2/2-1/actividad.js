(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Modelado de procesos', tema: 'Diagramas de flujo de datos', titulo: 'Sigue el dato',
  intro: 'Los datos no aparecen ni desaparecen por magia. Persíguelos y encuentra dónde se rompe el diagrama.',
  logro: 'Lees un DFD y detectas sus errores.',
  niveles: [
    ['Cuatro símbolos', 'Rastreador', 'Clasifica diez elementos.', 'El proceso lleva verbo. El almacén guarda. La entidad está fuera. El flujo viaja.', clasificar(['Entidad externa|Fuera del sistema', 'Proceso|Transforma datos', 'Almacén|Datos en reposo', 'Flujo|Datos que viajan'], [
      ['Cliente', 0, 'Entrega y recibe datos desde fuera.'], ['Calcular total del pedido', 1, 'Verbo y transformación.'], ['D2 Pedidos', 2, 'Ahí esperan los datos.'], ['Datos de pago', 3, 'Es lo que viaja en la flecha.'], ['Plataforma de anuncios', 0, 'También un sistema puede ser entidad externa.'],
      ['Validar inscripción', 1, 'Recibe datos y entrega un resultado.'], ['Comprobante de compra', 3, 'Viaja hacia el cliente.'], ['Catálogo de productos', 2, 'Se consulta cuando hace falta.'], ['Servicio de paquetería', 0, 'Está fuera del límite.'], ['Generar lista de envío', 1, 'Transforma contactos en una lista.']])],
    ['Inspector de diagramas', 'Ojo de lince', 'Encuentra siete errores.', 'Cada línea describe una flecha o un proceso. Toca las que rompen una regla.', encontrar([
      { t: 'Nivel 0 de una tienda en línea', bien: 'Esa conexión es correcta.', html: lineas(['Cliente → pedido → proceso 1 Registrar pedido', 'proceso 1 → pedido validado → almacén D1 Pedidos', 'a:Cliente → correo → almacén D2 Contactos', 'b:almacén D1 → pedidos → almacén D3 Historial', 'proceso 2 Preparar envío → guía → Paquetería', 'c:proceso 3 Generar informe: sin entradas, entrega un informe', 'd:proceso 4 Recibir quejas: entran quejas y no sale nada']),
        fallas: { a: { n: 'Entidad directa a un almacén', e: 'Falta un proceso que valide y registre.' }, b: { n: 'De almacén a almacén', e: 'Los datos no se mueven solos. Falta un proceso.' }, c: { n: 'Milagro', e: 'La información debe venir de algún lado.' }, d: { n: 'Agujero negro', e: '¿Quién recibe la respuesta de una queja?' } } },
      { t: 'Compara el nivel 0 con su contexto. En el contexto el Cliente envía pedido y recibe confirmación. Gerencia recibe ventas.', bien: 'Coincide con el contexto o es un detalle interno.', html: lineas(['Cliente → pedido → proceso 1', 'proceso 1 → confirmación → Cliente', 'a:Cliente → opinión del producto → proceso 3', 'proceso 1 → pedido → almacén D1', 'b:proceso 2 → ventas → almacén D4, y nada llega a Gerencia', 'c:proceso 2 → gasto → Contador']),
        fallas: { a: { n: 'Flujo nuevo', e: 'La opinión no aparece en el contexto. Agrégala en ambos niveles.' }, b: { n: 'Falta una salida', e: 'En el contexto Gerencia recibe ventas.' }, c: { n: 'Entidad nueva', e: 'Contador no existe en el contexto.' } } }])],
    ['Reto final', 'Dato localizado', 'Seis preguntas del subtema.', 'Recuerda las reglas de conexión.', cuestionario([
      ['¿Qué muestra el diagrama de contexto?', 'Todo el sistema como un solo proceso', 'Los almacenes', 'El orden de las tareas', 'Las pantallas', 'Incluye las entidades externas y sus flujos.'],
      ['¿Cómo se nombra un proceso?', 'Con un verbo y lo que transforma', 'Con el nombre del empleado', 'Con un número solamente', 'Con un color', 'Por ejemplo, Registrar pedido.'],
      ['¿Qué significa equilibrio entre niveles?', 'Los mismos flujos externos aparecen en ambos', 'Hay igual número de procesos', 'Todas las flechas miden lo mismo', 'No hay almacenes', 'Lo que entra y sale debe coincidir.'],
      ['¿Qué no muestra un DFD?', 'El orden y las decisiones', 'Los datos', 'Los almacenes', 'Las entidades externas', 'Para eso está el diagrama de actividades.'],
      ['Para facturar se recibe solo el nombre del cliente. ¿Qué error hay?', 'Agujero gris: falta información', 'Ninguno', 'Milagro', 'Equilibrio', 'Con el nombre no alcanza para calcular la factura.'],
      ['¿Cómo ayuda un DFD a la privacidad?', 'Muestra a quién se entregan los datos personales', 'Cifra los datos', 'Borra contactos', 'Sustituye el aviso', 'Se puede seguir el correo de un cliente de principio a fin.']])]] });
})();
