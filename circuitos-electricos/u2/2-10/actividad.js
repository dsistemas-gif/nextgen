(() => {
const { actividad, cuestionario, N, azar, seguido, capturar, gauss } = DIN;
actividad({ id: '2.10', unidad: 'Unidad II. Técnicas de análisis', tema: 'Sistemas de ecuaciones', titulo: 'Resuelve el sistema',
  intro: 'Las ecuaciones ya están escritas. Elimina incógnitas y no creas en el resultado hasta comprobarlo.',
  logro: 'Resuelves sistemas de nodos por eliminación y compruebas la solución.',
  niveles: [
    ['Fila por fila', 'Eliminador', 'Lleva dos matrices a forma de escalera y calcula los voltajes.', 'Consigue ceros debajo de la diagonal. La última columna es la corriente de las fuentes.', seguido(gauss([
      { t: '2V_1 − V_2 = 8 y −V_1 + 3V_2 = 6', nota: 'Intercambiar las filas evita fracciones.', m: [[2, -1, 8], [-1, 3, 6]], meta: 'escalonada', sol: [['s', 1, 2], ['a', 2, 1, '2']], pista: 'Intercambia F1 y F2. Después suma 2 veces la primera a la segunda.', e: 'Si seguiste la pista, queda 5V_2 = 20.' }]), capturar([
      { t: 'Con 5V_2 = 20 y −V_1 + 3V_2 = 6, calcula los voltajes', c: [['V_1 (V)', 6], ['V_2 (V)', 4]], pista: 'Primero V_2. Después sustituye.', e: 'V_2 = 4 V y V_1 = 3(4) − 6 = 6 V.' }]), gauss([
      { t: 'Una red de tres nodos', nota: '2V_1 − V_2 = 8, −V_1 + 3V_2 − V_3 = 3 y −V_2 + 2V_3 = 2.', m: [[2, -1, 0, 8], [-1, 3, -1, 3], [0, -1, 2, 2]], meta: 'escalonada', sol: [['s', 1, 2], ['a', 2, 1, '2'], ['s', 2, 3], ['a', 3, 2, '5']], pista: 'Deja arriba una fila que empiece con −1. Repite la idea en la segunda columna.', e: 'Si seguiste la pista, la última fila dice 8V_3 = 24.' }]), capturar([
      { t: 'Con 8V_3 = 24, −V_2 + 2V_3 = 2 y −V_1 + 3V_2 − V_3 = 3', c: [['V_1 (V)', 6], ['V_2 (V)', 4], ['V_3 (V)', 3]], pista: 'Sustituye de abajo hacia arriba.', e: 'V_3 = 3, V_2 = 6 − 2 = 4 y V_1 = 12 − 3 − 3 = 6.' }]))],
    ['Comprueba siempre', 'Resultado confiable', 'Resuelve y comprueba en seis ejercicios.', 'El determinante es el producto de la diagonal principal menos el de la otra.', capturar([
      () => { const a = azar(2, 5), b = azar(2, 5); return { t: `Determinante de ${a}V_1 − V_2 = 9 y −V_1 + ${b}V_2 = 4`, c: [['Determinante', a * b - 1]], pista: `${a} × ${b} − (−1)(−1).`, e: `${a * b} − 1 = ${a * b - 1}.` }; },
      () => { const x = azar(3, 9), y = azar(1, 6); return { t: `2V_1 − V_2 = ${N(2 * x - y)} y −V_1 + 2V_2 = ${N(2 * y - x)}`, c: [['V_1 (V)', x], ['V_2 (V)', y]], pista: 'El determinante es 3. También puedes despejar V_1 de la segunda.', e: `Comprueba: 2(${x}) − ${y} = ${N(2 * x - y)}.` }; },
      () => { const x = azar(2, 6), d = azar(1, 3); return { t: `Alguien propone V_1 = ${x} y V_2 = 2 para 3V_1 − 2V_2 = ${3 * x - 4 + d}`, c: [['Residuo', -d]], pista: 'Sustituye. Al lado izquierdo réstale el derecho.', e: `${3 * x} − 4 − ${3 * x - 4 + d} = −${d}. No es cero: la propuesta es falsa.` }; },
      { t: 'V_1 = 10 V, V_2 = 8 V y todos los resistores son de 2 Ω', nota: 'Es el circuito de dos nodos del libro. Al nodo 1 entran 6 A.', c: [['Del nodo 1 a tierra (A)', 5], ['Del nodo 1 al 2 (A)', 1]], pista: '10/2 y (10 − 8)/2.', e: 'Suman 6 A, igual que la fuente.' },
      { t: 'Del mismo circuito, haz el balance de potencia', nota: 'Fuentes de 6 A en 10 V y de 3 A en 8 V.', c: [['Potencia entregada (W)', 84], ['Potencia en los resistores (W)', 84]], pista: '60 + 24. En los resistores: 100/2 + 64/2 + 4/2.', e: '50 + 32 + 2 = 84 W. El balance cierra.' },
      { t: 'V_1 − V_2 = 4 y −V_1 + V_2 = −4', c: [['Determinante', 0]], pista: '1 × 1 − (−1)(−1).', e: 'La segunda ecuación repite la primera: falta la conexión a tierra.' }])],
    ['Reto final', 'Sistema resuelto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un determinante igual a cero suele indicar que', 'Falta la referencia o hay ecuaciones repetidas', 'Todos los voltajes son cero', 'La solución es exacta', 'El circuito consume mucho', 'No hay solución única.'],
      ['¿Qué comprobación detecta un circuito mal planteado?', 'El balance de potencia', 'Sustituir en las mismas ecuaciones', 'Repetir el cálculo', 'Redondear', 'La sustitución solo prueba el álgebra.'],
      ['Para cuatro ecuaciones o más conviene', 'Python o un simulador', 'Prueba y error', 'Cramer a mano', 'La ley de Ohm', 'Y comprobar el resultado.'],
      ['En Python, el sistema se resuelve con', 'np.linalg.solve(G, I)', 'np.solve(I)', 'G + I', 'print(G)', 'Primero la matriz y después las corrientes.'],
      ['Un nodo resulta de 26 V y la única fuente es de 24 V. Eso', 'Revela un dato mal capturado', 'Es normal', 'Significa buena eficiencia', 'Se debe al redondeo', 'Sin fuentes de corriente, nadie supera a la fuente.'],
      ['El residuo es', 'La diferencia entre los dos lados al sustituir', 'El resistor sobrante', 'El voltaje de tierra', 'La última incógnita', 'Debe ser casi cero.']])]] });
})();
