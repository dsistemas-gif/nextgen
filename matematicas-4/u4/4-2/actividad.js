(() => {
const { actividad, clasificar, cuestionario, ordenar, azar, seguido, capturar } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Sistemas de Ecuaciones Diferenciales', tema: 'Métodos de solución', titulo: 'Ruta de los valores propios',
  intro: 'En las direcciones correctas, el enredo desaparece y queda una línea recta.',
  logro: 'Resuelves sistemas lineales con valores propios y por eliminación.',
  niveles: [
    ['Traza la ruta', 'Guía', 'Ordena el método y clasifica seis matrices.', 'La ecuación característica es λ^2 - (traza)λ + det = 0.', seguido(ordenar([
      ['Resuelve x′ = Ax con valores propios', 'Tienes A y el punto inicial', 'Solución particular lista', 'Sin valores propios no hay vectores propios.', [['Escribir det(A - λI) = 0', 'Es la ecuación característica.'], ['Resolver para obtener λ_1 y λ_2', 'Son las rapideces.'], ['Resolver (A - λI)v = 0 para cada una', 'Son las direcciones.'], ['Escribir c_1e^{λ_1t}v_1 + c_2e^{λ_2t}v_2', 'Es la solución general.'], ['Usar el punto inicial para hallar c_1 y c_2', 'Queda un sistema algebraico.']]]]), clasificar(['Reales distintos', 'Complejos', 'Repetido'], [
      ['⟦1 2; 3 2⟧', 0, 'λ^2 - 3λ - 4: valores 4 y -1.'], ['⟦-1 -2; 2 -1⟧', 1, 'λ^2 + 2λ + 5: -1 ± 2i.'], ['⟦3 1; 0 3⟧', 2, 'El 3 aparece dos veces.'], ['⟦2 0; 5 -3⟧', 0, 'Triangular: 2 y -3.'], ['⟦0 1; -9 0⟧', 1, 'λ^2 + 9 = 0: ±3i.'], ['⟦-2 1; 1 -2⟧', 0, 'Valores -1 y -3.']]))],
    ['Resuelve el sistema', 'Resolvedor', 'Calcula siete resultados.', 'La traza es la suma de los valores propios y el determinante, su producto.', capturar([
      { t: 'Valores propios de ⟦1 4; 1 1⟧', c: [['λ_1 =', 3], ['λ_2 =', -1]], libre: true, pista: 'λ^2 - 2λ - 3 = 0.', e: '(λ - 3)(λ + 1) = 0.' },
      () => { const a = azar(-5, -1), d = azar(1, 6), b = azar(1, 9); return { t: `Valores propios de ⟦${a} ${b}; 0 ${d}⟧`, c: [['λ_1 =', a], ['λ_2 =', d]], libre: true, pista: 'En una matriz triangular se leen en la diagonal.', e: `${a} y ${d}.` }; },
      { t: 'Completa el vector propio (2, y) de ⟦1 2; 3 2⟧ para λ = 4', c: [['y =', 3]], pista: '-3 · 2 + 2y = 0.', e: 'A(2, 3) = (8, 12) = 4(2, 3).' },
      { t: 'c_1(2, 3) + c_2(1, -1) = (4, 1). Encuentra las constantes', c: [['c_1 =', 1], ['c_2 =', 2]], pista: '2c_1 + c_2 = 4 y 3c_1 - c_2 = 1.', e: 'Al sumar: 5c_1 = 5.' },
      { t: 'x′ = -x - 2y, y′ = 2x - y. Por eliminación queda x″ + bx′ + cx = 0', c: [['b =', 2], ['c =', 5]], pista: 'b es el negativo de la traza y c es el determinante.', e: 'Traza -2 y determinante 1 + 4 = 5.' },
      { t: 'W = 2000 + 6000e^{-0.4t}. ¿Cuántos había al inicio y cuántos quedan a largo plazo?', c: [['Al inicio', 8000], ['A largo plazo', 2000]], pista: 'En t = 0 la exponencial vale 1.', e: 'La exponencial se apaga y quedan 2000.' },
      { t: 'W′ = -0.3W + 0.1P con 8000 personas en total. En equilibrio, ¿cuántas hay en cada lado?', c: [['W =', 2000], ['P =', 6000]], pista: '0.3W = 0.1P, es decir, P = 3W.', e: 'Una de cada cuatro sigue en la web.' }])],
    ['Reto final', 'Dirección propia', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Si Av = -2v, una solución de x′ = Ax es', 'e^{-2t}v', 'e^{2t}v', '-2v', 'tv', 'Se mueve sobre la recta de v hacia el origen.'],
      ['Valores propios complejos producen', 'Senos y cosenos', 'Solo rectas', 'Logaritmos', 'Polinomios', 'Como en la Unidad III.'],
      ['En e^{-t}v_1 + e^{-5t}v_2, a largo plazo domina', 'v_1', 'v_2', 'Ninguna', 'Las dos por igual', 'e^{-5t} se apaga antes.'],
      ['Un valor propio igual a cero indica', 'Que hay estados que no cambian', 'Que no hay solución', 'Que todo crece', 'Un error', 'Sobre su dirección la derivada es cero.'],
      ['La eliminación convierte dos ecuaciones de orden 1 en', 'Una de orden 2', 'Una de orden 1', 'Dos de orden 2', 'Una algebraica', 'Con la misma ecuación característica.'],
      ['¿Cuándo conviene un método numérico?', 'Si el sistema no es lineal o es muy grande', 'Siempre', 'Nunca', 'Solo si hay una variable', 'No siempre existe una fórmula.']])]] });
})();
