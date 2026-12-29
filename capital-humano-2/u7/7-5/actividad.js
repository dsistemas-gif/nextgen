(() => {
const { actividad, decidir, cuestionario, ordenar } = DIN;
actividad({ id: '7.5', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Quejas y mediación', titulo: 'La queja correcta',
  intro: 'Una queja es información gratuita sobre lo que está fallando. Escúchala bien y llévala hasta una solución.',
  logro: 'Atiendes una queja con orden, medias con imparcialidad y sabes cuándo no mediar.',
  niveles: [
    ['Ruta de la queja', 'Buen oído', 'Ordena dos procesos.', 'Primero se escucha y después se decide.', ordenar([
      ['Los turnos del viernes', 'Una persona dice que siempre le toca a ella', 'Se comprueba que no haya represalias', 'Antes de investigar hay que registrar.', [['Escuchar y registrar los hechos', 'Con fecha y sin juicios.'], ['Reunir datos y oír a las partes', 'Se revisan los turnos de tres meses.'], ['Decidir y corregir', 'Se publica una rotación.'], ['Responder dentro del plazo', 'La persona sabe qué pasó.']]],
      ['Una sesión de mediación', 'Dos colegas no se hablan', 'Se revisa el acuerdo en un mes', 'Todo empieza con las reglas.', [['Acordar reglas de respeto y confidencialidad', 'Dan seguridad.'], ['Escuchar a cada parte sin interrupciones', 'Ambas tienen su turno.'], ['Identificar intereses', 'Qué necesita cada una.'], ['Generar opciones', 'Las proponen las partes.'], ['Escribir el acuerdo', 'Con acciones y fechas.']]]])],
    ['Tres casos', 'Mediador', 'Conduce y decide.', 'Pregúntate primero si el caso se puede mediar.', decidir([
      ['Dos diseñadoras y un cliente', 'Cada una dice que la otra le quitó la cuenta.', [['¿Se media?', [['Sí', '', 'Tienen el mismo poder y un tema común', 1], ['No, se despide a ambas', '', 'Es desproporcionado', 0]]], ['Pregunta inicial', [['¿Qué necesitas para trabajar bien con esta cuenta?', '', 'Aparecen los intereses', 1], ['¿Quién tuvo la culpa?', '', 'Se defienden y se acusan', 0]]]], 'Quien media pregunta por necesidades, no por culpables.'],
      ['Comentarios sexuales de un supervisor', 'La persona afectada teme perder su empleo.', [['¿Se media?', [['No, se activa el protocolo', '', 'Hay desigualdad de poder', 1], ['Sí, que conversen', '', 'La expone de nuevo', 0]]], ['Primera acción', [['Protegerla e investigar con confidencialidad', '', 'Se detiene el riesgo', 1], ['Cambiarla de puesto como castigo', '', 'Es una represalia', 0]]]], 'El acoso, la violencia y la discriminación no se someten a mediación.'],
      ['Ruido entre dos equipos', 'Soporte habla por teléfono junto a quienes programan.', [['Papel del mediador', [['Ayudar a que propongan opciones', '', 'El acuerdo será suyo', 1], ['Dar la razón a sus amigos', '', 'Pierde la imparcialidad', 0]]], ['Acuerdo', [['Zona de silencio y zona de llamadas desde el lunes', '', 'Es concreto y tiene fecha', 1], ['Portarse mejor', '', 'Nadie sabe qué cambiar', 0]]]], 'Un acuerdo útil dice quién hace qué y cuándo.']])],
    ['Reto final', 'Confianza', 'Cinco preguntas del subtema.', 'Cuida las palabras.', cuestionario([
      ['¿Qué respondes al recibir una queja?', 'Cuéntame qué pasó y cuándo', 'No fue para tanto', 'Te prometo que lo despido', '¿Qué hiciste para provocarlo?', 'Busca hechos sin emitir un juicio.'],
      ['18 turnos entre 6 personas. ¿Cuántos por persona?', '3', '6', '9', '2', '18 ÷ 6 = 3.'],
      ['¿Qué hace quien media?', 'Facilita y no decide', 'Dicta sentencia', 'Defiende a una parte', 'Castiga', 'La solución pertenece a las partes.'],
      ['La queja es contra el jefe directo. ¿Qué debe existir?', 'Otra vía para presentarla', 'Nada', 'Un permiso del jefe', 'Una multa', 'Nadie debe quejarse ante quien es parte del caso.'],
      ['¿Qué es una represalia?', 'Castigar a quien se quejó', 'Contestar la queja', 'Investigar', 'Guardar el registro', 'Una buena ruta la previene.']])]] });
})();
