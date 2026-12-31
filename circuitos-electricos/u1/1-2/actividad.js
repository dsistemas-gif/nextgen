(() => {
const { actividad, cuestionario, simular, N, azar, elige, capturar, esq } = DIN;
const lec = (P, r, n) => P[r] - P[n];
actividad({ id: '1.2', unidad: 'Unidad I. Conceptos básicos', tema: 'Voltaje', titulo: 'Punta roja, punta negra',
  intro: 'Tienes un multímetro y un circuito con puntos marcados. Decide dónde va cada punta.',
  logro: 'Calculas diferencias de potencial con su signo correcto.',
  niveles: [
    ['Consigue la lectura', 'Pulso firme', 'Coloca las puntas en tres circuitos.', 'La lectura es el potencial de la punta roja menos el de la negra.', (() => {
      const caso = (t, P, obj, sol, dib, e) => { const ops = Object.keys(P).map(k => [k, 'Punto ' + k, '']); return { t, e, sol, g: [['r', 'Punta roja', ops], ['n', 'Punta negra', ops]], ver: ({ r, n }) => { const v = lec(P, r, n); return { html: dib + `<p class="etq" style="font-size:26px;text-align:center;margin:8px 0">${N(v)} V</p>`, filas: [['V_{' + r + n + '}', `${N(P[r])} − (${N(P[n])}) = ${N(v)} V`, Math.abs(v - obj) < 1e-9, r === n ? 'Las dos puntas tocan el mismo punto.' : v === -obj ? 'El tamaño es correcto y el signo no. Intercambia las puntas.' : `Se busca ${N(obj)} V.`]] }; } }; };
      const d1 = esq(9, 5, [['V', 2, 1, 2, 4, '9 V', 'iz'], ['W', [2, 1], [6, 1]], ['R', 6, 1, 6, 2.5], ['R', 6, 2.5, 6, 4], ['W', [2, 4], [6, 4]], ['N', 6, 1, 'A: 9 V', 'de'], ['N', 6, 2.5, 'B: 6 V', 'de'], ['N', 6, 4, 'C: 0 V', 'de'], ['G', 4, 4]]);
      const d2 = esq(9, 7, [['V', 3, .8, 3, 3.3, '12 V', 'iz'], ['V', 3, 3.3, 3, 5.8, '5 V', 'iz'], ['W', [3, 3.3], [5.5, 3.3]], ['N', 3, .8, 'A: 12 V', 'de'], ['N', 5.5, 3.3, 'B: 0 V', 'de'], ['N', 3, 5.8, 'C: −5 V', 'de'], ['G', 4.4, 3.3]]);
      return simular([
        caso('Haz que el multímetro marque 6 V', { A: 9, B: 6, C: 0 }, 6, { r: 'B', n: 'C' }, d1, 'De B a C se pierden 6 V.'),
        caso('Haz que marque −3 V', { A: 9, B: 6, C: 0 }, -3, { r: 'B', n: 'A' }, d1, 'La punta negra está en el potencial mayor.'),
        caso('Consigue la lectura más alta posible: 17 V', { A: 12, B: 0, C: -5 }, 17, { r: 'A', n: 'C' }, d2, '12 − (−5) = 17 V. Un potencial negativo aumenta la diferencia.')]); })()],
    ['Anticipa el número', 'Lector de potenciales', 'Calcula seis lecturas y energías.', 'Resta siempre en el orden de los subíndices.', capturar([
      () => { const a = azar(1, 12), b = azar(13, 24); return { t: `V_A = ${a} V y V_B = ${b} V`, c: [['V_{AB} (V)', a - b], ['V_{BA} (V)', b - a]], pista: 'V_{AB} = V_A − V_B.', e: 'Son del mismo tamaño y signo contrario.' }; },
      () => { const a = azar(2, 9), b = -azar(2, 9); return { t: `V_A = ${a} V y V_B = −${-b} V`, c: [['V_{AB} (V)', a - b]], pista: 'Restar un negativo es sumar.', e: `${a} + ${-b} = ${a - b} V.` }; },
      () => { const v = elige([3, 5, 9, 12]), q = azar(2, 9); return { t: `Una fuente de ${v} V mueve ${q} C`, c: [['Energía (J)', v * q]], pista: 'W = V·Q.', e: `${v} × ${q} = ${v * q} J.` }; },
      { t: 'Cuatro pilas de 1.5 V en serie, una colocada al revés', c: [['Voltaje total (V)', 3]], pista: 'Tres suman y una resta.', e: '4.5 − 1.5 = 3 V.' },
      { t: 'V_{AB} = 4 V y V_{BC} = 3 V', c: [['V_{AC} (V)', 7]], pista: 'Las diferencias se encadenan.', e: 'V_{AC} = V_{AB} + V_{BC}.' },
      { t: 'Una etiqueta pide 12 V ± 10%', c: [['Mínimo (V)', 10.8], ['Máximo (V)', 13.2]], pista: 'El 10% de 12 es 1.2.', e: 'Una lectura de 9.4 V está fuera de rango.' }])],
    ['Reto final', 'Potencial máximo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un volt equivale a', 'Un joule por coulomb', 'Un coulomb por segundo', 'Un joule por segundo', 'Un ampere por ohm', 'Es energía por cada unidad de carga.'],
      ['El voltímetro se conecta', 'En paralelo', 'En serie', 'En lugar de la carga', 'Con el circuito abierto', 'Una punta en cada punto.'],
      ['¿Por qué un pájaro en un solo cable no recibe descarga?', 'Sus patas están casi al mismo potencial', 'Sus patas son de plástico', 'La corriente es alterna', 'Es muy ligero', 'Sin diferencia de potencial apreciable no circula corriente por él.'],
      ['La tierra de un circuito es', 'El punto al que se asignan 0 V', 'El punto con más voltaje', 'Siempre el suelo', 'El cable rojo', 'Es una referencia elegida.'],
      ['Si cambias la referencia de lugar,', 'Las diferencias de potencial no cambian', 'Todo vale cero', 'Las diferencias se duplican', 'La fuente se invierte', 'Cambian los potenciales, no sus restas.'],
      ['Una pila sin conectar a nada', 'Conserva su voltaje', 'Tiene corriente, pero no voltaje', 'Marca siempre cero', 'Se descarga en segundos', 'El voltaje existe aunque no haya corriente.']])]] });
})();
