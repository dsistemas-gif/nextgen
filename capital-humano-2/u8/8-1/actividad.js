(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '8.1', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'RH global', titulo: 'Primer viaje global',
  intro: 'Nube Norte abre oficinas fuera de México. Una cultura es un promedio y nunca una etiqueta para una persona.',
  logro: 'Clasificas los desafíos globales e interpretas diferencias sin caer en estereotipos.',
  niveles: [
    ['¿Qué desafío es?', 'Pasaporte sellado', 'Clasifica nueve situaciones.', 'Identifica el tipo de desafío.', clasificar(['Legal', 'Cultural', 'Económico', 'Operativo', 'Político y seguridad'], [
      ['El despido exige un aviso previo distinto', 0, 'Cambia la ley.'], ['Contradecir al jefe en público se considera grosero', 1, 'Es una norma de trato.'], ['La moneda pierde 20% de su valor', 2, 'Afecta sueldos y costos.'], ['Entre las dos oficinas hay ocho horas de diferencia', 3, 'Complica la coordinación.'],
      ['Cambian las reglas de visado', 4, 'Es una decisión de gobierno.'], ['El equipo no comparte un idioma', 3, 'Se requiere acordar uno.'], ['La renta cuesta el triple', 2, 'Es costo de vida.'], ['La jornada máxima es diferente', 0, 'Se revisa con un especialista local.'], ['El silencio puede significar duda', 1, 'Se interpreta y se pregunta.']])],
    ['Tres oficinas', 'Mirada abierta', 'Interpreta sin etiquetar.', 'Busca la opción que comprueba antes de concluir.', decidir([
      ['La junta silenciosa', 'En la oficina de un país asiático pides críticas y nadie habla.', [['Interpretación', [['Tal vez disentir en público incomoda. Lo averiguo', '', 'Es una hipótesis', 1], ['No tienen ideas', '', 'Es un prejuicio', 0]]], ['Ajuste', [['Pedir comentarios por escrito antes de la junta', '', 'Llegan 11 observaciones', 1], ['Obligar a cada uno a criticar', '', 'Aumenta la incomodidad', 0]]]], 'Cambió la forma de preguntar y aparecieron las ideas.'],
      ['La crítica directa', 'Un colega europeo escribe: esto no funciona, hay que rehacerlo.', [['Interpretación', [['Puede ser su forma de hablar del trabajo', '', 'Separas el mensaje de la persona', 1], ['Todos los de su país son groseros', '', 'Es un estereotipo', 0]]], ['Respuesta', [['¿Qué parte cambiarías y por qué?', '', 'Obtienes algo útil', 1], ['Copiar a todos los jefes', '', 'Crece el conflicto', 0]]]], 'Preguntar convierte una crítica en información.'],
      ['El café antes del contrato', 'En un país de América del Sur la reunión empieza con media hora de charla personal.', [['Interpretación', [['Están construyendo confianza', '', 'La relación importa para decidir', 1], ['No les interesa el negocio', '', 'Es una conclusión apresurada', 0]]], ['Ajuste', [['Participar y apartar más tiempo', '', 'La negociación fluye', 1], ['Interrumpir con la presentación', '', 'Se enfría el trato', 0]]]], 'Conocer el ritmo del otro ayuda, aunque cada persona es distinta.']])],
    ['Reto final', 'Visión global', 'Cinco preguntas del subtema.', 'Recuerda los tres enfoques.', cuestionario([
      ['La empresa dirige todo desde su país. ¿Qué enfoque usa?', 'Etnocéntrico', 'Policéntrico', 'Geocéntrico', 'Ninguno', 'Lo describió Perlmutter.'],
      ['¿Qué enfoque busca talento sin importar el pasaporte?', 'Geocéntrico', 'Etnocéntrico', 'Policéntrico', 'Local', 'El policéntrico confía en gente del país anfitrión.'],
      ['¿Qué describen las dimensiones de Hofstede?', 'Promedios de países', 'A cada persona', 'La inteligencia', 'Los sueldos', 'No sirven para encasillar a alguien.'],
      ['Una colombiana trabaja en Chile para una empresa mexicana. ¿Qué es?', 'Personal de un tercer país', 'Personal del país de origen', 'Personal del país anfitrión', 'Turista', 'No es del país de la empresa ni del que recibe.'],
      ['¿Qué haces cuando dos culturas están muy separadas en una dimensión?', 'Hablar de la diferencia antes de empezar', 'Evitar el proyecto', 'Imponer la propia', 'Ignorarla', 'Prevenir es más fácil que reparar.']])]] });
})();
