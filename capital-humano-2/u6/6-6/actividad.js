(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '6.6', unidad: 'Unidad VI. Seguridad y salud', tema: 'Leyes de seguridad y salud', titulo: 'Inspección sorpresa',
  intro: 'Un inspector está en la puerta. ¿Sabes qué exige cada norma y qué se hace si hay un accidente?',
  logro: 'Relacionas obligaciones con su norma y respondes en orden a un accidente.',
  niveles: [
    ['¿Qué norma es?', 'Conoce la norma', 'Relaciona ocho obligaciones.', 'Piensa en el tema de cada norma.', clasificar(['NOM-017|Protección personal', 'NOM-035|Riesgo psicosocial', 'NOM-036-1|Cargas', 'NOM-037|Teletrabajo', 'LFT|Ley general'], [
      ['Entregar guantes y lentes sin costo', 0, 'El equipo lo paga el patrón.'], ['Prevenir la violencia laboral', 1, 'Es un factor psicosocial.'], ['Evaluar el levantamiento de cajas', 2, 'Trata el manejo manual de cargas.'], ['Revisar las condiciones de quien trabaja desde casa', 3, 'Aplica al teletrabajo.'],
      ['Avisar un accidente en 72 horas', 4, 'Lo indica el artículo 504.'], ['Identificar cargas de trabajo excesivas', 1, 'Afectan la salud mental.'], ['Enseñar a usar el casco', 0, 'La entrega incluye capacitación.'], ['Definir qué es un riesgo de trabajo', 4, 'La ley incluye accidentes y enfermedades.']])],
    ['Respuesta a un accidente', 'Calma y orden', 'Ordena dos respuestas.', 'La persona siempre va primero.', ordenar([
      ['Una caída en la bodega', 'Alguien grita pidiendo ayuda', 'Se comprueba que la medida funcione', 'Antes del papeleo hay una persona.', [['Atender a la persona y pedir ayuda médica', 'Nada va antes.'], ['Asegurar el área', 'Evita otra víctima.'], ['Dar aviso a la autoridad en las 72 horas', 'Es obligatorio.'], ['Investigar la causa de fondo', 'Con testigos y evidencia.'], ['Corregir y comunicar', 'Evita que se repita.']]],
      ['Llega la inspección', 'El inspector toca la puerta', 'Se corrigen las observaciones en plazo', 'Primero se comprueba quién visita.', [['Comprobar su identificación y la orden', 'Es un derecho de la empresa.'], ['Avisar a los representantes de la comisión de seguridad', 'Participan en el recorrido.'], ['Recorrer y mostrar evidencias reales', 'Nunca se inventan registros.'], ['Leer el acta y anotar observaciones', 'Se deja constancia.']]]])],
    ['Reto final', 'Cumplimiento', 'Cinco preguntas del subtema.', 'Compara tasas y no solo cantidades.', cuestionario([
      ['10 accidentes con 250 personas. ¿Tasa por cada 100?', '4', '10', '25', '2.5', '10 ÷ 250 × 100 = 4.'],
      ['¿Quién paga el equipo de protección?', 'El patrón', 'La persona', 'Mitad y mitad', 'El IMSS', 'No se descuenta del salario.'],
      ['Accidente en el camino directo de la casa al trabajo. ¿Qué es?', 'Un riesgo de trabajo', 'Un asunto personal', 'Una falta', 'Nada', 'La ley incluye ese traslado.'],
      ['La persona se descuidó. ¿Queda libre el patrón?', 'No por ese solo hecho', 'Sí, siempre', 'Sí, si firma', 'Solo de noche', 'El descuido no elimina por sí mismo su responsabilidad.'],
      ['¿Qué planta es más peligrosa?', '6 accidentes entre 100 personas', '10 entre 250', 'Son iguales', 'No se puede saber', 'Su tasa es 6 contra 4.']])]] });
})();
