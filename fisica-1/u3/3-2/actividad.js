(() => {
const { apoyo, sen, cosg, actividad, cuestionario, rejilla, N, azar, elige, plano, tramo, punto, vector, explorar, capturar } = DIN;
const llave = (F, r, a) => plano([-1, 7, -1.5, 5], [tramo([0, 0], [r * 10, 0], '#8b8d92', { w: 14 }), punto([0, 0], '#2b2b2e', { r: 13 }), vector([r * 10 + F / 80 * cosg(a), F / 80 * sen(a)], '#e30613', [r * 10, 0])], { num: false });
actividad({ id: '3.2', unidad: 'Unidad III. Estática del Cuerpo Rígido', tema: 'Momento de fuerza', titulo: 'Palanca y giro',
  intro: 'Una tuerca terca, una llave y un sube y baja. Haz que giren lo justo.',
  logro: 'Calculas momentos con cualquier ángulo y equilibras palancas.',
  niveles: [
    ['Aprieta y equilibra', 'Mano de mecánico', 'Resuelve tres retos.', 'El momento depende de la fuerza, la distancia y el ángulo.', explorar([
      { t: 'El tornillo pide exactamente 60 N·m. Tu mano da hasta 160 N', nota: 'La fuerza es perpendicular a la llave.', c: [['F', 'Fuerza (N)', 20, 160, 10, 100], ['r', 'Distancia (m)', .1, .6, .1, .2]], ver: v => llave(v.F, v.r, 90) + rejilla(['Momento'], [[N(v.F * v.r) + ' N·m']]), meta: v => Math.abs(v.F * v.r - 60) < 1e-6 ? '' : v.F * v.r < 60 ? 'Todavía está flojo.' : 'Demasiado: el tornillo se barre.', sol: { F: 120, r: .5 }, e: 'Hay varias soluciones: 120 · 0.5, 150 · 0.4 o 100 · 0.6.' },
      { t: 'Con 200 N a 0.4 m, encuentra un ángulo que dé 40 N·m', c: [['a', 'Ángulo con la llave (°)', 0, 180, 10, 90]], ver: v => llave(200, .4, v.a) + rejilla(['Brazo', 'Momento'], [[(.4 * sen(v.a)).toFixed(3) + ' m', (80 * sen(v.a)).toFixed(1) + ' N·m']]), meta: v => v.a === 30 || v.a === 150 ? '' : 80 * sen(v.a) > 40 ? 'Es demasiado. Inclina más la fuerza.' : 'Es muy poco. Acércate a 90°.', sol: { a: 30 }, e: '200 · 0.4 · sen 30° = 40. También funciona con 150°.' },
      { t: 'Equilibra el sube y baja', nota: 'A la izquierda hay 40 kg a 1.5 m del centro. A la derecha se sienta alguien de 25 kg.', c: [['d', 'Distancia a la derecha (m)', .2, 3, .1, 1.5]], ver: v => { const M = 25 * v.d - 60, g = Math.max(-12, Math.min(12, -M * .6)), q = x => [x * cosg(g), 1 + x * sen(g)]; return plano([-3.4, 3.4, -.3, 2.6], [tramo(q(-3), q(3), '#8b8d92', { w: 9 }), apoyo([0, 1]), punto([q(-1.5)[0], q(-1.5)[1] + .28], '#2b2b2e', { r: 15 }), punto([q(v.d)[0], q(v.d)[1] + .23], '#e30613', { r: 12 })], { num: false }) + rejilla(['Izquierda', 'Derecha'], [['40 · 1.5 = 60', `25 · ${N(v.d)} = ${N(25 * v.d)}`]]); }, meta: v => Math.abs(25 * v.d - 60) < 1e-6 ? '' : v.d < 2.4 ? 'Gana la izquierda. Aléjate del centro.' : 'Gana la derecha. Acércate al centro.', sol: { d: 2.4 }, e: '60/25 = 2.4 m. La gravedad se cancela.' }])],
    ['Fuerza por brazo', 'Buen brazo', 'Resuelve seis ejercicios.', 'El giro contrario a las manecillas es positivo.', capturar([
      () => { const F = azar(2, 9) * 10, r = elige([.2, .3, .5]); return { t: `Una fuerza de ${F} N actúa perpendicular a ${r} m del eje`, c: [['M (N·m) =', F * r]], pista: 'M = F d.', e: `${F} · ${r} = ${N(F * r)} N·m.` }; },
      { t: '120 N a 0.5 m, con 30° entre la fuerza y la barra', c: [['M (N·m) =', 30]], pista: 'Multiplica por sen 30°.', e: '120 · 0.5 · 0.5 = 30.' },
      { t: 'Dos manos aplican 25 N cada una en un volante de 0.4 m de diámetro', c: [['M (N·m) =', 10]], pista: 'Es un par: F por la distancia entre las fuerzas.', e: '25 · 0.4 = 10.' },
      { t: 'Se necesitan 90 N·m y la llave mide 0.3 m', c: [['F (N) =', 300]], pista: 'F = M/d.', e: '90/0.3 = 300 N.' },
      { t: 'Con un tubo, la misma llave llega a 0.9 m', c: [['F (N) =', 100]], pista: 'La distancia se triplicó.', e: 'La fuerza baja a la tercera parte.' },
      { t: 'Momento total: +50 N·m, -20 N·m y -45 N·m', c: [['M (N·m) =', -15]], pista: 'Suma con signos.', e: 'El cuerpo gira como las manecillas del reloj.' }])],
    ['Reto final', 'Giro perfecto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El brazo de palanca es', 'La distancia perpendicular a la línea de acción', 'El largo de la barra', 'La fuerza entre la masa', 'El ángulo de giro', 'Solo coincide con el largo si la fuerza es perpendicular.'],
      ['¿Con qué ángulo es máximo el momento?', '90°', '0°', '45°', '180°', 'sen 90° = 1.'],
      ['Si empujas una puerta hacia la bisagra', 'No gira', 'Gira más rápido', 'Gira al revés', 'Se abre con menos fuerza', 'El brazo es cero.'],
      ['La resultante de un par de fuerzas es', 'Cero', 'El doble de una fuerza', 'Igual a su momento', 'Vertical', 'Solo produce giro.'],
      ['Para aflojar una tuerca con menos fuerza conviene', 'Una llave más larga', 'Una llave más corta', 'Empujar hacia la tuerca', 'Una tuerca más pesada', 'Aumenta el brazo.'],
      ['La unidad del momento en el SI es', 'N·m', 'N/m', 'kg', 'Pa', 'Fuerza por distancia.']])]] });
})();
