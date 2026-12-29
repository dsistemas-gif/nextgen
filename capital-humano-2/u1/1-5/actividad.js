(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Introducción', tema: 'Factores externos', titulo: 'Radar del entorno',
  intro: 'Llegan noticias de fuera y ninguna depende de ti. Identifica qué significan y prepárate a tiempo.',
  logro: 'Reconoces los factores externos y eliges respuestas proactivas.',
  niveles: [
    ['Noticias del día', 'Antena encendida', 'Clasifica nueve noticias.', '¿Qué factor externo representa cada una?', clasificar(['Legal', 'Mercado laboral', 'Tecnología', 'Economía', 'Sociedad'], [
      ['La semana máxima baja a 46 horas en 2027', 0, 'Lo ordena la Ley Federal del Trabajo.'], ['Hay tres vacantes por cada programador', 1, 'Escasean candidatos.'], ['Un programa resume contratos en segundos', 2, 'Cambia las habilidades necesarias.'], ['La inflación encarece el transporte', 3, 'Afecta el poder de compra.'], ['Más personas piden horarios flexibles', 4, 'Cambian las expectativas.'],
      ['Se publica una nueva norma de equipo de protección', 0, 'Es obligatoria.'], ['Cierra una planta y 300 técnicos buscan empleo', 1, 'Aumenta la oferta de candidatos.'], ['Una recesión reduce los pedidos', 3, 'Obliga a revisar la plantilla.'], ['Robots para surtir almacenes', 2, 'Automatizan tareas.']])],
    ['Sala de decisiones', 'Siempre a tiempo', 'Responde a tres cambios.', 'Elige la respuesta y el momento.', decidir([
      ['La jornada baja cada enero', 'Transportes Sierra Alta opera con 90 choferes. Contratar a uno toma tres meses.', [['¿Cuándo empieza?', [['Meses antes de cada enero', '', 'Los choferes llegan a tiempo', 1], ['En 2030', '', 'Incumplirá desde 2027', 0]]], ['¿Qué prepara?', [['Rutas nuevas y contrataciones graduales', '', 'Cubre las horas sin romper la ley', 1], ['Bajar el sueldo en proporción', '', 'La reforma lo prohíbe', 0], ['Pedir silencio', '', 'Se arriesga a multas y demandas', 0]]]], 'El calendario legal permite planear en lugar de improvisar.'],
      ['Un competidor paga 20% más', 'Se fueron dos ingenieras este mes.', [['Primer paso', [['Preguntar por qué se fueron y comparar sueldos', '', 'Se conoce la causa', 1], ['Igualar todos los sueldos hoy', '', 'Quizá se gasta sin resolver', 0]]], ['Respuesta', [['Ajustar puestos críticos y ofrecer desarrollo', '', 'Atiende dinero y crecimiento', 1], ['Prohibir hablar de sueldos', '', 'Aumenta la desconfianza', 0]]]], 'Primero se confirma la causa y después se invierte.'],
      ['Llega la automatización de la captura', 'Ocho personas capturan facturas a mano.', [['Respuesta', [['Capacitarlas para revisar y analizar', '', 'Conserva su conocimiento', 1], ['Ocultar la noticia', '', 'El rumor será peor', 0], ['Rechazar toda tecnología', '', 'La empresa pierde competitividad', 0]]], ['Momento', [['Antes de instalar el sistema', '', 'Llegan preparadas al cambio', 1], ['Seis meses después', '', 'Habrá errores y miedo', 0]]]], 'La respuesta proactiva reduce el costo humano.']])],
    ['Reto final', 'Anticipación', 'Cinco preguntas del subtema.', 'Piensa en el efecto sobre la gente.', cuestionario([
      ['¿Cuántas personas cubren 920 horas con jornada de 46?', '20', '18', '23', '46', '920 ÷ 46 = 20.'],
      ['¿Qué distingue a un factor externo?', 'La empresa no lo controla', 'Siempre es malo', 'Lo decide RH', 'Solo es económico', 'Se vigila y se responde.'],
      ['¿Cuál es una respuesta reactiva?', 'Contratar cuando ya hay multas', 'Capacitar antes del cambio', 'Revisar la ley cada semestre', 'Hacer un plan', 'Actúa después del problema.'],
      ['¿En qué año llega la semana máxima a 40 horas en México?', '2030', '2026', '2027', '2035', 'Baja dos horas cada año desde 2027.'],
      ['Menos horas de jornada significan...', 'el mismo sueldo', 'menos sueldo', 'sin vacaciones', 'contrato nuevo cada mes', 'La reforma prohíbe reducir el sueldo por este motivo.']])]] });
})();
