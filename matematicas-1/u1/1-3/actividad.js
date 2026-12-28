(() => {
const { actividad, cuestionario, ordenar, rejilla, N, azar, plano, curva, punto, seguido, explorar, capturar } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Fundamentos del Álgebra', tema: 'Ecuaciones', titulo: 'Operación equilibrio',
  intro: 'Mantén la igualdad en equilibrio, mueve parábolas y encuentra sus raíces.',
  logro: 'Resuelves ecuaciones lineales y cuadráticas e interpretas el discriminante.',
  niveles: [
    ['Paso a paso', 'Orden perfecto', 'Ordena dos soluciones.', 'Toca los pasos en el orden correcto.', ordenar([
      ['Resuelve 3(x - 2) = x + 8', 'Ecuación original', 'La solución se comprueba al final', 'Quita paréntesis, junta las x, junta los números y divide.', [['3x - 6 = x + 8', 'Se aplica la distributiva.'], ['2x - 6 = 8', 'Se resta x en ambos lados.'], ['2x = 14', 'Se suma 6 en ambos lados.'], ['x = 7', 'Se divide entre 2.'], ['3(5) = 15 y 7 + 8 = 15', 'Comprobación en la ecuación original.']]],
      ['Resuelve x^2 + 2x = 15', 'Ecuación original', 'Hay dos soluciones', 'Primero iguala a cero. Después factoriza.', [['x^2 + 2x - 15 = 0', 'Se resta 15 para igualar a cero.'], ['(x + 5)(x - 3) = 0', '5 y -3 suman 2 y multiplicados dan -15.'], ['x + 5 = 0 o x - 3 = 0', 'Un producto es cero si un factor lo es.'], ['x = -5 o x = 3', 'Se despeja en cada una.']]]])],
    ['Parábolas y raíces', 'Cazador de raíces', 'Mueve dos parábolas y resuelve cuatro ecuaciones.', 'Primero ajusta la curva. Después escribe las soluciones.', seguido(explorar([
      { t: 'Haz que x^2 + bx + c tenga una sola raíz en x = 2', c: [['b', 'b', -6, 6, 1, 0], ['c', 'c', -6, 9, 1, -3]], ver: v => plano([-6, 6, -6, 8], [curva(x => x * x + v.b * x + v.c), punto([2, 0], '#2b2b2e', { hueco: true })]) + rejilla(['Discriminante', 'Raíces reales'], [[N(v.b * v.b - 4 * v.c), v.b * v.b - 4 * v.c > 0 ? 'Dos' : v.b * v.b === 4 * v.c ? 'Una' : 'Ninguna']]),
        meta: v => v.b === -4 && v.c === 4 ? '' : v.b * v.b === 4 * v.c ? 'Hay una sola raíz, pero no está en x = 2.' : 'El discriminante debe valer 0. Busca (x - 2)^2.', sol: { b: -4, c: 4 }, e: 'x^2 - 4x + 4 = (x - 2)^2. La curva solo toca el eje.' },
      { t: 'Lleva las raíces de x^2 + bx + c a -1 y 3', c: [['b', 'b', -6, 6, 1, 1], ['c', 'c', -6, 9, 1, 2]], ver: v => plano([-6, 6, -6, 8], [curva(x => x * x + v.b * x + v.c), punto([-1, 0], '#2b2b2e', { hueco: true }), punto([3, 0], '#2b2b2e', { hueco: true })]) + rejilla(['Discriminante'], [[N(v.b * v.b - 4 * v.c)]]),
        meta: v => v.b === -2 && v.c === -3 ? '' : 'La curva debe pasar por los dos círculos. c es el producto de las raíces y b, su suma con signo contrario.', sol: { b: -2, c: -3 }, e: '(x + 1)(x - 3) = x^2 - 2x - 3.' }]), capturar([
      () => { const x = azar(2, 9), a = azar(2, 5), b = azar(1, 9); return { t: `${a}x + ${b} = ${a * x + b}`, c: [['x =', x]], pista: `Resta ${b} y luego divide entre ${a}.`, e: `${a}x = ${a * x}, entonces x = ${x}.` }; },
      () => { const p = azar(1, 4), q = azar(5, 8); return { t: `x^2 - ${p + q}x + ${p * q} = 0`, nota: 'Escribe las dos soluciones en cualquier orden.', c: [['x_1 =', p], ['x_2 =', q]], libre: true, pista: `Dos números que sumen ${p + q} y multiplicados den ${p * q}.`, e: `(x - ${p})(x - ${q}) = 0.` }; },
      { t: '2x^2 + 3x - 2 = 0', nota: 'Usa la fórmula general.', c: [['x_1 =', .5], ['x_2 =', -2]], libre: true, pista: 'El discriminante es 9 + 16 = 25.', e: 'x = (-3 ± 5)/4: 1/2 y -2.' },
      { t: 'Un terreno mide 4 m más de largo que de ancho. Su área es 96 m². ¿Cuál es el ancho?', c: [['Metros', 8]], pista: 'x(x + 4) = 96. Descarta la solución negativa.', e: '(x + 12)(x - 8) = 0. Un ancho de -12 no tiene sentido.' }]))],
    ['Reto final', 'Todo en equilibrio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué indica un discriminante negativo?', 'No hay raíces reales', 'Hay dos raíces negativas', 'Hay una raíz', 'La ecuación es lineal', 'No existe raíz cuadrada real de un negativo.'],
      ['¿Qué pasa si divides entre x para resolver x^2 = 5x?', 'Pierdes la solución x = 0', 'Nada, es correcto', 'Aparece otra solución', 'Se invierte el signo', 'Conviene pasar todo a un lado: x(x - 5) = 0.'],
      ['Las soluciones de x^2 = 36 son', '6 y -6', 'Solo 6', '18', '6 y 0', 'Los dos números al cuadrado dan 36.'],
      ['En 5x - 1 = 0, x vale', '1/5', '5', '-1/5', '-5', '5x = 1.'],
      ['¿Cuántas soluciones tiene x + 2 = x + 5?', 'Ninguna', 'Una', 'Dos', 'Infinitas', 'Al restar x queda 2 = 5, que es falso.'],
      ['En 3x^2 - x - 4 = 0, el valor de b es', '-1', '1', '3', '-4', 'El signo forma parte del coeficiente.']])]] });
})();
