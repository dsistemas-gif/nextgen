(() => {
const { actividad, cuestionario, simular } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Introducción a la electrónica', tema: 'Uso del multímetro', titulo: 'Detective con multímetro',
  intro: 'Hay circuitos que fallan sin dejar huella. Elige bien la perilla y sigue las pistas que dan los números.',
  logro: 'Mides con seguridad e interpretas las lecturas para hallar una falla.',
  niveles: [
    ['Prepara el instrumento', 'Pulso firme', 'Tres mediciones por preparar.', 'Elige función, terminal y conexión.', (() => {
      const G = [['f', 'Perilla', [['v', 'Voltaje de CD'], ['o', 'Resistencia'], ['a', 'Corriente de CD']]], ['t', 'Punta roja', [['vo', 'VΩ'], ['ma', 'mA']]], ['c', 'Conexión', [['par', 'En paralelo, encendido'], ['ser', 'En serie, encendido'], ['off', 'Apagado y con una pata libre']]]];
      const caso = (t, nota, f, tt, c, e) => ({ t, nota, e, g: G, sol: { f, t: tt, c }, ver: s => ({ filas: [['Función', s.f === f ? 'Correcta' : 'Equivocada', s.f === f, 'La perilla no corresponde a lo que quieres medir.'], ['Terminal roja', s.t === tt ? 'Correcta' : s.t === 'ma' ? 'Riesgo de cortocircuito' : 'No pasa la corriente', s.t === tt, 'Cambia la terminal de la punta roja.'], ['Conexión', s.c === c ? 'Correcta' : 'Equivocada', s.c === c, { par: 'El voltaje se mide en paralelo con el circuito encendido.', ser: 'La corriente debe pasar por el multímetro.', off: 'Con energía o en el circuito la lectura es falsa.' }[c]]] }) });
      return simular([caso('Voltaje entre las patas de un LED encendido', 'Esperas unos 2 V.', 'v', 'vo', 'par', 'En paralelo, sin abrir el circuito.'), caso('Valor de una resistencia de 330 Ω', 'Está montada en la protoboard.', 'o', 'vo', 'off', 'Sin energía y con una pata libre.'), caso('Corriente de un LED', 'Esperas unos 14 mA.', 'a', 'ma', 'ser', 'Se abre el circuito y el multímetro ocupa el hueco.')]); })()],
    ['¿Qué pasó aquí?', 'Detective', 'Resuelve cinco casos.', 'Lee las mediciones y elige la causa más probable.', cuestionario([
      ['LED apagado. Pin 8: 5 V. Resistencia: 0 V. LED: 5 V.', 'El LED está invertido o abierto', 'La resistencia está quemada', 'El programa no corre', 'No hay energía', 'Todo el voltaje queda en el LED y no pasa corriente.'],
      ['LED apagado. Pin 8: 5 V. Resistencia: 5 V. LED: 0 V.', 'La resistencia está abierta o el LED está en corto', 'El LED está invertido', 'Falta el USB', 'El programa está mal', 'Todo el voltaje queda en la resistencia.'],
      ['Entre 5V y GND de la placa hay 0 V.', 'No llega energía a la placa', 'El LED está al revés', 'Falta pinMode', 'Sobra una resistencia', 'Se empieza siempre por la fuente.'],
      ['El pin 8 mide 0 V con el programa en marcha.', 'Revisa el programa y el número de pin', 'Cambia el LED', 'Compra otra fuente', 'Gira la resistencia', 'La salida no se está activando.'],
      ['Un cable no suena en continuidad.', 'Está roto por dentro', 'Tiene mucho voltaje', 'Está perfecto', 'Es demasiado corto', 'No hay camino entre sus extremos.']])],
    ['Reto final', 'Medición certificada', 'Cinco preguntas del subtema.', 'Primero la función, después las puntas.', cuestionario([
      ['¿Dónde va la punta negra?', 'En COM', 'En 10A', 'En VΩ', 'En cualquiera', 'Es la terminal común.'],
      ['¿Qué ocurre si mides corriente directamente en los polos de una fuente?', 'Un cortocircuito', 'Una lectura exacta', 'Nada', 'Se carga la batería', 'En esa función casi no tiene resistencia.'],
      ['La pantalla muestra OL al medir resistencia. ¿Qué significa?', 'Supera la escala o está abierta', 'Todo está perfecto', 'Batería nueva', 'Vale cero', 'Prueba una escala mayor.'],
      ['Una resistencia de 220 Ω con 5% mide 245 Ω. ¿Está dentro?', 'No, el máximo es 231 Ω', 'Sí', 'No se puede saber', 'Solo si es azul', 'El 5% de 220 es 11.'],
      ['¿Qué haces al terminar de medir corriente?', 'Regresar la punta roja a VΩ', 'Dejarla en mA', 'Quitar la pila', 'Nada', 'Evita un cortocircuito en la siguiente medición.']])]] });
})();
