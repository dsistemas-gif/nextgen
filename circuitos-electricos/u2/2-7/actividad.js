(() => {
const { actividad, cuestionario, simular, capturar, esq } = DIN;
const ptos = n => Object.entries(n).map(([k, [x, y, l]]) => ['N', x, y, k, l]);
const DN = {
  serie: (n = {}) => esq(10, 5, [['V', 2, 1, 2, 4, 'E', 'iz'], ['R', 2, 1, 7.6, 1], ['R', 7.6, 1, 7.6, 4], ['R', 7.6, 4, 2, 4], ...ptos(n)]),
  paral: (n = {}) => esq(10, 5, [['V', 1.8, 1, 1.8, 4, 'E', 'iz'], ['W', [1.8, 1], [8.4, 1]], ['W', [1.8, 4], [8.4, 4]], ['R', 4, 1, 4, 4], ['R', 6.2, 1, 6.2, 4], ['R', 8.4, 1, 8.4, 4], ...ptos(n)]),
  guia: (n = {}) => esq(11, 5, [['V', 1.8, 1, 1.8, 4, 'E_1', 'iz'], ['R', 1.8, 1, 5.5, 1], ['R', 5.5, 1, 5.5, 4], ['R', 5.5, 1, 9.2, 1], ['V', 9.2, 1, 9.2, 4, 'E_2', 'de'], ['W', [1.8, 4], [9.2, 4]], ...ptos(n)]),
  escal: (n = {}) => esq(12, 5, [['V', 1.8, 1, 1.8, 4, 'E', 'iz'], ['R', 1.8, 1, 4.6, 1], ['R', 4.6, 1, 4.6, 4], ['R', 4.6, 1, 7.4, 1], ['R', 7.4, 1, 7.4, 4], ['R', 7.4, 1, 10.2, 1], ['R', 10.2, 1, 10.2, 4], ['W', [1.8, 4], [10.2, 4]], ...ptos(n)]),
  puente: (n = {}) => esq(11, 7, [['V', 1.8, 1, 1.8, 6, 'E', 'iz'], ['W', [1.8, 1], [6, 1]], ['W', [1.8, 6], [6, 6]], ['R', 6, 1, 3.8, 3.5], ['R', 6, 1, 8.2, 3.5], ['R', 3.8, 3.5, 8.2, 3.5], ['R', 3.8, 3.5, 6, 6], ['R', 8.2, 3.5, 6, 6], ...ptos(n)]) };
actividad({ id: '2.7', unidad: 'Unidad II. Técnicas de análisis', tema: 'Nodos esenciales', titulo: 'Caza de nodos',
  intro: 'Un nodo es todo el cable, no un punto. Encuentra los que de verdad importan.',
  logro: 'Distingues nodos esenciales y sabes cuántas ecuaciones necesitas.',
  niveles: [
    ['Marca los esenciales', 'Buen ojo', 'Señala los nodos esenciales de tres circuitos.', 'Es esencial el nodo que une tres elementos o más. Sigue el cable completo.', (() => {
      const caso = (t, dib, ses, sol, e) => { const P = Object.keys(ses); return { t, e, sol: { s: sol }, g: [['s', 'Nodos esenciales', P.map(k => [k, 'Nodo ' + k, '']), true]], ver: ({ s }) => { const mal = s.find(k => ses[k] < 3), falta = P.find(k => ses[k] > 2 && !s.includes(k)); return { html: dib, filas: [['Marcados', s.join(', '), !mal && !falta, mal ? `El nodo ${mal} solo une ${ses[mal]} elementos.` : `Falta un nodo que une ${ses[falta]} elementos.`], ['Ecuaciones necesarias', `${s.length} − 1 = ${s.length - 1}`]] }; } }; };
      return simular([
        caso('Dos fuentes y tres resistores', DN.guia({ a: [1.8, 1, 'ar'], b: [5.5, 1, 'ar'], c: [9.2, 1, 'ar'], d: [5.5, 4, 'ab'] }), { a: 2, b: 3, c: 2, d: 3 }, ['b', 'd'], 'Los nodos a y c solo unen dos elementos. El nodo d es todo el cable de abajo y une tres.'),
        caso('Una escalera de resistores', DN.escal({ a: [1.8, 1, 'ar'], b: [4.6, 1, 'ar'], c: [7.4, 1, 'ar'], d: [10.2, 1, 'ar'], e: [7.4, 4, 'ab'] }), { a: 2, b: 3, c: 3, d: 2, e: 4 }, ['b', 'c', 'e'], 'El nodo d es la esquina de una serie. El nodo e une cuatro elementos y es la mejor referencia.'),
        caso('Un puente', DN.puente({ a: [6, 1, 'ar'], b: [3.8, 3.5, 'iz'], c: [8.2, 3.5, 'de'], d: [6, 6, 'ab'] }), { a: 3, b: 3, c: 3, d: 3 }, ['a', 'b', 'c', 'd'], 'Los cuatro unen tres elementos.')]); })()],
    ['Cuenta y decide', 'Censo de nodos', 'Cuenta en cinco circuitos.', 'Imagina que iluminas cada cable de un color, sin cruzar ningún componente.', capturar([
      { t: 'Cuenta los nodos', html: DN.serie(), c: [['Nodos en total', 4], ['Nodos esenciales', 0]], pista: 'Hay cuatro elementos en un solo lazo.', e: 'Cada esquina es un nodo y ninguno une tres elementos. Basta la LVK.' },
      { t: 'Cuenta los nodos', html: DN.paral(), c: [['Nodos en total', 2], ['Nodos esenciales', 2], ['Ecuaciones', 1]], pista: 'Todo el cable de arriba es un nodo.', e: 'Parecen muchos puntos y son dos cables. La ecuación ya está resuelta, porque la fuente fija el voltaje.' },
      { t: 'Cuenta los nodos', html: DN.guia(), c: [['Nodos en total', 4], ['Nodos esenciales', 2], ['Ecuaciones', 1]], pista: 'Tres arriba y uno abajo.', e: 'Es el circuito guía: una sola ecuación.' },
      { t: 'Cuenta los nodos', html: DN.escal(), c: [['Nodos en total', 5], ['Nodos esenciales', 3], ['Ecuaciones', 2]], pista: 'Cuatro arriba y uno abajo.', e: 'El primero y el último de arriba solo unen dos elementos.' },
      { t: 'Cuenta los nodos', html: DN.puente(), c: [['Nodos en total', 4], ['Nodos esenciales', 4], ['Ecuaciones', 3]], pista: 'La fuente toca el nodo de arriba y el de abajo.', e: 'Son tres. Si la referencia es el nodo de abajo, la fuente ya da una de ellas.' }])],
    ['Reto final', 'Cazador experto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un nodo es', 'Todo el conductor que une dos o más elementos', 'Un punto negro del dibujo', 'Una esquina', 'Un resistor pequeño', 'El dibujo puede tener varios puntos del mismo nodo.'],
      ['Un nodo esencial une', 'Tres elementos o más', 'Dos elementos', 'Solo fuentes', 'Solo resistores', 'Ahí la corriente puede dividirse.'],
      ['Con cuatro nodos esenciales se plantean', 'Tres ecuaciones', 'Cuatro ecuaciones', 'Cinco ecuaciones', 'Dos ecuaciones', 'La referencia no necesita ecuación.'],
      ['¿Qué nodo conviene como referencia?', 'El que une más elementos', 'El de mayor voltaje', 'El que une dos elementos', 'El último', 'Simplifica más términos.'],
      ['Cuatro puntos unidos por un cable sin elementos son', 'Un nodo', 'Cuatro nodos', 'Dos nodos', 'Tres nodos', 'Están al mismo potencial.'],
      ['Contar un nodo dos veces produce', 'Una ecuación repetida', 'Una ecuación menos', 'Un cortocircuito', 'Un voltaje doble', 'El sistema deja de tener solución única.']])]] });
})();
