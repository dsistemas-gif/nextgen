(() => {
const { actividad, clasificar, cuestionario, azar, plano, seguido, explorar, capturar, rk, traza } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Ecuaciones Diferenciales Lineales de Segundo Orden', tema: 'Coeficientes indeterminados', titulo: 'El candidato ideal',
  intro: 'Cada entrada busca un candidato que se le parezca. Cuidado con los que ya están en casa.',
  logro: 'Propones candidatos correctos, detectas la resonancia y calculas coeficientes.',
  niveles: [
    ['Elige candidato', 'Reclutador', 'Clasifica siete entradas y encuentra una resonancia.', 'La ecuación es y″ - 4y = g(x). Sus soluciones homogéneas son e^{2x} y e^{-2x}.', seguido(clasificar(['Ax + B', 'Ae^{kx}', 'Axe^{kx}', 'A cos(kx) + B sen(kx)'], [
      ['g = 3x + 1', 0, 'Un polinomio de grado 1 completo.'], ['g = 5x', 0, 'También lleva el término B.'], ['g = 7e^{x}', 1, 'e^x no está en la homogénea.'], ['g = 4e^{2x}', 2, 'e^{2x} ya es solución homogénea: se multiplica por x.'], ['g = sen(3x)', 3, 'Siempre se incluyen seno y coseno.'], ['g = e^{-2x}', 2, 'e^{-2x} también está en la homogénea.'], ['g = 2cos(x)', 3, 'k = 1. No hay coincidencia.']]), explorar([
      { t: 'Encuentra el ritmo que provoca resonancia', nota: 'Ecuación: x″ + 4x = 4cos(ωt), desde el reposo.', c: [['w', 'Ritmo ω', .5, 4, .25, 1]], ver: v => plano([0, 20, -20, 20], [traza(rk((t, z) => [z[1], 4 * Math.cos(v.w * t) - 4 * z[0]], [0, 0], 20, 500).map(q => [q[0], q[1]]))], { igual: false, paso: [5, 5] }), meta: v => v.w === 2 ? '' : Math.abs(v.w - 2) <= .5 ? 'Estás cerca: la amplitud crece, pero vuelve a bajar.' : 'La oscilación se mantiene acotada. Prueba otro ritmo.', sol: { w: 2 }, e: 'La frecuencia natural es √4 = 2. La solución t sen(2t) crece sin límite.' }]))],
    ['Llena los espacios', 'Calculista de coeficientes', 'Calcula seis particulares.', 'Sustituye el candidato e iguala términos.', capturar([
      { t: 'y″ - 3y′ + 2y = 12e^{-x}. Con y_p = Ae^{-x}, encuentra A', c: [['A =', 2]], pista: 'A + 3A + 2A = 12.', e: '6A = 12.' },
      { t: 'y″ - 3y′ + 2y = 3e^x. Con y_p = Axe^x, encuentra A', c: [['A =', -3]], pista: 'Al sustituir, los términos con x se cancelan y queda -A.', e: '-A = 3.' },
      () => { const k = azar(2, 4), A = azar(1, 5); return { t: `y″ + y = ${A * (k * k + 1)}e^{${k}x}. Con y_p = Ae^{${k}x}, encuentra A`, c: [['A =', A]], pista: `La segunda derivada aporta ${k * k}A.`, e: `(${k * k} + 1)A = ${A * (k * k + 1)}.` }; },
      { t: 'y″ + y = x^2. Con y_p = Ax^2 + Bx + C', c: [['A =', 1], ['B =', 0], ['C =', -2]], pista: '2A + Ax^2 + Bx + C = x^2.', e: 'A = 1, B = 0 y 2A + C = 0.' },
      { t: 'y″ + 2y′ + 2y = 10cos(t). Con y_p = A cos(t) + B sen(t)', c: [['A =', 2], ['B =', 4]], pista: 'Coseno: A + 2B = 10. Seno: B - 2A = 0.', e: 'B = 2A y 5A = 10.' },
      { t: 'y″ + 4y = 9sen(x). Con y_p = A cos(x) + B sen(x)', c: [['A =', 0], ['B =', 3]], pista: 'La segunda derivada cambia el signo: 3A = 0 y 3B = 9.', e: 'y_p = 3sen(x).' }])],
    ['Reto final', 'Candidato electo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El método exige que la ecuación tenga', 'Coeficientes constantes', 'Raíces complejas', 'Entrada cero', 'Orden 1', 'Y una entrada cuyas derivadas repitan su forma.'],
      ['Para g = x^2 el candidato es', 'Ax^2 + Bx + C', 'Ax^2', 'Ax + B', 'Ae^{x}', 'Se incluyen todos los grados menores.'],
      ['Si el candidato ya es solución homogénea', 'Se multiplica por x', 'Se divide entre x', 'Se deja igual', 'Se cambia por cero', 'De lo contrario, al sustituir da cero.'],
      ['La resonancia ocurre cuando la entrada', 'Coincide con la frecuencia natural', 'Es muy grande', 'Es constante', 'Se apaga', 'Importa el ritmo más que la fuerza.'],
      ['¿Con cuál entrada no funciona este método?', 'ln(x)', 'x^3', 'e^{4x}', 'cos(2x)', 'Sus derivadas no repiten la forma.'],
      ['En un sistema real, la fricción hace que la resonancia', 'Tenga amplitud grande, pero limitada', 'Desaparezca por completo', 'Crezca más', 'Cambie de orden', 'El amortiguamiento frena el crecimiento.']])]] });
})();
