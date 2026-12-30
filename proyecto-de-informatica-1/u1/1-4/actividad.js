(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción a Arduino', tema: 'Microprocesador', titulo: '¿Qué cerebro necesita?',
  intro: 'No todo necesita un cerebro enorme. Clasifica chips y aconseja a cuatro fabricantes.',
  logro: 'Diferencias microprocesador, microcontrolador y SoC, y eliges con criterio.',
  niveles: [
    ['Familias de chips', 'Conocedor', 'Clasifica ocho ejemplos.', 'Decide a qué familia pertenece cada uno.', clasificar(['Microprocesador|Necesita memoria externa', 'Microcontrolador|Todo para una tarea fija', 'SoC|Una computadora en un chip'], [
      ['ATmega328P de la Arduino Uno R3', 1, 'Reúne CPU, memoria y pines.'], ['Intel Core de una laptop', 0, 'La memoria va en módulos aparte.'], ['Chip principal de un teléfono', 2, 'Integra CPU, gráficos y radios.'], ['Chip de un control remoto', 1, 'Lee botones y envía señales, siempre igual.'], ['AMD Ryzen de una computadora de escritorio', 0, 'Se conecta a memoria y discos externos.'], ['Qualcomm Dragonwing de la Uno Q', 2, 'Ejecuta Linux.'], ['Chip que controla las ventanas de un auto', 1, 'Es una tarea fija de control.'], ['Renesas RA4M1 de la Uno R4', 1, 'Es de 32 bits, pero sigue siendo un microcontrolador.']])],
    ['Asesoría técnica', 'Consejero', 'Cuatro productos por resolver.', 'Elige el chip y mira si cumple cada requisito.', (() => {
      const G = [['c', 'Chip', [['m8', 'Microcontrolador de 8 bits', '9 pesos, consumo mínimo'], ['m32', 'Microcontrolador de 32 bits', '45 pesos, más cálculo'], ['soc', 'SoC con Linux', '600 pesos, cámara y red'], ['cpu', 'Microprocesador de escritorio', '4 000 pesos más memoria y fuente']]]];
      const caso = (t, nota, bien, req, e) => ({ t, nota, e, g: G, sol: { c: bien }, ver: ({ c }) => ({ filas: req.map(([n, si, msg]) => [n, si.includes(c) ? 'Cumple' : 'No cumple', si.includes(c), msg]) }) });
      return simular([
        caso('Termómetro con pila de botón', 'Mide cada minuto y debe durar un año.', 'm8', [['Consumo muy bajo', ['m8'], 'La pila se agotaría demasiado pronto.'], ['Capacidad suficiente', ['m8', 'm32', 'soc', 'cpu']]], 'Una tarea mínima pide el chip más pequeño.'),
        caso('Dron que se estabiliza solo', 'Lee sensores y corrige cuatro motores mil veces por segundo. Pesa 90 gramos.', 'm32', [['Cálculo rápido', ['m32', 'soc', 'cpu'], 'Con 8 bits los cálculos con decimales son lentos.'], ['Ligero, simple y sin sistema operativo', ['m8', 'm32'], 'Un sistema operativo puede retrasar la corrección y suma peso.']], '32 bits dan cálculo suficiente con respuesta inmediata.'),
        caso('Cámara que reconoce rostros', 'Procesa video y se conecta a la red de la oficina.', 'soc', [['Procesa video', ['soc', 'cpu'], 'Un microcontrolador común no tiene memoria para el video.'], ['Cabe en una caja pequeña', ['m8', 'm32', 'soc'], 'Una computadora de escritorio no cabe en la entrada.']], 'El SoC integra procesador, gráficos y red.'),
        caso('Computadora para diseño en 3D', 'Usará programas pesados y se ampliará con más memoria.', 'cpu', [['Programas de escritorio', ['cpu'], 'Esos programas necesitan una computadora completa.'], ['Memoria ampliable', ['cpu'], 'Los demás chips traen su memoria fija.']], 'Aquí la potencia sí se aprovecha.')]); })()],
    ['Reto final', 'Cerebro elegido', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué parte del procesador compara y calcula?', 'La unidad aritmético-lógica', 'La memoria flash', 'El regulador', 'El puerto USB', 'La unidad de control dirige y los registros guardan.'],
      ['¿Qué memoria se borra al apagar la Uno?', 'SRAM', 'Flash', 'EEPROM', 'Ninguna', 'Ahí viven las variables.'],
      ['¿A qué frecuencia trabaja la Uno R3?', '16 MHz', '16 GHz', '48 MHz', '5 MHz', 'Son 16 millones de ciclos por segundo.'],
      ['¿Qué significa que un chip sea de 8 bits?', 'Que procesa 8 bits a la vez', 'Que tiene 8 pines', 'Que guarda 8 programas', 'Que usa 8 volts', 'Es su ancho de palabra.'],
      ['¿Por qué no poner siempre el chip más potente?', 'Sube el costo y el consumo sin beneficio', 'Está prohibido', 'No existe', 'No se puede programar', 'Se elige lo que la tarea necesita.']])]] });
})();
