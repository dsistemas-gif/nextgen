(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, plano, curva, punto, explorar, capturar } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Interpolación y Diferenciación Numérica', tema: 'Diferencias finitas', titulo: 'Pendiente con dos puntos',
  intro: 'Acerca dos puntos y la secante se convierte en tangente.',
  logro: 'Calculas derivadas a partir de una tabla de datos.',
  niveles: [
    ['Acerca los puntos', 'Pulso fino', 'Resuelve dos retos con el tamaño de paso.', 'Línea negra: tangente. Línea roja: diferencia finita.', explorar([
      { t: 'f(x) = x^2 en x = 1. Logra un error de 0.1 con la diferencia hacia adelante', nota: 'La derivada exacta es 2.', c: [['h', 'h', .1, 2, .1, 1.5]], ver: v => { const m = 2 + v.h; return plano([-.5, 3.5, -2, 10], [curva(x => x * x, '#8b8d92'), curva(x => 1 + 2 * (x - 1), '#2b2b2e', { w: 2 }), curva(x => 1 + m * (x - 1)), punto([1, 1], '#2b2b2e'), punto([1 + v.h, (1 + v.h) ** 2])], { igual: false, paso: [1, 2] }) + rejilla(['Pendiente', 'Error'], [[N(m), N(v.h)]]); }, meta: v => v.h === .1 ? '' : 'El error es igual a h. Acerca más los puntos.', sol: { h: .1 }, e: '((1 + h)^2 - 1)/h = 2 + h: el error es proporcional a h.' },
      { t: 'f(x) = x^3 en x = 1. ¿Cuál es el mayor h con error de 0.25 o menos en la diferencia centrada?', nota: 'La derivada exacta es 3.', c: [['h', 'h', .1, 1.5, .1, 1.2]], ver: v => { const m = 3 + v.h * v.h; return plano([-1, 3, -6, 16], [curva(x => x ** 3, '#8b8d92'), curva(x => 1 + 3 * (x - 1), '#2b2b2e', { w: 2 }), curva(x => (1 + v.h) ** 3 + m * (x - 1 - v.h)), punto([1, 1], '#2b2b2e'), punto([1 - v.h, (1 - v.h) ** 3]), punto([1 + v.h, (1 + v.h) ** 3])], { igual: false, paso: [1, 4] }) + rejilla(['Pendiente', 'Error'], [[N(m), N(v.h * v.h)]]); }, meta: v => v.h === .5 ? '' : v.h > .5 ? 'El error es mayor que 0.25.' : 'Cumple, pero h puede ser mayor.', sol: { h: .5 }, e: 'El error es h^2, y 0.5^2 = 0.25. Con ese mismo h, un error proporcional a h sería mucho mayor.' }])],
    ['Lee la tabla', 'Radar', 'Resuelve seis ejercicios.', 'Usa la centrada cuando haya datos a ambos lados.', capturar([
      { t: 'f(1.9) = 3.61 y f(2.1) = 4.41. Calcula f\'(2) con la centrada', c: [["f'(2) =", 4]], pista: '0.80/0.2.', e: 'Es f(x) = x^2, cuya derivada en 2 es 4.' },
      { t: 'f(3) = 10 y f(3.5) = 12. Diferencia hacia adelante en 3', c: [['=', 4]], pista: '2/0.5.', e: '(12 - 10)/0.5 = 4.' },
      { t: 'f(1) = 2, f(2) = 5, f(3) = 10. Calcula las dos derivadas en 2', c: [["f'(2) =", 4], ["f''(2) =", 2]], pista: '(10 - 2)/2 y (10 - 2 · 5 + 2)/1.', e: 'Es f(x) = x^2 + 1.' },
      { t: 'Un autobús está en 240 m a los 10 s y en 780 m a los 30 s. Velocidad a los 20 s', c: [['m/s', 27]], pista: 'Diferencia centrada con h = 10.', e: '540/20 = 27 m/s, unos 97 km/h.' },
      () => { const v = azar(8, 25), h = elige([2, 5]), s = azar(10, 50); return { t: `Últimos datos: ${s} m y, ${h} s después, ${s + v * h} m. Velocidad al final`, c: [['m/s', v]], pista: 'No hay dato siguiente: usa la diferencia hacia atrás.', e: `${v * h}/${h} = ${v}.` }; },
      { t: 'Alturas 0, 5 y 8 m, cada 1 s. Calcula la aceleración en el dato central', c: [['m/s²', -2]], pista: '8 - 2 · 5 + 0.', e: 'El objeto frena mientras sube.' }])],
    ['Reto final', 'Velocímetro', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La diferencia centrada usa', 'Un punto a cada lado', 'Solo el punto actual', 'Dos puntos anteriores', 'Todos los datos', 'x - h y x + h.'],
      ['En el primer dato de una tabla se usa', 'La diferencia hacia adelante', 'La diferencia hacia atrás', 'La centrada', 'Ninguna', 'No hay dato anterior.'],
      ['Con el mismo h suele ser más exacta', 'La centrada', 'Hacia adelante', 'Hacia atrás', 'Las tres son iguales', 'Su error es proporcional a h^2.'],
      ['La segunda derivada de la posición es', 'La aceleración', 'La velocidad', 'La distancia', 'El tiempo', 'Requiere tres datos.'],
      ['En una foto, una diferencia grande entre píxeles vecinos indica', 'Un borde', 'Un error', 'Un color blanco', 'Una zona lisa', 'Es una derivada en dos direcciones.'],
      ['La derivada es el límite de la diferencia cuando h', 'Tiende a cero', 'Crece', 'Vale uno', 'Es negativa', 'Con h pequeño se obtiene una aproximación.']])]] });
})();
