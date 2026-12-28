(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Sistemas de entrada y salida', tema: 'Dispositivos de E/S', titulo: 'De la tecla a la pantalla',
  intro: 'Presionas una tecla y aparece una letra. En ese parpadeo trabajan varios dispositivos y programas. Síguelos.',
  logro: 'Explicas el recorrido de los datos y calculas cuánto ocupa una imagen.',
  niveles: [
    ['¿Entra o sale?', 'Buen conector', 'Clasifica nueve dispositivos.', 'Piensa hacia dónde viajan los datos vistos desde la computadora.', clasificar(['Entrada|Del mundo a la computadora', 'Salida|De la computadora al mundo', 'Los dos|Envía y recibe'], [
      ['Teclado', 0, 'Envía el código de la tecla.'], ['Impresora térmica de recibos', 1, 'Convierte datos en papel impreso.'], ['Pantalla táctil', 2, 'Muestra la imagen y detecta el dedo.'], ['Cámara web', 0, 'Convierte luz en datos.'], ['Proyector', 1, 'Muestra una imagen.'],
      ['Audífonos con micrófono', 2, 'El sonido sale y la voz entra.'], ['Lector de código de barras', 0, 'Lee barras y envía números.'], ['Impresora 3D', 1, 'Deposita material según los datos.'], ['Impresora multifuncional', 2, 'Imprime y también escanea.']])],
    ['El viaje de una tecla', 'Mensajero veloz', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['De la tecla a la letra', 'Presionas la tecla A', 'Ves la letra', 'El teclado envía una posición. La letra se decide después.', [['El microcontrolador del teclado detecta el contacto', 'Revisa la cuadrícula de interruptores.'], ['Envía el código de posición', 'Todavía no es una letra.'], ['El sistema operativo decide qué letra es', 'Depende del idioma configurado.'], ['La aplicación agrega la letra al documento', 'Recibe el aviso del sistema.'], ['La tarjeta gráfica dibuja el cuadro', 'Lo guarda en el búfer de cuadro.'], ['El monitor renueva la imagen', 'Los pixeles cambian de color.']]],
      ['Una impresora láser', 'Llega la página', 'Sale la hoja', 'Primero se dibuja, después se pega el polvo y al final se funde.', [['La luz dibuja la página sobre el tambor', 'Cambia su carga eléctrica.'], ['El tambor atrae el tóner', 'El polvo se pega en el dibujo.'], ['El tóner pasa al papel', 'La imagen queda sobre la hoja.'], ['El calor funde el tóner', 'Por eso la hoja sale caliente.']]]])],
    ['Reto final', 'Pixel perfecto', 'Seis preguntas del subtema.', 'Ten a la mano una calculadora.', cuestionario([
      ['Un cuadro de 1 000 × 1 000 pixeles usa 3 bytes por pixel. ¿Cuánto ocupa?', '3 MB', '1 MB', '3 KB', '30 MB', '1 000 000 × 3 = 3 000 000 bytes.'],
      ['Un cuadro ocupa 6.2 MB y se envían 60 por segundo. ¿Cuántos MB por segundo son?', '372', '66', '10', '620', '6.2 × 60 = 372.'],
      ['Cambias el idioma del teclado y las letras salen en otro lugar. ¿Quién las interpreta?', 'El sistema operativo', 'El cable', 'El monitor', 'La fuente de poder', 'El teclado sigue enviando las mismas posiciones.'],
      ['¿Qué pantalla enciende cada pixel por separado?', 'OLED', 'LCD', 'Las dos', 'Ninguna', 'La LCD necesita una lámpara trasera.'],
      ['¿Qué impresora conviene para comandas en una cocina con vapor?', 'Térmica', 'De inyección', '3D', 'Ninguna', 'No usa tinta e imprime en menos de un segundo.'],
      ['¿Qué dispositivo envía más datos por segundo?', 'Un monitor 4K a 60 Hz', 'Un teclado', 'Un ratón', 'Una impresora láser', 'Recibe cerca de 1 500 MB cada segundo desde la computadora.']])]] });
})();
