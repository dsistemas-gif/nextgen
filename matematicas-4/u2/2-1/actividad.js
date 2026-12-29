(() => {
const { actividad, clasificar, cuestionario, ordenar, azar, seguido, capturar } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Ecuaciones Diferenciales de Primer Orden', tema: 'Ecuaciones separables', titulo: 'Separa y vencerás',
  intro: 'Las y de un lado, las x del otro. Parece fácil hasta que aparece una suma.',
  logro: 'Reconoces ecuaciones separables y las resuelves con su condición inicial.',
  niveles: [
    ['Separa o descarta', 'Buen ojo', 'Clasifica ocho ecuaciones y ordena el método.', 'Intenta escribir el lado derecho como g(x) por h(y). Factoriza antes de decidir.', seguido(clasificar(['Es separable', 'No es separable'], [
      ['y′ = x^2y', 0, 'g = x^2 y h = y.'], ['y′ = x + y', 1, 'Una suma no se convierte en ese producto.'], ['y′ = xy + x', 0, 'Se factoriza: x(y + 1).'], ['y′ = e^{x+y}', 0, 'e^x por e^y.'], ['y′ = sen(xy)', 1, 'x y y están juntas dentro del seno.'], ['y′ = y^2 - 9', 0, 'Solo depende de y. g(x) = 1.'], ['y′ = x - 2y', 1, 'Es lineal, pero no separable.'], ['y′ = {x/y}', 0, 'x por 1/y.']]), ordenar([
      ['Resuelve y′ = 2xy con y(0) = 3', 'dy/dx = 2xy', 'y = 3e^{x^2}', 'Primero separa, después integra.', [['dy/y = 2x dx', 'Cada variable con su diferencial.'], ['ln|y| = x^2 + c', 'La constante se escribe al integrar.'], ['y = Ce^{x^2}', 'La constante quedó como factor.'], ['3 = Ce^0', 'Se usa la condición inicial.'], ['C = 3', 'Solo falta sustituir.']]]]))],
    ['Resuelve', 'Integrador', 'Resuelve cinco problemas.', 'Escribe los números que completan cada solución.', capturar([
      () => { const k = azar(2, 6), a = azar(2, 9); return { t: `y′ = ${k}y, y(0) = ${a}. La solución es y = Ce^{kt}`, c: [['C =', a], ['k =', k]], pista: 'C es el valor inicial.', e: `y = ${a}e^{${k}t}.` }; },
      { t: 'y′ = x/y, y(0) = 3. ¿Cuánto vale y(4)?', c: [['y(4) =', 5]], pista: 'y^2 = x^2 + C, con C = 9.', e: '√(16 + 9) = 5.' },
      { t: 'y′ = 3x^2y^2, y(0) = 1. La solución es y = 1/(a + bx^3)', c: [['a =', 1], ['b =', -1]], pista: 'Integra y^{-2}: queda -1/y = x^3 + c.', e: '-1 = c, entonces 1/y = 1 - x^3.' },
      { t: 'Había 1200 cupones y a las 2 horas quedan 900. Con decaimiento exponencial, ¿cuántos quedan a las 4 horas?', c: [['Cupones', 675]], pista: 'Cada 2 horas se conserva la misma fracción: 900/1200.', e: '900 · 0.75 = 675.' },
      { t: 'y′ = x(y^2 - 9). Escribe las dos soluciones constantes que se pierden al dividir', c: [['y =', 3], ['y =', -3]], libre: true, pista: 'Resuelve y^2 - 9 = 0.', e: 'En y = 3 y y = -3 la derivada es cero.' }])],
    ['Reto final', 'Divide y triunfa', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Una ecuación es separable si su lado derecho es', 'Un producto g(x)h(y)', 'Una suma g(x) + h(y)', 'Una constante distinta de cero', 'Siempre lineal', 'Así cada variable puede ir de un lado.'],
      ['La constante de integración se escribe', 'Al integrar', 'Al final, siempre sumando', 'Antes de separar', 'Nunca', 'Después puede convertirse en factor.'],
      ['Al dividir entre y puede perderse la solución', 'y = 0', 'y = 1', 'y = x', 'x = 0', 'Conviene anotarla antes.'],
      ['Las soluciones de y′ = -x/y son', 'Arcos de circunferencia', 'Rectas', 'Parábolas', 'Exponenciales', 'x^2 + y^2 = C.'],
      ['La solución de y′ = -3y con y(0) = 2 es', '2e^{-3t}', '-3e^{2t}', '2 - 3t', 'e^{-3t} + 2', 'El valor inicial multiplica a la exponencial.'],
      ['e^{kt + c} es igual a', 'Ce^{kt}, con C = e^c', 'e^{kt} + c', 'ce^{kt} + 1', 'e^{kt} + e^c', 'Una suma en el exponente es un producto.']])]] });
})();
