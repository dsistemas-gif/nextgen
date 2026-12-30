(() => {
const { actividad, clasificar, cuestionario, rejilla, N, plano, curva, seguido, explorar, capturar, dnorm, barras } = DIN;
const binom = (n, p) => { const l = [0]; for (let i = 1; i <= n; i++) l[i] = l[i - 1] + Math.log(i); return Array.from({ length: n + 1 }, (_, k) => Math.exp(l[n] - l[k] - l[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p))); };
const ver143 = (n, p) => { const d = binom(n, p), s = Math.sqrt(p * (1 - p) / n), a = Math.max(0, p - 4.5 * s) - .5 / n, b = Math.min(1, p + 4.5 * s) + .5 / n; return plano([a, b, 0, Math.max(...d) * 1.15], [barras(d.map((h, k) => [(k - .5) / n, (k + .5) / n, h]).filter(q => q[0] >= a - 1e-9 && q[1] <= b + 1e-9)), curva(x => dnorm(x, p, s) / n, '#2b2b2e', { w: 2 })], { igual: false, paso: [b - a > .5 ? .2 : b - a > .2 ? .1 : .05, 1] }); };
actividad({ id: '1.4.3', unidad: 'Unidad I. Distribuciones fundamentales para el muestreo', tema: 'Distribución muestral de la proporción y de la diferencia de proporciones', titulo: 'Sí o no',
  intro: 'Muchas decisiones dependen de contar cuántos dijeron que sí.',
  logro: 'Verificas la condición de la normal y calculas probabilidades de proporciones.',
  niveles: [
    ['Lanza muestras', 'Conteo hábil', 'Prueba tamaños de muestra y clasifica seis casos.', 'Las barras son las probabilidades reales. La curva es la normal.', seguido(explorar([
      { t: 'Compra 20% de los clientes. Encuentra la muestra más pequeña con al menos 5 casos esperados de cada tipo', c: [['n', 'Clientes', 5, 80, 5, 5]], ver: v => ver143(v.n, .2) + rejilla(['np', 'n(1 - p)', 'Error estándar'], [[N(v.n * .2), N(v.n * .8), Math.sqrt(.16 / v.n).toFixed(3)]]), meta: v => v.n === 25 ? '' : v.n < 25 ? 'np todavía es menor que 5.' : 'Se cumple, pero con menos clientes también.', sol: { n: 25 }, e: '25(0.20) = 5. Las barras ya se parecen a la curva.' },
      { t: 'Solo 5% de las piezas sale defectuosa. Encuentra la muestra más pequeña que cumple la condición', c: [['n', 'Piezas', 20, 200, 10, 20]], ver: v => ver143(v.n, .05) + rejilla(['np', 'n(1 - p)', 'Error estándar'], [[N(v.n * .05), N(v.n * .95), Math.sqrt(.0475 / v.n).toFixed(3)]]), meta: v => v.n === 100 ? '' : v.n < 100 ? 'Se esperan menos de 5 defectuosas.' : 'Se cumple, pero con menos piezas también.', sol: { n: 100 }, e: '100(0.05) = 5. Con proporciones pequeñas hacen falta más datos.' }]), clasificar(['Sirve la normal', 'No sirve la normal'], [
      ['n = 50 y p = 0.5', 0, 'Se esperan 25 de cada tipo.'], ['n = 20 y p = 0.1', 1, 'np = 2.'], ['n = 200 y p = 0.04', 0, 'np = 8 y n(1 - p) = 192.'], ['n = 40 y p = 0.95', 1, 'n(1 - p) = 2.'], ['n = 1 000 y p = 0.002', 1, 'np = 2, aunque la muestra es grande.'], ['n = 60 y p = 0.9', 0, 'n(1 - p) = 6.']]))],
    ['Calcula proporciones', 'Porcentaje exacto', 'Resuelve seis ejercicios.', 'Usa proporciones, no porcentajes. Áreas a la derecha: z = 1.5 da 0.0668 y z = 2 da 0.0228.', capturar([
      { t: 'De 250 clientes, 60 usaron cupón. Calcula p̂', c: [['p̂ =', .24]], pista: '60/250.', e: 'Es 24%.' },
      { t: 'p = 0.5 y n = 625. Error estándar', c: [['Error', .02]], pista: '√(0.25/625).', e: '0.5/25 = 0.02.' },
      { t: 'p = 0.1 y n = 900. Calcula z para p̂ = 0.115', c: [['z =', 1.5]], pista: 'El error estándar es 0.3/30 = 0.01.', e: '0.015/0.01 = 1.5.' },
      { t: 'p = 0.8 y n = 400. Probabilidad de que p̂ sea menor que 0.76', c: [['z =', -2], ['Probabilidad', .0228]], pista: 'El error estándar es 0.4/20 = 0.02.', e: '-0.04/0.02 = -2.' },
      { t: 'Dos muestras con varianzas 0.0009 y 0.0016. Error estándar de la diferencia', c: [['Error', .05]], pista: 'Suma y saca raíz.', e: '√0.0025 = 0.05.' },
      { t: 'p_1 = 0.45, p_2 = 0.35 y error estándar 0.05. ¿Cuál es el z de una diferencia de 0?', c: [['z =', -2]], pista: '(0 - 0.10)/0.05.', e: 'Sería raro que la segunda muestra ganara.' }])],
    ['Reto final', 'Voto informado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El error estándar de p̂ es máximo cuando p vale', '0.5', '0', '1', '0.1', 'Es el caso con más incertidumbre.'],
      ['¿Cuántos puntos hay de 12% a 15%?', '3 puntos porcentuales', '3 por ciento', '25 puntos', '1.25 puntos', 'La mejora relativa sería 25%.'],
      ['Si np es menor que 5, conviene usar', 'La distribución binomial', 'La normal', 'La t', 'La F', 'Es el cálculo exacto.'],
      ['Con 7 caras en 10 lanzamientos, la moneda', 'Podría ser normal', 'Está cargada sin duda', 'No tiene cruz', 'Tiene p = 0.7', 'z es solo 1.26.'],
      ['Al pasar de n = 100 a n = 400, el error estándar', 'Se reduce a la mitad', 'Se reduce a la cuarta parte', 'Se duplica', 'No cambia', '√4 = 2.'],
      ['En estadística, un éxito es', 'El resultado que se cuenta', 'Siempre algo bueno', 'Una venta', 'El promedio', 'Puede ser una pieza defectuosa.']])]] });
})();
