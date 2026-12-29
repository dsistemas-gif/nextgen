(() => {
const { actividad, decidir, cuestionario, ordenar } = DIN;
actividad({ id: '4.4', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Desarrollo de carrera', titulo: 'Mi ruta profesional',
  intro: 'Quiero crecer es un deseo. Una ruta tiene meta, pasos y fechas. Construye la tuya y ayuda a tres personas.',
  logro: 'Conviertes un interés en un plan de carrera con pasos y plazos.',
  niveles: [
    ['Del deseo a la meta', 'Ruta trazada', 'Ordena dos planes.', 'Antes de elegir hay que conocerse.', ordenar([
      ['Plan de carrera de Clara', 'Clara quiere crecer', 'Ajusta su plan con la revisión', 'El primer paso mira hacia dentro.', [['Autoevaluarse', 'Reconoce lo que hace bien y disfruta.'], ['Explorar opciones', 'Arquitecta o líder técnica.'], ['Fijar una meta con plazo', 'Arquitecta en tres años.'], ['Actuar', 'Certificarse y dirigir un diseño.'], ['Revisar cada seis meses', 'Habla con su jefa.']]],
      ['Relevo de un puesto clave', 'La gerente se jubila en dos años', 'El relevo ocurre sin prisa', 'Primero se define qué exige el puesto.', [['Definir qué exige el puesto', 'Se usa el análisis de puesto.'], ['Identificar a varias personas con potencial', 'Nunca a una sola.'], ['Darles retos y mentoría', 'Practican antes del cambio.'], ['Elegir con evidencia', 'Se comparan resultados.']]]])],
    ['El siguiente paso', 'Guía de carrera', 'Orienta a tres personas.', 'Elige la ruta y una acción concreta.', decidir([
      ['Iván ama programar', 'Le ofrecen ser jefe porque es la única forma de ganar más.', [['Ruta', [['Técnica', '', 'Crece sin dejar lo que hace bien', 1], ['Gerencial', '', 'Se pierde un gran técnico', 0]]], ['La empresa debe', [['Crear niveles técnicos con sueldo comparable', '', 'Permanece y enseña', 1], ['Decirle que espere', '', 'Buscará otro empleo', 0]]]], 'Dirigir no debe ser el único camino para ganar más.'],
      ['Sofía conoce solo ventas', 'Quiere dirigir la empresa algún día.', [['Ruta', [['Lateral: pasar por operaciones', '', 'Amplía su visión', 1], ['Quedarse en ventas', '', 'No conoce el resto', 0]]], ['Primer paso', [['Proyecto de seis meses en otra área', '', 'Aprende y conserva apoyo', 1], ['Renunciar para pensarlo', '', 'Pierde la oportunidad', 0]]]], 'Moverse de lado también es avanzar.'],
      ['Raúl organiza y enseña muy bien', 'Todos le piden consejo y disfruta coordinar.', [['Ruta', [['Gerencial', '', 'Aprovecha lo que ya hace', 1], ['Ninguna', '', 'Se desaprovecha su talento', 0]]], ['Primer paso', [['Coordinar a dos personas con acompañamiento', '', 'Comprueba si le gusta', 1], ['Dirigir a 80 mañana', '', 'Un salto demasiado grande', 0]]]], 'Un reto pequeño permite probar la ruta.']])],
    ['Reto final', 'Dueño de tu carrera', 'Cinco preguntas del subtema.', 'Piensa también en tu propia ruta.', cuestionario([
      ['¿Quién dirige la carrera?', 'La propia persona, con apoyo de la empresa', 'Solo la empresa', 'El azar', 'El sindicato', 'La empresa ofrece información y oportunidades.'],
      ['¿Cuál es una meta clara?', 'Certificarme en redes antes de diciembre', 'Ser mejor', 'Tener éxito', 'Crecer algún día', 'Es específica y tiene fecha.'],
      ['¿Qué es una ruta lateral?', 'Cambiar de área para ampliar experiencia', 'Bajar de sueldo', 'Salir de la empresa', 'Ser jefe', 'Aumenta la visión de la organización.'],
      ['¿Por qué preparar a varias personas para un puesto clave?', 'Porque una sola puede irse', 'Para que peleen', 'Porque lo exige el SAT', 'Para pagar menos', 'Reduce el riesgo.'],
      ['¿Qué incluye la carrera según Super?', 'Los papeles que se desempeñan durante la vida', 'Solo los ascensos', 'Solo el título', 'Solo el sueldo', 'También estudiar y cuidar a la familia.']])]] });
})();
