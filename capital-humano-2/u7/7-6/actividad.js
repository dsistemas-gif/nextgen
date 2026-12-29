(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '7.6', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Comunicación interna', titulo: 'Mensaje recibido',
  intro: 'El correo se envió, pero nadie lo entendió. Enviar no es comunicar. Elige bien el canal y las palabras.',
  logro: 'Eliges el canal adecuado y escribes avisos que se entienden y se cumplen.',
  niveles: [
    ['El canal correcto', 'Buen canal', 'Elige canal para nueve mensajes.', '¿Es delicado? ¿Es urgente? ¿Debe quedar constancia?', clasificar(['Conversación', 'Junta breve', 'Correo', 'Mensajería'], [
      ['Avisar a alguien que no fue elegido para el ascenso', 0, 'Es delicado.'], ['Coordinar al equipo antes de una entrega', 1, 'Hay dudas que resolver juntos.'], ['Enviar la nueva política de viáticos', 2, 'Se consultará después.'], ['Avisar que la sala cambió hace un minuto', 3, 'Es rápido y sencillo.'], ['Dar retroalimentación sobre un error', 0, 'Se cuida en privado.'],
      ['Confirmar por escrito los acuerdos con un cliente', 2, 'Deja constancia.'], ['Decidir entre tres opciones con cinco personas', 1, 'Permite discutir y decidir.'], ['Preguntar si ya llegó un paquete', 3, 'Es una duda breve.'], ['Comunicar un despido', 0, 'Nunca se hace por mensaje.']])],
    ['Reescribe el aviso', 'Editor claro', 'Mejora tres avisos.', 'Un buen aviso dice qué cambia, desde cuándo y qué hay que hacer.', decidir([
      ['Seguro médico', 'Original: Varios. Se informa que derivado de la renovación de la póliza se deberá realizar el trámite.', [['Asunto', [['Elige tu seguro médico antes del 15 de marzo', '', 'Se entiende sin abrirlo', 1], ['Varios', '', 'Nadie lo abre', 0], ['URGENTE!!!', '', 'Asusta y no explica', 0]]], ['Primera línea', [['Si no eliges, quedarás en el plan básico', '', 'Se conoce la consecuencia', 1], ['Por medio de la presente', '', 'Se pierde la atención', 0]]]], 'La acción y la fecha van al principio.'],
      ['Mantenimiento del sistema', 'Original: El sistema podría presentar intermitencias próximamente.', [['Qué cambia', [['El viernes de 18:00 a 20:00 no habrá sistema', '', 'Se puede planear', 1], ['Habrá cambios', '', 'Todos preguntarán cuáles', 0]]], ['Qué hacer', [['Guarda tu trabajo antes de las 17:45', '', 'Nadie pierde información', 1], ['Tomar precauciones', '', 'No se sabe cuáles', 0]]]], 'Un dato exacto evita veinte preguntas.'],
      ['Rumor de cierre', 'La empresa solo cambiará de edificio.', [['Mensaje', [['Nos mudamos en mayo y todos los empleos continúan', '', 'Responde a lo que preocupa', 1], ['No hagan caso de rumores', '', 'El rumor crece', 0]]], ['Forma', [['Junta con preguntas y resumen escrito', '', 'Resuelve dudas y deja constancia', 1], ['Nota pegada en el baño', '', 'Aumenta la desconfianza', 0]]]], 'El rumor ocupa el lugar que deja la información.']])],
    ['Reto final', 'Comunicador', 'Cinco preguntas del subtema.', 'Piensa en quien recibe.', cuestionario([
      ['¿Qué dirección tiene una sugerencia de un empleado al director?', 'Ascendente', 'Descendente', 'Horizontal', 'Ninguna', 'Lleva ideas y problemas hacia arriba.'],
      ['¿Qué ocupa el lugar de la información que falta?', 'El rumor', 'El silencio feliz', 'El aplauso', 'La nómina', 'Conviene informar pronto.'],
      ['Mensaje delicado que además debe quedar por escrito', 'Conversar y luego enviar el resumen', 'Solo un mensaje de celular', 'Solo un cartel', 'No decirlo', 'Se combinan dos canales.'],
      ['¿Qué comprueba que un mensaje se entendió?', 'La respuesta o la acción de quien lo recibe', 'Que se envió', 'Que era largo', 'Que llevaba logotipo', 'La retroalimentación cierra el proceso.'],
      ['¿Qué coordina la comunicación horizontal?', 'Áreas del mismo nivel', 'Al jefe con su equipo', 'A la empresa con el gobierno', 'A nadie', 'Evita trabajo doble.']])]] });
})();
