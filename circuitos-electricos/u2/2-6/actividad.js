(() => {
const { actividad, clasificar, cuestionario, capturar, esq } = DIN;
const MA = [[13, 1, 2, 3, 5, 5, 1], [24, 3, 6, 2, 8, 4, 2]];
const verM = ([E, a, b, c, F]) => esq(11, 5.4, [['V', 1.6, 1, 1.6, 4.4, E + ' V', 'iz'], ['R', 1.6, 1, 5.5, 1, a + ' Ω'], ['R', 5.5, 1, 5.5, 4.4, b + ' Ω', 'de'], ['R', 5.5, 1, 9.4, 1, c + ' Ω'], ['V', 9.4, 1, 9.4, 4.4, F + ' V', 'de'], ['W', [1.6, 4.4], [9.4, 4.4]], ['F', 2.8, 2.2, 4.4, 2.2, 'i_1', 'ab'], ['F', 6.9, 2.2, 8.4, 2.2, 'i_2', 'ab'], ['N', 5.5, 1], ['N', 5.5, 4.4]]);
actividad({ id: '2.6', unidad: 'Unidad II. Técnicas de análisis', tema: 'Nodos y mallas', titulo: 'Elige el método',
  intro: 'Dos métodos llegan al mismo resultado. El arte está en escoger el que da menos trabajo.',
  logro: 'Resuelves circuitos por mallas y cuentas ecuaciones antes de empezar.',
  niveles: [
    ['Mallas paso a paso', 'Mallas en regla', 'Resuelve dos circuitos en seis pasos.', 'Las dos corrientes giran como las manecillas del reloj. En el resistor central se restan.', capturar(MA.flatMap(C => { const [E, a, b, c, F, i, j] = C, html = verM(C); return [
      { t: 'Plantea la malla 1: ( )·i_1 + ( )·i_2 = ( )', html, c: [['Coeficiente de i_1', a + b], ['Coeficiente de i_2', -b], ['Lado derecho', E]], pista: `i_1 pasa por ${a} Ω y ${b} Ω. El resistor compartido entra con signo menos en i_2.`, e: `−${E} + ${a === 1 ? '' : a}i_1 + ${b}(i_1 − i_2) = 0, es decir, ${a + b}i_1 − ${b}i_2 = ${E}.` },
      { t: 'Plantea la malla 2: ( )·i_1 + ( )·i_2 = ( )', html, c: [['Coeficiente de i_1', -b], ['Coeficiente de i_2', b + c], ['Lado derecho', -F]], pista: `La corriente i_2 entra por el positivo de la fuente de ${F} V. Al pasar al lado derecho queda con signo menos.`, e: `${b}(i_2 − i_1) + ${c}i_2 + ${F} = 0, es decir, −${b}i_1 + ${b + c}i_2 = −${F}.` },
      { t: `Resuelve: ${a + b}i_1 − ${b}i_2 = ${E} y −${b}i_1 + ${b + c}i_2 = −${F}`, html, c: [['i_1 (A)', i], ['i_2 (A)', j], ['Corriente que baja por el centro (A)', i - j]], pista: 'Despeja i_1 en la segunda ecuación y sustituye. En el centro circula i_1 − i_2.', e: `i_1 = ${i} A e i_2 = ${j} A. Por el centro bajan ${i - j} A.` }]; }))],
    ['¿Mallas o nodos?', 'Estratega', 'Compara ocho circuitos.', 'Mallas = ramas − nodos + 1. Nodos = esenciales − 1. Una fuente de corriente propia ahorra una malla y una fuente a tierra ahorra un nodo.', clasificar(['Mallas|Menos ecuaciones por mallas', 'Nodos|Menos ecuaciones por nodos', 'Empate|El mismo número'], [
      ['Siete ramas, seis nodos y dos esenciales', 1, 'Mallas: 2. Nodos: 1.'], ['Cuatro ramas en paralelo entre los mismos dos nodos', 1, 'Mallas: 3. Nodos: 1.'], ['Un solo lazo en serie con dos fuentes y tres resistores', 0, 'Una malla y se terminó.'], ['Nueve ramas y seis nodos, todos esenciales', 0, 'Mallas: 4. Nodos: 5.'],
      ['Seis ramas y cuatro nodos, todos esenciales', 2, 'Mallas: 3. Nodos: 3.'], ['Tres mallas, dos con su propia fuente de corriente, y tres nodos esenciales', 0, 'Mallas: 1. Nodos: 2.'], ['Un circuito que no se puede dibujar sin cruces', 1, 'Las mallas solo sirven en circuitos planos.'], ['Cuatro nodos esenciales, dos con fuente de voltaje a tierra, y tres mallas', 1, 'Mallas: 3. Nodos: 1.']])],
    ['Reto final', 'Método elegido', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El análisis de mallas usa', 'La LVK y corrientes como incógnitas', 'La LCK y voltajes como incógnitas', 'Solo la ley de Ohm', 'Potencias', 'El de nodos usa la LCK.'],
      ['Dos corrientes de malla de 6 A y 2 A giran igual. El resistor compartido lleva', '4 A', '8 A', '3 A', '12 A', 'Se restan.'],
      ['Una malla es', 'Un lazo sin otros lazos adentro', 'Cualquier nodo', 'Una rama con fuente', 'El contorno completo', 'Es una ventana del dibujo.'],
      ['Los simuladores usan nodos porque', 'Sirve para cualquier circuito', 'Es más antiguo', 'No necesita la ley de Ohm', 'Evita la tierra', 'Las mallas exigen un circuito plano.'],
      ['Una fuente de corriente en una sola malla', 'Da directamente esa corriente de malla', 'Obliga a usar nodos', 'Agrega una ecuación', 'Se ignora', 'Hay una incógnita menos.'],
      ['Una fuente de corriente entre dos mallas lleva a', 'Una supermalla', 'Un cortocircuito', 'Un nodo esencial menos', 'Un sistema sin solución', 'Se recorre el contorno de ambas.']])]] });
})();
