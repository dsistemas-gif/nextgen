(() => {
const { actividad, clasificar, cuestionario, azar, plano, zona, seguido, explorar, capturar } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Transformaciones Lineales', tema: 'Transformaciones lineales', titulo: 'Prueba de linealidad',
  intro: 'Algunas funciones respetan las sumas y los múltiplos. Otras solo lo aparentan.',
  logro: 'Reconoces transformaciones lineales y las usas para calcular imágenes.',
  niveles: [
    ['¿Lineal o no?', 'Detector', 'Clasifica nueve funciones.', 'Revisa a dónde va el vector cero y si hay productos, potencias o valores absolutos.', clasificar(['Lineal', 'No manda el cero al cero', 'Fija el cero, pero no es lineal'], [
      ['T(x, y) = (2x, x - y)', 0, 'Solo hay múltiplos y sumas de x y y.'], ['T(x, y) = (x + 1, y)', 1, 'T(0, 0) = (1, 0).'], ['T(x, y) = (xy, 0)', 2, 'T(2, 2) = (4, 0), pero 2T(1, 1) = (2, 0).'], ['Girar 45° alrededor del origen', 0, 'Los giros respetan sumas y múltiplos.'], ['Desplazar 3 unidades a la derecha', 1, 'Mueve el origen.'], ['T(x, y) = (|x|, y)', 2, 'T(-1, 0) = (1, 0), pero -T(1, 0) = (-1, 0).'], ['T(x, y, z) = (x, y)', 0, 'Es una proyección.'], ['La derivada de un polinomio', 0, 'La derivada de una suma es la suma de las derivadas.'], ['T(x) = x^2', 2, 'T(3) = 9 y 3T(1) = 3.']])],
    ['Transforma', 'Movimiento controlado', 'Consigue dos figuras y calcula cuatro imágenes.', 'La figura punteada es la meta.', (() => {
      const F = [[0, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3]], ap = (A, P) => P.map(([x, y]) => [A[0] * x + A[1] * y, A[2] * x + A[3] * y]);
      return seguido(explorar([
        { t: 'Escala la figura con T(x, y) = (ax, by)', c: [['a', 'a', -3, 3, .5, 1], ['b', 'b', -3, 3, .5, 1]], ver: v => plano([-7, 7, -5, 7], [zona(ap([v.a, 0, 0, v.b], F)), zona(ap([-2, 0, 0, 1.5], F), 'none', '#2b2b2e', { guion: '6 5' })]), meta: v => v.a !== -2 ? 'Revisa a: controla el ancho y el lado.' : v.b !== 1.5 ? 'Revisa b: controla la altura.' : '', sol: { a: -2, b: 1.5 }, e: 'Un factor negativo refleja la figura.' },
        { t: 'Inclina la figura con T(x, y) = (x + ky, y)', c: [['k', 'k', -2, 2, .5, 0]], ver: v => plano([-7, 7, -5, 7], [zona(ap([1, v.k, 0, 1], F)), zona(ap([1, 1.5, 0, 1], F), 'none', '#2b2b2e', { guion: '6 5' })]), meta: v => v.k === 1.5 ? '' : 'La base no se mueve. Mira cuánto se desplaza la punta de altura 3.', sol: { k: 1.5 }, e: 'La punta (0, 3) llega a (4.5, 3): k = 4.5/3.' }]), capturar([
        { t: 'T(x, y) = (3x - y, x + 2y). Calcula T(2, -1)', c: [['x =', 7], ['y =', 0]], pista: 'Sustituye x = 2 y y = -1.', e: '(6 + 1, 2 - 2).' },
        () => { const a = azar(1, 4), b = azar(-3, 4); return { t: `T es lineal, T(1, 0) = (2, 1) y T(0, 1) = (-1, 3). Calcula T(${a}, ${b})`, c: [['x =', 2 * a - b], ['y =', a + 3 * b]], pista: `${a}T(1, 0) + (${b})T(0, 1).`, e: 'Basta conocer la imagen de la base.' }; },
        { t: 'T(u) = (4, -2) y T(v) = (1, 5). Calcula T(3u - v)', c: [['x =', 11], ['y =', -11]], pista: '3T(u) - T(v).', e: '(12, -6) - (1, 5).' },
        { t: 'T es lineal y T(6, 9) = (12, 3). Calcula T(2, 3)', c: [['x =', 4], ['y =', 1]], pista: '(2, 3) es un tercio de (6, 9).', e: 'T respeta los múltiplos.' }])); })()],
    ['Reto final', 'Lineal de corazón', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Toda transformación lineal cumple', 'T(0) = 0', 'T(v) = v', 'T(1) = 1', 'T(v) > 0', 'El origen queda fijo.'],
      ['¿Es lineal f(x) = 2x + 3 en álgebra lineal?', 'No, porque f(0) = 3', 'Sí, porque es una recta', 'Sí, porque tiene pendiente', 'Depende de x', 'Su gráfica es una recta, pero no pasa por el origen.'],
      ['Una transformación queda determinada por', 'Las imágenes de una base', 'Un solo vector cualquiera', 'Su nombre', 'El vector cero', 'Los demás vectores son combinaciones de la base.'],
      ['Una transformación lineal convierte rectas paralelas en', 'Rectas paralelas o puntos', 'Curvas', 'Rectas perpendiculares', 'Círculos', 'Las proyecciones pueden aplastar una recta en un punto.'],
      ['T(u + v) es igual a', 'T(u) + T(v)', 'T(u) · T(v)', 'T(u) + v', 'T(uv)', 'Es una de las dos condiciones.'],
      ['Una traslación no es lineal porque', 'Mueve el origen', 'Cambia el tamaño', 'Gira la figura', 'Usa fracciones', 'T(0) no es 0.']])]] });
})();
