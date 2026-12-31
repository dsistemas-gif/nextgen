(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, explorar, capturar, esq } = DIN;
const nv = (L, J = 0) => v => { const I = L.map(([E, R]) => (v.V - E) / R), S = I.reduce((a, b) => a + b, 0) - J, C = [4.6, 3.4], nm = E => N(E) + ' V', P = [[1.2, 3.4], [8, 3.4], [4.6, 6]], g = [];
  L.forEach(([E, R], k) => { const p = P[k], hor = k < 2; g.push(['R', C[0], C[1], p[0], p[1], R + ' Ω', hor ? 'ab' : 'iz'], ['O', p[0], p[1]]); if (!hor) g.push(['G', p[0], p[1]]); else g.push(['T', p[0], p[1] + .7, nm(E), '#2b2b2e']); const i = I[k], u = hor ? [[C[0] + (k ? .8 : -.8), 2.7], [C[0] + (k ? 2.6 : -2.6), 2.7]] : [[5.3, 4], [5.3, 5.5]], a = i >= 0 ? u : [u[1], u[0]]; if (Math.abs(i) > 1e-9) g.push(['F', ...a[0], ...a[1], N(Math.abs(i)) + ' A', hor ? 'ar' : 'de']); });
  if (J) g.push(['F', 4.6, .5, 4.6, 3.2, '', 'de'], ['T', 5.4, 1.1, J + ' A', '#e30613']);
  return esq(9.4, 6.8, [...g, ['N', ...C], ['T', C[0], J ? .2 : 2.5, `V = ${N(v.V)} V`, '#e30613']]) + rejilla(['Rama', 'Sale (A)'], [...L.map(([E], k) => [E ? `Hacia ${nm(E)}` : 'Hacia tierra', N(I[k])]), ...(J ? [['Fuente de corriente', N(-J)]] : []), ['Suma', N(S)]], i => i === L.length + (J ? 1 : 0)); };
const metaN = (L, J = 0) => v => { const S = L.reduce((a, [E, R]) => a + (v.V - E) / R, 0) - J; return Math.abs(S) < 1e-6 ? '' : S > 0 ? `Salen ${N(S)} A de más. Baja el voltaje del nodo.` : `Entran ${N(-S)} A de más. Sube el voltaje del nodo.`; };
const cN = (L, J, a, b, s, i, t, nota, V, e) => ({ t, nota, c: [['V', 'Voltaje del nodo (V)', a, b, s, i]], ver: nv(L, J), meta: metaN(L, J), sol: { V }, e });
actividad({ id: '2.8', unidad: 'Unidad II. Técnicas de análisis', tema: 'LCK en nodos', titulo: 'Corrientes que salen',
  intro: 'El voltaje de un nodo se acomoda hasta que entra tanta corriente como sale. Muévelo tú.',
  logro: 'Escribes corrientes a partir de voltajes y resuelves un nodo con LCK.',
  niveles: [
    ['Equilibra el nodo', 'Nodo en calma', 'Encuentra el voltaje de tres nodos.', 'Las flechas muestran el sentido real. La tabla cuenta como positivas las corrientes que salen.', explorar([
      cN([[12, 2], [6, 3], [0, 6]], 0, 0, 14, 1, 2, 'Tres vecinos: 12 V, 6 V y tierra', 'Antes de mover el control, estima entre qué valores debe quedar.', 8, '(V − 12)/2 + (V − 6)/3 + V/6 = 0. Resulta V = 8.'),
      cN([[10, 5], [0, 5]], 1, 0, 14, .5, 4, 'Una fuente de corriente mete 1 A al nodo', 'El vecino de la derecha está a 0 V.', 7.5, '(V − 10)/5 + V/5 = 1. Sin la fuente de corriente serían 5 V.'),
      cN([[12, 6], [-6, 3], [0, 2]], 0, -8, 12, 1, 5, 'Un vecino negativo: 12 V, −6 V y tierra', '', 0, 'Entran 2 A desde los 12 V y salen 2 A hacia los −6 V. El nodo queda en 0 V sin estar unido a tierra con un cable.')])],
    ['De voltajes a corrientes', 'Buen signo', 'Resuelve seis cálculos.', 'El voltaje de tu nodo siempre va primero.', capturar([
      () => { const r = azar(2, 5), i = azar(1, 5), w = azar(1, 9); return { t: `V = ${w + i * r} V. El vecino está a ${w} V y los une ${r} Ω`, c: [['Corriente que sale de V (A)', i]], pista: '(V − vecino)/R.', e: `(${w + i * r} − ${w})/${r} = ${i} A.` }; },
      () => { const r = azar(2, 5), i = azar(1, 5), w = azar(1, 9); return { t: `V = ${w} V. El vecino está a ${w + i * r} V y los une ${r} Ω`, c: [['Corriente que sale de V (A)', -i]], pista: 'El vecino tiene más voltaje.', e: `(${w} − ${w + i * r})/${r} = −${i} A. En realidad entra.` }; },
      () => { const [E, a, b, V] = elige([[12, 1, 2, 8], [12, 2, 4, 8], [15, 2, 3, 9], [20, 1, 4, 16], [18, 6, 3, 6]]); return { t: `Un nodo se une a ${E} V con ${a} Ω y a tierra con ${b} Ω`, c: [['V (V)', V]], pista: `(V − ${E})/${a} + V/${b} = 0.`, e: `Es un divisor: ${E} × ${b}/${a + b} = ${V} V.` }; },
      { t: 'Nodo unido a 20 V con 2 Ω, a 8 V con 4 Ω y a tierra con 4 Ω', c: [['V (V)', 12], ['Sale hacia 8 V (A)', 1], ['Sale hacia tierra (A)', 3]], pista: 'Multiplica la ecuación por 4.', e: '2(V − 20) + (V − 8) + V = 0, así que V = 12 V.' },
      { t: 'Al nodo entran 3 A de una fuente. Hay 4 Ω y 12 Ω a tierra', c: [['V (V)', 9]], pista: 'V/4 + V/12 = 3.', e: '4 Ω y 12 Ω en paralelo son 3 Ω. 3 × 3 = 9 V.' },
      { t: 'Tres resistores iguales unen el nodo con 9 V, 6 V y 3 V', c: [['V (V)', 6]], pista: 'Con resistores iguales es un promedio.', e: '(9 + 6 + 3)/3 = 6 V.' }])],
    ['Reto final', 'Nodo resuelto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La corriente que sale de V_1 hacia V_2 por R es', '(V_1 − V_2)/R', '(V_2 − V_1)/R', 'V_1·V_2/R', '(V_1 + V_2)/R', 'Mi nodo va primero.'],
      ['Un término negativo en el resultado indica que', 'La corriente entra al nodo', 'La ecuación está mal', 'El resistor está quemado', 'El vecino es tierra', 'Se supuso que todas salen.'],
      ['Un nodo tiene vecinos de 5 V y 9 V y solo resistores. Su voltaje', 'Está entre 5 y 9 V', 'Es de 14 V', 'Es mayor que 9 V', 'Es negativo', 'Es un promedio ponderado.'],
      ['En el promedio pesa más el vecino con', 'Menor resistencia', 'Mayor resistencia', 'Mayor voltaje', 'Menor voltaje', 'Está conectado con más fuerza.'],
      ['Una fuente de corriente que entra con 2 A aparece en la suma de salidas como', '−2', '+2', '2R', '0', 'Entrar es salir con signo menos.'],
      ['Si el vecino es tierra, la corriente que sale es', 'V/R', 'V·R', '−V/R', 'R/V', 'El vecino vale 0 V.']])]] });
})();
