(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Herencia', tema: 'Concepto de herencia', titulo: '¿Es un o tiene un?',
  intro: 'Una sola pregunta evita la mitad de los errores de diseño. Aprende a hacerla.',
  logro: 'Distingues herencia de composición y detectas jerarquías mal planteadas.',
  niveles: [
    ['La pregunta clave', 'Buen oído', 'Decide en ocho parejas.', 'Lee la frase completa: A es un B, o A tiene un B.', clasificar(['Es un|Herencia', 'Tiene un|Composición', 'Sin relación|Ninguna de las dos'], [
      ['Motocicleta y Vehiculo', 0, 'Una motocicleta es un vehículo.'], ['Auto y Motor', 1, 'Un auto tiene un motor.'], ['Prestamo y Socio', 1, 'El préstamo tiene un socio.'], ['Cuadrilatero y Cafetera', 2, 'Que las dos se usen en un programa no las relaciona.'],
      ['Revista y Material', 0, 'Una revista es un material de biblioteca.'], ['Casa y Puerta', 1, 'La casa tiene puertas.'], ['Docente y Persona', 0, 'Un docente es una persona.'], ['Factura y Paraguas', 2, 'No comparten datos ni comportamiento.']])],
    ['Jerarquías bajo sospecha', 'Genealogista', 'Encuentra cinco errores en dos diseños.', 'Toca cada línea que no pase la prueba: ¿es un?', encontrar([
      { t: 'Sistema de un hotel', bien: 'Esa relación es correcta.', html: lineas(['class Suite extends Habitacion', 'a:class Reservacion extends Habitacion', 'class Reservacion { Huesped huesped; }', 'b:class Huesped extends Reservacion', 'class Gerente extends Empleado']), fallas: { a: { n: 'Una reservación no es una habitación', e: 'Tiene una habitación. Se resuelve con un atributo.' }, b: { n: 'Un huésped no es una reservación', e: 'La persona existe antes y después de reservar.' } } },
      { t: 'Sistema de transporte', bien: 'Esa relación es correcta.', html: lineas(['class Autobus extends Vehiculo', 'a:class Vehiculo extends Autobus', 'class Ruta { List<Parada> paradas; }', 'b:class Llanta extends Autobus', 'c:class Chofer extends Licencia', 'class Chofer { Licencia licencia; }']), fallas: { a: { n: 'Está al revés', e: 'No todo vehículo es un autobús. La flecha va de lo específico a lo general.' }, b: { n: 'Es una parte', e: 'El autobús tiene llantas.' }, c: { n: 'Compartir un dato no basta', e: 'El chofer tiene una licencia.' } } }])],
    ['Reto final', 'Heredero', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Con qué palabra se hereda en Java?', 'extends', 'inherits', 'super', 'import', 'class Revista extends Material.'],
      ['¿De qué clase heredan todas las de Java?', 'Object', 'Main', 'System', 'String', 'De ahí vienen toString y equals.'],
      ['¿Qué recibe la subclase?', 'Los atributos y métodos de la base', 'Solo los comentarios', 'Los objetos ya creados', 'El método main siempre', 'Los privados existen, pero se usan por medio de la base.'],
      ['¿Qué ventaja tiene la composición?', 'El objeto contenido se puede sustituir', 'No necesita clases', 'Evita usar métodos', 'Es obligatoria', 'La herencia queda fija al escribir el código.'],
      ['Todo material es una revista. ¿Es verdad?', 'No, la relación va en un solo sentido', 'Sí, porque heredan', 'Sí, si tienen título', 'Solo en Python', 'Toda revista es material, pero no al revés.'],
      ['Si herencia y composición sirven igual, ¿qué se recomienda?', 'Composición', 'Herencia', 'Copiar el código', 'Ninguna', 'Crea dependencias más débiles.']])]] });
})();
