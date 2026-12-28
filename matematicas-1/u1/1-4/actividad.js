(() => {
const { actividad, clasificar, cuestionario, N, azar, plano, tramo, punto, texto, seguido, explorar, capturar } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Fundamentos del Álgebra', tema: 'Desigualdades', titulo: 'Zona permitida',
  intro: 'No hay una sola respuesta correcta: hay zonas completas. Encuéntralas en la recta.',
  logro: 'Resuelves desigualdades y expresas tolerancias con valor absoluto.',
  niveles: [
    ['Misma idea, otra escritura', 'Traductor', 'Relaciona ocho desigualdades con su intervalo.', 'Elige el tipo de intervalo que corresponde.', clasificar(['[a, b]|Incluye los dos extremos', '(a, b)|No incluye ninguno', '[a, ∞)|Desde a en adelante, con a', '(-∞, a) ∪ (b, ∞)|Dos tramos'], [
      ['-2 ≤ x ≤ 7', 0, 'Los dos signos incluyen el igual.'], ['|x| < 4', 1, 'Equivale a -4 < x < 4.'], ['x ≥ 3', 2, 'El 3 pertenece y no hay límite superior.'], ['|x| > 5', 3, 'Lejos del cero hay dos lados.'], ['|x - 1| ≤ 2', 0, 'Equivale a -1 ≤ x ≤ 3.'], ['-x ≤ 6', 2, 'Al multiplicar por -1 se invierte: x ≥ -6.'], ['x^2 < 9', 1, 'Equivale a -3 < x < 3.'], ['x^2 > 9', 3, 'x < -3 o x > 3.']])],
    ['En la recta', 'Límite exacto', 'Mueve tres zonas y resuelve cuatro desigualdades.', 'Mueve los extremos y después escribe los de cada solución.', (() => {
      const recta = v => plano([-8, 8, -1.4, 1.4], [tramo([v.a, .0], [v.b, .0], undefined, { w: 9 }), punto([v.a, 0], undefined, { r: 8 }), punto([v.b, 0], undefined, { r: 8 }), texto([v.a, 0], N(v.a), undefined, -6, -16), texto([v.b, 0], N(v.b), undefined, -6, -16)], { paso: [1, 9], igual: false, alto: 90 });
      const c = [['a', 'Extremo izquierdo', -8, 8, .5, -4], ['b', 'Extremo derecho', -8, 8, .5, 4]];
      const r = (t, a, b, pista, e) => ({ t, c, ver: recta, meta: v => v.a === a && v.b === b ? '' : v.a > v.b ? 'El extremo izquierdo debe ser menor que el derecho.' : pista, sol: { a, b }, e });
      return seguido(explorar([
        r('|x - 2| ≤ 3', -1, 5, 'Marca el centro en 2 y avanza 3 a cada lado.', 'De 2 - 3 a 2 + 3.'),
        r('-5 ≤ 2x + 1 ≤ 6', -3, 2.5, 'Resta 1 en las tres partes y divide entre 2.', '-6 ≤ 2x ≤ 5, entonces -3 ≤ x ≤ 2.5.'),
        r('x^2 + x - 6 ≤ 0', -3, 2, 'Factoriza: (x + 3)(x - 2).', 'Entre las raíces el producto es negativo o cero.')]), capturar([
        () => { const a = azar(2, 5), m = azar(2, 6), b = azar(1, 9); return { t: `${b} - ${a}x ≥ ${b - a * m}. La solución es x ≤ k`, c: [['k =', m]], pista: `Al dividir entre -${a} se invierte el signo.`, e: `-${a}x ≥ -${a * m}, entonces x ≤ ${m}.` }; },
        { t: '|2x - 3| < 9. La solución es a < x < b', c: [['a =', -3], ['b =', 6]], pista: 'Escribe -9 < 2x - 3 < 9.', e: '-6 < 2x < 12.' },
        { t: '|x + 4| ≥ 1. La solución es x ≤ a o x ≥ b', c: [['a =', -5], ['b =', -3]], pista: 'El centro es -4.', e: 'A distancia 1 o más de -4.' },
        { t: 'Una botella debe tener 600 ml con tolerancia de 1.5%. ¿Entre qué valores se acepta?', c: [['Mínimo', 591], ['Máximo', 609]], pista: 'El 1.5% de 600 es 9.', e: '|x - 600| ≤ 9.' }])); })()],
    ['Reto final', 'Zona dominada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuándo se invierte el signo de una desigualdad?', 'Al multiplicar o dividir por un negativo', 'Al sumar un negativo', 'Siempre que hay fracciones', 'Al restar', 'Sumar o restar no cambia el orden.'],
      ['¿Por qué el infinito lleva paréntesis?', 'Porque no es un número que se alcance', 'Porque es negativo', 'Por costumbre sin motivo', 'Porque sí se incluye', 'El corchete indica que el extremo pertenece al intervalo.'],
      ['|x - 7| representa', 'La distancia entre x y 7', 'La suma de x y 7', 'Siempre x - 7', 'Un número negativo', 'Una distancia nunca es negativa.'],
      ['|x| ≥ -1 se cumple para', 'Todos los reales', 'Ningún real', 'x ≥ 1', 'x = -1', 'Todo valor absoluto es mayor o igual que cero.'],
      ['¿Qué número cumple 3x - 1 > 8?', '4', '3', '2', '0', 'x > 3 y el 3 no se incluye.'],
      ['La temperatura T debe estar a 2 grados o menos de 20', '|T - 20| ≤ 2', '|T - 2| ≤ 20', '|T| ≤ 22', 'T ≤ 22', 'Es una distancia al valor ideal.']])]] });
})();
