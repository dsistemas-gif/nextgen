(() => {
const { actividad, cuestionario, simular, barra, N, elige, capturar } = DIN;
const RG = { l: ['Regulador lineal', null], c: ['Conmutado sencillo', .85], p: ['Conmutado de alta calidad', .94] };
const etapa = (k, ent, sal) => RG[k][1] ?? sal / ent;
actividad({ id: '3.5', unidad: 'Unidad III. Teoremas y potencia', tema: 'Eficiencia en circuitos', titulo: 'Cada watt cuenta',
  intro: 'Entre el contacto y el circuito hay varias etapas y todas cobran. Reduce lo que se pierde.',
  logro: 'Calculas la eficiencia de una cadena y conviertes sus pérdidas en dinero.',
  niveles: [
    ['Arma la cadena', 'Cadena eficiente', 'Diseña la alimentación de tres equipos.', 'Las eficiencias se multiplican. La de un regulador lineal es el voltaje de salida entre el de entrada.', (() => {
      const F = { b: ['80 PLUS básica', .8, 0], g: ['80 PLUS Gold', .9, 400], t: ['80 PLUS Titanium', .94, 1100] }, prec = { l: 20, c: 60, p: 140 };
      const caso = (t, nota, ent, sal, P, eta, max, sol, e) => ({ t, nota, e, sol, g: [['f', 'Fuente principal', Object.entries(F).map(([k, x]) => [k, x[0], `${Math.round(x[1] * 100)}%, ${x[2] ? `cuesta ${x[2]} pesos más` : 'sin costo extra'}`])], ['r', `Regulador de ${ent} a ${sal} V`, Object.entries(RG).map(([k, x]) => [k, x[0], `${x[1] ? Math.round(x[1] * 100) + '%' : N(sal) + '/' + ent}, ${prec[k]} pesos`])]],
        ver: ({ f, r }) => { const a = F[f][1], b = etapa(r, ent, sal), n = a * b, en = P / n, c = F[f][2] + prec[r]; return { html: barra('Entrada', en, Math.max(en, P / .3), N(Math.round(en * 10) / 10) + ' W') + barra('Después de la fuente', P / b, Math.max(en, P / .3), N(Math.round(P / b * 10) / 10) + ' W') + barra('Útil', P, Math.max(en, P / .3), P + ' W'), filas: [['Eficiencia total', `${Math.round(a * 100)}% × ${N(Math.round(b * 1000) / 10)}% = ${N(Math.round(n * 1000) / 10)}%`, n >= eta - 1e-9, `Se pide ${Math.round(eta * 100)}% o más. Mejora primero la etapa más débil.`], ['Calor', N(Math.round((en - P) * 10) / 10) + ' W'], ['Costo adicional', c + ' pesos', c <= max, `El presupuesto es de ${max} pesos.`]] }; } });
      return simular([
        caso('Cámara de 10 W a 5 V', 'La fuente entrega 12 V. Se pide 65% o más y hay 100 pesos.', 12, 5, 10, .65, 100, { f: 'b', r: 'c' }, 'El regulador lineal solo aprovechaba 42%. Cambiar esa etapa fue lo más barato: 80% × 85% = 68%.'),
        caso('Servidor pequeño de 60 W a 3.3 V', 'La fuente entrega 12 V. Se pide 84% o más y hay 600 pesos.', 12, 3.3, 60, .84, 600, { f: 'g', r: 'p' }, '90% × 94% = 84.6%.'),
        caso('Sensor de precisión de 1 W a 4.5 V', 'La fuente entrega 5 V. Se pide 70% o más y hay 50 pesos.', 5, 4.5, 1, .7, 50, { f: 'b', r: 'l' }, 'Si la diferencia de voltaje es pequeña, el lineal rinde bien: 4.5/5 = 90%. Además produce menos ruido eléctrico.')]); })()],
    ['Del calor al recibo', 'Ahorro calculado', 'Calcula eficiencias y ahorro anual en seis ejercicios.', 'Un año tiene 8760 horas.', capturar([
      () => { const n = elige([60, 70, 75, 80, 90]), P = elige([20, 40, 60, 100]); return { t: `Un equipo recibe ${P} W y entrega ${N(P * n / 100)} W`, c: [['Eficiencia (%)', n], ['Calor (W)', P - P * n / 100]], pista: 'Salida entre entrada.', e: `${N(P * n / 100)}/${P} = ${n}%.` }; },
      () => { const a = elige([80, 90, 95]), b = elige([50, 80, 90]); return { t: `Dos etapas de ${a}% y ${b}% en cascada`, c: [['Eficiencia total (%)', a * b / 100]], pista: 'Multiplica, no promedies.', e: `${a / 100} × ${b / 100} = ${N(a * b / 10000)}.` }; },
      { t: 'Regulador lineal de 9 V a 3 V con 0.2 A', c: [['Eficiencia (%)', 33.333], ['Calor (W)', 1.2]], pista: 'La corriente de entrada y la de salida son casi iguales.', e: '3/9 = 33.3%. El calor es (9 − 3) × 0.2 = 1.2 W.' },
      { t: 'Un módem desperdicia 5 W todo el año', c: [['Energía perdida (kWh al año)', 43.8]], pista: '5 × 8760/1000.', e: '43.8 kWh.' },
      { t: 'Un equipo útil de 90 W cambia su fuente de 75% por una de 90%', nota: 'Trabaja todo el año y cada kWh cuesta 2.50 pesos. Escribe números enteros en watts y con un decimal en kWh.', c: [['Entrada antes (W)', 120], ['Entrada después (W)', 100], ['Ahorro (kWh al año)', 175.2], ['Ahorro (pesos al año)', 438]], pista: '90/0.75 y 90/0.90. Después multiplica por 8.76.', e: '20 W durante 8760 h son 175.2 kWh, es decir, 438 pesos.' },
      { t: 'La fuente nueva costó 657 pesos', nota: 'Usa el ahorro anterior: 438 pesos al año.', c: [['Años para recuperar la inversión', 1.5]], pista: 'Costo entre ahorro anual.', e: '657/438 = 1.5 años.' }])],
    ['Reto final', 'Eficiencia total', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La eficiencia es', 'Potencia de salida entre potencia de entrada', 'Potencia de entrada entre potencia de salida', 'Voltaje por corriente', 'Pérdida entre salida', 'Nunca pasa de 100%.'],
      ['Tres etapas de 90% en cascada dan cerca de', '73%', '90%', '270%', '30%', '0.9 × 0.9 × 0.9 = 0.729.'],
      ['Un regulador lineal de 12 V a 3 V no puede pasar de', '25%', '75%', '90%', '50%', '3/12.'],
      ['Un convertidor conmutado rinde más porque', 'Almacena y entrega energía en lugar de quemar el sobrante', 'Usa menos cables', 'Aumenta la potencia', 'No tiene componentes', 'Enciende y apaga con rapidez.'],
      ['Conviene un regulador lineal cuando', 'La diferencia de voltaje es pequeña y la carga, ligera', 'La carga es de cientos de watts', 'La batería debe durar mucho y la caída es grande', 'Se quiere calentar el gabinete', 'Es simple y silencioso.'],
      ['Una fuente de 1000 W alimenta un equipo de 100 W. Lo más probable es que', 'Trabaje en una zona poco eficiente', 'Rinda al máximo', 'Entregue 1000 W', 'Se apague', 'Las fuentes rinden mejor cerca de la mitad de su carga.']])]] });
})();
