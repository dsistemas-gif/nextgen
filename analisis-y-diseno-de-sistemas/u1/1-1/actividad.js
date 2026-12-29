(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Fundamentos del análisis', tema: 'Introducción al análisis de sistemas', titulo: 'Radiografía de un sistema',
  intro: 'Mira por dentro el sistema de una tienda y aprende a distinguir lo que duele de lo que lo provoca.',
  logro: 'Reconoces las partes de un sistema y separas síntomas de causas.',
  niveles: [
    ['Por dentro', 'Rayos X', 'Clasifica diez elementos.', 'Piensa en el sistema de campañas de Café Lumbre. ¿Entra, se transforma, sale o está fuera del límite?', clasificar(['Entrada|Llega al sistema', 'Proceso|Transforma datos', 'Salida|Se entrega a alguien', 'Fuera|El sistema no lo controla'], [
      ['El correo que escribe un cliente al registrarse', 0, 'Es un dato que llega de fuera.'], ['Sumar las ventas de cada campaña', 1, 'Convierte pedidos en un total.'], ['El informe semanal para Renata', 2, 'Es información lista para decidir.'], ['El precio que cobra la competencia', 3, 'Influye en el negocio, pero el sistema no lo controla.'], ['Los pedidos de la tienda', 0, 'Son la materia prima del análisis.'],
      ['Quitar contactos repetidos', 1, 'Transforma una lista en otra mejor.'], ['La lista de personas que recibirán un correo', 2, 'Se entrega al servicio de envío.'], ['El gasto que informa la plataforma de anuncios', 0, 'Llega de otro sistema.'], ['Un aviso cuando el gasto supera el límite', 2, 'Es una alerta que alguien recibe.'], ['El clima del fin de semana', 3, 'Afecta las ventas de café, pero está fuera del límite.']])],
    ['¿Síntoma o causa?', 'Buen diagnóstico', 'Clasifica nueve frases.', 'Una causa se puede cambiar y explica el síntoma. Una solución dice qué hacer.', clasificar(['Síntoma|Lo que molesta', 'Causa|Lo que lo provoca', 'Solución|Lo que se propone'], [
      ['El informe siempre llega tarde', 0, 'Es lo que se nota.'], ['Omar une tres archivos a mano', 1, 'Explica por qué llega tarde.'], ['Unir los datos de forma automática cada noche', 2, 'Es una propuesta de cambio.'], ['Los clientes reciben el mismo correo cuatro veces', 0, 'Es la molestia visible.'], ['La base acepta correos repetidos', 1, 'Produce los envíos duplicados.'],
      ['Hacer una aplicación', 2, 'Es una solución pedida antes de conocer la causa.'], ['Nadie sabe qué campaña vende más', 0, 'Es la consecuencia de un dato que falta.'], ['Los pedidos no guardan su campaña de origen', 1, 'Sin ese dato no hay respuesta posible.'], ['Agregar la campaña a cada pedido', 2, 'Corrige la causa.']])],
    ['Reto final', 'Mirada de analista', 'Seis preguntas del subtema.', 'Lee el caso completo antes de elegir.', cuestionario([
      ['¿Qué hace primero un analista cuando le piden una aplicación?', 'Averigua qué problema quieren resolver', 'Elige el lenguaje', 'Diseña el logotipo', 'Contrata un servidor', 'La solución pedida puede no atender la causa.'],
      ['¿Qué sistema da seguimiento a la relación con cada cliente?', 'Un CRM', 'Un antivirus', 'Un editor de video', 'Un navegador', 'Reúne historial, preferencias y contactos.'],
      ['¿Qué es la retroalimentación?', 'Una salida que regresa para corregir el sistema', 'Un respaldo', 'Un dato incorrecto', 'El precio del sistema', 'El resultado de una campaña cambia la siguiente.'],
      ['Un manual para atender quejas, ¿es parte del sistema de información?', 'Sí, es un procedimiento', 'No, solo cuentan los programas', 'No, porque es de papel', 'Solo si está en la nube', 'También lo forman personas y procedimientos.'],
      ['¿Para qué se pregunta por qué varias veces?', 'Para llegar a una causa que se pueda cambiar', 'Para encontrar un culpable', 'Para alargar la entrevista', 'Para evitar escribir requisitos', 'La primera respuesta suele ser otro síntoma.'],
      ['Las ventas bajan y piden cambiar el color del sitio. ¿Qué falta?', 'Evidencia de que el color sea la causa', 'Un color más vivo', 'Más pantallas', 'Otro proveedor', 'Primero se investiga y luego se propone.']])]] });
})();
