(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Fundamentos del análisis', tema: 'Ciclo de vida del desarrollo', titulo: 'Ruta del sistema',
  intro: 'Pon en orden la vida de un sistema y descubre cuánto cuesta encontrar tarde un error.',
  logro: 'Ordenas las etapas del ciclo de vida y sabes cuándo revisar.',
  niveles: [
    ['En orden', 'Buen recorrido', 'Ordena dos secuencias.', 'Toca los pasos en el orden en que deben ocurrir.', ordenar([
      ['Las etapas del ciclo de vida', 'Una idea', 'El sistema se renueva', 'Primero se decide si conviene. Construir va después de diseñar.', [['Planeación: decidir si conviene', 'Aquí nace la viabilidad.'], ['Análisis: entender qué debe hacer', 'Deja los requisitos.'], ['Diseño: decidir cómo lo hará', 'Deja diagramas y pantallas.'], ['Desarrollo: construirlo', 'Deja código y base de datos.'], ['Pruebas: buscar cómo falla', 'Deja un reporte.'], ['Operación y mantenimiento', 'Suele ser la etapa más larga.']]],
      ['El trabajo de Itzel en Café Lumbre', 'Renata pide ayuda', 'Omar usa el tablero', 'Observar va antes que dibujar.', [['Calcular si el proyecto se paga', 'Es parte de la planeación.'], ['Observar cómo arma Omar su informe', 'Es análisis.'], ['Dibujar la pantalla de ventas por campaña', 'Es diseño.'], ['Programar el cálculo de ventas', 'Es desarrollo.'], ['Comparar el resultado con la caja', 'Es una prueba.'], ['Capacitar a Omar', 'Es implementación.']]]])],
    ['El precio de esperar', 'Revisión oportuna', 'Decide cuándo revisar en tres casos.', 'Las horas son ilustrativas. Busca el momento más temprano en que el error ya se puede ver.', (() => {
      const et = [['an', 'Al terminar el análisis', 'Se leen los requisitos'], ['di', 'Al terminar el diseño', 'Se revisan pantallas y diagramas'], ['pr', 'En las pruebas', 'Se usa el sistema'], ['op', 'En operación', 'Lo reportan los clientes']], h = { an: 1, di: 5, pr: 20, op: 100 }, k = ['an', 'di', 'pr', 'op'];
      const caso = (t, nota, desde, e) => ({ t, nota, e, sol: { r: desde }, g: [['r', '¿Cuándo lo detectas?', et]], ver: s => {
        const ve = k.indexOf(s.r) >= k.indexOf(desde), ok = s.r === desde;
        return { html: k.map(x => barra(et.find(y => y[0] === x)[1], h[x], 100, h[x] + ' h', x === s.r && !ok)).join(''), filas: [['¿Ya se puede ver el error?', ve ? 'Sí' : 'Todavía no', ve, 'En ese momento el error aún no existe o no se nota.'], ['Costo de corregir', ve ? h[s.r] + ' horas' : 'Sin dato', ok, 'Se podía detectar antes y por menos horas.']] }; } });
      return simular([
        caso('Nadie definió si las devoluciones restan de la venta', 'Es una regla del negocio que falta por escrito.', 'an', 'Basta leer los requisitos con quien conoce la operación.'),
        caso('El botón de pago quedó fuera de la pantalla en el teléfono', 'El requisito era correcto: la compra debe poder hacerse en el teléfono.', 'di', 'Se ve en el prototipo, antes de programar.'),
        caso('El tablero tarda 40 segundos con 50 personas conectadas', 'El requisito y las pantallas están bien. Solo se nota al usar el sistema con carga.', 'pr', 'Una prueba de carga lo revela antes que los clientes.')]); })()],
    ['Reto final', 'Ciclo completo', 'Seis preguntas del subtema.', 'Piensa en qué producto deja cada etapa.', cuestionario([
      ['¿Qué producto deja el análisis?', 'Requisitos', 'Código', 'Capacitación', 'Un servidor', 'Dice qué debe hacer el sistema.'],
      ['Una red social cambia su forma de conexión. ¿Qué mantenimiento se necesita?', 'Adaptativo', 'Correctivo', 'Perfectivo', 'Ninguno', 'Cambió el entorno, no hubo un error propio.'],
      ['¿Para qué sirve un hito?', 'Para decidir si se continúa', 'Para celebrar', 'Para programar más rápido', 'Para borrar datos', 'Es un punto de control.'],
      ['¿Qué pasa después de entregar el sistema?', 'Empieza el mantenimiento', 'Termina el ciclo', 'Se borran los diagramas', 'Se cancelan las pruebas', 'Suele ser la etapa más larga.'],
      ['¿Qué define el alcance?', 'Lo que se incluye y lo que no', 'La velocidad de internet', 'El número de usuarios', 'El color de la marca', 'Evita que el proyecto crezca sin control.'],
      ['Agregar un reporte que nadie había pedido antes es mantenimiento…', 'Perfectivo', 'Correctivo', 'Adaptativo', 'Preventivo', 'Mejora algo que ya funciona.']])]] });
})();
