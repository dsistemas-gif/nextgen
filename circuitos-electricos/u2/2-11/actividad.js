(() => {
const { actividad, cuestionario, simular, N, capturar, esq } = DIN;
const SN = [
  { I: 4, n: 1, a: 5, b: 2, E: 6, inv: 0, V: [10, 4] },
  { I: 6, n: 1, a: 1, b: 3, E: 6, inv: 1, V: [3, 9] },
  { I: 5, n: 2, a: 4, b: 1, E: 10, inv: 0, V: [12, 2] }];
const verS = (c, z) => esq(12, 5.6, [z ? ['Z', 6, 1.3, 3.2, 1.15] : null, ['V', c.inv ? 8 : 4, 1.3, c.inv ? 4 : 8, 1.3, c.E + ' V', 'ab'], ['R', 4, 1.3, 4, 4.7, c.a + ' Ω', 'de'], ['R', 8, 1.3, 8, 4.7, c.b + ' Ω', 'iz'], ...(c.n === 1 ? [['W', [1.4, 1.3], [4, 1.3]], ['I', 1.4, 4.7, 1.4, 1.3, c.I + ' A', 'de'], ['W', [1.4, 4.7], [8, 4.7]]] : [['W', [8, 1.3], [10.6, 1.3]], ['I', 10.6, 4.7, 10.6, 1.3, c.I + ' A', 'iz'], ['W', [4, 4.7], [10.6, 4.7]]]), ['N', 4, 1.3, 'V_1'], ['N', 8, 1.3, 'V_2'], ['G', 6, 4.7]]);
const f2 = (v, r) => r === 1 ? v : `${v}/${r}`;
actividad({ id: '2.11', unidad: 'Unidad II. Técnicas de análisis', tema: 'Supernodos', titulo: 'Supernodo',
  intro: 'Una fuente une dos nodos y nadie sabe qué corriente lleva. Encierra el problema y desaparece.',
  logro: 'Planteas la restricción y la LCK conjunta de un supernodo.',
  niveles: [
    ['Encierra y plantea', 'Frontera bien puesta', 'Plantea tres circuitos.', 'La fuente fija una resta de voltajes. La LCK cuenta solo lo que cruza la frontera.', simular(SN.map((c, k) => { const ok = c.inv ? 'b' : 'a'; return { t: `Circuito ${k + 1}`, e: `${c.inv ? `V_2 − V_1 = ${c.E}` : `V_1 − V_2 = ${c.E}`} y ${f2('V_1', c.a)} + ${f2('V_2', c.b)} = ${c.I}. Son dos ecuaciones con dos incógnitas.`, sol: { r: 'z', e: ok, l: 'a' },
      g: [['r', 'Región que encierras', [['1', 'Solo el nodo 1', ''], ['2', 'Solo el nodo 2', ''], ['z', 'Los dos nodos con su fuente', '']]], ['e', 'Ecuación de la fuente', [['a', `V_1 − V_2 = ${c.E}`, ''], ['b', `V_2 − V_1 = ${c.E}`, ''], ['c', `V_1 + V_2 = ${c.E}`, '']]], ['l', 'LCK', [['b', `${f2('V_1', c.a)} − ${f2('V_2', c.b)} = ${c.I}`, ''], ['a', `${f2('V_1', c.a)} + ${f2('V_2', c.b)} = ${c.I}`, ''], ['c', `(V_1 − V_2)/${c.E} = ${c.I}`, '']]]],
      ver: s => ({ html: verS(c, s.r === 'z'), filas: [['Región', s.r === 'z' ? 'Supernodo' : 'Un solo nodo', s.r === 'z', 'La corriente de la fuente de voltaje cruza esa frontera y no la conoces.'], ['Ecuación de la fuente', s.e === ok ? 'Correcta' : 'Incorrecta', s.e === ok, s.e === 'c' ? 'Una fuente fija la diferencia, no la suma.' : 'El nodo del lado positivo tiene el voltaje mayor.'], ['LCK', s.l === 'a' ? 'Correcta' : 'Incorrecta', s.l === 'a', s.l === 'c' ? 'La fuente de voltaje no tiene resistencia. No se puede dividir entre sus volts.' : 'Las dos corrientes de los resistores salen de la región y se suman.']] }) }; }))],
    ['Resuelve los tres', 'Supernodo dominado', 'Calcula voltajes y corrientes en cinco ejercicios.', 'Sustituye la restricción en la LCK.', capturar([
      ...SN.map((c, k) => { const [x, y] = c.V, ia = x / c.a, ib = y / c.b, j = c.n === 1 ? c.I - ia : -ia; return { t: `Circuito ${k + 1}: ${c.inv ? 'V_2 − V_1' : 'V_1 − V_2'} = ${c.E} y ${f2('V_1', c.a)} + ${f2('V_2', c.b)} = ${c.I}`, html: verS(c, true), c: [['V_1 (V)', x], ['V_2 (V)', y], ['Corriente de V_1 a V_2 por la fuente (A)', j]], pista: `Sustituye ${c.inv ? `V_2 = V_1 + ${c.E}` : `V_1 = V_2 + ${c.E}`}. Para la fuente, usa la LCK solo en el nodo 1.`, e: `Por los resistores bajan ${N(ia)} A y ${N(ib)} A, que suman ${c.I} A. ${j < 0 ? `El signo menos indica que por la fuente pasan ${N(-j)} A de V_2 a V_1.` : `Por la fuente pasan ${N(j)} A de V_1 a V_2.`}` }; }),
      { t: 'Una fuente de 9 V une el nodo 1 con tierra', nota: 'El positivo está en el nodo 1.', c: [['V_1 (V)', 9]], pista: 'Es el caso fácil.', e: 'No hace falta escribir la LCK de ese nodo.' },
      { t: 'V_1 − V_2 = 6 y V_1/3 + V_2/3 = 4', c: [['V_1 (V)', 9], ['V_2 (V)', 3]], pista: 'La suma de los voltajes es 12.', e: 'Suman 12 y su diferencia es 6: 9 V y 3 V.' }])],
    ['Reto final', 'Caso especial resuelto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un supernodo aparece cuando', 'Una fuente de voltaje une dos nodos que no son la referencia', 'Dos resistores están en serie', 'Hay una fuente a tierra', 'Un nodo une cuatro elementos', 'No se conoce la corriente de esa fuente.'],
      ['¿Por qué no se usa V/R en la fuente ideal?', 'No tiene resistencia', 'Su voltaje es cero', 'No lleva corriente', 'Es una fuente de corriente', 'Su corriente la decide el resto del circuito.'],
      ['Un supernodo de dos nodos aporta', 'Una restricción y una LCK', 'Dos LCK', 'Dos restricciones', 'Ninguna ecuación', 'En total, dos ecuaciones.'],
      ['La corriente de la fuente flotante se obtiene', 'Con la LCK en uno de sus nodos, al final', 'Con la ley de Ohm', 'No se puede obtener', 'Restando los voltajes', 'Primero se conocen los voltajes.'],
      ['Una fuente de 5 V entre un nodo y tierra', 'Da directamente el voltaje del nodo', 'Forma un supernodo', 'Agrega una incógnita', 'Se ignora', 'Hay una incógnita menos.'],
      ['El positivo de una fuente de 8 V está en V_2 y el negativo en V_1. Entonces', 'V_2 − V_1 = 8', 'V_1 − V_2 = 8', 'V_1 + V_2 = 8', 'V_1 = V_2', 'El lado positivo es mayor.']])]] });
})();
