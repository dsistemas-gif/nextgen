(() => {
const { actividad, clasificar, cuestionario, azar, capturar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a las Ecuaciones Diferenciales', tema: 'Soluciones', titulo: 'Prueba de solución',
  intro: 'Aquí nadie pasa por su apariencia. Deriva, sustituye y dicta sentencia.',
  logro: 'Verificas soluciones y encuentras constantes, exponentes y equilibrios.',
  niveles: [
    ['¿Cumple o no cumple?', 'Juez', 'Decide en ocho casos.', 'Deriva la función y sustituye en la ecuación. Los dos lados deben coincidir para todo valor.', clasificar(['Sí es solución', 'No es solución'], [
      ['y = 5e^{2x} en y′ = 2y', 0, 'y′ = 10e^{2x} = 2y.'], ['y = e^{2x} + 1 en y′ = 2y', 1, '2y = 2e^{2x} + 2, y la derivada es solo 2e^{2x}.'], ['y = 3 en y′ = 6 - 2y', 0, 'La derivada es 0 y 6 - 2(3) = 0.'], ['y = x^2 en y′ = 2y', 1, '2x no es igual a 2x^2 para todo x.'],
      ['y = sen(2t) en y″ + 4y = 0', 0, 'y″ = -4sen(2t).'], ['y = cos(3t) en y″ + 3y = 0', 1, 'y″ = -9cos(3t). Haría falta y″ + 9y.'], ['x^2 + y^2 = 25 en y′ = -x/y', 0, 'Al derivar: 2x + 2yy′ = 0.'], ['y = x^3 en xy′ = 3y', 0, 'x · 3x^2 = 3x^3.']])],
    ['Ajusta los números', 'Afinador', 'Calcula seis valores.', 'Sustituye la función en la ecuación y despeja.', capturar([
      () => { const k = azar(2, 9); return { t: `y = e^{rt} cumple y′ + ${k}y = 0. Encuentra r`, c: [['r =', -k]], pista: 'Al derivar aparece un factor r.', e: `r + ${k} = 0.` }; },
      { t: 'y = e^{rx} cumple y″ - y′ - 6y = 0. Encuentra los dos valores de r', c: [['r_1 =', 3], ['r_2 =', -2]], libre: true, pista: 'Factoriza r^2 - r - 6.', e: '(r - 3)(r + 2) = 0.' },
      { t: 'Encuentra el equilibrio de y′ = 12 - 4y', c: [['y =', 3]], pista: 'Iguala la derivada a cero.', e: '12 = 4y.' },
      { t: 'P′ = P(20 - P) tiene dos equilibrios', c: [['P =', 0], ['P =', 20]], libre: true, pista: 'Un producto es cero si alguno de sus factores lo es.', e: 'P = 0 y P = 20.' },
      () => { const a = azar(2, 6), b = a + azar(1, 6); return { t: `y = ${a} + Ce^{-t} y además y(0) = ${b}. Encuentra C`, c: [['C =', b - a]], pista: 'e^0 = 1.', e: `${b} = ${a} + C.` }; },
      { t: 'y = Ax + B cumple y′ + y = 2x. Encuentra A y B', c: [['A =', 2], ['B =', -2]], pista: 'A + Ax + B = 2x. Compara los términos con x y los números.', e: 'A = 2 y A + B = 0.' }])],
    ['Reto final', 'Sentencia firme', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La solución general de una ecuación de orden 2 tiene', 'Dos constantes', 'Una constante', 'Ninguna constante', 'Cuatro constantes', 'Una por cada orden.'],
      ['Una solución de equilibrio es', 'Constante', 'Siempre cero', 'Una recta inclinada', 'Imposible', 'Su derivada es cero.'],
      ['Para comprobar una solución debes', 'Derivar y sustituir', 'Graficar un punto', 'Integrar dos veces', 'Compararla con otra fórmula', 'La igualdad debe cumplirse en todo el intervalo.'],
      ['y′ = y^2 tiene la familia y = -{1/x + C}. ¿Qué solución falta?', 'y = 0', 'y = 1', 'y = x', 'y = -1', 'No se obtiene con ningún valor de C.'],
      ['Una solución implícita', 'No tiene a y despejada', 'Es falsa', 'No tiene constantes', 'Solo existe en orden 2', 'Por ejemplo, x^2 + y^2 = 25.'],
      ['Dos programas dan fórmulas distintas para la misma ecuación. ¿Qué haces?', 'Sustituyo ambas en la ecuación', 'Elijo la más corta', 'Elijo la más larga', 'Las promedio', 'Pueden ser la misma función escrita de otra forma.']])]] });
})();
