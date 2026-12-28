(() => {
const { actividad, clasificar, cuestionario, azar, elige, plano, curva, seguido, explorar, capturar } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Fundamentos del Álgebra', tema: 'Funciones', titulo: 'Sintoniza la gráfica',
  intro: 'Tu curva está fuera de lugar. Mueve sus parámetros hasta que coincida con la meta.',
  logro: 'Reconoces funciones elementales y controlas su gráfica con parámetros.',
  niveles: [
    ['¿Qué familia es?', 'Reconocimiento', 'Identifica ocho funciones.', 'Relaciona cada situación o fórmula con su familia.', clasificar(['Lineal|Recta', 'Cuadrática|Parábola', 'Valor absoluto|Forma de V', 'Exponencial|Crece cada vez más rápido'], [
      ['f(x) = 4 - 3x', 0, 'x está a la primera potencia.'], ['La altura de un balón lanzado hacia arriba', 1, 'Sube, se detiene y baja.'], ['f(x) = |x - 2| + 1', 2, 'Es una V con vértice en (2, 1).'], ['Un video que duplica sus vistas cada día', 3, 'Se multiplica por 2 en cada paso.'], ['Taxi: 15 pesos más 9 por kilómetro', 0, 'La pendiente es 9.'], ['f(x) = (x + 1)(x - 5)', 1, 'Al desarrollar aparece x^2.'], ['La distancia a la que está un auto de la caseta', 2, 'Disminuye, llega a cero y aumenta.'], ['f(x) = 100 · 1.05^x', 3, 'La variable está en el exponente.']])],
    ['Sintonía fina', 'Señal clara', 'Ajusta tres gráficas y calcula cuatro valores.', 'La línea gris punteada es la meta. La roja es la tuya.', (() => {
      const c = [['a', 'a', -3, 3, .5, 1], ['h', 'h', -5, 5, 1, 0], ['k', 'k', -5, 5, 1, 0]];
      const g = (f, m) => v => plano([-6, 6, -6, 6], [curva(x => f(x, m), '#8b8d92', { w: 5, guion: '9 7' }), curva(x => f(x, v))]);
      const q = (x, v) => v.a * (x - v.h) ** 2 + v.k, ab = (x, v) => v.a * Math.abs(x - v.h) + v.k, li = (x, v) => v.m * x + v.b;
      const msj = m => v => v.a === m.a && v.h === m.h && v.k === m.k ? '' : v.h !== m.h ? 'Revisa h: mueve la curva a los lados.' : v.k !== m.k ? 'Revisa k: mueve la curva hacia arriba o abajo.' : 'Revisa a: cambia la abertura y la dirección.';
      const M1 = { a: -1, h: 2, k: 4 }, M2 = { a: 2, h: -3, k: -4 }, M3 = { m: -.5, b: 3 };
      return seguido(explorar([
        { t: 'Recta y = mx + b', c: [['m', 'Pendiente m', -3, 3, .5, 1], ['b', 'Corte b', -5, 5, 1, 0]], ver: g(li, M3), meta: v => v.m === M3.m && v.b === M3.b ? '' : v.b !== M3.b ? 'Revisa b: ¿dónde corta la meta al eje vertical?' : 'Revisa m: la meta baja 1 por cada 2 que avanza.', sol: M3, e: 'y = -0.5x + 3.' },
        { t: 'Parábola y = a(x - h)^2 + k', c, ver: g(q, M1), meta: msj(M1), sol: M1, e: 'Vértice en (2, 4) y abre hacia abajo.' },
        { t: 'Valor absoluto y = a|x - h| + k', c, ver: g(ab, M2), meta: msj(M2), sol: M2, e: 'Vértice en (-3, -4). El signo de h se lee al revés: x + 3.' }]), capturar([
        () => { const a = azar(1, 4), b = azar(1, 6), x = azar(-4, -1); return { t: `Si f(x) = ${a === 1 ? '' : a}x^2 - ${b}, calcula f(${x})`, c: [['=', a * x * x - b]], pista: 'Eleva al cuadrado el número con su signo.', e: `(${x})^2 = ${x * x}.` }; },
        () => { const x = azar(0, 3), y = azar(-3, 4), m = elige([-2, 2, 3]), d = azar(2, 4); return { t: `Pendiente de la recta por (${x}, ${y}) y (${x + d}, ${y + m * d})`, c: [['m =', m]], pista: 'Divide el cambio en y entre el cambio en x.', e: `${m * d} entre ${d}.` }; },
        { t: 'Vértice de f(x) = x^2 - 6x + 5', c: [['x =', 3], ['y =', -4]], pista: 'x = -b/(2a). Luego evalúa.', e: 'f(3) = 9 - 18 + 5 = -4.' },
        { t: 'Renta fija de 4500 pesos, costo de 20 por pieza y precio de 50. ¿Cuántas piezas para no perder?', c: [['Piezas', 150]], pista: '50x = 4500 + 20x.', e: '30x = 4500.' }])); })()],
    ['Reto final', 'Lector de gráficas', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cuándo una gráfica no representa una función?', 'Cuando una recta vertical la corta dos veces', 'Cuando es curva', 'Cuando pasa por el origen', 'Cuando baja', 'Una entrada tendría dos salidas.'],
      ['El dominio de √(x - 3) es', '[3, ∞)', '(-∞, 3]', 'Todos los reales', '(3, ∞)', 'El radicando debe ser mayor o igual que cero.'],
      ['Una pendiente negativa indica que la recta', 'Baja de izquierda a derecha', 'Sube', 'Es horizontal', 'Pasa por el origen', 'Al aumentar x, disminuye y.'],
      ['y = f(x) + 3 mueve la gráfica', '3 hacia arriba', '3 a la derecha', '3 a la izquierda', '3 hacia abajo', 'Se suma a todas las salidas.'],
      ['Si a < 0 en ax^2 + bx + c, la parábola', 'Abre hacia abajo', 'Abre hacia arriba', 'Es una recta', 'No tiene vértice', 'El vértice es el punto más alto.'],
      ['¿Qué significa que dos gráficas se crucen en (4, 90)?', 'Ambas valen 90 cuando x = 4', 'Ambas valen 4 en x = 90', 'Son la misma función', 'No tienen solución', 'El cruce resuelve f(x) = g(x).']])]] });
})();
