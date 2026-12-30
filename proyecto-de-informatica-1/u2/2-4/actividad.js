(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Introducción a la electrónica', tema: 'Sensores y actuadores', titulo: 'Taller de componentes',
  intro: 'Vacía el kit sobre la mesa. Agrupa cada pieza y arma el circuito de un motor sin quemar la placa.',
  logro: 'Clasificas componentes y proteges la placa al usar motores.',
  niveles: [
    ['Ordena el kit', 'Almacenista', 'Clasifica nueve piezas.', '¿Siente, controla o actúa?', clasificar(['Sensor|Informa', 'Control|Regula la corriente', 'Actuador|Responde'], [
      ['Fotorresistencia', 0, 'Su resistencia cambia con la luz.'], ['Transistor TIP120', 1, 'Una corriente pequeña controla una grande.'], ['Zumbador', 2, 'Produce sonido.'], ['HC-SR04', 0, 'Mide distancia con ultrasonido.'], ['Pantalla LCD', 2, 'Muestra información.'], ['LM35', 0, 'Entrega 10 mV por grado.'], ['Puente H L293D', 1, 'Permite invertir el giro de un motor.'], ['Motor de corriente directa', 2, 'Produce movimiento.'], ['Pulsador', 0, 'Informa si alguien lo oprime.']])],
    ['Motor sin humo', 'Protector de placas', 'Tres decisiones de circuito.', 'Elige y observa qué ocurre.', (() => {
      const F = (n, v, ok, m) => [n, v, ok, m]; return simular([
        { t: 'Motor de 250 mA con velocidad regulable', nota: 'El motor trabaja a 5 V.', sol: { p: 'tip', f: 'ext', d: 'si' }, e: 'El pin da la orden, la fuente pone la corriente y el diodo absorbe el pico.', g: [['p', '¿Quién maneja el motor?', [['pin', 'El pin 9 directo'], ['tip', 'Un TIP120 con 1 kΩ en la base']]], ['f', '¿De dónde sale la energía?', [['5v', 'Del pin 5V con USB'], ['ext', 'De una fuente externa con tierra común'], ['sin', 'De una fuente externa sin unir tierras']]], ['d', '¿Diodo en paralelo con el motor?', [['si', 'Sí'], ['no', 'No']]]],
          ver: ({ p, f, d }) => ({ filas: [F('Corriente en el pin', p === 'pin' ? '250 mA' : 'unos 4 mA', p === 'tip', 'El pin admite 20 mA. Se daña.'), F('Energía', { '5v': 'Voltaje inestable', ext: 'Suficiente', sin: 'El transistor no responde' }[f], f === 'ext', f === '5v' ? 'El arranque del motor puede reiniciar la placa.' : 'Sin tierra común la orden no tiene regreso.'), F('Pico al apagar', d === 'si' ? 'Absorbido' : 'Llega al transistor', d === 'si', 'El pico puede destruir el transistor.')] }) },
        { t: 'Leer una fotorresistencia', nota: 'La placa solo mide voltajes, no resistencias.', sol: { r: '10k', p: 'A0' }, e: 'El divisor convierte el cambio de resistencia en cambio de voltaje.', g: [['r', 'Conexión', [['sola', 'LDR sola entre 5 V y el pin'], ['10k', 'LDR y 10 kΩ en serie, el pin en medio']]], ['p', 'Pin', [['4', 'Digital 4'], ['A0', 'A0']]]],
          ver: ({ r, p }) => ({ filas: [F('Voltaje en el pin', r === '10k' ? 'Cambia con la luz' : 'Casi siempre 5 V', r === '10k', 'Falta una resistencia fija para formar el divisor.'), F('Tipo de lectura', p === 'A0' ? '0 a 1023' : 'Solo HIGH o LOW', p === 'A0', 'Un pin digital no distingue niveles de luz.')] }) },
        { t: 'Mostrar datos con solo dos pines libres', nota: 'Quedan libres A4 y A5. Los digitales están ocupados.', sol: { l: 'i2c' }, e: 'I2C usa A4 para datos y A5 para reloj.', g: [['l', 'Pantalla', [['par', 'LCD en conexión directa'], ['i2c', 'LCD con adaptador I2C'], ['led', 'Siete LED sueltos']]]],
          ver: ({ l }) => ({ filas: [F('Pines que ocupa', { par: '6', i2c: '2', led: '7' }[l], l === 'i2c', 'Solo hay dos pines libres.')] }) }]); })()],
    ['Reto final', 'Kit dominado', 'Cinco preguntas del subtema.', 'Piensa en función y límites.', cuestionario([
      ['El LM35 entrega 0.22 V. ¿Cuántos grados son?', '22', '2.2', '220', '44', 'Cada grado son 0.01 V.'],
      ['¿Qué patas tiene el transistor del libro?', 'Base, colector y emisor', 'Rojo, negro y señal', 'Ánodo y cátodo', 'VCC, SDA y SCL', 'La base recibe la orden.'],
      ['¿Qué necesitas para invertir el giro desde el programa?', 'Un puente H', 'Un diodo', 'Una LDR', 'Más baudios', 'El L293D es un ejemplo.'],
      ['¿Qué magnitud usa el HC-SR04 para calcular distancia?', 'El tiempo del eco', 'La luz', 'La temperatura', 'El peso', 'Mide cuánto tarda en volver el sonido.'],
      ['¿Qué lees antes de conectar una pieza nueva?', 'Su hoja de datos', 'Su precio', 'Su color', 'Nada', 'Ahí están voltaje, corriente y orden de las patas.']])]] });
})();
