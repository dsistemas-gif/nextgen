(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, punto, seguido, explorar, capturar } = DIN;
const dos = (y, m) => { const a = y[1] - y[0], b = y[2] - y[1], M1 = 3 * (m - a), M2 = 3 * (b - m); return { M1, M2, f: x => x <= 1 ? y[0] + (a - M1 / 6) * x + M1 * x ** 3 / 6 : (t => y[1] + m * t + M2 * t * t / 2 - M2 * t ** 3 / 6)(x - 1) }; };
const retoS = (t, y, e) => ({ t, nota: 'Los dos tramos ya comparten valor y pendiente. Iguala también la segunda derivada.', c: [['m', 'Pendiente en el nodo', -4, 4, .5, 4]], ver: v => { const s = dos(y, v.m); return plano([-.2, 2.2, -1.5, 4], [curva(x => x <= 1 && x >= 0 ? s.f(x) : NaN), curva(x => x >= 1 && x <= 2 ? s.f(x) : NaN, '#8b8d92'), ...y.map((q, i) => punto([i, q], '#2b2b2e'))], { igual: false }) + rejilla(['Segunda derivada por la izquierda', 'Por la derecha'], [[N(s.M1), N(s.M2)]]); }, meta: v => { const s = dos(y, v.m); return Math.abs(s.M1 - s.M2) < 1e-9 ? '' : s.M1 > s.M2 ? 'La curvatura izquierda es mayor. Baja la pendiente.' : 'La curvatura derecha es mayor. Sube la pendiente.'; }, sol: { m: (y[2] - y[0]) / 2 }, e });
actividad({ id: '3.2', unidad: 'Unidad III. Interpolación y Diferenciación Numérica', tema: 'Interpolación con splines', titulo: 'Curva suave',
  intro: 'Une tramos sin que se note la costura.',
  logro: 'Unes cúbicas con suavidad y calculas splines naturales.',
  niveles: [
    ['Sin costuras', 'Mano de seda', 'Suaviza dos uniones y clasifica seis casos.', 'En la unión deben coincidir el valor, la pendiente y la curvatura.', seguido(explorar([
      retoS('Une los tramos por (0, 0), (1, 2), (2, 1)', [0, 2, 1], 'Con pendiente 0.5, ambas segundas derivadas valen -4.5.'),
      retoS('Une los tramos por (0, 1), (1, 0), (2, 3)', [1, 0, 3], 'Con pendiente 1, ambas valen 6.')]), clasificar(['Spline cúbico', 'Un solo polinomio', 'Segmentos rectos'], [
      ['Trayectoria de un robot por 30 puntos', 0, 'Necesita suavidad y muchos nodos.'], ['Curva exacta por 3 puntos', 1, 'Una parábola es suficiente.'], ['Consulta rápida en una tabla con datos muy juntos', 2, 'La diferencia con una curva es mínima.'], ['Animación de una cámara que no debe dar saltos', 0, 'Velocidad y aceleración continuas.'], ['Se admiten esquinas y no debe haber oscilaciones', 2, 'Las rectas nunca oscilan.'], ['Con 20 nodos igualmente espaciados oscilaría en los extremos', 1, 'Es el fenómeno de Runge.']]))],
    ['Calcula el spline', 'Tres tramos', 'Resuelve cinco ejercicios.', 'Para h = 1: M_{i-1} + 4M_i + M_{i+1} = 6(y_{i-1} - 2y_i + y_{i+1}).', capturar([
      { t: 'Spline natural por (0, 0), (1, 1), (2, 0). Calcula M_1', c: [['M_1 =', -3]], pista: '4M_1 = 6(0 - 2 + 0).', e: 'M_0 y M_2 valen 0.' },
      { t: 'Resuelve 4M_1 + M_2 = -18, M_1 + 4M_2 = 18', c: [['M_1 =', -6], ['M_2 =', 6]], pista: 'Si sumas las dos ecuaciones, M_1 + M_2 = 0.', e: '4(-6) + 6 = -18.' },
      { t: 'Tramo S(t) = 3 - 3t^2 + 2t^3. Calcula su valor y su pendiente en t = 1', c: [['S(1) =', 2], ["S'(1) =", 0]], pista: "S'(t) = -6t + 6t^2.", e: 'El siguiente tramo debe empezar con valor 2 y pendiente 0.' },
      { t: 'En el mismo tramo, evalúa t = 0.5', c: [['S(0.5) =', 2.5]], pista: '3 - 0.75 + 0.25.', e: 'Equivale a x = 1.5 en el ejemplo del libro.' },
      () => { const n = azar(5, 12); return { t: `Un spline tiene ${n} nodos. ¿Cuántos tramos y cuántas segundas derivadas desconocidas hay si es natural?`, c: [['Tramos', n - 1], ['Incógnitas', n - 2]], pista: 'En los extremos ya se sabe que M = 0.', e: 'Una incógnita por cada nodo interior.' }; }])],
    ['Reto final', 'Trazo perfecto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En un nodo interior coinciden', 'Valor, pendiente y curvatura', 'Solo el valor', 'Solo la pendiente', 'Todas las derivadas', 'La tercera derivada puede saltar.'],
      ['En un spline natural, en los extremos vale cero', 'La segunda derivada', 'La función', 'La pendiente', 'La integral', 'Es la condición más sencilla.'],
      ['El sistema para las M_i es', 'Tridiagonal', 'Lleno', 'Singular', 'No lineal', 'Y diagonal dominante: se resuelve rápido.'],
      ['Frente a un polinomio de grado alto, el spline', 'Oscila mucho menos', 'Usa menos datos', 'No pasa por los puntos', 'Tiene esquinas', 'Cada tramo es de grado 3.'],
      ['Cada tramo de un spline cúbico es', 'Un polinomio de grado 3', 'Una recta', 'Una circunferencia', 'Un polinomio de grado n', 'Hay un tramo por cada intervalo.'],
      ['Si se unen puntos con rectas, la velocidad', 'Cambia de golpe en los nodos', 'Es siempre cero', 'Es continua', 'No existe entre nodos', 'Por eso se sienten sacudidas.']])]] });
})();
