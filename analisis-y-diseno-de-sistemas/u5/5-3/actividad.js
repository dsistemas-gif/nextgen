(() => {
const { actividad, clasificar, cuestionario, simular, rejilla } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Desarrollo e implementación', tema: 'Integración de sistemas', titulo: 'Conecta los sistemas',
  intro: 'Pagos, correos y anuncios deben entenderse sin copiar y pegar. Conéctalos y prepárate para los avisos repetidos.',
  logro: 'Eliges la forma de integrar y previenes duplicados.',
  niveles: [
    ['¿Archivo, API o webhook?', 'Buen enlace', 'Clasifica diez necesidades.', 'Pregunta quién sabe primero que algo ocurrió.', clasificar(['Archivo|Mucho, de vez en cuando', 'API|Tú preguntas', 'Webhook|Te avisan'], [
      ['Enterarte en segundos de que un pago fue aprobado', 2, 'El proveedor lo sabe primero.'], ['Consultar el costo de envío de un código postal', 1, 'Lo pides cuando el cliente lo escribe.'], ['Cargar cada noche el gasto de ayer', 0, 'Un traslado grande y programado.'], ['Saber que un paquete fue entregado, sin estar preguntando', 2, 'La paquetería avisa.'], ['Pedir al servicio que envíe una campaña', 1, 'Tu sistema inicia la acción.'],
      ['Entregar al contador las ventas del mes', 0, 'Una vez al mes, todas juntas.'], ['Revisar si un cupón externo es válido al pagar', 1, 'Necesitas la respuesta en ese momento.'], ['Recibir un aviso cuando alguien se da de baja en el servicio de correo', 2, 'Ocurre fuera de tu sistema.'], ['Mover 80 000 contactos a un sistema nuevo', 0, 'Es una carga única y grande.'], ['Mostrar el tipo de cambio actual', 1, 'Se consulta cuando hace falta.']])],
    ['Avisos difíciles', 'A prueba de repetidos', 'Atiende tres avisos.', 'Configura qué revisa tu sistema antes de surtir el pedido 104, de 450 pesos.', (() => {
      const g = [['r', 'Antes de procesar reviso…', [['fir', 'La firma', 'Que lo envió el proveedor'], ['id', 'El id_evento', 'Que no se haya atendido'], ['imp', 'El importe', 'Que coincida con el pedido']], true], ['d', 'Con estos avisos, el pedido se surte', [['0', 'Ninguna vez'], ['1', 'Una vez'], ['2', 'Dos veces']]]];
      const caso = (t, nota, av, real, e) => ({ t, nota, e, g, sol: { r: ['fir', 'id', 'imp'], d: String(real) }, ver: s => {
        const vistos = new Set(); let n = 0; const h = av.map(([id, firma, imp]) => { let m = 'Se surte'; if (s.r.includes('fir') && !firma) m = 'Rechazado: firma falsa'; else if (s.r.includes('id') && vistos.has(id)) m = 'Ya atendido: responde 200'; else if (s.r.includes('imp') && imp !== 450) m = 'Detenido: importe distinto'; if (m === 'Se surte') { n++; vistos.add(id); } return [id, imp + ' pesos', m]; });
        return { html: rejilla(['Evento', 'Importe', 'Tu sistema'], h, (i, f) => f[2] === 'Se surte'), filas: [['Pedidos surtidos', String(n), n === real, n > real ? 'Se surtieron pedidos de más. ¿Qué te faltó revisar?' : ''], ['Protección para otros días', s.r.length + ' de 3', s.r.length === 3, 'Hoy funcionó, pero mañana puede llegar otro tipo de aviso. Activa las tres revisiones.'], ['Tu predicción', s.d, +s.d === real, 'Vuelve a contar los avisos legítimos y distintos.']] }; } });
      return simular([
        caso('La red falló', 'El proveedor no recibió respuesta y repitió el aviso.', [['evt_8841', true, 450], ['evt_8841', true, 450]], 1, 'La operación es idempotente: dos avisos, un solo pedido.'),
        caso('Un impostor', 'Alguien descubrió la dirección y envió un aviso inventado.', [['evt_0001', false, 450]], 0, 'Sin comprobar la firma habrías regalado el pedido.'),
        caso('Importe extraño', 'Llega un pago legítimo de un peso y después el correcto.', [['evt_9002', true, 1], ['evt_9003', true, 450]], 1, 'El importe se compara con el total que guarda tu base.')]); })()],
    ['Reto final', 'Todo conectado', 'Seis preguntas del subtema.', 'Las redes fallan. Diseña para eso.', cuestionario([
      ['¿Qué define un contrato de integración?', 'Campos, formatos y respuestas', 'El sueldo del equipo', 'El color del sitio', 'La marca del servidor', 'Permite que dos equipos avancen a la vez.'],
      ['¿Qué es la idempotencia?', 'Repetir la operación da el mismo resultado', 'Hacer todo dos veces', 'Cifrar los datos', 'No responder', 'Protege contra avisos repetidos.'],
      ['Un proveedor renombra un campo y tu sistema no se queja. ¿Qué riesgo hay?', 'Una falla silenciosa', 'Ninguno', 'Más ventas', 'Menos correos', 'Es más peligrosa que un error visible.'],
      ['Se cae el servicio de correo. ¿Se debe detener la venta?', 'No, se guarda el envío para después', 'Sí, siempre', 'Sí, y se borra el pedido', 'Solo de noche', 'Lo secundario no debe frenar lo esencial.'],
      ['¿Dónde conviene concentrar la conexión con un proveedor?', 'En un solo módulo', 'En todas las pantallas', 'En la base', 'En el diseño', 'Si cambia, se corrige en un lugar.'],
      ['¿Qué respondes a un aviso que ya atendiste?', '200, para que deje de repetirlo', '500', 'Nada', 'Otro pedido', 'El proveedor repite hasta recibir respuesta.']])]] });
})();
