(() => {
const { actividad, decidir, cuestionario, ordenar } = DIN;
actividad({ id: '8.4', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'Expatriados', titulo: 'Maleta lista',
  intro: 'Una asignación fallida puede costar 435 000 pesos. Prepara bien la maleta y también el regreso.',
  logro: 'Ordenas las etapas de una asignación internacional y preparas a la persona y a su familia.',
  niveles: [
    ['El viaje completo', 'Buen itinerario', 'Ordena dos procesos.', 'El regreso se planea antes de partir.', ordenar([
      ['Ciclo de una asignación', 'La empresa necesita a alguien en Colombia', 'La experiencia se comparte con el equipo', 'No basta con saber hacer el trabajo.', [['Seleccionar por capacidad e interés real', 'Incluye hablar con la familia.'], ['Preparar idioma, cultura y trámites', 'Antes de viajar.'], ['Acompañar durante la estancia', 'Con un contacto permanente.'], ['Repatriar a un puesto acordado', 'Se usa lo aprendido.']]],
      ['La curva de ajuste', 'Clara baja del avión', 'Clara ayuda a otros recién llegados', 'Las primeras semanas suelen ser emocionantes.', [['Entusiasmo', 'Todo es nuevo.'], ['Choque cultural', 'Aparecen el cansancio y la nostalgia.'], ['Ajuste', 'Entiende las reglas del lugar.'], ['Dominio', 'Se mueve con confianza.']]]])],
    ['Tres maletas', 'Anfitrión global', 'Prepara a tres personas.', 'Elige lo que resuelve su mayor riesgo.', decidir([
      ['Clara viaja con su pareja y una hija', 'La pareja dejará su empleo.', [['Prioridad', [['Escuela, vivienda y apoyo laboral para la pareja', '', 'La familia puede quedarse', 1], ['Solo un curso técnico', '', 'Ella ya lo domina', 0]]], ['Antes de decidir', [['Visita previa de la familia', '', 'Conocen el lugar real', 1], ['Avisar una semana antes', '', 'Llegan sin preparación', 0]]]], 'El ajuste de la familia influye mucho en el éxito.'],
      ['Omar, experto que critica todo lo distinto', 'Es el mejor técnico y no quiere vivir fuera.', [['Decisión', [['Buscar a otra persona o apoyar a distancia', '', 'Evita un regreso anticipado', 1], ['Enviarlo de todos modos', '', 'Puede regresar en cinco meses', 0]]], ['Criterio que faltaba', [['Apertura e interés', '', 'Completa la capacidad técnica', 1], ['Estatura', '', 'No tiene relación', 0]]]], 'La capacidad técnica no asegura la adaptación.'],
      ['Sofía regresa en tres meses', 'Dirigió un equipo durante dos años y su antiguo puesto ya no existe.', [['Antes de volver', [['Acordar un puesto que use lo aprendido', '', 'La empresa conserva su experiencia', 1], ['Ver qué hay cuando llegue', '', 'Es probable que renuncie', 0]]], ['Al volver', [['Que enseñe lo aprendido y tenga acompañamiento', '', 'También se readapta', 1], ['Actuar como si no se hubiera ido', '', 'Se siente ignorada', 0]]]], 'Volver también exige un ajuste.']])],
    ['Reto final', 'Buen regreso', 'Cinco preguntas del subtema.', 'Suma los costos.', cuestionario([
      ['120 000 de mudanza, 125 000 de vivienda, 100 000 de regreso y 90 000 de reemplazo. ¿Total?', '435 000', '345 000', '335 000', '535 000', 'Prepararse bien costaba 80 000.'],
      ['¿Qué es repatriación?', 'El proceso de regreso al país de origen', 'El viaje de ida', 'Un impuesto', 'Un visado', 'Se planea antes de partir.'],
      ['¿Cuándo suele aparecer el choque cultural?', 'Después de las primeras semanas', 'Antes de viajar', 'Nunca', 'Solo al jubilarse', 'No todas las personas lo viven igual.'],
      ['¿A quién se prepara?', 'A la persona y a su familia', 'Solo a la persona', 'Solo al jefe', 'A nadie', 'La vida diaria también cambia.'],
      ['¿Por qué renuncian algunos al volver?', 'Porque su nuevo puesto no usa lo que aprendieron', 'Porque aprendieron un idioma', 'Por la mudanza', 'Porque descansaron', 'La empresa pierde lo que invirtió.']])]] });
})();
