(() => {
const { actividad, cuestionario, rejilla, N, explorar, capturar, esq } = DIN;
const CJ = [
  { E: 18, a: 6, b: 3, c: 4, V: 6, R: 6, cg: [[6, .5, 3], [2, .75, 1.5]] },
  { E: 24, a: 4, b: 12, c: 1, V: 18, R: 4, cg: [[5, 2, 10], [14, 1, 14]] },
  { E: 20, a: 10, b: 10, c: 3, V: 10, R: 8, cg: [[2, 1, 2], [12, .5, 6]] }];
const caja = (c, tapa) => esq(11, 5.4, tapa ? [['Z', 4.2, 2.7, 3.4, 2.3], ['T', 4.2, 2.7, 'Circuito oculto', '#2b2b2e'], ['W', [7.4, 1.6], [9.4, 1.6]], ['W', [7.4, 3.8], [9.4, 3.8]], ['O', 9.4, 1.6, 'a'], ['O', 9.4, 3.8, 'b']] : [['V', 1.6, 1, 1.6, 4.4, c.E + ' V', 'iz'], ['R', 1.6, 1, 5, 1, c.a + ' Ω'], ['R', 5, 1, 5, 4.4, c.b + ' Ω', 'de'], ['R', 5, 1, 9.2, 1, c.c + ' Ω'], ['W', [1.6, 4.4], [9.2, 4.4]], ['O', 9.2, 1, 'a'], ['O', 9.2, 4.4, 'b']]);
const equi = (V, R, cg) => esq(9, 5, [['V', 1.8, 1, 1.8, 4, V + ' V', 'iz'], ['R', 1.8, 1, 6.4, 1, R + ' Ω'], ['W', [1.8, 4], [6.4, 4]], cg ? ['R', 6.4, 1, 6.4, 4, cg, 'de', '#e30613'] : ['O', 6.4, 1, 'a'], cg ? null : ['O', 6.4, 4, 'b']]);
actividad({ id: '3.1', unidad: 'Unidad III. Teoremas y potencia', tema: 'Teorema de Thévenin', titulo: 'Caja negra',
  intro: 'No puedes abrir la caja, pero sí medirla. Dos números bastan para saber cómo se portará.',
  logro: 'Obtienes el equivalente de Thévenin y predices el efecto de cualquier carga.',
  niveles: [
    ['Mide la caja', 'Detective de cajas', 'Encuentra el equivalente de tres circuitos ocultos.', 'Tienes el voltaje sin carga y con una carga conocida. Mueve los controles hasta que el modelo dé las mismas lecturas.', explorar(CJ.map((c, k) => { const [rl, , vl] = c.cg[0]; const p = v => v.V * rl / (v.R + rl); return { t: `Caja ${k + 1}: marca ${c.V} V sin carga y ${N(vl)} V con ${rl} Ω`, c: [['V', 'Voltaje de Thévenin (V)', 1, 24, 1, 12], ['R', 'Resistencia de Thévenin (Ω)', 1, 12, 1, 2]], ver: v => caja(c, true) + rejilla(['Lectura', 'Caja', 'Tu modelo'], [['Sin carga (V)', N(c.V), N(v.V)], [`Con ${rl} Ω (V)`, N(vl), N(p(v))]], i => i === 1), meta: v => v.V !== c.V ? 'Sin carga no hay corriente, así que el voltaje medido es directamente el de Thévenin.' : v.R < c.R ? 'Tu modelo conserva demasiado voltaje con la carga. Aumenta la resistencia.' : v.R > c.R ? 'Tu modelo pierde demasiado voltaje con la carga. Reduce la resistencia.' : '', sol: { V: c.V, R: c.R }, e: `${rl}(${c.V}/${N(vl)} − 1) = ${c.R} Ω. Por dentro había ${c.E} V con ${c.a}, ${c.b} y ${c.c} Ω.` }; }))],
    ['Ábrela y predice', 'Sin sorpresas', 'Calcula los tres equivalentes y predice qué hará cada carga.', 'Voltaje: terminales abiertas. Resistencia: fuentes apagadas.', capturar(CJ.flatMap((c, k) => [
      { t: `Caja ${k + 1} abierta: calcula su equivalente`, html: caja(c), c: [['V_{Th} (V)', c.V], ['R_{Th} (Ω)', c.R]], pista: `El resistor de ${c.c} Ω no lleva corriente sin carga, pero sí cuenta en la resistencia.`, e: `${c.E} × ${c.b}/${c.a + c.b} = ${c.V} V. ${c.a} y ${c.b} Ω en paralelo son ${c.R - c.c} Ω, más ${c.c} dan ${c.R} Ω.` },
      { t: `Conecta ${c.cg[1][0]} Ω a la caja ${k + 1}`, html: equi(c.V, c.R, c.cg[1][0] + ' Ω'), c: [['Corriente en la carga (A)', c.cg[1][1]], ['Voltaje en la carga (V)', c.cg[1][2]]], pista: 'I = V_{Th}/(R_{Th} + R_L).', e: `${c.V}/(${c.R} + ${c.cg[1][0]}) = ${N(c.cg[1][1])} A.` }]))],
    ['Reto final', 'Caja abierta', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El equivalente de Thévenin es', 'Una fuente de voltaje en serie con un resistor', 'Una fuente de corriente en serie con un resistor', 'Dos resistores en paralelo', 'Una fuente ideal sola', 'La versión con corriente es la de Norton.'],
      ['V_{Th} es el voltaje entre las terminales', 'Sin carga', 'En cortocircuito', 'Con la fuente apagada', 'Con la carga máxima', 'Son terminales abiertas.'],
      ['Para hallar R_{Th}, una fuente de corriente se sustituye por', 'Un circuito abierto', 'Un cable', 'Un resistor de 1 Ω', 'Una fuente de voltaje', 'Apagada significa 0 A.'],
      ['V_{Th} = 12 V y R_{Th} = 4 Ω. Con una carga de 2 Ω circulan', '2 A', '3 A', '6 A', '1 A', '12/6 = 2 A.'],
      ['El teorema exige que el circuito sea', 'Lineal', 'Pequeño', 'De una sola fuente', 'De corriente alterna', 'Un LED adentro lo impide.'],
      ['El equivalente y el circuito original son iguales', 'Vistos desde las terminales', 'En su interior', 'En la potencia que gastan por dentro', 'Solo sin carga', 'Por dentro son distintos.']])]] });
})();
