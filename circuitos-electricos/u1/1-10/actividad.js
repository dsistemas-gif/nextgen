(() => {
const { actividad, cuestionario, encontrar, lineas, N, azar, elige, capturar, esq } = DIN;
const cto = (v, r, f) => esq(9, 4.6, [['V', 2, .9, 2, 3.7, v, 'iz'], ['W', [2, .9], [6.4, .9]], ['R', 6.4, .9, 6.4, 3.7, r, 'de'], ['W', [2, 3.7], [6.4, 3.7]], ['F', 3.2, .9, 5.2, .9, f, 'ar']]);
actividad({ id: '1.10', unidad: 'Unidad I. Conceptos básicos', tema: 'Circuitos con un resistor', titulo: 'Un resistor, una incógnita',
  intro: 'Los datos cambian cada vez que entras. Lo que no cambia es el procedimiento.',
  logro: 'Despejas cualquier magnitud de un circuito con un resistor sin perder ceros.',
  niveles: [
    ['Encuentra lo que falta', 'Despeje limpio', 'Resuelve siete circuitos.', 'Fíjate en la unidad que pide cada casilla.', capturar([
      () => { const i = azar(1, 9), r = azar(1, 6); return { t: 'Calcula la corriente', html: cto(`${i * r} V`, `${r} kΩ`, 'I = ?'), c: [['I (mA)', i]], pista: 'Volts entre kiloohms dan miliamperes.', e: `${i * r}/${r} = ${i} mA.` }; },
      () => { const i = azar(2, 9), r = azar(2, 9); return { t: 'Calcula el voltaje', html: cto('V = ?', `${r} kΩ`, `${i} mA`), c: [['V (V)', i * r]], pista: 'Miliamperes por kiloohms dan volts.', e: `${i} × ${r} = ${i * r} V.` }; },
      () => { const i = elige([10, 20, 25, 50]), v = elige([5, 9, 12, 24]); return { t: 'Calcula la resistencia', html: cto(`${v} V`, 'R = ?', `${i} mA`), c: [['R (Ω)', v / i * 1000]], pista: `Convierte ${i} mA a ${N(i / 1000)} A.`, e: `${v}/${N(i / 1000)} = ${N(v / i * 1000)} Ω.` }; },
      () => { const v = elige([5, 10, 12, 20]), r = elige([2, 4, 5]); return { t: 'Calcula la corriente', html: cto(`${v} V`, `${r} MΩ`, 'I = ?'), c: [['I (µA)', v / r]], pista: 'Volts entre megaohms dan microamperes.', e: `${v}/${r} = ${N(v / r)} µA.` }; },
      () => { const i = azar(2, 9) * 100, r = elige([2, 5, 10]); return { t: 'Calcula el voltaje', html: cto('V = ?', `${r} Ω`, `${i} mA`), c: [['V (V)', i * r / 1000]], pista: 'Pasa los miliamperes a amperes.', e: `${N(i / 1000)} × ${r} = ${N(i * r / 1000)} V.` }; },
      { t: 'Un calefactor de 120 V consume 480 W', c: [['R (Ω)', 30], ['I (A)', 4]], pista: 'R = V²/P.', e: '14 400/480 = 30 Ω.' },
      { t: 'Un resistor de 400 Ω soporta 1 W', c: [['Corriente máxima (mA)', 50], ['Voltaje máximo (V)', 20]], pista: 'I = √(P/R).', e: '√(1/400) = 0.05 A.' }])],
    ['Cazador de prefijos', 'Sin ceros perdidos', 'Encuentra cinco errores en dos hojas de cálculo.', 'Toca los renglones con un resultado incorrecto.', encontrar([
      { t: 'Hoja de Luis', bien: 'Ese renglón es correcto.', html: lineas(['5 V sobre 1 kΩ da 5 mA', 'a:12 V sobre 4.7 kΩ da 2.55 A', '3 mA en 2 kΩ da 6 V', 'b:0.045 A son 4.5 mA', '9 V y 18 mA dan 500 Ω', 'c:20 mA en 100 Ω da 2000 V']), fallas: { a: { n: 'Son miliamperes', e: 'Volts entre kiloohms dan miliamperes: 2.55 mA.' }, b: { n: 'Son 45 mA', e: '0.045 × 1000 = 45.' }, c: { n: 'Son 2 V', e: '0.020 × 100 = 2 V. Faltó convertir los miliamperes.' } } },
      { t: 'Hoja de Marta', bien: 'Ese renglón es correcto.', html: lineas(['24 V sobre 2.4 kΩ da 10 mA', 'a:10 V sobre 1 MΩ da 10 mA', '0.5 A en 6 Ω da 3 V', '2200 Ω son 2.2 kΩ', 'b:5 V y 0.25 mA dan 20 Ω', '100 µA son 0.1 mA']), fallas: { a: { n: 'Son microamperes', e: 'Volts entre megaohms dan 10 µA.' }, b: { n: 'Son 20 kΩ', e: 'Volts entre miliamperes dan kiloohms.' } } }])],
    ['Reto final', 'Resultado con unidad', 'Seis preguntas del subtema.', 'Estima antes de calcular.', cuestionario([
      ['12 V sobre 10 kΩ da cerca de', '1 mA', '1 A', '100 mA', '1 µA', 'Exactamente 1.2 mA.'],
      ['El primer paso del procedimiento es', 'Dibujar el circuito y anotar los datos con unidades', 'Multiplicar todo', 'Redondear', 'Elegir la respuesta más grande', 'El dibujo evita usar el dato equivocado.'],
      ['Volts por miliamperes da', 'Miliwatts', 'Watts', 'Ohms', 'Kiloohms', 'El factor mil pasa al resultado.'],
      ['Se conocen P y R. La corriente es', '√(P/R)', 'P/R', 'P·R', 'R/P', 'Sale de P = I²·R.'],
      ['¿Cuál es la mejor comprobación?', 'Sustituir el resultado en otra fórmula', 'Repetir la misma operación', 'Preguntar a un compañero', 'Confiar en la calculadora', 'Otra fórmula detecta errores de planteamiento.'],
      ['Alguien obtiene 10.9 A en un resistor de 2.2 kΩ con 24 V. El error es', 'De prefijo', 'De signo', 'De tolerancia', 'De la fuente', 'Son 10.9 mA.']])]] });
})();
