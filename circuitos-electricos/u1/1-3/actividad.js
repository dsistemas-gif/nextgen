(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, explorar, capturar } = DIN;
const MAT = [['Cobre', 1.68e-8, .0039], ['Aluminio', 2.65e-8, .0039], ['Nicromo', 1e-6, .0004]];
const resA = v => MAT[v.m - 1][1] * v.l / (v.a * 1e-6);
const verA = v => { const h = 14 + v.a * 26, l = 40 + v.l * 13, c = ['#c8733a', '#b9bcc2', '#8d8f99'][v.m - 1]; return `<svg class="plano" viewBox="0 0 400 150" role="img" aria-label="Alambre"><rect x="${200 - l / 2}" y="${75 - h / 2}" width="${l}" height="${h}" rx="${h / 2}" fill="${c}" stroke="#2b2b2e" stroke-width="2"/><ellipse cx="${200 + l / 2 - h * .18}" cy="75" rx="${h * .18}" ry="${h / 2}" fill="#fff" stroke="#2b2b2e" stroke-width="2"/><text x="200" y="142" text-anchor="middle" font-size="15" font-weight="700" fill="#2b2b2e">${MAT[v.m - 1][0]}, ${N(v.l)} m, ${N(v.a)} mm²</text></svg>` + rejilla(['Resistividad (Ω·m)', 'Resistencia'], [[MAT[v.m - 1][1].toExponential(2).replace('e-', ' × 10^-').replace(/\^-(\d+)/, '^{−$1}'), N(resA(v)) + ' Ω']]); };
const metaA = (a, b) => v => { const r = resA(v); return r < a ? 'La resistencia es muy baja. Alarga el alambre, adelgázalo o cambia el material.' : r > b ? 'La resistencia es muy alta. Acorta el alambre, engrósalo o cambia el material.' : ''; };
const ctrA = (m, l, a) => [['m', 'Material: 1 cobre, 2 aluminio, 3 nicromo', 1, 3, 1, m], ['l', 'Largo (m)', 1, 20, 1, l], ['a', 'Área (mm²)', .1, 2, .1, a]];
actividad({ id: '1.3', unidad: 'Unidad I. Conceptos básicos', tema: 'Resistencia', titulo: 'Fábrica de resistencias',
  intro: 'Recibes pedidos de alambre con una resistencia exacta. Elige material, largo y grosor.',
  logro: 'Predices cómo cambia la resistencia con la forma, el material y la temperatura.',
  niveles: [
    ['Pedidos a la medida', 'Fabricante', 'Cumple tres pedidos.', 'Mueve un control a la vez y observa qué tanto cambia la resistencia.', explorar([
      { t: 'Un cable con menos de 0.1 Ω y al menos 10 m', nota: 'Debe transportar energía sin desperdiciarla.', c: ctrA(3, 4, .5), ver: verA, meta: v => v.l < 10 ? 'El cable debe medir 10 m o más.' : resA(v) >= .1 ? 'Todavía tiene 0.1 Ω o más. Cambia el material o aumenta el área.' : '', sol: { m: 1, l: 10, a: 1.8 }, e: 'Los cables se hacen de buen conductor y con área suficiente.' },
      { t: 'Un calefactor de 19 a 21 Ω', c: ctrA(1, 5, 1), ver: verA, meta: metaA(19, 21), sol: { m: 3, l: 6, a: .3 }, e: 'Con cobre harían falta cientos de metros. El nicromo lo logra en pocos.' },
      { t: 'Una muestra de cobre de 0.8 a 1 Ω', c: ctrA(1, 2, 1.5), ver: v => verA(v), meta: v => v.m !== 1 ? 'El pedido pide cobre.' : metaA(.8, 1)(v), sol: { m: 1, l: 11, a: .2 }, e: 'Largo y delgado: las dos cosas aumentan la resistencia.' }])],
    ['Proporciones y calor', 'Ojo clínico', 'Resuelve seis cálculos.', 'Muchos se contestan con proporciones.', capturar([
      () => { const r = azar(2, 9), k = azar(2, 5); return { t: `Un alambre de ${r} Ω se hace ${k} veces más largo`, c: [['Resistencia (Ω)', r * k]], pista: 'Es proporcional al largo.', e: `${r} × ${k} = ${r * k} Ω.` }; },
      () => { const r = azar(2, 9); return { t: `Un alambre de ${r * 4} Ω se cambia por otro igual con el doble de diámetro`, c: [['Resistencia (Ω)', r]], pista: 'El área depende del cuadrado del diámetro.', e: 'El área aumenta cuatro veces y la resistencia baja a la cuarta parte.' }; },
      () => { const r = elige([2, 4, 5, 10, 20]); return { t: `¿Cuál es la conductancia de ${r} Ω?`, c: [['Conductancia (S)', 1 / r]], pista: 'G = 1/R.', e: `1/${r} = ${N(1 / r)} S.` }; },
      { t: 'Un devanado de cobre mide 20 Ω a 20 °C. ¿Cuánto mide a 120 °C?', nota: 'Usa α = 0.0039 por grado.', c: [['Resistencia (Ω)', 27.8]], pista: '20 [1 + 0.0039 (100)].', e: 'Aumentó 39%.' },
      { t: 'Alambre de cobre de 50 m y 1 mm²', nota: 'ρ = 1.68 × 10^{−8} Ω·m.', c: [['Resistencia (Ω)', .84]], pista: '1 mm² = 10^{−6} m².', e: '1.68 × 10^{−8} × 50 / 10^{−6} = 0.84 Ω.' },
      { t: 'Un alambre de 12 Ω se corta a la mitad y los trozos se juntan lado a lado', c: [['Resistencia (Ω)', 3]], pista: 'Mitad de largo y doble de área.', e: '12/2/2 = 3 Ω, la cuarta parte.' }])],
    ['Reto final', 'Maestría en ohms', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué describe la resistividad?', 'Al material', 'Al largo del alambre', 'Al grosor del alambre', 'A la fuente', 'La resistencia describe al objeto completo.'],
      ['Al calentar un metal, su resistencia', 'Aumenta', 'Disminuye', 'Se vuelve cero', 'No cambia nunca', 'El coeficiente de temperatura es positivo.'],
      ['¿Qué material conviene para un calefactor?', 'Nicromo', 'Cobre', 'Plata', 'Vidrio', 'Su resistividad es unas 60 veces la del cobre.'],
      ['Si el largo y el área se duplican, la resistencia', 'No cambia', 'Se duplica', 'Se cuadruplica', 'Se reduce a la mitad', 'Los dos efectos se cancelan.'],
      ['¿Qué sensor responde a la luz?', 'La fotorresistencia', 'El termistor', 'La galga', 'El potenciómetro', 'El termistor responde a la temperatura.'],
      ['Un diámetro 10% menor produce una resistencia', 'Unas 23% mayor', '10% mayor', '10% menor', 'Igual', '1/0.81 = 1.23.']])]] });
})();
