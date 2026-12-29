(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '8.6', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'Globalización y RH', titulo: 'El mundo en tu puesto',
  intro: 'Una decisión tomada a miles de kilómetros puede crear o eliminar tu empleo. Aprende a leer esas señales.',
  logro: 'Reconoces los efectos de la globalización y propones respuestas responsables.',
  niveles: [
    ['Dos caras', 'Ciudadano global', 'Distingue ocho efectos.', '¿Es una oportunidad o un riesgo para las personas?', clasificar(['Oportunidad', 'Riesgo'], [
      ['Contratar talento en cualquier país', 0, 'Amplía la búsqueda.'], ['Especialistas que se van y no regresan', 1, 'Es fuga de talento.'], ['Nuevas plantas cerca del mercado', 0, 'El nearshoring crea empleos en la región.'], ['Competir solo con salarios bajos', 1, 'Deteriora las condiciones.'],
      ['Estar disponible las 24 horas', 1, 'Impide el descanso.'], ['Aprender de equipos de otros países', 0, 'Difunde conocimiento.'], ['Imponer una sola cultura', 1, 'Se pierden ideas y respeto.'], ['Trabajar a distancia para otro país', 0, 'Abre opciones de empleo.']])],
    ['El futuro de tres empresas', 'Estratega global', 'Decide para tres empresas.', 'Busca una respuesta rentable y responsable.', decidir([
      ['Nube Norte y un cliente canadiense', 'Necesita 10 personas con inglés avanzado. Tiene 4 y otras 4 de nivel intermedio.', [['Plan', [['Capacitar a 4 y contratar a 2', '', 'Cuesta 132 000 pesos y cubre la brecha de 6', 1], ['Esperar a firmar para empezar', '', 'No estarán listas a tiempo', 0]]], ['Cultura', [['Preparar también horarios y trato con el cliente', '', 'El servicio funciona desde el inicio', 1], ['Solo el idioma', '', 'Surgen malentendidos', 0]]]], 'Se combinan planeación, capacitación y contratación.'],
      ['Taller textil con un cliente europeo', 'El cliente pide bajar 15% el precio.', [['Respuesta', [['Reducir desperdicio y negociar volumen', '', 'Baja el costo sin dañar a la gente', 1], ['Alargar la jornada sin pago', '', 'Es ilegal y viola el código del cliente', 0]]], ['Con el cliente', [['Mostrar el costo de cumplir la ley', '', 'La responsabilidad se comparte', 1], ['Ocultar las condiciones', '', 'Una auditoría lo descubrirá', 0]]]], 'El ahorro no debe trasladarse a las costureras.'],
      ['Planta que se instala por nearshoring', 'Necesita 300 técnicos en una región donde hay 80.', [['Talento', [['Convenio con universidades y formación propia', '', 'Crea la oferta que falta', 1], ['Quitarle personal a todas las empresas vecinas', '', 'Suben los sueldos y siguen faltando', 0]]], ['Permanencia', [['Transporte, vivienda cercana y carrera', '', 'La gente se queda', 1], ['Contratos de un mes', '', 'La rotación se dispara', 0]]]], 'Una inversión global depende del talento local.']])],
    ['Reto final', 'Listo para el mundo', 'Cinco preguntas del subtema.', 'Es la última actividad del libro.', cuestionario([
      ['¿Qué es nearshoring?', 'Trasladar actividades a un país cercano al mercado', 'Trabajar en la playa', 'Cerrar una empresa', 'Comprar por internet', 'El offshoring las lleva a un país lejano.'],
      ['4 capacitaciones de 18 000 y 2 contrataciones de 30 000. ¿Inversión?', '132 000', '48 000', '108 000', '192 000', '72 000 + 60 000.'],
      ['¿Qué tratado une a México, Estados Unidos y Canadá?', 'T-MEC', 'OIT', 'ISO', 'IMSS', 'Incluye compromisos laborales.'],
      ['Un proveedor ofrece un precio muy bajo. ¿Qué investigas?', 'Sus condiciones de trabajo', 'Su color corporativo', 'Nada', 'Su equipo de futbol', 'La empresa responde también por su cadena de suministro.'],
      ['¿Qué competencias viajan bien?', 'Resolver problemas, comunicarse y aprender', 'Memorizar un solo sistema', 'Trabajar sin descanso', 'Evitar otros idiomas', 'Sirven en cualquier país.']])]] });
})();
