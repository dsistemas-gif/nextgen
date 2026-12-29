(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '10.4', unidad: 'Unidad X. Plan de negocio', tema: 'Evaluación y seguimiento del plan', titulo: 'Defiende tu plan',
  intro: 'Llegó el momento de defender el plan. Evalúa con rúbrica, ordena tu presentación y responde a inversionistas.',
  logro: 'Presentas con orden y contestas preguntas difíciles con datos.',
  niveles: [
  ['La rúbrica', 'Jurado justo', 'Clasifica nueve observaciones del jurado.', '¿Qué criterio falla en cada plan?', clasificar(['Claridad|Se entiende', 'Coherencia|Las partes encajan', 'Sustento|Hay evidencia', 'Realismo|Se puede lograr'], [
    ['Tras diez minutos nadie sabe qué vende', 0, 'El mensaje principal no se entiende.'], ['Promete precio bajo y materiales de lujo', 1, 'Dos secciones se contradicen.'], ['Dice que hay mucha demanda, sin datos', 2, 'Falta una encuesta o una venta.'], ['Abrirá 40 sucursales el primer mes', 3, 'No hay recursos para lograrlo.'], ['Usa siglas que nadie explicó', 0, 'El lector se pierde.'], ['El organigrama tiene cinco puestos y las finanzas pagan dos', 1, 'Los números no reflejan la operación.'], ['Copia una cifra sin decir la fuente', 2, 'No se puede comprobar.'], ['Una persona hará producción, ventas y entregas de 5 000 piezas', 3, 'Rebasa cualquier jornada.'], ['La inversión no tiene cotizaciones', 2, 'Cada monto necesita respaldo.']])],
  ['Diez minutos', 'Presentación con ritmo', 'Ordena una presentación y una respuesta difícil.', 'Elige lo que sigue para que la historia avance.', ordenar([
    ['Presentar el plan', 'Saludas y dices tu nombre', 'El jurado hace preguntas', 'Empieza por el problema y termina con la petición.', [['El problema del cliente', 'Hace que importe.'], ['La solución', 'Responde al problema.'], ['El mercado y quién compra', 'Muestra el tamaño.'], ['La prueba de que funciona', 'Da evidencia.'], ['El equipo', 'Explica quién lo hará.'], ['Los números principales', 'Demuestran que conviene.'], ['La petición concreta', 'Di cuánto y para qué.']]],
    ['Responder: ¿y si una marca grande los copia?', 'Escuchas la pregunta completa', 'Quien preguntó asiente', 'Acepta el riesgo antes de explicar tu plan.', [['Reconocer que puede ocurrir', 'Negarlo resta confianza.'], ['Dar un dato propio', 'Por ejemplo, 42% de los clientes recompra.'], ['Explicar tu respuesta al riesgo', 'Suscripciones y origen local.'], ['Preguntar si resolviste la duda', 'Cierra con respeto.']]]])],
  ['Preguntas de inversionistas', 'Plan defendido', 'Responde seis preguntas difíciles.', 'Imagina que estás frente al jurado. Elige la mejor respuesta.', cuestionario([
    ['¿Cuánto necesitas vender para no perder?', '1 900 bolsas al mes, y hoy vendemos 2 500', 'Mucho', 'Eso lo ve el contador', 'Lo que se pueda', 'Da el equilibrio y tu situación actual.'],
    ['¿Para qué quieres los 60 000 pesos?', 'Para completar los 180 000 de la inversión, con este desglose', 'Para lo que haga falta', 'Para pagar deudas personales', 'Todavía no sé', 'Una petición concreta tiene uso definido.'],
    ['¿Quiénes son tus competidores?', 'Otras botanas, la fruta y no comer nada', 'No tengo', 'Todos son malos', 'No los menciono', 'Conocer los sustitutos muestra dominio.'],
    ['¿Qué dato te falta?', 'No lo tengo. Lo mediré y se lo envío el viernes', 'Ninguno, lo sé todo', 'Invento una cifra', 'Cambio de tema', 'Reconocerlo y cumplir genera confianza.'],
    ['¿Cuándo cambiarías de rumbo?', 'Si al mes 6 no vendemos 1 900 bolsas', 'Nunca', 'Cuando se acabe todo el dinero', 'Cuando me aburra', 'El límite se fija antes de empezar.'],
    ['¿Qué revisas cada trimestre?', 'Los supuestos del mercado', 'El color de la bolsa', 'Nada', 'Solo las quejas', 'Los indicadores se miran cada mes.']])]] });
})();
