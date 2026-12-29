(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '7.2', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Resolver conflictos', titulo: 'Cinco salidas',
  intro: 'Ante un conflicto no siempre conviene ganar. Hay cinco salidas y una se ajusta mejor a cada caso.',
  logro: 'Reconoces los estilos de conflicto y eliges una estrategia según la situación.',
  niveles: [
    ['¿Qué estilo es?', 'Lector de conflictos', 'Reconoce diez conductas.', 'Piensa cuánto cuida lo propio y cuánto lo ajeno.', clasificar(['Competir', 'Ceder', 'Evitar', 'Comprometerse', 'Colaborar'], [
      ['Salgan ya, es una orden', 0, 'Impone por urgencia.'], ['Hazlo a tu modo, para ti es más importante', 1, 'Cuida la relación.'], ['Hablemos mañana, hoy estamos alterados', 2, 'Aplaza para calmarse.'], ['Cada quien cede la mitad', 3, 'Ambos ganan y pierden algo.'], ['Busquemos qué necesita cada área', 4, 'Quiere que ambos ganen.'],
      ['Se hace como yo digo', 0, 'Solo cuida lo propio.'], ['Finge que no pasó nada', 2, 'No atiende el tema.'], ['Repartimos el presupuesto en partes iguales', 3, 'Es rápido y parcial.'], ['Diseñan juntos un proceso nuevo', 4, 'Toma tiempo y confianza.'], ['Acepta un horario incómodo para ayudar', 1, 'Da prioridad al otro.']])],
    ['Tres conflictos', 'Buena salida', 'Elige la estrategia de cada caso.', 'Fíjate en la urgencia y en la importancia para cada parte.', decidir([
      ['Fuga de gas', 'Dos supervisores discuten si evacuar.', [['Estilo', [['Competir: quien está a cargo ordena salir', '', 'Todos salen a tiempo', 1], ['Colaborar: junta de una hora', '', 'El gas sigue saliendo', 0], ['Evitar', '', 'Nadie decide', 0]]], ['Después', [['Explicar la decisión y mejorar el protocolo', '', 'No queda resentimiento', 1], ['No volver a hablar del tema', '', 'Volverán a discutir', 0]]]], 'La emergencia justifica una orden.'],
      ['Ventas contra Desarrollo', 'Ventas prometió para el día 15 algo que toma 30 días.', [['Estilo', [['Colaborar', '', 'Los dos intereses importan', 1], ['Competir', '', 'Sale con errores o se pierde el cliente', 0], ['Ceder', '', 'Una parte carga con todo', 0]]], ['Acuerdo', [['Lo esencial el 15 y el resto el 30', '', 'Cuida al cliente y la calidad', 1], ['Jornadas de 18 horas', '', 'Es ilegal y habrá errores', 0]]]], 'Se buscan intereses detrás de las posiciones.'],
      ['Una sala y dos juntas', 'Las dos empiezan en cinco minutos y ninguna es urgente.', [['Estilo', [['Comprometerse', '', 'Rápido y suficiente', 1], ['Colaborar durante dos días', '', 'Demasiado esfuerzo', 0], ['Competir', '', 'Daña una relación por una sala', 0]]], ['Acuerdo', [['Media hora cada equipo', '', 'Ambos avanzan', 1], ['Gana quien grite más', '', 'Se aprende a gritar', 0]]]], 'Un asunto menor con poco tiempo pide un compromiso.']])],
    ['Reto final', 'Buen acuerdo', 'Cinco preguntas del subtema.', 'Distingue posición e interés.', cuestionario([
      ['¿Qué es un interés?', 'La razón detrás de lo que se pide', 'Lo que se exige en voz alta', 'Un porcentaje', 'Una amenaza', 'La posición es lo que se pide.'],
      ['¿Qué conflicto puede mejorar una decisión?', 'El de tareas', 'El personal', 'El de insultos', 'Ninguno', 'Discutir ideas ayuda si hay respeto.'],
      ['¿Dónde se acude antes de demandar, en la mayoría de los casos?', 'A un centro de conciliación', 'Al banco', 'A la prensa', 'A la universidad', 'El trámite es gratuito.'],
      ['¿Cuánto puede durar la conciliación?', 'Hasta 45 días naturales', 'Tres años', 'Un día', 'No tiene límite', 'Después sigue el tribunal laboral.'],
      ['Riesgo de competir siempre', 'Resentimiento', 'Demasiada amistad', 'Lentitud', 'Ninguno', 'Conviene guardarlo para emergencias.']])]] });
})();
