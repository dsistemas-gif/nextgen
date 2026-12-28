(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Sistemas de entrada y salida', tema: 'Sondeo, interrupciones y DMA', titulo: '¿Ya llegó?',
  intro: 'Asomarte a la puerta, esperar el timbre o pedir que dejen el paquete en la mesa. Elige bien y la CPU te lo agradecerá.',
  logro: 'Eliges entre sondeo, interrupciones y DMA, y ordenas lo que ocurre en cada caso.',
  niveles: [
    ['Elige la técnica', 'Oído atento', 'Clasifica nueve casos.', 'Fíjate en la cantidad de datos y en quién hace el trabajo.', clasificar(['Sondeo|La CPU pregunta', 'Interrupción|El dispositivo avisa', 'DMA|Otro copia el bloque'], [
      ['Copiar un video de 4 GB desde el SSD', 2, 'Son demasiados datos para atenderlos uno por uno.'], ['Una tecla cada cierto tiempo', 1, 'La CPU puede hacer otra cosa mientras tanto.'], ['Un ciclo que lee el estado hasta que deja de ser 0', 0, 'Así imprime MINI una letra.'], ['Enviar audio sin pausas a la bocina', 2, 'El controlador llena los bloques.'], ['Un botón que se atiende aunque el programa esté ocupado', 1, 'En Arduino se usa attachInterrupt.'],
      ['Preguntar a un sensor simple cada segundo', 0, 'Es sencillo y predecible.'], ['Un temporizador que marca cada milisegundo', 1, 'Avisa cuando se cumple el tiempo.'], ['Recibir bloques de la tarjeta de red', 2, 'Se copian directo a la memoria.'], ['Ocupa la CPU aunque no haya nada nuevo', 0, 'Es su desventaja principal.']])],
    ['Paso a paso', 'Timbre bien atendido', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['Una interrupción', 'Alguien pulsa un botón', 'El programa sigue donde estaba', 'Antes de atender hay que guardar el lugar.', [['El dispositivo activa la señal', 'Pide atención.'], ['La CPU termina la instrucción actual', 'No la deja a medias.'], ['Guarda PC y banderas', 'Así podrá regresar.'], ['Busca la rutina en el vector de interrupciones', 'Obtiene su dirección.'], ['Ejecuta la rutina de servicio', 'Debe ser breve.'], ['Recupera PC y banderas', 'El programa continúa.']]],
      ['Una lectura con DMA', 'Un programa pide un archivo', 'El programa usa los datos', 'La CPU solo participa al inicio y al final.', [['La CPU indica al controlador qué copiar y a dónde', 'Da origen, destino y tamaño.'], ['La CPU atiende otro programa', 'Queda libre.'], ['El controlador copia el bloque a la memoria', 'Sin pasar por la CPU.'], ['El controlador avisa con una interrupción', 'Un solo aviso por bloque.']]]])],
    ['Reto final', 'Atención total', 'Seis preguntas del subtema.', 'Calcula el costo de cada aviso.', cuestionario([
      ['Una interrupción cuesta 2 µs y llegan 1 000 por segundo. ¿Cuánto tiempo gasta la CPU cada segundo?', '2 ms', '2 s', '20 ms', '0.5 ms', '1 000 × 2 = 2 000 µs, que son 2 ms.'],
      ['Un disco entrega 500 MB/s en bloques de 1 MB. ¿Cuántos avisos por segundo hace con DMA?', '500', '1', '500 millones', '125 millones', 'Un aviso por cada bloque.'],
      ['¿Por qué una rutina de servicio debe ser breve?', 'Puede retrasar otros avisos', 'Porque gasta papel', 'Porque borra la RAM', 'Porque no cabe en el disco', 'Mientras se ejecuta, lo demás espera.'],
      ['Un programa usa delay(5000) y a veces ignora un botón. ¿Qué conviene?', 'Usar una interrupción', 'Aumentar la espera', 'Cambiar el botón de color', 'Agregar RAM', 'El aviso se registra aunque el programa esté esperando.'],
      ['¿Cuándo puede convenir el sondeo en una red muy veloz?', 'Cuando siempre hay paquetes por leer', 'Cuando está desconectada', 'Nunca', 'Cuando no hay CPU', 'Se evita el costo de millones de avisos.'],
      ['¿Qué debe hacer un paro de emergencia real?', 'Cortar la energía con un interruptor físico', 'Mostrar un mensaje', 'Esperar al programa', 'Enviar un correo', 'No debe depender del programa.']])]] });
})();
