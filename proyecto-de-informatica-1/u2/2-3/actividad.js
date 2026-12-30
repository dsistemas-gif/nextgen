(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Introducción a la electrónica', tema: 'Protoboard y pulsadores', titulo: 'Arma el circuito',
  intro: 'La protoboard esconde sus conexiones. Descúbrelas, lee bandas de colores y conecta un botón sin lecturas fantasma.',
  logro: 'Lees una protoboard y el código de colores, y conectas pulsadores correctamente.',
  niveles: [
    ['Visión de rayos X', 'Rayos X', 'Decide si ocho pares están unidos.', 'Las columnas se numeran y las filas van de la a a la j. La ranura separa e y f.', clasificar(['Unidos|Hay camino por dentro', 'Separados|No hay camino'], [
      ['a5 y e5', 0, 'Están en la misma columna y en la misma mitad.'], ['a5 y a6', 1, 'Son columnas distintas.'], ['e10 y f10', 1, 'La ranura separa las dos mitades.'], ['f12 y j12', 0, 'Misma columna de la mitad inferior.'], ['Riel positivo, primer y segundo orificio', 0, 'El riel corre a lo largo.'], ['Riel positivo y riel negativo', 1, 'Unirlos sería un cortocircuito.'], ['b20 y d20', 0, 'Misma columna, misma mitad.'], ['c3 y riel negativo', 1, 'Hace falta un cable.']])],
    ['Código de colores', 'Ojo de lince', 'Arma tres resistencias.', 'Elige las tres primeras bandas y mira el valor.', (() => {
      const C = [['0', 'Negro', '#1d1d1d'], ['1', 'Café', '#7a4a21'], ['2', 'Rojo', '#d61f1f'], ['3', 'Naranja', '#f08a1c'], ['4', 'Amarillo', '#f2d21b'], ['7', 'Violeta', '#7b3fb0']], ops = C.map(([k, n]) => [k, n]), col = k => C.find(c => c[0] === k)?.[2];
      const caso = (t, a, b, c, e) => { const val = (x, y, z) => (+x * 10 + +y) * 10 ** +z, meta = val(a, b, c); return { t, nota: 'La cuarta banda es dorada: 5% de tolerancia.', e, sol: { a, b, c }, g: [['a', 'Primera cifra', ops], ['b', 'Segunda cifra', ops], ['c', 'Número de ceros', ops]], ver: s => { const v = val(s.a, s.b, s.c); return { html: `<svg viewBox="0 0 260 70" style="width:100%;max-width:300px"><path d="M0 35h260" stroke="#8b8d92" stroke-width="5"/><rect x="40" y="10" width="180" height="50" rx="14" fill="#e9d3a4" stroke="#2b2b2e"/>${[s.a, s.b, s.c].map((k, i) => `<rect x="${66 + i * 34}" y="10" width="16" height="50" fill="${col(k)}"/>`).join('')}<rect x="186" y="10" width="12" height="50" fill="#c9a227"/></svg>`, filas: [['Valor', v >= 1000 ? v / 1000 + ' kΩ' : v + ' Ω', v === meta, 'Se busca ' + (meta >= 1000 ? meta / 1000 + ' kΩ' : meta + ' Ω') + '. Dos cifras y después los ceros.']] }; } }; };
      return simular([caso('Arma una de 220 Ω para un LED', '2', '2', '1', 'Rojo, rojo, café: 22 y un cero.'), caso('Arma una de 10 kΩ para un divisor', '1', '0', '3', 'Café, negro, naranja: 10 y tres ceros.'), caso('Arma una de 4.7 kΩ', '4', '7', '2', 'Amarillo, violeta, rojo: 47 y dos ceros.')]); })()],
    ['Reto final', 'Manos firmes', 'Cinco preguntas del subtema.', 'Encuentra el error de cada conexión.', cuestionario([
      ['Un LED tiene sus dos patas en la misma columna. ¿Qué pasa?', 'La corriente lo evita y no enciende', 'Brilla el doble', 'Se invierte', 'Funciona normal', 'La columna une las dos patas por dentro.'],
      ['Botón entre pin 2 y GND con INPUT_PULLUP. ¿Qué se lee al presionar?', 'LOW', 'HIGH', '1023', 'Un valor al azar', 'El botón conecta el pin con tierra.'],
      ['Un pin INPUT sin nada conectado', 'Da lecturas impredecibles', 'Siempre lee LOW', 'Siempre lee HIGH', 'Se quema', 'Está flotando y capta ruido.'],
      ['¿Cómo se distingue la pata positiva de un LED nuevo?', 'Es la más larga', 'Es la más corta', 'Es la roja', 'No importa', 'La corta va hacia GND.'],
      ['¿Qué color de cable se acostumbra para GND?', 'Negro', 'Rojo', 'Verde', 'Amarillo', 'El rojo se reserva para 5 V.']])]] });
})();
