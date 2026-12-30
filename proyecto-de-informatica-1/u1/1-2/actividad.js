(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a Arduino', tema: 'Funcionamiento de las placas', titulo: 'Entra, procesa, sale',
  intro: 'La placa lee, decide y actúa. Ayúdala a distinguir señales y ajusta tres sistemas hasta que respondan bien.',
  logro: 'Distingues entradas y salidas, digitales y analógicas, y conviertes lecturas en voltaje.',
  niveles: [
    ['¿Entra o sale?', 'Clasificador de señales', 'Clasifica ocho señales.', 'Decide qué tipo de señal usa cada elemento.', clasificar(['Entrada digital|Dos estados', 'Entrada analógica|0 a 1023', 'Salida digital|Encendido o apagado', 'Salida PWM|0 a 255'], [
      ['Botón de timbre', 0, 'Está presionado o no.'], ['Fotorresistencia', 1, 'La luz cambia poco a poco.'], ['LED que solo avisa', 2, 'Encendido o apagado.'], ['LED con brillo regulable', 3, 'El brillo se ajusta de 0 a 255.'], ['Perilla de volumen', 1, 'Entrega cualquier valor intermedio.'], ['Sensor que avisa si la puerta está abierta', 0, 'Solo hay dos estados.'], ['Motor con velocidad variable', 3, 'La velocidad se regula con PWM.'], ['Cerradura eléctrica', 2, 'Abre o cierra.']])],
    ['Ajusta el sistema', 'Calibrador', 'Tres sistemas por ajustar.', 'Elige los valores y observa el resultado antes de comprobar.', simular([
      { t: 'Luz de pasillo que enciende de noche', nota: 'De día A0 lee 780 y de noche 210. La luz debe encender solo de noche.', g: [['u', 'Umbral', [['100', '100'], ['500', '500'], ['900', '900']]], ['c', 'Condición', [['<', 'Enciende si es menor'], ['>', 'Enciende si es mayor']]]],
        ver: ({ u, c }) => { const f = v => c === '<' ? v < +u : v > +u; return { filas: [['De día, lectura 780', f(780) ? 'Encendida' : 'Apagada', !f(780), 'Está encendida a mediodía. Se desperdicia energía.'], ['De noche, lectura 210', f(210) ? 'Encendida' : 'Apagada', f(210), 'De noche se queda apagada.']] }; }, sol: { u: '500', c: '<' }, e: '500 queda entre los dos valores y la luz enciende cuando la lectura baja.' },
      { t: 'LED a un cuarto de su potencia', nota: 'El LED debe recibir cerca del 25% del tiempo encendido.', g: [['p', 'Pin', [['4', 'Pin 4'], ['9', 'Pin 9, con ~'], ['13', 'Pin 13']]], ['v', 'Valor de analogWrite', [['25', '25'], ['64', '64'], ['128', '128'], ['255', '255']]]],
        ver: ({ p, v }) => ({ html: barra('Tiempo encendido', +v, 255, Math.round(v / 2.55) + '%', v !== '64'), filas: [['Pin con PWM', p === '9' ? 'Sí' : 'No', p === '9', 'Ese pin no tiene PWM. Busca el signo ~.'], ['Potencia', Math.round(v / 2.55) + '%', v === '64', 'La escala va de 0 a 255, no de 0 a 100.']] }), sol: { p: '9', v: '64' }, e: '64 entre 255 es 25%.' },
      { t: 'Convierte la lectura 205 en voltaje', nota: 'La lectura máxima es 1023 y corresponde a 5 V.', g: [['o', 'Operación', [['a', '205 × 1023 ÷ 5'], ['b', '205 × 5 ÷ 1023'], ['c', '205 ÷ 5']]]],
        ver: ({ o }) => { const r = { a: 41943, b: 1.0, c: 41 }[o]; return { filas: [['Resultado', r + ' V', o === 'b', 'La placa nunca mide más de 5 V. Revisa la proporción.']] }; }, sol: { o: 'b' }, e: '205 es la quinta parte de 1023 y 1 V es la quinta parte de 5 V.' }])],
    ['Reto final', 'Mente de placa', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué hace la placa después de actuar?', 'Vuelve a leer sus entradas', 'Se apaga', 'Borra el programa', 'Espera una orden de internet', 'Por eso puede corregirse.'],
      ['¿Qué lectura corresponde a 5 V?', '1023', '255', '5', '100', 'El convertidor es de 10 bits.'],
      ['¿Qué técnica regula el brillo de un LED?', 'PWM', 'USB', 'I2C', 'RESET', 'Enciende y apaga muy rápido.'],
      ['Una entrada funciona y la salida no se activa. ¿Dónde está la falla?', 'En el proceso', 'En el sensor', 'En el mundo físico', 'En la pared', 'El programa o la placa no están decidiendo bien.'],
      ['¿Cuál es un actuador?', 'Un zumbador', 'Una fotorresistencia', 'Un termómetro', 'Un botón', 'Convierte electricidad en sonido.']])]] });
})();
