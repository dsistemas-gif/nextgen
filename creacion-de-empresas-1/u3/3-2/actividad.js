(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Ideas de negocio', tema: 'Principales fuentes de ideas', titulo: 'Cazador de ideas',
  intro: 'Las ideas están en todas partes. Encuentra de dónde vienen y transforma productos comunes con siete verbos.',
  logro: 'Reconoces fuentes de ideas y usas SCAMPER para multiplicarlas.',
  niveles: [
  ['¿De dónde salió?', 'Cazador', 'Relaciona ocho observaciones con su fuente.', 'Elige la fuente de cada idea.', clasificar(['Molestia|Algo que incomoda', 'Experiencia|Lo que sabes hacer', 'Cambio|Ley, hábito o tecnología', 'Otro lugar|Funciona en otra parte', 'Cliente|Queja o uso inesperado'], [
    ['Nunca encuentro dónde cargar el teléfono', 0, 'Es una molestia cotidiana.'], ['Trabajé cinco años reparando elevadores', 1, 'Conoces el oficio.'], ['Una nueva ley pide avisos de privacidad', 2, 'Crea una necesidad.'], ['En otra ciudad rentan herramientas por hora', 3, 'Se puede adaptar.'], ['Una clienta usa la secadora solo para edredones', 4, 'Es un uso inesperado.'], ['Más gente trabaja desde casa', 2, 'Es un cambio de hábito.'], ['Hago fila 40 minutos para un trámite', 0, 'La espera incomoda a muchos.'], ['Varios compradores piden porciones más pequeñas', 4, 'Lo dicen los clientes.']])],
  ['Siete verbos', 'Transformador', 'Aplica SCAMPER a ocho productos.', '¿Qué verbo se aplicó?', clasificar(['Sustituir|Cambiar una parte', 'Combinar|Unir con algo', 'Adaptar|Copiar de otro sector', 'Eliminar|Quitar', 'Otros usos|Servir para algo más'], [
    ['Popote de papel en lugar de plástico', 0, 'Cambia el material.'], ['Cafetería con lavandería', 1, 'Une dos servicios.'], ['Gimnasio con suscripción mensual como las series', 2, 'Toma un modelo de otro sector.'], ['Hotel sin recepción', 3, 'Quita un elemento.'], ['Bicarbonato para limpiar', 4, 'El mismo producto con otro uso.'], ['Navaja con destapador', 1, 'Une funciones.'], ['Hamburguesa de lenteja', 0, 'Cambia el ingrediente principal.'], ['Champú a granel, sin envase', 3, 'Quita el envase.']])],
  ['Reto final', 'Banco de ideas', 'Seis preguntas del subtema.', 'Primero cantidad, después selección.', cuestionario([
    ['En la primera parte de una lluvia de ideas se:', 'Generan ideas sin criticar', 'Elige una sola', 'Calcula el costo', 'Vota en secreto', 'La crítica temprana apaga la participación.'],
    ['¿Quién suele tener ideas muy concretas de mejora?', 'Quien atiende al público', 'Quien nunca usa el producto', 'El competidor', 'El banco', 'Ve los problemas a diario.'],
    ['¿Qué es una tendencia?', 'Un cambio sostenido', 'Una moda de un día', 'Una queja', 'Un precio', 'Se mantiene en el tiempo.'],
    ['Cobrar antes de hornear aplica el verbo:', 'Reordenar', 'Eliminar', 'Sustituir', 'Combinar', 'Cambia el orden del proceso.'],
    ['¿Qué hizo la Lavandería Burbuja?', 'Convirtió un uso inesperado en servicio', 'Copió a otra', 'Bajó precios', 'Cerró', 'Observó a una clienta.'],
    ['¿Para qué guardar un banco de ideas?', 'Para revisarlas cuando cambien las condiciones', 'Para venderlo', 'Para no usarlo', 'Para esconderlo', 'Una idea descartada hoy puede servir después.']])]] });
})();
