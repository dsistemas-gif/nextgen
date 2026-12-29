(() => {
const { actividad, decidir, cuestionario, ordenar } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción', tema: 'Relación entre funciones', titulo: 'Efecto en cadena',
  intro: 'Mueves una pieza y se mueven cinco. Sigue los efectos y arregla políticas que se contradicen.',
  logro: 'Anticipas cómo una decisión de RH afecta a las demás funciones.',
  niveles: [
    ['Fichas de dominó', 'Visión de sistema', 'Ordena dos cadenas de efectos.', 'Elige la consecuencia que sigue.', ordenar([
      ['Nube Norte baja los sueldos de entrada', 'Se anuncia el nuevo sueldo', 'El ahorro desaparece', 'Primero cambia quién se interesa en la vacante.', [['Llegan candidatos con menos experiencia', 'Cambia el reclutamiento.'], ['Se necesita más capacitación', 'Cambia el desarrollo.'], ['Aumentan los errores mientras aprenden', 'Baja el desempeño.'], ['Se pagan horas extra para corregir', 'Sube el costo.']]],
      ['Un puesto bien descrito', 'Se analiza el puesto', 'El puesto se revisa y mejora', 'El análisis alimenta a las demás funciones.', [['Se escribe la descripción', 'Es el primer producto.'], ['Se elige a la persona adecuada', 'Se usa la especificación.'], ['Se capacita en lo que le falta', 'Se compara con lo que pide el puesto.'], ['Se evalúa su desempeño', 'Aquí se cierra el ciclo.']]]])],
    ['Planes que chocan', 'Coherencia interna', 'Corrige tres planes.', 'Encuentra la contradicción y elige el cambio.', decidir([
      ['Call center: rapidez contra solución', 'Se premia la llamada más corta y se piden clientes contentos.', [['¿Dónde está el choque?', [['Entre el incentivo y el servicio', '', 'El bono paga por colgar', 1], ['En el uniforme', '', 'No influye', 0]]], ['Cambio', [['Premiar problemas resueltos sin segunda llamada', '', 'Bajan las quejas', 1], ['Más cursos de amabilidad', '', 'El bono sigue ganando', 0]]]], 'La capacitación no vence a un incentivo contrario.'],
      ['Equipo que compite entre sí', 'Se pide colaborar y el bono es individual.', [['¿Qué hará la gente?', [['Guardarse la información', '', 'Compartir le resta bono', 1], ['Compartir más', '', 'No es lo que se premia', 0]]], ['Cambio', [['Agregar una meta común al bono', '', 'Ayudar también paga', 1], ['Un cartel sobre compañerismo', '', 'Nadie cambia por un cartel', 0]]]], 'Lo que se paga pesa más que lo que se dice.'],
      ['Jornadas largas y cero accidentes', 'La planta trabaja 12 horas diarias y pide cuidado.', [['Función afectada', [['Seguridad y salud', '', 'El cansancio aumenta los errores', 1], ['Ninguna', '', 'Los accidentes ya subieron', 0]]], ['Cambio', [['Planear personal suficiente y respetar la jornada', '', 'Menos fatiga y menos riesgo', 1], ['Pedir más atención', '', 'La fatiga no obedece', 0]]]], 'La planeación de personal también es seguridad.']])],
    ['Reto final', 'Pensamiento sistémico', 'Cinco preguntas del subtema.', 'Busca el efecto completo.', cuestionario([
      ['Ahorro de 120 000 y costo de rotación de 140 000. ¿Resultado?', 'Pérdida de 20 000', 'Ganancia de 20 000', 'Ganancia de 260 000', 'Cero', '120 000 − 140 000 = −20 000.'],
      ['¿Qué proceso alimenta a todas las funciones?', 'El análisis de puestos', 'La nómina', 'La fiesta anual', 'La entrevista de salida', 'Dice a quién buscar, qué enseñar, cuánto pagar y qué prevenir.'],
      ['¿Qué es coherencia externa?', 'Que las prácticas apoyen la estrategia', 'Que todos vistan igual', 'Que se copie a otra empresa', 'Que haya un proveedor', 'La interna es que se refuercen entre sí.'],
      ['Mejoras la selección. ¿Qué puede bajar?', 'El gasto en capacitación básica', 'La calidad', 'La seguridad', 'La productividad', 'Llega gente con más habilidades.'],
      ['¿Para qué sirve la retroalimentación?', 'Para corregir con base en resultados', 'Para castigar', 'Para archivar', 'Para evitar cambios', 'El resultado regresa como información.']])]] });
})();
