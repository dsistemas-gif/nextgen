(() => {
const { actividad, cuestionario, simular, N, azar, capturar, esq } = DIN;
const CM = [[24, 3, 10, 6, 4], [14, 4, 12, 1, 3], [16, 1, 4, 8, 4], [12, 2, 6, 1, 2]];
const mix = ([E, a, b, c, d], junto) => esq(10, 5, [['V', 1.6, 1, 1.6, 4, E + ' V', 'iz'], ['R', 1.6, 1, 4.6, 1, a + ' Ω'], ['R', 4.6, 1, 4.6, 4, b + ' Ω', 'iz'], ...(junto ? [['W', [4.6, 1], [8, 1]], ['R', 8, 1, 8, 4, c + d + ' Ω', 'de', '#e30613']] : [['R', 4.6, 1, 8, 1, c + ' Ω'], ['R', 8, 1, 8, 4, d + ' Ω', 'de']]), ['W', [1.6, 4], [8, 4]], ['N', 4.6, 1, '', 'ar'], ['N', 4.6, 4, '', 'ab']]);
const par = (x, y) => x * y / (x + y);
const mixr = ([E, a, b, c, d]) => { const p = par(b, c + d), R = a + p, I = E / R, V = I * p; return { p, R, I, V, ib: V / b, ic: V / (c + d) }; };
actividad({ id: '2.3', unidad: 'Unidad II. Técnicas de análisis', tema: 'Circuitos mixtos', titulo: 'Reduce y regresa',
  intro: 'Primero encoges el circuito hasta dejar un resistor. Luego haces el viaje de vuelta.',
  logro: 'Reduces circuitos mixtos y obtienes la corriente y el voltaje de cada resistor.',
  niveles: [
    ['Viaje de ida', 'Reductor', 'Reduce tres circuitos.', 'Empieza lejos de la fuente. Elige el primer grupo y después la equivalente total.', simular([0, 1, 2].map(k => {
      const C = CM[k], [E, a, b, c, d] = C, q = mixr(C), ops = [...new Set([q.R, a + b + c + d, a + b, q.p])].sort((x, y) => x - y);
      return { t: `Circuito ${k + 1}: encuentra la equivalente`, e: `${c} + ${d} = ${c + d} Ω. En paralelo con ${b} Ω: ${N(q.p)} Ω. En serie con ${a} Ω: ${N(q.R)} Ω.`, sol: { g: 'c', r: String(q.R) }, g: [['g', 'Primer grupo que se reduce', [['a', `${a} Ω y ${b} Ω en serie`, ''], ['b', `${b} Ω y ${d} Ω en paralelo`, ''], ['c', `${c} Ω y ${d} Ω en serie`, '']]], ['r', 'Equivalente total', ops.map(x => [String(x), N(x) + ' Ω', ''])]],
        ver: ({ g, r }) => ({ html: mix(C, g === 'c'), filas: [['Primer grupo', { a: 'No es serie', b: 'No es paralelo', c: `Serie: ${c + d} Ω` }[g], g === 'c', g === 'a' ? 'Entre esos dos resistores hay un nodo del que sale otra rama. No llevan la misma corriente.' : 'Esos dos resistores solo comparten un nodo. Para estar en paralelo deben compartir los dos.'], ['Equivalente total', N(+r) + ' Ω', +r === q.R, +r === q.p ? `Falta sumar el resistor de ${a} Ω.` : 'Combina en paralelo y al final suma el resistor de la entrada.']] }) }; }))],
    ['Viaje de regreso', 'De ida y vuelta', 'Recupera corrientes y voltajes en cinco circuitos.', 'En serie se conserva la corriente. En paralelo se conserva el voltaje.', capturar([
      ...[3, 0, 1, 2].map(k => () => { const f = azar(1, 3), C = [CM[k][0] * f, ...CM[k].slice(1)], [E, a, b, c, d] = C, q = mixr(C); return { t: `Regresa: la equivalente es de ${N(q.R)} Ω`, html: mix(C), c: [['Corriente total (A)', q.I], [`Voltaje en ${b} Ω, al centro (V)`, q.V], [`Corriente en ${b} Ω (A)`, q.ib], [`Corriente en la rama de ${c} + ${d} Ω (A)`, q.ic]], pista: `Resta a ${E} V la caída del resistor de ${a} Ω.`, e: `${E}/${N(q.R)} = ${N(q.I)} A. Quedan ${E} − ${N(q.I * a)} = ${N(q.V)} V. Las ramas suman ${N(q.ib)} + ${N(q.ic)} = ${N(q.I)} A.` }; }),
      { t: 'Un letrero tiene tres grupos en paralelo. Cada grupo es de dos resistores de 100 Ω en serie', c: [['Equivalente (Ω)', 66.667], ['Con un grupo abierto (Ω)', 100]], pista: 'Cada grupo mide 200 Ω.', e: '200/3 = 66.7 Ω y 200/2 = 100 Ω. La medición revela la falla.' }])],
    ['Reto final', 'Topólogo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Dos resistores están en paralelo si', 'Comparten los dos nodos', 'Están dibujados juntos', 'Comparten un nodo', 'Tienen el mismo valor', 'Manda la conexión, no el dibujo.'],
      ['Dos resistores están en serie si', 'Comparten un nodo al que nadie más llega', 'Comparten cualquier nodo', 'Están en la misma línea', 'Suman 100 Ω', 'Así llevan la misma corriente.'],
      ['La reducción empieza', 'Lejos de la fuente', 'En la fuente', 'En el resistor mayor', 'En cualquier punto', 'Se avanza hacia la fuente.'],
      ['Al regresar por un grupo en serie se conserva', 'La corriente', 'El voltaje', 'La potencia', 'Nada', 'Con ella se calcula cada voltaje.'],
      ['¿Qué circuito no se reduce por serie y paralelo?', 'Un puente con una rama central', 'Tres resistores en serie', 'Dos ramas con dos resistores cada una', 'Un divisor con carga', 'Para él están las leyes de Kirchhoff.'],
      ['3 Ω en serie con dos de 10 Ω en paralelo dan', '8 Ω', '23 Ω', '13 Ω', '1.9 Ω', '10/2 = 5, más 3.']])]] });
})();
