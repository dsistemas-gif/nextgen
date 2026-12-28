(() => {
const { actividad, clasificar, cuestionario, azar, capturar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Fundamentos del Álgebra', tema: 'Factorización', titulo: 'Fábrica de factores',
  intro: 'Cada expresión tiene una llave que la abre. Reconoce la técnica y fabrica los factores.',
  logro: 'Eliges la técnica de factorización correcta y compruebas tu resultado.',
  niveles: [
    ['Elige la llave', 'Buen ojo', 'Reconoce la técnica en ocho expresiones.', '¿Qué técnica usarías primero?', clasificar(['Factor común|Todos los términos comparten algo', 'Diferencia de cuadrados|Dos cuadrados que se restan', 'Cuadrado perfecto|Un binomio al cuadrado', 'Trinomio x^2 + bx + c|Suma b y producto c'], [
      ['8x^2 + 12x', 0, 'Comparten 4x.'], ['x^2 - 81', 1, 'Es x^2 - 9^2.'], ['x^2 + 10x + 25', 2, 'Es (x + 5)^2: 10x es el doble producto.'], ['x^2 + 7x + 12', 3, '3 y 4 suman 7 y multiplicados dan 12.'],
      ['25x^2 - 4', 1, 'Es (5x)^2 - 2^2.'], ['x^2 - 8x + 16', 2, 'Es (x - 4)^2.'], ['5x^3 - 15x^2 + 10x', 0, 'Comparten 5x. Después queda un trinomio.'], ['x^2 - 2x - 15', 3, '-5 y 3 suman -2 y multiplicados dan -15.']])],
    ['Línea de producción', 'Factor exacto', 'Escribe los números que faltan.', 'Escribe los números con su signo.', capturar([
      () => { const p = azar(2, 7), q = azar(1, 6); return { t: `x^2 + ${p + q}x + ${p * q} = (x + p)(x + q)`, c: [['p =', p], ['q =', q]], libre: true, pista: `Busca dos números que sumen ${p + q} y multiplicados den ${p * q}.`, e: `${p} + ${q} = ${p + q} y ${p} · ${q} = ${p * q}.` }; },
      { t: 'x^2 - 3x - 18 = (x + p)(x + q)', c: [['p =', 3], ['q =', -6]], libre: true, pista: 'El producto es negativo: los signos son distintos.', e: '3 + (-6) = -3 y 3 · (-6) = -18.' },
      { t: '9x^2 - 49 = (ax - b)(ax + b)', c: [['a =', 3], ['b =', 7]], pista: '¿Qué número al cuadrado da 9? ¿Y 49?', e: '(3x - 7)(3x + 7).' },
      { t: '4x^2 + 20x + 25 = (ax + b)^2', c: [['a =', 2], ['b =', 5]], pista: 'Saca la raíz del primero y del último término.', e: 'El término central es 2 · 2x · 5 = 20x.' },
      { t: '6x^2 - 15x = k x (ax - b)', nota: 'Saca el mayor factor común posible.', c: [['k =', 3], ['a =', 2], ['b =', 5]], pista: 'El mayor divisor común de 6 y 15 es 3.', e: '3x(2x - 5).' },
      { t: 'Comprueba: evalúa 2x(x - 4)(x + 3) en x = 2', c: [['=', -40]], pista: '2(2) por (2 - 4) por (2 + 3).', e: '4 · (-2) · 5 = -40, igual que 2x^3 - 2x^2 - 24x en x = 2.' }])],
    ['Reto final', 'Maestro de factores', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['(x + 4)^2 es igual a', 'x^2 + 8x + 16', 'x^2 + 16', 'x^2 + 4x + 16', 'x^2 + 8x + 8', 'No olvides el doble producto.'],
      ['¿Qué es lo primero que se busca al factorizar?', 'Un factor común', 'La fórmula general', 'Un cuadrado perfecto', 'El vértice', 'Simplifica todo lo que sigue.'],
      ['¿Cuáles son términos semejantes?', '3x^2 y -5x^2', '3x y 3x^2', '2x y 2y', 'x^2 y 2', 'Tienen la misma letra y el mismo exponente.'],
      ['Calcula 52 · 48 con un producto notable', '2496', '2504', '2500', '2400', '(50 + 2)(50 - 2) = 2500 - 4.'],
      ['¿Qué expresión no se factoriza con números reales?', 'x^2 + 9', 'x^2 - 9', 'x^2 - 6x + 9', 'x^2 - 9x', 'Una suma de cuadrados nunca vale cero.'],
      ['Si (x - 6)(x + 1) = 0, x puede valer', '6 o -1', '-6 o 1', 'Solo 6', '5', 'Basta que un factor sea cero.']])]] });
})();
