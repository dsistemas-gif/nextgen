(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = BD;
actividad({ id: '2.2', unidad: 'Unidad II. Modelo Entidad-Relación', tema: 'Tipos de atributos y relaciones', titulo: 'Taller de atributos',
  intro: 'Edad, teléfonos, domicilio: cada dato necesita un trato distinto. Clasifícalos y repara dos formularios.',
  logro: 'Eliges la forma correcta de representar cada atributo y relación.',
  niveles: [
    ['¿De qué tipo es?', 'Clasificador', 'Clasifica diez atributos.', 'Piensa en los datos de un empleado, un libro o una venta.', clasificar(['Simple|Un valor que no se divide', 'Compuesto|Tiene partes', 'Multivaluado|Varios valores', 'Derivado|Se calcula'], [
      ['Edad', 3, 'Se calcula con la fecha de nacimiento.'], ['Domicilio', 1, 'Calle, número, colonia, ciudad y código postal.'], ['Teléfonos de contacto', 2, 'Una persona puede tener varios.'], ['Precio de lista', 0, 'Es un solo valor.'], ['Total de la venta', 3, 'Es la suma de sus renglones.'],
      ['Nombre completo', 1, 'Nombre, primer apellido y segundo apellido.'], ['Idiomas que habla', 2, 'Pueden ser varios.'], ['Fecha de ingreso', 0, 'Se guarda y no cambia.'], ['Antigüedad en la empresa', 3, 'Se calcula con la fecha de ingreso.'], ['Autores de un libro', 2, 'Un libro puede tener muchos. Suele convertirse en entidad.']])],
    ['Repara la entidad', 'Taller aprobado', 'Encuentra siete fallas.', 'Toca las líneas que causarán problemas.', encontrar([
      { t: 'Entidad empleado', bien: 'Ese atributo está bien definido.', html: lineas(['id_empleado (identificador)', 'a:edad (se captura cada enero)', 'primer_apellido', 'b:telefonos: 55 0000 1111, 55 0000 2222', 'fecha_ingreso', 'c:domicilio_completo (un solo texto)', 'correo']),
        fallas: { a: { n: 'Dato derivado', e: 'Guarda la fecha de nacimiento y calcula la edad.' }, b: { n: 'Multivaluado en una celda', e: 'Necesita su propia tabla.' }, c: { n: 'Compuesto sin separar', e: 'Así no podrás buscar por ciudad o código postal.' } } },
      { t: 'Hotel con tres edificios', bien: 'Eso es correcto.', html: lineas(['edificio (id_edificio, nombre)', 'a:habitación identificada solo por su número: 101, 102...', 'huésped (id_huesped, nombre)', 'b:reservación con noches capturadas a mano, entrada y salida', 'c:huésped1, huésped2, huésped3 en la reservación', 'd:precio de la reservación: consultar el catálogo actual']),
        fallas: { a: { n: 'Entidad débil sin su dueña', e: 'Hay una 101 en cada edificio. Se identifica con edificio y número.' }, b: { n: 'Dato derivado', e: 'Las noches se calculan con las fechas de entrada y salida.' }, c: { n: 'Columnas repetidas', e: 'Es una relación con huéspedes. ¿Qué pasa si llega un cuarto?' }, d: { n: 'Falta guardar el precio cobrado', e: 'Si el catálogo cambia, la reservación anterior no debe cambiar.' } } }])],
    ['Reto final', 'Detalle preciso', 'Seis preguntas del subtema.', 'Distingue tipo de atributo y grado de la relación.', cuestionario([
      ['Un empleado supervisa a otros empleados. ¿Qué grado tiene la relación?', 'Unaria', 'Binaria', 'Ternaria', 'Ninguno', 'La misma entidad participa dos veces, con roles distintos.'],
      ['Un médico receta un medicamento a un paciente. ¿Qué grado tiene?', 'Ternaria', 'Binaria', 'Unaria', 'Débil', 'Participan tres entidades a la vez.'],
      ['¿Cómo se dibuja un atributo multivaluado?', 'Con doble óvalo', 'Con línea punteada', 'Subrayado', 'Con un rombo', 'La línea punteada es para los derivados.'],
      ['¿Qué entidad es débil?', 'Renglón de una factura', 'Cliente', 'Producto', 'Proveedor', 'El renglón 1 existe en todas las facturas. Necesita el folio.'],
      ['¿Qué conviene guardar en lugar de la antigüedad?', 'La fecha de ingreso', 'Los años cumplidos', 'La edad', 'Nada', 'El dato de origen no envejece.'],
      ['¿Cuándo separas el nombre en partes?', 'Cuando se busca u ordena por apellido', 'Nunca', 'Solo si es largo', 'Cuando hay pocas personas', 'La división responde a un uso real.']])]] });
})();
