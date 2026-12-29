(() => {
const { actividad, clasificar, cuestionario, rejilla, azar, plano, curva, punto, seguido, explorar, capturar } = DIN;
const g42 = x => 1 / (1 + x * x), T42 = n => { const h = 1 / n; let s = .75; for (let i = 1; i < n; i++) s += g42(i * h); return s * h; }, S42 = n => { const h = 1 / n; let s = 1.5; for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g42(i * h); return s * h / 3; };
actividad({ id: '4.2', unidad: 'Unidad IV. Integración Numérica y Ecuaciones Diferenciales Ordinarias', tema: 'Regla de Simpson', titulo: 'Parábolas que miden',
  intro: 'Los mismos datos, otra receta. La diferencia te va a sorprender.',
  logro: 'Aplicas Simpson y eliges la regla que conviene a tus datos.',
  niveles: [
    ['Recta contra parábola', 'Duelista', 'Compara las reglas y clasifica seis casos.', 'Primero mide la ventaja. Después elige la regla.', seguido(explorar([
      { t: 'Simpson con 4 intervalos tiene un error de 0.000006. ¿Cuántos trapecios lo igualan?', nota: 'Área bajo {1/1 + x^2} de 0 a 1. El eje vertical marca el exponente del error.', c: [['n', 'Trapecios', 10, 140, 10, 10]], ver: v => { const e = n => Math.log10(Math.abs(T42(n) - Math.PI / 4)), s = Math.log10(Math.abs(S42(4) - Math.PI / 4)); return plano([-13, 145, -7, -2], [curva(() => s, '#2b2b2e', { w: 2, guion: '6 5' }), curva(n => n >= 4 ? e(Math.round(n)) : NaN), punto([v.n, e(v.n)])], { igual: false, paso: [20, 1] }) + rejilla(['Regla', 'Error'], [[`${v.n} trapecios`, Math.abs(T42(v.n) - Math.PI / 4).toFixed(7)], ['Simpson, n = 4', Math.abs(S42(4) - Math.PI / 4).toFixed(7)]]); }, meta: v => Math.abs(T42(v.n) - Math.PI / 4) > Math.abs(S42(4) - Math.PI / 4) ? 'El trapecio todavía tiene más error.' : v.n > 90 ? 'Ya lo superó. Busca el primer valor que lo logra.' : '', sol: { n: 90 }, e: '90 trapecios para igualar a dos parábolas.' }]), clasificar(['Simpson 1/3', 'Combinar 1/3 y 3/8', 'Trapecio'], [
      ['7 datos igualmente espaciados', 0, 'Son 6 intervalos, un número par.'], ['6 datos igualmente espaciados', 1, 'Son 5 intervalos: 3/8 en tres y 1/3 en dos.'], ['Datos a distancias desiguales', 2, 'Se suma cada trapecio con su propio ancho.'], ['Dos datos solamente', 2, 'No alcanza para una parábola.'], ['3 datos igualmente espaciados', 0, 'Una sola parábola.'], ['8 datos igualmente espaciados', 1, 'Son 7 intervalos, un número impar.']]))],
    ['La receta 1, 4, 2', 'Chef numérico', 'Resuelve seis ejercicios.', 'Suma: {h/3}(primero + 4 · impares + 2 · pares + último).', capturar([
      { t: 'Escribe los coeficientes de Simpson para n = 6', col: 7, c: [['x_0', 1], ['x_1', 4], ['x_2', 2], ['x_3', 4], ['x_4', 2], ['x_5', 4], ['x_6', 1]], pista: 'Empieza y termina en 1. En medio alternan 4 y 2.', e: 'Suman 18, que es 3n.' },
      { t: 'Área bajo x^3 de 0 a 2 con n = 2', nota: 'Valores: 0, 1 y 8, con h = 1.', c: [['Área', 4]], pista: '{1/3}(0 + 4 + 8).', e: 'Es exacta: Simpson integra cúbicas sin error.' },
      () => { const d = [azar(1, 5), azar(2, 8), azar(1, 6), azar(2, 8), azar(1, 5)]; return { t: `Integra ${d.join(', ')} con h = 3`, c: [['=', d[0] + 4 * d[1] + 2 * d[2] + 4 * d[3] + d[4]]], pista: 'h/3 = 1. Aplica 1, 4, 2, 4, 1.', e: `${d[0]} + ${4 * d[1]} + ${2 * d[2]} + ${4 * d[3]} + ${d[4]}.` }; },
      { t: 'Anchos de un terreno cada 10 m: 0, 18, 24, 26, 22, 16, 0. Calcula las dos sumas', c: [['Impares', 60], ['Pares interiores', 46]], pista: 'Impares: 18, 26 y 16.', e: 'Área = {10/3}(4 · 60 + 2 · 46) = 1106.7 m².' },
      { t: 'El error de Simpson es 0.0032 con n = 4. ¿Cuántas diezmilésimas será con n = 8?', c: [['Diezmilésimas', 2]], pista: '0.0032/16.', e: '0.0002. Es un método de orden 4.' },
      { t: 'Regla 3/8 con datos 1, 2, 3, 5 y h = 1', nota: '{3h/8}(y_0 + 3y_1 + 3y_2 + y_3)', c: [['=', 63 / 8]], pista: '{3/8}(1 + 6 + 9 + 5).', e: '3 · 21/8 = 7.875.' }])],
    ['Reto final', 'Curva dominada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Simpson 1/3 aproxima la curva con', 'Parábolas', 'Rectas', 'Rectángulos', 'Exponenciales', 'Cada una usa tres puntos.'],
      ['El número de intervalos debe ser', 'Par', 'Impar', 'Múltiplo de 5', 'Primo', 'Cada parábola ocupa dos.'],
      ['Su error es de orden', '4', '1', '2', '3', 'Al duplicar n se divide entre 16.'],
      ['Es exacta hasta polinomios de grado', '3', '1', '2', '5', 'Aunque use parábolas.'],
      ['La regla 3/8 usa', 'Cuatro puntos', 'Dos puntos', 'Tres puntos', 'Ocho puntos', 'Pasa una cúbica por ellos.'],
      ['La cuadratura adaptativa pone más puntos donde', 'La función cambia mucho', 'La función es plana', 'Empieza el intervalo', 'La función es cero', 'Así ahorra evaluaciones.']])]] });
})();
