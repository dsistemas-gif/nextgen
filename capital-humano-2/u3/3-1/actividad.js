(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Dotación de personal', tema: 'Análisis de puestos', titulo: 'Radiografía de un puesto',
  intro: 'Antes de buscar a alguien hay que mirar el trabajo por dentro. Separa sus piezas y elige cómo investigarlo.',
  logro: 'Distingues tareas, requisitos y condiciones, y eliges el método de análisis adecuado.',
  niveles: [
    ['Las piezas del puesto', 'Rayos X', 'Separa nueve datos de un puesto de soporte.', '¿Es lo que se hace, lo que se necesita o el entorno?', clasificar(['Tarea|Lo que se hace', 'Requisito|Lo que la persona necesita', 'Condición|Dónde y cómo se trabaja'], [
      ['Atender llamadas de clientes', 0, 'Va en la descripción del puesto.'], ['Conocimientos básicos de redes', 1, 'Va en la especificación.'], ['Turno rotativo de lunes a sábado', 2, 'Describe el horario.'], ['Documentar cada solución', 0, 'Es una acción del trabajo.'], ['Un año de atención a clientes', 1, 'Es la experiencia mínima.'],
      ['Oficina con ruido moderado', 2, 'Describe el entorno.'], ['Comunicación clara', 1, 'Es una habilidad necesaria.'], ['Reproducir fallas del sistema', 0, 'Es una tarea técnica.'], ['Dos guardias al mes', 2, 'Se avisa antes de contratar.']])],
    ['Elige el método', 'Buen investigador', 'Analiza tres puestos.', 'Escoge el método principal y el que lo complementa.', decidir([
      ['Surtidor de almacén', 'Repite el mismo recorrido todo el día.', [['Método principal', [['Observación', '', 'Se ve el trabajo real', 1], ['Bitácora de un mes', '', 'Es lento para una tarea repetida', 0]]], ['Complemento', [['Entrevista breve', '', 'Explica lo que no se ve', 1], ['Ninguno', '', 'Se pierden tareas poco frecuentes', 0]]]], 'El trabajo físico y repetido se entiende al mirarlo.'],
      ['80 cajeras en 20 sucursales', 'El puesto debería ser igual en todas.', [['Método principal', [['Cuestionario', '', 'Reúne muchos datos comparables', 1], ['Entrevistar a las 80', '', 'Tomaría semanas', 0]]], ['Complemento', [['Observar dos sucursales', '', 'Comprueba las respuestas', 1], ['Preguntar solo al director', '', 'Está lejos de la caja', 0]]]], 'Muchos puestos iguales piden un método rápido y comparable.'],
      ['Arquitecta de software', 'Su trabajo cambia cada semana y casi todo es mental.', [['Método principal', [['Bitácora de dos semanas', '', 'Revela tareas poco frecuentes', 1], ['Observarla un día', '', 'Solo se ve a alguien pensando', 0]]], ['Complemento', [['Entrevista con ella y su jefe', '', 'Aclara los porqués', 1], ['Copiar una descripción de internet', '', 'Describe otra empresa', 0]]]], 'El trabajo mental no se capta mirando.']])],
    ['Reto final', 'Analista de puestos', 'Cinco preguntas del subtema.', 'Haz las cuentas cuando aparezcan números.', cuestionario([
      ['De 40 horas, 28 son llamadas. ¿Qué porcentaje es?', '70%', '28%', '12%', '40%', '28 ÷ 40 × 100 = 70.'],
      ['¿Qué documento dice qué experiencia se necesita?', 'La especificación del puesto', 'La descripción del puesto', 'La nómina', 'El organigrama', 'La descripción dice qué se hace.'],
      ['¿Por qué combinar dos métodos?', 'La gente puede olvidar o exagerar tareas', 'Para gastar más', 'Porque lo pide el banco', 'Para tardar más', 'Un método comprueba al otro.'],
      ['¿Para qué sirve también el análisis de puestos?', 'Para capacitar, pagar y prevenir riesgos', 'Solo para contratar', 'Solo para despedir', 'Para diseñar el logotipo', 'Alimenta a todas las funciones.'],
      ['¿Qué frase es una tarea bien escrita?', 'Registra las entradas al almacén cada día', 'Ser responsable', 'Buena actitud', 'Diversas actividades', 'Tiene una acción concreta y comprobable.']])]] });
})();
