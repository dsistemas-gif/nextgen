(() => {
const { actividad, cuestionario, barra, N, azar, elige, explorar, capturar } = DIN;
const kwh = L => L.reduce((a, [w, h]) => a + w * h * 30 / 1000, 0);
const consumo = (A, max) => v => { const L = A.map(([n, w, id]) => [n, w, v[id], w * v[id] * 30 / 1000]), t = L.reduce((a, x) => a + x[3], 0); return L.map(x => barra(x[0], x[3], max, N(x[3]) + ' kWh')).join('') + barra('Total del mes', t, max, N(t) + ' kWh de ' + max, t > max); };
actividad({ id: '1.4', unidad: 'Unidad I. Conceptos básicos', tema: 'Potencia y energía', titulo: 'Recibo de energía',
  intro: 'Tienes un presupuesto mensual de kilowatt-horas. Reparte las horas de uso sin pasarte.',
  logro: 'Conviertes potencia y tiempo en energía y sabes qué aparato pesa más en el recibo.',
  niveles: [
    ['Presupuesto mensual', 'Buen administrador', 'Cumple dos presupuestos.', 'Las horas son por día y el mes tiene 30 días.', explorar([
      { t: 'Oficina en casa: 30 kWh al mes', nota: 'La laptop se necesita 6 horas o más y el módem no se apaga.', c: [['l', 'Laptop de 65 W (h)', 0, 12, 1, 10], ['f', 'Focos de 40 W en total (h)', 0, 12, 1, 8], ['m', 'Módem de 10 W (h)', 0, 24, 1, 24], ['a', 'Ventilador de 60 W (h)', 0, 12, 1, 8]], ver: consumo([['Laptop', 65, 'l'], ['Focos', 40, 'f'], ['Módem', 10, 'm'], ['Ventilador', 60, 'a']], 30), meta: v => v.m < 24 ? 'El módem debe quedar encendido todo el día.' : v.l < 6 ? 'La laptop necesita al menos 6 horas.' : v.f < 4 ? 'Se necesita luz al menos 4 horas.' : kwh([[65, v.l], [40, v.f], [10, v.m], [60, v.a]]) > 30 ? 'Todavía pasas de 30 kWh.' : '', sol: { l: 6, f: 4, m: 24, a: 3 }, e: 'El módem gasta poco por hora, pero nunca descansa: 7.2 kWh.' },
      { t: 'Papelería: baja de 45 kWh al mes', nota: 'La copiadora debe trabajar 0.5 horas o más. El letrero, 4 horas o más.', c: [['c', 'Copiadora de 1200 W (h)', 0, 3, .25, .5], ['s', 'Letrero de 80 W (h)', 0, 24, 1, 24]], ver: consumo([['Copiadora', 1200, 'c'], ['Letrero', 80, 's']], 45), meta: v => v.c < .5 ? 'La copiadora debe trabajar al menos media hora.' : v.s < 4 ? 'El letrero debe encender al menos 4 horas.' : kwh([[1200, v.c], [80, v.s]]) >= 45 ? 'Todavía no bajas de 45 kWh. ¿Quién gasta más?' : '', sol: { c: .5, s: 10 }, e: 'El letrero olvidado gastaba más que la copiadora.' }])],
    ['Watts y pesos', 'Cuentas claras', 'Resuelve seis cálculos.', 'Elige la fórmula según los datos.', capturar([
      () => { const v = elige([5, 9, 12, 24]), i = azar(2, 8); return { t: `Una carga de ${v} V toma ${i} A`, c: [['Potencia (W)', v * i]], pista: 'P = V·I.', e: `${v} × ${i} = ${v * i} W.` }; },
      () => { const i = azar(2, 5), r = azar(2, 9); return { t: `Por un resistor de ${r} Ω pasan ${i} A`, c: [['Potencia (W)', i * i * r]], pista: 'P = I²·R.', e: `${i}² × ${r} = ${i * i * r} W.` }; },
      () => { const v = azar(2, 6) * 2, r = elige([2, 4]); return { t: `Un resistor de ${r} Ω se conecta a ${v} V`, c: [['Potencia (W)', v * v / r]], pista: 'P = V²/R.', e: `${v}²/${r} = ${v * v / r} W.` }; },
      () => { const w = azar(2, 15) * 100, h = azar(2, 10); return { t: `Un aparato de ${w} W trabaja ${h} horas`, c: [['Energía (kWh)', w * h / 1000]], pista: 'Convierte los watts a kilowatts.', e: `${N(w / 1000)} × ${h} = ${N(w * h / 1000)} kWh.` }; },
      { t: 'Un foco de 100 W se cambia por uno LED de 10 W. Se usa 5 h al día, 30 días', c: [['Ahorro (kWh)', 13.5]], pista: 'La diferencia es de 90 W.', e: '0.09 × 150 = 13.5 kWh al mes.' },
      { t: 'El voltaje de un resistor de 3 W se duplica', c: [['Nueva potencia (W)', 12]], pista: 'La potencia depende del cuadrado del voltaje.', e: '3 × 2² = 12 W.' }])],
    ['Reto final', 'Cero desperdicio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La potencia es', 'El ritmo al que se usa la energía', 'La energía acumulada', 'La carga por segundo', 'El voltaje por metro', 'Se mide en joules por segundo.'],
      ['El kilowatt-hora mide', 'Energía', 'Potencia', 'Corriente', 'Tiempo', 'Es potencia multiplicada por tiempo.'],
      ['¿Qué fórmula vale para cualquier elemento?', 'P = V·I', 'P = I²·R', 'P = V²/R', 'P = R/V', 'Las otras dos suponen un resistor.'],
      ['Una batería que se está cargando', 'Absorbe potencia', 'Entrega potencia', 'No tiene potencia', 'Tiene resistencia cero', 'La corriente entra por su terminal positiva.'],
      ['¿Qué gasta más en un mes?', 'Un letrero de 80 W encendido siempre', 'Una copiadora de 1200 W, 20 min al día', 'Un foco de 9 W, 5 h al día', 'Un módem de 10 W, todo el día', 'El letrero gasta 57.6 kWh y la copiadora, 12.'],
      ['El efecto Joule es', 'El calentamiento de un conductor con corriente', 'La luz de un LED', 'El giro de un motor', 'La carga de una batería', 'Se calcula con I²R.']])]] });
})();
