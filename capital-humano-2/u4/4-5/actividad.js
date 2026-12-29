(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '4.5', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Mentoría y coaching', titulo: 'Preguntar o aconsejar',
  intro: 'A veces ayuda un consejo y a veces una buena pregunta. Aprende a distinguir el momento.',
  logro: 'Conduces una conversación de coaching y sabes cuándo conviene la mentoría.',
  niveles: [
    ['¿Quién habla?', 'Oído fino', 'Clasifica ocho frases.', '¿Es mentoría, coaching o un juicio que no ayuda?', clasificar(['Mentoría|Comparte experiencia', 'Coaching|Pregunta', 'Juicio|No ayuda'], [
      ['A tu edad me sirvió trabajar un año en otra área', 0, 'Comparte su experiencia.'], ['¿Qué opciones ves para resolverlo?', 1, 'La persona encuentra su respuesta.'], ['Eres muy descuidado', 2, 'Etiqueta sin decir qué cambiar.'], ['Te presento a una colega que hace lo que buscas', 0, 'Comparte contactos.'],
      ['¿Qué harás y para cuándo?', 1, 'Pide un compromiso.'], ['Siempre haces todo mal', 2, 'Generaliza y lastima.'], ['¿Qué ha pasado hasta ahora?', 1, 'Explora la realidad.'], ['Te sugiero estudiar esa certificación, te abrirá puertas', 0, 'Es un consejo de carrera.']])],
    ['Tres conversaciones', 'Conversación que mueve', 'Conduce tres sesiones con GROW.', 'Elige la pregunta que corresponde a cada momento.', decidir([
      ['Leo entrega tarde', 'Ya dijo que su meta es entregar a tiempo.', [['Realidad', [['¿Qué pasó en las últimas tres entregas?', '', 'Descubre que estima mal', 1], ['¿Por qué eres así?', '', 'Se pone a la defensiva', 0]]], ['Cierre', [['¿Qué harás esta semana y cuándo lo revisamos?', '', 'Anotará sus tiempos hasta el viernes', 1], ['Échale ganas', '', 'No hay compromiso', 0]]]], 'Revisar la realidad evita soluciones al aire.'],
      ['Nadia teme presentar', 'Expone ante un cliente en dos semanas.', [['Meta', [['¿Cómo sería una presentación que te deje satisfecha?', '', 'Define qué quiere lograr', 1], ['No es para tanto', '', 'Se siente ignorada', 0]]], ['Opciones', [['¿Qué te ha funcionado antes?', '', 'Propone ensayar con una colega', 1], ['Haz exactamente lo que yo hago', '', 'No aprende a resolverlo', 0]]]], 'Las opciones propias generan más compromiso.'],
      ['Omar no sabe qué especialidad elegir', 'Lleva seis meses en la empresa y pide orientación.', [['Apoyo adecuado', [['Mentoría con alguien experimentado', '', 'Recibe experiencia y contactos', 1], ['Sanción', '', 'No ha hecho nada malo', 0]]], ['Primera plática', [['Compartir tu recorrido y escuchar sus intereses', '', 'Conoce opciones reales', 1], ['Elegir por él', '', 'La decisión no será suya', 0]]]], 'Cuando falta experiencia, un buen consejo orienta.']])],
    ['Reto final', 'Acompañante', 'Cinco preguntas del subtema.', 'Recuerda las etapas de GROW.', cuestionario([
      ['¿Qué etapa sigue a la meta en GROW?', 'La realidad', 'Las opciones', 'El compromiso', 'El castigo', 'Meta, realidad, opciones y voluntad.'],
      ['¿Qué dura más?', 'La mentoría', 'El coaching', 'Una junta', 'Un aviso', 'Puede durar meses o años.'],
      ['¿Cuál es buena retroalimentación?', 'Faltaron los datos de prueba y el cliente dudó', 'Eres flojo', 'Bien', 'Nunca aprendes', 'Describe el hecho y su efecto.'],
      ['¿Cómo termina una sesión de coaching?', 'Con un compromiso y una fecha', 'Con un regaño', 'Con un diploma', 'Sin acuerdos', 'Así se puede dar seguimiento.'],
      ['Error común al usar GROW', 'Saltar a las opciones sin ver la realidad', 'Hacer preguntas', 'Escuchar', 'Poner fechas', 'Se resuelve un problema que nadie describió.']])]] });
})();
