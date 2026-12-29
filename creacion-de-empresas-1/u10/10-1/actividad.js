(() => {
const { actividad, clasificar, cuestionario, encontrar, ficha } = DIN;
actividad({ id: '10.1', unidad: 'Unidad X. Plan de negocio', tema: 'Definición y estructura del plan de negocio', titulo: 'Arma el lienzo',
  intro: 'Un plan convence cuando todas sus piezas cuentan la misma historia. Arma el lienzo y caza contradicciones.',
  logro: 'Colocas cada pieza en su bloque y revisas la coherencia de un plan.',
  niveles: [
  ['Piezas del lienzo', 'Lienzo armado', 'Clasifica once piezas de Nopalia.', '¿En qué parte del lienzo va cada una?', clasificar(['Propuesta de valor|Lo que resuelve', 'Cliente|Quién, canal y relación', 'Operación|Recursos, actividades y socios', 'Costos|Lo que se paga', 'Ingresos|Lo que se cobra'], [
    ['Botana ligera y crujiente para media tarde', 0, 'Es la razón para comprar.'], ['Personas que trabajan en oficinas', 1, 'Es el segmento.'], ['Horno y selladora', 2, 'Son recursos clave.'], ['Sueldos y renta', 3, 'Forman los costos fijos.'], ['Venta por bolsa a 45 pesos', 4, 'Es la fuente principal.'], ['Tiendas cercanas a oficinas', 1, 'Es un canal.'], ['Productores de nopal', 2, 'Son socios clave.'], ['Suscripción quincenal pagada', 4, 'Es un ingreso recurrente.'], ['Hornear y empacar', 2, 'Son actividades clave.'], ['Ingredientes y empaque', 3, 'Son costos variables.'], ['Mensajes de recompra', 1, 'Es la relación con el cliente.']])],
  ['Caza contradicciones', 'Plan coherente', 'Encuentra seis contradicciones en dos planes.', 'Lee todo el plan y toca lo que choca con el resto.', encontrar([
    { t: 'Spa Calma, cliente de alto ingreso', bien: 'Es coherente con el resto del plan.', html: ficha([['Sección', 'Contenido'], ['Cliente', 'Personas de alto ingreso que buscan privacidad'], ['Producto', 'Sesiones con aceites importados'], ['Precio', 'a:El más bajo de la ciudad'], ['Lugar', 'Zona tranquila con estacionamiento'], ['Promoción', 'b:Volantes en paradas de autobús'], ['Equipo', 'c:Una persona atiende 30 sesiones al día']]),
      fallas: { a: { n: 'Precio contra costo', e: 'Los aceites importados no caben en el precio más bajo.' }, b: { n: 'Canal equivocado', e: 'El cliente descrito casi no pasa por ahí.' }, c: { n: 'Capacidad imposible', e: 'Treinta sesiones de una hora no caben en un día.' } } },
    { t: 'App de tareas para primaria', bien: 'Esta parte encaja con las demás.', html: ficha([['Sección', 'Contenido'], ['Usuario', 'Niñas y niños de primaria'], ['Quien paga', 'a:Sin definir'], ['Finanzas', 'Suscripción de 99 pesos al mes'], ['Equipo', 'b:Nadie sabe programar ni se prevé contratar'], ['Marco legal', 'Aviso de privacidad y permiso de madres y padres'], ['Visión', 'c:Ser la mejor cafetería del país']]),
      fallas: { a: { n: 'Falta el comprador', e: 'Quien usa y quien paga son personas distintas.' }, b: { n: 'Recurso ausente', e: 'La actividad principal no tiene responsable.' }, c: { n: 'Visión de otro negocio', e: 'No corresponde a la empresa descrita.' } } }])],
  ['Reto final', 'Arquitecto del plan', 'Seis preguntas del subtema.', 'Une las piezas.', cuestionario([
    ['¿Cuántos bloques tiene el lienzo?', 'Nueve', 'Tres', 'Quince', 'Cuatro', 'Resumen el modelo en una hoja.'],
    ['Hacemos botanas saludables para oficinas es:', 'Misión', 'Visión', 'Norma', 'Presupuesto', 'Dice qué hace hoy y para quién.'],
    ['¿Dónde se coloca el resumen ejecutivo?', 'Al principio', 'Al final', 'En los anexos', 'En finanzas', 'Se escribe al final y se lee primero.'],
    ['¿Qué distingue a un objetivo?', 'Una cifra y una fecha', 'Una frase bonita', 'Un color', 'Un secreto', 'Permite comprobar el avance.'],
    ['El lado derecho del lienzo habla de:', 'Clientes e ingresos', 'Proveedores', 'Costos', 'Trámites', 'El izquierdo explica cómo se produce.'],
    ['¿Qué partes suelen leerse primero?', 'Resumen, equipo y finanzas', 'Anexos', 'Índice y portada', 'Bibliografía', 'Si no convencen, el resto se queda sin leer.']])]] });
})();
