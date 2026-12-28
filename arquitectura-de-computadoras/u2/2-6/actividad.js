(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '2.6', unidad: 'Unidad II. La unidad central de procesamiento', tema: 'Microprogramación', titulo: 'Director de orquesta',
  intro: 'Dentro de cada instrucción hay pasos diminutos. Dirige las señales en el orden correcto.',
  logro: 'Descompones instrucciones en microoperaciones y comparas las formas de control.',
  niveles: [
    ['Microoperaciones', 'Batuta precisa', 'Ordena tres instrucciones.', 'Elige el paso que sigue.', ordenar([
      ['La búsqueda, común a todas', 'Termina la instrucción anterior', 'La instrucción está en IR', 'Primero la dirección, después el contenido.', [['MAR ← PC', 'Sale la dirección.'], ['MDR ← memoria[MAR]', 'Llega la instrucción.'], ['IR ← MDR', 'Queda lista.']]],
      ['SUMA R0, [40]', 'La instrucción está en IR', 'R0 tiene el nuevo valor', 'Hay que traer el dato antes de sumar.', [['MAR ← 40', 'Es el operando de IR.'], ['MDR ← dato de la dirección 40', 'Lectura de memoria.'], ['La ALU suma R0 y MDR', 'También cambia las banderas.'], ['R0 ← resultado', 'Se guarda.']]],
      ['GUARDA R0, [42]', 'La instrucción está en IR', 'La memoria cambió', 'Ahora el dato viaja hacia la memoria.', [['MAR ← 42', 'Se indica dónde escribir.'], ['MDR ← R0', 'Se prepara el dato.'], ['memoria[MAR] ← MDR', 'Se escribe.']]]])],
    ['Dos formas de dirigir', 'Buen criterio', 'Clasifica nueve rasgos.', '¿A qué tipo de control corresponde?', clasificar(['Cableado|Compuertas fijas', 'Microprogramado|Secuencias guardadas', 'Los dos|Lo comparten'], [
      ['Se corrige con una actualización', 1, 'Se cambia el microcódigo.'], ['Es el más rápido', 0, 'No consulta una memoria de control.'], ['Produce las señales para la ALU', 2, 'Es la función de toda unidad de control.'], ['Usa una memoria de control', 1, 'Ahí viven las secuencias.'], ['Es común en diseños RISC', 0, 'Sus instrucciones son simples.'],
      ['Lo propuso Maurice Wilkes en 1951', 1, 'Buscaba un diseño más ordenado.'], ['Un error obliga a fabricar otro chip', 0, 'El circuito es fijo.'], ['Interpreta el código de operación', 2, 'Ambos lo hacen.'], ['Facilita instrucciones muy complejas', 1, 'Se escriben como pequeños programas.']])],
    ['Reto final', 'Chip moderno', 'Seis preguntas del subtema.', 'Piensa en un procesador actual.', cuestionario([
      ['¿Qué es una microoperación?', 'Un movimiento elemental dentro de la CPU', 'Un programa pequeño del usuario', 'Un archivo', 'Una pantalla', 'Por ejemplo, copiar PC en MAR.'],
      ['¿Qué es un chiplet?', 'Un chip pequeño que se une a otros', 'Un chip dañado', 'Un cable', 'Un programa', 'Permite aprovechar mejor el silicio.'],
      ['¿Para qué sirven los núcleos de eficiencia?', 'Para tareas ligeras con poca energía', 'Para jugar más rápido', 'Para guardar archivos', 'Para enfriar', 'Se combinan con núcleos de rendimiento.'],
      ['¿Qué acelera una NPU?', 'Operaciones de inteligencia artificial', 'La impresión', 'El arranque del disco', 'El teclado', 'Usa poca energía en esas tareas.'],
      ['Hay un microcódigo nuevo para cuatro servidores. ¿Qué haces?', 'Probarlo en uno, medir y seguir con los demás', 'Instalarlo en todos el viernes', 'Ignorarlo', 'Cambiar los servidores', 'Así un problema no detiene todo.'],
      ['¿Qué indica el TDP?', 'El calor que debe disipar el enfriamiento', 'El precio', 'La cantidad de núcleos', 'El tamaño de la caché', 'Ayuda a elegir disipador y gabinete.']])]] });
})();
