(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, plano, curva, punto, explorar, capturar, esq } = DIN;
const fr = (E, r, R) => ({ i: E / (r + R), v: E * R / (r + R) });
const verF = (E, r, im) => v => { const q = fr(E, r, v.R); return esq(10, 5, [['V', 1.6, 1, 1.6, 4, E + ' V', 'iz'], ['R', 1.6, 1, 4.6, 1, r + ' Ω'], ['W', [4.6, 1], [7.6, 1]], ['R', 7.6, 1, 7.6, 4, N(v.R) + ' Ω', 'de'], ['W', [1.6, 4], [7.6, 4]], ['O', 5.4, 1], ['O', 5.4, 4], ['T', 5.4, 2.5, N(q.v) + ' V', '#e30613']]) + plano([0, im, 0, E * 1.1], [curva(i => E - i * r), punto([q.i, q.v], '#2b2b2e')], { igual: false, paso: [im / 6, E / 6], alto: 190 }) + rejilla(['Corriente (A)', 'Voltaje en terminales (V)', 'Pérdida interna (W)'], [[N(q.i), N(q.v), N(q.i * q.i * r)]]); };
actividad({ id: '1.6', unidad: 'Unidad I. Conceptos básicos', tema: 'Fuentes de voltaje y corriente', titulo: 'Fuentes bajo carga',
  intro: 'Sin carga todas las pilas presumen. Conéctales algo y verás de qué están hechas.',
  logro: 'Calculas el voltaje en terminales y la resistencia interna de una fuente.',
  niveles: [
    ['Exígele a la fuente', 'Prueba de carga', 'Cumple tres retos con cargas variables.', 'El punto negro es donde trabaja la fuente. La recta baja más si la resistencia interna es mayor.', explorar([
      { t: 'Haz que la fuente entregue 9 V en terminales', c: [['R', 'Carga (Ω)', .5, 12, .5, 12]], ver: verF(12, 1.5, 6), meta: v => { const x = fr(12, 1.5, v.R).v; return Math.abs(x - 9) < .01 ? '' : x > 9 ? 'Todavía hay más de 9 V. Pide más corriente: baja la carga.' : 'Ya bajó de 9 V. Aumenta la carga.'; }, sol: { R: 4.5 }, e: 'Circulan 2 A y la fuente pierde 3 V adentro.' },
      { t: 'Batería casi nueva: que la caída interna sea de 0.6 V', nota: 'Sin carga marca 12.6 V. Busca 12.0 V en terminales.', c: [['R', 'Carga (Ω)', 1, 10, .5, 10]], ver: verF(12.6, .15, 12), meta: v => { const x = fr(12.6, .15, v.R).v; return Math.abs(x - 12) < .01 ? '' : x > 12 ? 'La caída es menor. Baja la carga.' : 'La caída ya es mayor. Sube la carga.'; }, sol: { R: 3 }, e: 'Con 4 A y 0.15 Ω se pierden 0.6 V.' },
      { t: 'Pila gastada: el equipo necesita 1.2 V o más', nota: 'Encuentra la menor carga que todavía funciona.', c: [['R', 'Carga (Ω)', 1, 30, 1, 2]], ver: verF(1.5, 3, .5), meta: v => { const x = fr(1.5, 3, v.R).v; return x < 1.2 - 1e-9 ? 'Recibe menos de 1.2 V. Necesita una carga mayor.' : fr(1.5, 3, v.R - 1).v >= 1.2 - 1e-9 ? 'Funciona, pero hay una carga menor que también sirve.' : ''; }, sol: { R: 12 }, e: 'Solo alcanza para 0.1 A. Una pila nueva entregaría mucho más.' }])],
    ['Radiografía interna', 'Diagnóstico certero', 'Calcula seis fuentes.', 'V = E − I·r. Despeja lo que falte.', capturar([
      () => { const r = elige([.5, 1, 2]), i = azar(1, 3); return { t: `Una fuente de 12 V con r = ${r} Ω entrega ${i} A`, c: [['Voltaje en terminales (V)', 12 - r * i]], pista: 'Resta la caída interna.', e: `12 − ${i} × ${r} = ${N(12 - r * i)} V.` }; },
      () => { const i = elige([2, 4, 5, 10]), d = elige([.4, 1, 2]); return { t: `Sin carga marca 12.6 V y con ${i} A marca ${N(12.6 - d)} V`, c: [['Resistencia interna (Ω)', d / i]], pista: 'Divide la caída entre la corriente.', e: `${d}/${i} = ${N(d / i)} Ω.` }; },
      { t: 'Una fuente de 9 V con r = 1 Ω alimenta 8 Ω', c: [['Corriente (A)', 1], ['Voltaje en terminales (V)', 8]], pista: 'Las dos resistencias están en serie.', e: '9/(1 + 8) = 1 A.' },
      { t: 'Fuente de 6 V con r = 0.5 Ω en cortocircuito', c: [['Corriente (A)', 12]], pista: 'Solo queda la resistencia interna.', e: '6/0.5 = 12 A. Nunca se prueba en la práctica.' },
      { t: 'Dos baterías de 12 V con 0.1 Ω cada una, en serie', c: [['Voltaje sin carga (V)', 24], ['Resistencia interna (Ω)', .2]], pista: 'En serie se suman ambas cosas.', e: 'También se suma la resistencia interna.' },
      { t: 'Una fuente de corriente ideal de 2 A alimenta 15 Ω', c: [['Voltaje (V)', 30]], pista: 'La fuente ajusta su voltaje.', e: '2 × 15 = 30 V. Con otra carga, el voltaje cambia.' }])],
    ['Reto final', 'Fuente confiable', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Una fuente ideal de voltaje mantiene constante', 'Su voltaje', 'Su corriente', 'Su potencia', 'Su carga', 'La corriente depende de lo que se conecte.'],
      ['Al envejecer, una batería', 'Aumenta su resistencia interna', 'Pierde todo su voltaje sin carga', 'Se vuelve fuente de corriente', 'Reduce su resistencia a cero', 'Por eso debe probarse con carga.'],
      ['¿Qué fuentes pueden ir en paralelo?', 'Las de igual voltaje y tipo', 'Cualquiera', 'Una de 5 V y una de 12 V', 'Ninguna', 'Si son distintas, una se descarga en la otra.'],
      ['Una fuente ideal de corriente no debe', 'Dejarse abierta', 'Conectarse a un resistor', 'Tener carga baja', 'Estar en serie con un resistor', 'Su voltaje crecería sin control.'],
      ['El voltaje en circuito abierto es', 'Igual a E, porque no hay corriente', 'Cero', 'Igual a I·r', 'La mitad de E', 'Sin corriente no hay caída interna.'],
      ['Una fuente dependiente', 'Cambia según otra variable del circuito', 'Necesita estar conectada a la pared', 'Siempre vale cero', 'Es una batería gastada', 'Sirve para modelar transistores.']])]] });
})();
