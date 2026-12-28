(() => {
const { actividad, clasificar, cuestionario, esc, azar, plano, vector, zona, seguido, explorar, capturar } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Matrices y Sistemas de Ecuaciones Lineales', tema: 'Determinantes', titulo: 'El número que decide',
  intro: 'Un solo número decide si un sistema tiene solución única. Aprende a leerlo.',
  logro: 'Calculas determinantes y aplicas la regla de Cramer.',
  niveles: [
    ['¿Tiene inversa?', 'Predicción', 'Clasifica ocho matrices.', 'Usa las propiedades antes que las cuentas.', clasificar(['Invertible|Determinante distinto de cero', 'Singular|Determinante cero'], [
      ['⟦3 1; 5 2⟧', 0, '6 - 5 = 1.'], ['⟦2 4; 3 6⟧', 1, 'La segunda columna es el doble de la primera.'], ['⟦1 7 3; 0 0 0; 2 5 9⟧', 1, 'Tiene una fila de ceros.'], ['⟦2 9 4; 0 3 8; 0 0 5⟧', 0, 'Es triangular: 2 · 3 · 5 = 30.'], ['⟦1 2 3; 4 5 6; 1 2 3⟧', 1, 'Dos filas son iguales.'], ['⟦0 1; 1 0⟧', 0, '0 - 1 = -1.'], ['⟦-2 6; 1 -3⟧', 1, '6 - 6 = 0.'], ['⟦5 0; 0 -1⟧', 0, 'Es diagonal: -5.']])],
    ['Ajusta y resuelve', 'Regla de Cramer', 'Anula dos determinantes y calcula cuatro resultados.', 'Primero cambia los números. Después usa Cramer.', (() => {
      const ver = (A, B) => v => { const a = A(v), b = B(v), d = a[0] * b[1] - a[1] * b[0]; return plano([-7, 7, -6, 6], [zona([[0, 0], a, [a[0] + b[0], a[1] + b[1]], b]), vector(a), vector(b, '#2b2b2e')], { num: false }) + `<p class="reto obj" style="text-align:center"><strong>${esc(`det ⟦${a[0]} ${a[1]}; ${b[0]} ${b[1]}⟧ = ${d}`)}</strong></p>`; };
      return seguido(explorar([
        { t: 'Cambia k para que ⟦2 3; 4 k⟧ sea singular', nota: 'Las filas se dibujan como vectores. El área del paralelogramo es el valor absoluto del determinante.', c: [['k', 'k', -6, 7, 1, 1]], ver: ver(() => [2, 3], v => [4, v.k]), meta: v => v.k === 6 ? '' : `El determinante vale ${2 * v.k - 12}. Debe ser 0.`, sol: { k: 6 }, e: '2 · 6 - 3 · 4 = 0. Los vectores quedan alineados.' },
        { t: 'Consigue un determinante igual a 10', c: [['a', 'a', -4, 5, 1, 1], ['d', 'd', -4, 5, 1, 1]], ver: ver(v => [v.a, 2], v => [1, v.d]), meta: v => v.a * v.d - 2 === 10 ? '' : `Vale ${v.a * v.d - 2}. Necesitas a · d = 12.`, sol: { a: 3, d: 4 }, e: 'a · d - 2 = 10.' }]), capturar([
        () => { const [a, b, c, d] = [azar(2, 6), azar(-4, 4), azar(1, 5), azar(2, 6)]; return { t: `det ⟦${a} ${b}; ${c} ${d}⟧`, c: [['=', a * d - b * c]], pista: 'Producto de la diagonal menos producto de la otra.', e: `${a}(${d}) - (${b})(${c}) = ${a * d - b * c}.` }; },
        { t: 'det ⟦1 2 0; 3 1 4; 0 2 1⟧', c: [['=', -13]], pista: 'Desarrolla por la primera fila: 1(1 - 8) - 2(3 - 0) + 0.', e: '-7 - 6 = -13.' },
        { t: '4x + 3y = 10 ; 2x + 5y = 12', nota: 'Escribe los tres determinantes de la regla de Cramer.', c: [['det A =', 14], ['det A_1 =', 14], ['det A_2 =', 28]], pista: 'A_1 lleva 10 y 12 en la primera columna; A_2, en la segunda.', e: 'x = 14/14 = 1 y y = 28/14 = 2.' },
        { t: 'Si det A = 3 y det B = -4, ¿cuánto vale det(AB)?', c: [['=', -12]], pista: 'El determinante de un producto es el producto de los determinantes.', e: '3 · (-4).' }])); })()],
    ['Reto final', 'Decisión acertada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Para qué matrices existe el determinante?', 'Solo para las cuadradas', 'Para todas', 'Solo para las de 2×2', 'Solo para las simétricas', 'Se necesita el mismo número de filas y columnas.'],
      ['Si intercambias dos filas, el determinante', 'Cambia de signo', 'No cambia', 'Se duplica', 'Se hace cero', 'Dos intercambios lo devuelven a su signo.'],
      ['Si multiplicas por 5 una fila, el determinante', 'Se multiplica por 5', 'No cambia', 'Se suma 5', 'Se divide entre 5', 'Si multiplicas toda la matriz de orden n, se multiplica por 5^n.'],
      ['¿Cuándo no se puede usar Cramer?', 'Cuando det A = 0', 'Cuando b tiene negativos', 'Cuando det A es negativo', 'Cuando hay fracciones', 'Habría que dividir entre cero.'],
      ['La regla de Sarrus sirve para', 'Orden 3', 'Cualquier orden', 'Orden 4', 'Matrices no cuadradas', 'Para orden 4 o mayor se usan cofactores o eliminación.'],
      ['El determinante de la identidad es', '1', '0', 'n', '-1', 'Es el producto de los unos de la diagonal.']])]] });
})();
