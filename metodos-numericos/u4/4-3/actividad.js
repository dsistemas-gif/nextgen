(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, tramo, punto, explorar, capturar } = DIN;
const eu = (h, T) => { const s = [[0, 85]]; for (let k = 1; k * h <= T + 1e-9; k++) s.push([k * h, s.at(-1)[1] - h * .1 * (s.at(-1)[1] - 25)]); return s; }, cafe = t => 25 + 60 * Math.exp(-.1 * t);
const vista43 = (h, T, y0, y1) => plano([-T * .13, T, y0, y1], [curva(t => t >= 0 ? cafe(t) : NaN, '#2b2b2e'), ...eu(h, T).slice(1).map((p, i) => { const q = eu(h, T)[i], c = y => Math.max(y0, Math.min(y1, y)); return tramo([q[0], c(q[1])], [p[0], c(p[1])]); }), ...eu(h, T).map(p => p[1] >= y0 && p[1] <= y1 ? punto(p, undefined, { r: 4 }) : null)], { igual: false, paso: [T / 5, (y1 - y0) / 6] });
const err43 = h => Math.max(...eu(h, 40).map(([t, y]) => Math.abs(y - cafe(t))));
actividad({ id: '4.3', unidad: 'Unidad IV. Integración Numérica y Ecuaciones Diferenciales Ordinarias', tema: 'Método de Euler', titulo: 'Paso a paso',
  intro: 'Un café a 85 °C se enfría. Predice su temperatura sin quemarte.',
  logro: 'Simulas procesos con Euler y eliges un paso estable y exacto.',
  niveles: [
    ['El café de Euler', 'Barista numérico', 'Resuelve tres retos con el tamaño de paso.', "Modelo: T' = -0.1(T - 25). Negro: solución exacta. Rojo: Euler.", explorar([
      { t: 'Busca el paso con el que la temperatura oscila sin apagarse ni crecer', c: [['h', 'h (minutos)', 1, 30, 1, 28]], ver: v => vista43(v.h, 150, -120, 180) + rejilla(['Factor 1 - 0.1h'], [[N(1 - .1 * v.h)]]), meta: v => v.h === 20 ? '' : v.h > 20 ? 'La simulación explota: el factor es menor que -1.' : 'La oscilación se apaga. Busca que el factor sea -1.', sol: { h: 20 }, e: 'Es el límite de estabilidad: 2/0.1 = 20 minutos.' },
      { t: 'Encuentra el mayor paso que no oscila', c: [['h', 'h (minutos)', 1, 30, 1, 18]], ver: v => vista43(v.h, 60, -20, 100) + rejilla(['Factor 1 - 0.1h'], [[N(1 - .1 * v.h)]]), meta: v => v.h === 10 ? '' : v.h > 10 ? 'El factor es negativo y la temperatura cruza los 25 °C.' : 'No oscila, pero h puede ser mayor.', sol: { h: 10 }, e: 'Con h = 10 el factor es 0. Es estable, pero salta a 25 °C en un paso: estable no significa exacto.' },
      { t: 'Ahora busca exactitud: el mayor paso con error menor que 3 °C', c: [['h', 'h (minutos)', .5, 10, .5, 8]], ver: v => vista43(v.h, 40, 20, 90) + rejilla(['Error máximo'], [[err43(v.h).toFixed(2) + ' °C']]), meta: v => err43(v.h) >= 3 ? 'El error llega a 3 °C o más. Reduce el paso.' : err43(v.h + .5) < 3 ? 'Cumple, pero h puede ser mayor.' : '', sol: { h: Array.from({ length: 20 }, (_, i) => (i + 1) / 2).filter(h => err43(h) < 3).at(-1) }, e: 'La exactitud pide un paso mucho menor que la estabilidad.' }])],
    ['Avanza a mano', 'Caminante', 'Resuelve seis ejercicios.', 'Valor nuevo = valor actual + h · pendiente. Escribe dos decimales.', capturar([
      { t: "y' = y - x, y(0) = 2, h = 0.5. Da dos pasos", c: [['y_1 =', 3], ['y_2 =', 4.25]], pista: 'Primera pendiente: 2 - 0. Segunda: 3 - 0.5.', e: '3 + 0.5(2.5) = 4.25. El valor exacto es 4.72.' },
      { t: "y' = 2y, y(0) = 1, h = 0.1. Da dos pasos", c: [['y_1 =', 1.2], ['y_2 =', 1.44]], pista: 'Cada paso multiplica por 1.2.', e: 'El valor exacto en 0.2 es 1.49.' },
      { t: "T' = -0.1(T - 25), T(0) = 85, h = 5. ¿T a los 5 minutos?", c: [['T =', 55]], pista: 'La pendiente es -0.1 · 60 = -6.', e: '85 - 5 · 6 = 55 °C.' },
      () => { const x = azar(0, 3), y = azar(1, 6), a = azar(1, 3); return { t: `y' = ${a}x + y, y(${x}) = ${y}, h = 0.1. Da un paso`, c: [['y_1 =', y + .1 * (a * x + y)]], pista: `La pendiente es ${a * x + y}.`, e: `${y} + 0.1 · ${a * x + y}.` }; },
      { t: "¿Cuál es el límite de estabilidad de Euler para y' = -8y?", c: [['h menor que', .25]], pista: '2/λ.', e: '2/8 = 0.25.' },
      { t: 'El error final es 0.12 con h = 0.1. ¿Cuánto será con h = 0.05?', c: [['Error', .06]], pista: 'Es de primer orden.', e: 'Se divide entre 2.' }])],
    ['Reto final', 'Buen camino', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Euler usa la pendiente', 'Del inicio del paso', 'Del final del paso', 'Del centro del paso', 'Promedio', 'Por eso se retrasa cuando la curva se dobla.'],
      ['El error global de Euler es proporcional a', 'h', 'h^2', 'h^4', '1/h', 'Es de primer orden.'],
      ['Una simulación inestable', 'Crece aunque la solución real se apague', 'Es siempre lenta', 'Da el valor exacto', 'Usa pasos pequeños', 'El paso es demasiado grande.'],
      ['Un problema de valor inicial necesita', 'La ecuación y un punto de partida', 'Solo la ecuación', 'Dos puntos finales', 'La solución exacta', 'Sin punto de partida hay infinitas soluciones.'],
      ['¿Un paso estable es siempre exacto?', 'No', 'Sí', 'Solo en enfriamientos', 'Solo si h > 1', 'La exactitud suele pedir pasos menores.'],
      ['Una ecuación rígida obliga a', 'Usar pasos muy pequeños por estabilidad', 'No usar computadora', 'Usar h = 1', 'Resolver a mano', 'Existen métodos especiales para ella.']])]] });
})();
