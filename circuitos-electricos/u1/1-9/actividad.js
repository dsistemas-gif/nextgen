(() => {
const { actividad, cuestionario, simular, N, azar, elige, capturar, esq } = DIN;
actividad({ id: '1.9', unidad: 'Unidad I. Conceptos básicos', tema: 'Aplicaciones de la ley de Ohm', titulo: 'Enciende el LED',
  intro: 'Muy poca corriente y no se ve. Demasiada y se quema. Encuentra el punto justo.',
  logro: 'Calculas resistores para LED, entradas digitales y medición de corriente.',
  niveles: [
    ['Brillo sin humo', 'LED con vida', 'Enciende tres indicadores.', 'Cada LED brilla bien entre 8 y 20 mA. Elige la fuente y el resistor.', (() => {
      const caso = (t, nom, vl, col, n, F, sol, e) => ({ t, nota: `${n > 1 ? n + ' LED en serie, cada uno de ' : 'LED de '}${N(vl)} V. El resistor es de 1/4 W y conviene no pasar de 1/8 W.`, e, sol, g: [['f', 'Fuente', F.map(v => [String(v), v + ' V', ''])], ['r', 'Resistor', [47, 100, 150, 330, 470, 1000].map(v => [String(v), v + ' Ω', ''])]], ver: ({ f, r }) => {
        const vr = +f - vl * n, i = Math.max(0, vr / +r), ma = i * 1000, p = i * i * r, ok = ma >= 8 && ma <= 20, c = ma > 20 ? '#2b2b2e' : ma < 8 ? '#d9b8bb' : col, D = [];
        for (let k = 0; k < n; k++) D.push(['D', 7.4, 1 + k * 3 / n, 7.4, 1 + (k + 1) * 3 / n, k ? '' : nom, 'de', c]);
        return { html: esq(10, 5, [['V', 1.6, 1, 1.6, 4, f + ' V', 'iz'], ['R', 1.6, 1, 6, 1, r + ' Ω'], ['W', [6, 1], [7.4, 1]], ...D, ['W', [1.6, 4], [7.4, 4]], ['F', 5.4, 4, 3.6, 4, N(ma) + ' mA', 'ar']]) + `<p class="nota">${vr <= 0 ? 'La fuente no alcanza a encender el LED.' : ma > 20 ? 'Demasiada corriente: el LED se quema.' : ma < 8 ? 'Apenas se ve.' : 'Brilla bien.'}</p>`, filas: [['Voltaje en el resistor', N(vr) + ' V', vr > 0, 'La fuente debe superar el voltaje de los LED.'], ['Corriente', N(ma) + ' mA', ok, ma > 20 ? 'Pasa de 20 mA. Aumenta el resistor o baja la fuente.' : 'No llega a 8 mA. Reduce el resistor o sube la fuente.'], ['Potencia en el resistor', N(p * 1000) + ' mW', p <= .125, 'El resistor trabaja demasiado caliente.']] }; } });
      return simular([
        caso('Indicador rojo de una tarjeta', 'Rojo', 2, '#e30613', 1, [3, 5, 12], { f: '5', r: '330' }, '(5 − 2)/330 = 9.1 mA.'),
        caso('Indicador azul de una tarjeta', 'Azul', 3, '#1f5fbf', 1, [3, 5, 12], { f: '5', r: '150' }, '(5 − 3)/150 = 13.3 mA. Con 3 V no sobra nada para el resistor.'),
        caso('Tres LED blancos en serie', 'Blancos', 3, '#f2c200', 3, [5, 9, 12], { f: '12', r: '330' }, '(12 − 9)/330 = 9.1 mA para los tres.')]); })()],
    ['Tres usos de un resistor', 'Manos a la obra', 'Resuelve seis diseños.', 'Identifica primero qué voltaje queda en el resistor.', capturar([
      () => { const f = elige([5, 9, 12]), i = elige([10, 20]); return { t: `LED rojo de 2 V con ${f} V y ${i} mA`, c: [['Resistor ideal (Ω)', (f - 2) / i * 1000]], pista: `En el resistor quedan ${f - 2} V.`, e: `${f - 2}/${i / 1000} = ${N((f - 2) / i * 1000)} Ω.` }; },
      () => { const i = azar(1, 9) / 2, r = elige([.1, .2]); return { t: `Un derivador de ${r} Ω marca ${N(i * r)} V`, c: [['Corriente (A)', i]], pista: 'I = V/R.', e: `${N(i * r)}/${r} = ${N(i)} A.` }; },
      { t: 'Pull-up de 10 kΩ a 5 V con el botón oprimido', c: [['Corriente (mA)', .5]], pista: 'Los 5 V caen en el resistor.', e: 'Volts entre kiloohms dan miliamperes.' },
      { t: 'El mismo pull-up con el botón suelto', c: [['Voltaje de la entrada (V)', 5]], pista: 'Sin corriente no hay caída.', e: 'La entrada lee nivel alto.' },
      { t: 'LED de 3 V a 12 V con 450 Ω', c: [['Corriente (mA)', 20], ['Potencia en el resistor (W)', .18]], pista: 'En el resistor hay 9 V.', e: '9 × 0.02 = 0.18 W. Uno de 1/4 W queda sin margen.' },
      { t: 'Un derivador de 0.1 Ω lleva 5 A', c: [['Voltaje (V)', .5], ['Potencia (W)', 2.5]], pista: 'P = I²·R.', e: 'Necesita uno de 5 W.' }])],
    ['Reto final', 'Luz verde', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El resistor de un LED se calcula con', 'El voltaje que sobra después del LED', 'El voltaje total de la fuente', 'El voltaje del LED', 'La potencia de la fuente', 'R = (V fuente − V LED)/I.'],
      ['Una entrada flotante', 'Lee valores al azar', 'Lee siempre cero', 'Lee siempre uno', 'Está quemada', 'Por eso se usa un pull-up.'],
      ['El derivador debe tener una resistencia', 'Pequeña y conocida', 'Muy grande', 'Desconocida', 'Igual a la carga', 'Así no altera la corriente que mide.'],
      ['Con un pull-up, al oprimir el botón la entrada lee', 'Nivel bajo', 'Nivel alto', 'Un valor al azar', 'El voltaje del LED', 'El botón la une a tierra.'],
      ['¿Qué pasa si un LED se conecta al revés?', 'Casi no circula corriente y no enciende', 'Brilla más', 'Cambia de color', 'Funciona igual', 'Es un diodo: conduce en un sentido.'],
      ['Entre calcular 300 Ω y comprar, se elige', '330 Ω, para no pasar de la corriente', '30 Ω', '270 Ω, siempre', '3 kΩ', 'El valor mayor reduce un poco la corriente.']])]] });
})();
