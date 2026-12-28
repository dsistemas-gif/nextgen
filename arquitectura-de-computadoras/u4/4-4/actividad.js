(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '4.4', unidad: 'Unidad IV. Sistemas de entrada y salida', tema: 'Buses de E/S', titulo: 'Turno en el bus',
  intro: 'En una avenida de un carril todos esperan su turno. En una autopista cada quien tiene el suyo. Dirige el tránsito de datos.',
  logro: 'Ordenas una transferencia y calculas el ancho de banda de un enlace.',
  niveles: [
    ['Pide tu turno', 'Agente de tránsito', 'Ordena dos transferencias.', 'Elige el paso que sigue.', ordenar([
      ['Lectura en un bus compartido', 'La tarjeta de red necesita un dato', 'El bus está disponible para otros', 'Nadie habla sin permiso y al final se devuelve el turno.', [['El maestro solicita el bus', 'Quiere iniciar una operación.'], ['El árbitro concede el turno', 'Solo uno puede usarlo.'], ['El maestro envía la dirección', 'Indica con quién quiere hablar.'], ['El esclavo entrega los datos', 'Responde a la solicitud.'], ['El maestro libera el bus', 'Los demás pueden pedirlo.']]],
      ['Lectura asíncrona', 'El controlador necesita un dato', 'La línea queda en reposo', 'Cada acción se confirma antes de la siguiente.', [['El controlador coloca la dirección', 'La prepara antes de avisar.'], ['El controlador activa la solicitud', 'Avisa que la dirección está lista.'], ['El dispositivo coloca el dato', 'Se toma el tiempo que necesite.'], ['El dispositivo activa la respuesta', 'Avisa que el dato está listo.'], ['El controlador lee el dato y retira la solicitud', 'La operación termina.']]]])],
    ['Diseña el enlace', 'Ingeniero de carriles', 'Configura tres enlaces PCIe.', 'Velocidad = GB/s por línea × líneas. Cada generación duplica a la anterior.', (() => {
      const G = { 3: .985, 4: 1.97, 5: 3.94 };
      const caso = (t, nota, gb, maxG, maxL, sol, e) => ({ t, nota, e, sol, g: [['v', 'Generación', Object.entries(G).map(([k, x]) => [k, 'PCIe ' + k + '.0', x + ' GB/s por línea'])], ['l', 'Líneas', [['1', 'x1', ''], ['4', 'x4', ''], ['16', 'x16', '']]]], ver: ({ v, l }) => { const b = G[v] * +l; return { html: barra('Velocidad', b, 64, b.toFixed(1) + ' GB/s', b < gb), filas: [['Meta: ' + gb + ' GB/s', b >= gb ? 'Cumplida' : 'Falta', b >= gb, 'El enlace es más lento que el dispositivo.'], ['Generación', 'PCIe ' + v + '.0', +v <= maxG, 'El equipo solo admite hasta PCIe ' + maxG + '.0.'], ['Líneas usadas', l, +l <= maxL, 'Solo hay ' + maxL + (maxL === 1 ? ' línea libre.' : ' líneas libres.')]] }; } });
      return simular([
        caso('SSD de 7 GB/s', 'El equipo admite hasta PCIe 4.0 y quedan 4 líneas.', 7, 4, 4, { v: '4', l: '4' }, '1.97 × 4 = 7.9 GB/s.'),
        caso('Tarjeta gráfica que pide 60 GB/s', 'El equipo admite hasta PCIe 5.0 y hay 16 líneas.', 60, 5, 16, { v: '5', l: '16' }, '3.94 × 16 = 63 GB/s.'),
        caso('Tarjeta de red de 10 Gb/s', 'Son 1.25 GB/s. El equipo admite hasta PCIe 4.0 y queda 1 línea.', 1.25, 4, 1, { v: '4', l: '1' }, 'Una línea PCIe 4.0 da 1.97 GB/s. Con PCIe 3.0 faltaría velocidad.')]); })()],
    ['Reto final', 'Vía rápida', 'Seis preguntas del subtema.', 'Convierte bits a bytes antes de multiplicar.', cuestionario([
      ['Un bus de 64 bits hace 100 millones de transferencias por segundo. ¿Qué ancho de banda tiene?', '800 MB/s', '6 400 MB/s', '64 MB/s', '100 MB/s', '8 bytes × 100 millones.'],
      ['¿Por qué un enlace en serie puede superar a uno paralelo?', 'Evita el desfase entre muchos hilos', 'Tiene más hilos', 'Es más antiguo', 'No usa electricidad', 'Con pocos hilos se puede subir mucho la velocidad.'],
      ['¿Qué bus usan los controladores de un automóvil?', 'CAN', 'SATA', 'HDMI', 'NVMe', 'Atiende primero el mensaje con mayor prioridad.'],
      ['¿Qué hace un conmutador PCIe?', 'Dirige datos entre varios enlaces', 'Apaga el equipo', 'Guarda archivos', 'Mide la temperatura', 'Permite conectar varios dispositivos.'],
      ['Cuatro micrófonos y dos cámaras fallan en un concentrador. ¿Cuál es la causa probable?', 'Todos comparten el mismo enlace', 'El micrófono es azul', 'Falta un ratón', 'La sala es pequeña', 'Conviene mover las cámaras a otro controlador.'],
      ['¿Qué distingue a un bus síncrono?', 'Todos siguen un reloj común', 'No tiene dirección', 'Solo usa un hilo', 'No necesita árbitro nunca', 'El asíncrono usa señales de solicitud y respuesta.']])]] });
})();
