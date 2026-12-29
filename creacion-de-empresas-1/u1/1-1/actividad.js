(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Sensibilización y motivación', tema: 'Acerca de los emprendedores', titulo: '¿Mito o realidad?',
  intro: 'Hay muchas creencias sobre quienes emprenden. Averigua cuáles se sostienen y reconoce los distintos caminos para emprender.',
  logro: 'Sabes que emprender se define por acciones y distingues sus tipos.',
  niveles: [
  ['Mitos y hechos', 'Ojo crítico', 'Juzga ocho afirmaciones.', '¿Es un mito o un hecho?', clasificar(['Hecho|Se sostiene', 'Mito|No se sostiene'], [
    ['Se necesita mucho dinero para empezar', 1, 'Una prueba pequeña puede costar unos cientos de pesos.'], ['Las conductas emprendedoras se practican', 0, 'Iniciativa y perseverancia se entrenan.'], ['Quien emprende nace con un gen especial', 1, 'No se ha encontrado un perfil único.'], ['Se puede emprender dentro de una empresa', 0, 'Se llama intraemprendimiento.'],
    ['Emprender es apostar', 1, 'Se limita la pérdida antes de invertir.'], ['Un negocio social también es emprendimiento', 0, 'Busca resolver un problema de la comunidad.'], ['Solo la gente joven emprende', 1, 'La edad no define a quien emprende.'], ['Observar problemas ayuda a encontrar oportunidades', 0, 'Toda oportunidad parte de una necesidad.']])],
  ['Cuatro caminos', 'Buen guía', 'Clasifica ocho historias.', 'Elige el tipo de emprendimiento.', clasificar(['Por necesidad|Ingreso inmediato', 'Por oportunidad|Mercado detectado', 'Social|Mejorar la comunidad', 'Interno|Dentro de una empresa'], [
    ['Perdió su empleo y vende desayunos para pagar la renta', 0, 'Busca ingreso inmediato.'], ['Notó que nadie da mantenimiento a bicicletas eléctricas y abrió un taller', 1, 'Detectó un mercado sin atender.'], ['Una enfermera propone y dirige un nuevo servicio en su hospital', 3, 'Innova desde su puesto.'], ['Un huerto da empleo a personas con discapacidad', 2, 'Su fin principal es social.'],
    ['Vende dulces mientras encuentra trabajo', 0, 'Responde a una urgencia.'], ['Crea tutorías para una certificación muy pedida', 1, 'Aprovecha una demanda.'], ['Un empleado crea la tienda en línea de la cadena donde trabaja', 3, 'Usa recursos de la organización.'], ['Una cooperativa lleva agua limpia a una colonia', 2, 'Resuelve un problema común.']])],
  ['Reto final', 'Mirada emprendedora', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
    ['¿Qué es emprender?', 'Descubrir, evaluar y aprovechar oportunidades', 'Abrir cualquier local', 'Tener un título', 'Ganar siempre', 'La definición se centra en la oportunidad.'],
    ['¿Qué es un riesgo calculado?', 'Uno cuyo costo máximo se conoce y se acepta', 'Uno que nunca ocurre', 'Una apuesta grande', 'Una deuda sin plazo', 'Se decide de antemano cuánto se puede perder.'],
    ['Marina redujo la producción del viernes. ¿Qué hizo?', 'Usó información para decidir', 'Cambió de giro', 'Pidió un crédito', 'Copió a otro negocio', 'Preguntó por qué sobraban lonches y actuó.'],
    ['¿Qué convierte una queja en oportunidad?', 'Que alguien pagaría por resolverla', 'Que sea muy fuerte', 'Que salga en redes', 'Que la diga un experto', 'Sin alguien dispuesto a pagar no hay negocio.'],
    ['¿Cuál es una conducta emprendedora?', 'Probar en pequeño y corregir', 'Esperar el momento perfecto', 'Ocultar los errores', 'Copiar sin entender', 'Probar y aprender reduce el riesgo.'],
    ['Un emprendimiento por necesidad, ¿puede volverse de oportunidad?', 'Sí, si detecta un mercado mayor', 'No, nunca', 'Solo con un préstamo', 'Solo en otra ciudad', 'El tipo puede cambiar con el tiempo.']])]] });
})();
