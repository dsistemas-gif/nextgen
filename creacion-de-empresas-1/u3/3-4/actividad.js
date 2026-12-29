(() => {
const { decidir, actividad, cuestionario, ordenar } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Ideas de negocio', tema: 'Maduración de la idea', titulo: 'Pulir la idea',
  intro: 'Una idea madura cuando aceptas la evidencia. Ordena el camino y decide si seguir, pivotar o parar.',
  logro: 'Sabes entrevistar por hechos y decidir con lo aprendido.',
  niveles: [
  ['De verde a maduro', 'Paciencia', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
    ['Madurar una idea', 'Tienes una idea que te entusiasma', 'Tienes un proyecto con evidencia', 'No se puede comprobar lo que no se ha escrito.', [['Escribir los supuestos', 'Son creencias sin comprobar.'], ['Ordenarlos por riesgo', 'El más peligroso va primero.'], ['Entrevistar a posibles clientes', 'Se pregunta por hechos.'], ['Comparar respuestas con los supuestos', 'Aquí aparecen sorpresas.'], ['Decidir: seguir, pivotar o parar', 'La evidencia manda.']]],
    ['Una buena entrevista', 'Encuentras a un posible cliente', 'Agradeces y anotas lo aprendido', 'Tu solución se menciona al final, si acaso.', [['Explicar que quieres aprender, no vender', 'La persona se relaja.'], ['Preguntar cuándo le pasó la última vez', 'Pides un hecho.'], ['Preguntar cómo lo resolvió', 'Descubres la alternativa.'], ['Preguntar cuánto le costó', 'Mides la importancia.'], ['Pedir otro contacto', 'La siguiente entrevista será más fácil.']]]])],
  ['¿Seguir, pivotar o parar?', 'Decisión madura', 'Decide en tres casos.', 'Lee la evidencia antes de elegir.', decidir([
    ['Nopalia y los gimnasios', 'De doce entrevistas, dos personas compran botanas en el gimnasio y siete las comen en la oficina.', [['¿Qué decide?', [['Seguir en gimnasios', 'Insiste donde casi nadie compra.'], ['Pivotar', 'Cambia algo importante y conserva lo aprendido.'], ['Parar', 'Abandona un producto que sí gusta.']], 1], ['¿Qué cambia?', [['El cliente', 'Conserva el producto y va a las oficinas.'], ['El producto', 'La evidencia no critica las tostadas.']], 0]], 'Se cambia de cliente y se conserva el producto.'],
    ['Guitarra en línea', 'De 25 personas, 21 dijeron que tomarían el curso. Pagaron dos.', [['¿Qué falló?', [['Se preguntó por la intención', 'Decir que sí no cuesta nada.'], ['Había pocas personas', 'El problema no fue la cantidad.']], 0], ['¿Qué sigue?', [['Preguntar por gastos y clases anteriores', 'Conoce la conducta real.'], ['Repetir la misma encuesta', 'Obtendrá los mismos elogios.']], 0]], 'La conducta pasada predice mejor que la intención.'],
    ['Renta de smokings para mascotas', 'Veinte entrevistas en tres zonas. Nadie ha gastado en algo así ni lo ha buscado.', [['¿Qué decide?', [['Seguir', 'No hay ninguna señal a favor.'], ['Parar', 'Libera tiempo para otra idea.']], 1], ['¿Qué conserva?', [['El registro de por qué se descartó', 'Evita repetir la discusión.'], ['Nada', 'El aprendizaje se pierde.']], 0]], 'Parar a tiempo también es un buen resultado.']])],
  ['Reto final', 'Idea madura', 'Seis preguntas del subtema.', 'Prefiere los hechos.', cuestionario([
    ['¿Qué pregunta ayuda más?', '¿Cuánto gastaste en eso el mes pasado?', '¿Te gusta mi idea?', '¿Lo comprarías?', '¿Verdad que es útil?', 'Pide un hecho comprobable.'],
    ['¿Qué es pivotar?', 'Cambiar una parte clave con lo aprendido', 'Cerrar', 'Girar el local', 'Bajar precios', 'No es empezar de cero.'],
    ['¿Qué es el sesgo de confirmación?', 'Notar solo lo que apoya tu creencia', 'Confirmar una cita', 'Un tipo de encuesta', 'Un descuento', 'Por eso conviene buscar evidencia contraria.'],
    ['¿Por qué no bastan los elogios de amistades?', 'Quieren apoyarte y no arriesgan nada', 'No saben hablar', 'Son pocos', 'Cobran por opinar', 'El cariño inclina la respuesta.'],
    ['¿Qué supuesto se comprueba primero?', 'El más riesgoso', 'El más fácil', 'El más divertido', 'Cualquiera', 'Si es falso, lo demás ya no importa.'],
    ['En un embudo de ideas, descartar 17 de 20 es:', 'Normal y útil', 'Un fracaso', 'Un error de cálculo', 'Ilegal', 'Libera tiempo para las mejores.']])]] });
})();
