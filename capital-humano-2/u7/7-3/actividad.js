(() => {
const { actividad, decidir, cuestionario, ordenar } = DIN;
actividad({ id: '7.3', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Disciplina', titulo: 'Corregir sin humillar',
  intro: 'Un regaño frente a todos enseña miedo. Una corrección justa cambia la conducta. Practica la segunda.',
  logro: 'Aplicas la disciplina progresiva con proporción, audiencia y registro.',
  niveles: [
    ['Escalón por escalón', 'Proceso justo', 'Ordena dos procesos.', 'Se avanza solo si la conducta se repite.', ordenar([
      ['Disciplina progresiva', 'Aparecen los retardos', 'Se revisa que todo esté registrado', 'El primer paso es hablar.', [['Conversación privada', 'Se pregunta qué ocurre.'], ['Amonestación escrita', 'Queda constancia.'], ['Suspensión dentro del límite legal', 'Hasta 8 días y según el reglamento.'], ['Terminación conforme a la ley', 'Es el último recurso.']]],
      ['Antes de sancionar', 'Se recibe un reporte', 'Se da seguimiento', 'Un reporte todavía no es un hecho comprobado.', [['Reunir hechos y pruebas', 'Se distinguen de los rumores.'], ['Escuchar a la persona', 'Es su derecho.'], ['Comparar con el reglamento y con casos iguales', 'Garantiza trato parejo.'], ['Aplicar y explicar la medida', 'En privado y por escrito.']]]])],
    ['Tres casos', 'Mano justa', 'Elige la medida.', 'Busca proporción y ayuda a corregir.', decidir([
      ['Un gran programador llega tarde', 'Es la tercera vez. Nunca había fallado.', [['Primer paso', [['Preguntarle en privado qué ocurre', '', 'Cuenta que cuida a su madre', 1], ['Despedirlo', '', 'Es desproporcionado', 0]]], ['Medida', [['Ajustar el horario y revisar en tres semanas', '', 'Los retardos terminan', 1], ['Descontarle una multa', '', 'La ley prohíbe las multas al salario', 0]]]], 'Conocer la causa puede resolver el problema.'],
      ['No usa el arnés', 'Ya recibió capacitación, una conversación y una amonestación.', [['Primer paso', [['Detener el trabajo en altura y escucharlo', '', 'Evita una caída mortal', 1], ['Dejarlo terminar', '', 'Su vida está en riesgo', 0]]], ['Medida', [['Suspensión de 3 días prevista en el reglamento', '', 'Es el siguiente escalón', 1], ['Suspensión de 20 días', '', 'Rebasa el máximo de 8', 0]]]], 'La medida crece porque la conducta se repite y es grave.'],
      ['Dos personas, la misma falta', 'Ambas faltaron un día sin avisar. Una es amiga del jefe.', [['Trato', [['Igual para ambas', '', 'La regla es creíble', 1], ['Perdonar a la amiga', '', 'El equipo pierde confianza', 0]]], ['Lugar', [['Una conversación privada con cada una', '', 'Se cuida la dignidad', 1], ['El chat del equipo', '', 'Se vuelve humillación', 0]]]], 'La disciplina depende de la conducta y no de la simpatía.']])],
    ['Reto final', 'Firme y respetuoso', 'Cinco preguntas del subtema.', 'Recuerda los límites de la ley.', cuestionario([
      ['¿Cuál es la suspensión disciplinaria máxima?', '8 días', '15 días', '30 días', '3 meses', 'Lo indica el artículo 423 de la LFT.'],
      ['¿Qué frase corrige mejor?', 'Hoy llegaste 20 minutos tarde y la junta se retrasó', 'Eres un irresponsable', 'Nadie te soporta', 'Ya verás', 'Describe la conducta y su efecto.'],
      ['¿Dónde deben estar las sanciones?', 'En el reglamento interior de trabajo', 'En un chat', 'En la memoria del jefe', 'En un cartel anónimo', 'La regla se conoce de antemano.'],
      ['¿Qué permite la rescisión por faltas?', 'Más de tres injustificadas en 30 días', 'Una falta justificada', 'Una incapacidad médica', 'Unas vacaciones', 'Se entrega un aviso escrito.'],
      ['¿Se puede multar el salario de alguien?', 'No, está prohibido', 'Sí, hasta 50%', 'Sí, si firma', 'Sí, en diciembre', 'Las multas al salario son ilegales.']])]] });
})();
