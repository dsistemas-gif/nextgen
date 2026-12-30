(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Hardware y componentes', tema: 'Partes de la placa', titulo: 'Conecta sin quemar',
  intro: 'Cada agujero de la placa tiene un nombre y un límite. Reconócelos y revisa tres instalaciones antes de darles energía.',
  logro: 'Ubicas las partes de la placa y respetas sus límites de corriente.',
  niveles: [
    ['¿Quién hace qué?', 'Guía de la placa', 'Relaciona ocho partes.', 'Elige la función de cada parte.', clasificar(['Energía|Alimenta', 'Señal|Lee o acciona', 'Control|Ejecuta o reinicia'], [
      ['Pin VIN', 0, 'Da acceso al voltaje de entrada.'], ['ATmega328P', 2, 'Ejecuta tu programa.'], ['Pin A0', 1, 'Lee voltajes de 0 a 5 V.'], ['Botón RESET', 2, 'Reinicia desde setup.'], ['Regulador', 0, 'Entrega 5 V estables.'], ['Pin ~9', 1, 'Salida digital con PWM.'], ['GND', 0, 'Es el regreso de la corriente.'], ['Pin 2', 1, 'Entrada o salida digital, con interrupción.']])],
    ['Inspección eléctrica', 'Inspector', 'Tres instalaciones por aprobar.', 'Ajusta hasta que todo quede dentro de los límites de la Uno R3.', simular([
      { t: 'Ocho LED rojos encendidos a la vez', nota: 'Límite: 20 mA por pin y 200 mA en total.', g: [['r', 'Resistencia de cada LED', [['100', '100 Ω'], ['220', '220 Ω'], ['47', '47 Ω']]]], sol: { r: '220' }, e: '13.6 mA por pin y 109 mA en total.',
        ver: ({ r }) => { const i = 3000 / r, T = i * 8; return { html: barra('Por pin', i, 40, i.toFixed(1) + ' mA', i > 20) + barra('Total', T, 400, Math.round(T) + ' mA', T > 200), filas: [['Cada pin', i.toFixed(1) + ' mA', i <= 20, 'Cada pin debe quedar en 20 mA o menos.'], ['Total del chip', Math.round(T) + ' mA', T <= 200, 'El chip no debe pasar de 200 mA.']] }; } },
      { t: 'Alimentar una placa sin computadora', nota: 'El proyecto quedará fijo en una pared.', g: [['v', 'Fuente', [['5', '5 V'], ['9', '9 V'], ['24', '24 V']]], ['d', 'Dónde se conecta', [['jack', 'Conector de alimentación'], ['pin', 'Pin 13'], ['p5', 'Pin 5V']]]], sol: { v: '9', d: 'jack' }, e: '9 V en el conector queda dentro del intervalo de 7 a 12 V.',
        ver: ({ v, d }) => { const ok = d === 'jack' && v === '9' || d === 'p5' && v === '5'; return { filas: [['Voltaje y entrada', ok ? 'Correcto' : d === 'pin' ? 'Un pin digital no recibe la alimentación' : 'Fuera de intervalo', ok, d === 'jack' ? 'El conector trabaja de 7 a 12 V.' : d === 'p5' ? 'El pin 5V solo admite 5 V regulados.' : 'La energía entra por el conector, VIN, USB o 5V.']] }; } },
      { t: 'Elegir pines para un botón de paro y un LED regulable', nota: 'El botón usará una interrupción.', g: [['b', 'Pin del botón', [['0', '0'], ['2', '2'], ['8', '8']]], ['l', 'Pin del LED', [['1', '1'], ['4', '4'], ['6', '~6']]]], sol: { b: '2', l: '6' }, e: 'El 2 atiende interrupciones y el 6 tiene PWM.',
        ver: ({ b, l }) => ({ filas: [['Botón', b === '2' ? 'Con interrupción' : b === '0' ? 'Estorba la comunicación serie' : 'Sin interrupción externa', b === '2', 'En la Uno, los pines 2 y 3 atienden interrupciones externas.'], ['LED', l === '6' ? 'Con PWM' : l === '1' ? 'Estorba la comunicación serie' : 'Sin PWM', l === '6', 'Busca un pin marcado con ~.']] }) }])],
    ['Reto final', 'Placa a salvo', 'Cinco preguntas del subtema.', 'Los límites son tu mejor herramienta.', cuestionario([
      ['¿Qué hace RESET?', 'Reinicia el programa', 'Borra el programa', 'Apaga la placa', 'Descarga el IDE', 'El programa sigue en la memoria flash.'],
      ['¿Qué intervalo conviene en el conector de alimentación?', '7 a 12 V', '1 a 3 V', '20 a 30 V', '127 V', 'El regulador lo baja a 5 V.'],
      ['¿Qué pines conviene dejar libres para cargar programas?', '0 y 1', '9 y 10', 'A0 y A1', '5 y 6', 'Son la comunicación serie.'],
      ['¿Qué pines forman I2C en la Uno?', 'A4 y A5', '0 y 1', '2 y 3', '12 y 13', 'Datos en A4 y reloj en A5.'],
      ['Un sensor pide 60 mA. ¿Dónde lo alimentas?', 'En el pin 5V', 'En un pin digital', 'En A0', 'En RESET', 'Un pin digital no debe pasar de 20 mA.']])]] });
})();
