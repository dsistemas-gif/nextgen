(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Introducción a la electrónica', tema: 'Corriente eléctrica', titulo: 'Corriente bajo control',
  intro: 'Voltaje, corriente y resistencia siempre viajan juntos. Aprende a distinguirlos y a reconocer de dónde viene la energía.',
  logro: 'Distingues las magnitudes eléctricas y sabes cuándo hay corriente directa o alterna.',
  niveles: [
    ['¿Qué magnitud es?', 'Traductor eléctrico', 'Relaciona ocho pistas.', 'Decide de qué magnitud habla cada pista.', clasificar(['Voltaje|Empuja', 'Corriente|Circula', 'Resistencia|Frena'], [
      ['La presión en una manguera', 0, 'Es lo que empuja.'], ['Se mide en amperes', 1, 'El ampere cuenta la carga por segundo.'], ['Se mide en ohms', 2, 'Su símbolo es Ω.'], ['La llave a medio cerrar', 2, 'Frena el paso del agua.'], ['Una pila marcada con 1.5', 0, 'Son 1.5 volts.'], ['Los 20 mA que admite un pin', 1, 'Los miliamperes son corriente.'], ['El agua que pasa cada segundo', 1, 'Es el caudal.'], ['Los 5 V del puerto USB', 0, 'Son volts.']])],
    ['¿Directa o alterna?', 'Buen contacto', 'Clasifica ocho fuentes y aparatos.', 'Piensa si la corriente cambia de sentido.', clasificar(['Directa (CD)|Un solo sentido', 'Alterna (CA)|Cambia de sentido'], [
      ['Pila de un control remoto', 0, 'Tiene polo positivo y negativo fijos.'], ['Contacto de la pared', 1, 'En México son 127 V a 60 ciclos por segundo.'], ['Puerto USB', 0, 'Entrega 5 V de corriente directa.'], ['Salida del cargador de un teléfono', 0, 'El cargador convierte la alterna en directa.'], ['Entrada del cargador de un teléfono', 1, 'Se conecta a la pared.'], ['Celda solar', 0, 'Produce corriente directa.'], ['Cables de la calle', 1, 'La red eléctrica distribuye alterna.'], ['Pin 5V de la Arduino', 0, 'Toda la placa trabaja con directa.']])],
    ['Reto final', 'Corriente segura', 'Cinco preguntas del subtema.', 'La seguridad también cuenta.', cuestionario([
      ['¿Qué se necesita para que circule corriente?', 'Un circuito cerrado', 'Un cable suelto', 'Una pantalla', 'Dos interruptores', 'Debe existir un camino completo de ida y regreso.'],
      ['Una fuente dice 5 V y 2 A. Tu circuito pide 300 mA. ¿Cuánto recibe?', '300 mA', '2 A', '5 A', 'Se quema siempre', 'El circuito toma lo que necesita. Los 2 A son el máximo.'],
      ['Un circuito consume 200 mA con una batería de 2 000 mAh. ¿Cuánto dura sin contar pérdidas?', '10 horas', '1 hora', '100 horas', '400 horas', '2 000 ÷ 200 = 10.'],
      ['¿Qué haces antes de mover un cable?', 'Desconectar la energía', 'Mojar las manos', 'Subir el voltaje', 'Nada', 'Evita cortocircuitos y daños.'],
      ['¿Por qué no se conecta una protoboard a la pared?', 'Puede causar una descarga mortal', 'Porque gasta mucho', 'Porque no cabe', 'Sí se puede', 'La protoboard no está hecha para ese voltaje.']])]] });
})();
