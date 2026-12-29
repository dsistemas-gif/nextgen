(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Modelado de procesos', tema: 'Diagramas de actividades', titulo: 'Arma el flujo',
  intro: 'Unas tareas esperan y otras pueden avanzar juntas. Arma el flujo y descubre cuántos días ahorras.',
  logro: 'Usas decisiones, bifurcaciones y uniones en un flujo.',
  niveles: [
    ['Paso a paso', 'Flujo limpio', 'Ordena dos procesos.', 'Toca las acciones en orden.', ordenar([
      ['Recuperar un carrito abandonado', 'El cliente se va', 'Se mide el resultado', 'Hay que esperar y comprobar antes de escribir.', [['Detectar que no hubo pago', 'Es el evento que inicia.'], ['Esperar 24 horas', 'Quizá la persona regrese sola.'], ['Comprobar si ya compró', 'Es una decisión.'], ['Verificar que aceptó recibir correos', 'Sin permiso no se envía.'], ['Enviar el recordatorio', 'La acción principal.'], ['Registrar si volvió', 'Permite medir.']]],
      ['Publicar una campaña', 'Una idea', 'La campaña está activa', 'La unión va antes de publicar.', [['Definir el objetivo', 'Sin objetivo no se puede aprobar.'], ['Aprobar la campaña', 'Aquí hay un rombo.'], ['Abrir el trabajo en paralelo', 'Barra de bifurcación.'], ['Diseñar el anuncio y redactar el correo', 'Avanzan a la vez.'], ['Esperar a que ambos terminen', 'Barra de unión.'], ['Publicar', 'Último paso.']]]])],
    ['Días contados', 'Reloj a favor', 'Resuelve tres flujos.', 'Elige el símbolo para cada punto. La duración se calcula sola.', (() => {
      const caso = (t, nota, a, b, na, nb, tipo, e) => ({ t, nota, e, sol: { s: tipo, u: tipo === 'dec' ? 'no' : 'si' }, g: [['s', 'Al llegar al punto de división uso…', [['dec', 'Rombo', 'Se sigue un solo camino'], ['bif', 'Barra', 'Se siguen los dos caminos'], ['fila', 'Nada: una tras otra', 'Se hacen en fila']]], ['u', 'Antes de continuar…', [['si', 'Espero a que terminen los dos'], ['no', 'Continúo con el que llegue']]]], ver: s => {
        const d = s.s === 'fila' ? a + b : s.s === 'bif' ? (s.u === 'si' ? Math.max(a, b) : Math.min(a, b)) : null, atora = s.s === 'dec' && s.u === 'si', falta = s.s === 'bif' && s.u === 'no';
        return { html: barra(na, a, a + b, a + ' días') + barra(nb, b, a + b, b + ' días'), filas: [['Duración del tramo', atora ? 'Nunca termina' : d === null ? `${a} o ${b} días` : d + ' días'], ['Elección del símbolo', s.s === tipo ? 'Correcta' : 'Revisar', s.s === tipo, s.s === 'fila' ? 'En fila todo se hace, pero se pierde tiempo o se hace trabajo de más.' : tipo === 'dec' ? 'Aquí solo debe seguirse un camino.' : 'Aquí se necesitan los dos trabajos.'], ['Cierre del tramo', atora ? 'Se atora' : falta ? 'Falta un trabajo' : 'Correcto', !atora && !falta, atora ? 'Esperas un camino que nunca se recorrió.' : 'Continúas sin que el otro trabajo haya terminado.']] }; } });
      return simular([
        caso('Preparar la campaña', 'Se necesitan el anuncio y el correo. Los hacen personas distintas.', 2, 1, 'Diseñar el anuncio', 'Redactar el correo', 'bif', 'Dura 2 días en lugar de 3. La unión espera al más lento.'),
        caso('Entregar un pedido', 'El cliente elige envío a domicilio o recoger en la sucursal.', 3, 1, 'Enviar a domicilio', 'Recoger en sucursal', 'dec', 'Es una elección: se sigue un solo camino y no hay nada que esperar.'),
        caso('Confirmar una compra de libros', 'Antes de avisar al cliente se debe cobrar y también revisar existencias.', 1, 2, 'Cobrar', 'Revisar existencias', 'bif', 'El aviso sale cuando ambos terminaron. Sin la unión, se avisa de libros que no hay.')]); })()],
    ['Reto final', 'Flujo dominado', 'Seis preguntas del subtema.', 'Rombo y barra no son lo mismo.', cuestionario([
      ['¿Qué significa un rombo?', 'Se elige un solo camino', 'Se siguen todos los caminos', 'Termina el proceso', 'Se guarda un dato', 'La condición se escribe entre corchetes.'],
      ['Tres tareas en paralelo duran 2, 5 y 4 horas. ¿Cuándo sigue el flujo?', 'A las 5 horas', 'A las 2 horas', 'A las 11 horas', 'A las 4 horas', 'La unión espera a la más lenta.'],
      ['¿Qué muestran los carriles?', 'Quién es responsable de cada acción', 'La velocidad', 'El costo', 'El tipo de dato', 'Cada franja es un responsable.'],
      ['¿Por qué revisar las flechas que cruzan carriles?', 'Ahí hay entregas donde se pierden mensajes', 'Porque son más largas', 'Porque están prohibidas', 'Porque son decisiones', 'Son buenos lugares para mejorar.'],
      ['Las dos salidas de un rombo dicen [total mayor que 500] y [total menor que 500]. ¿Qué falta?', 'El caso de exactamente 500', 'Un actor', 'Un almacén', 'Nada', 'Las guardas deben cubrir todos los casos.'],
      ['¿Qué diagrama usas para ver datos y almacenes?', 'DFD', 'Actividades', 'Casos de uso', 'Ninguno', 'Cada diagrama responde una pregunta distinta.']])]] });
})();
