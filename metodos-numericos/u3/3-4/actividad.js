(() => {
const { actividad, cuestionario, rejilla, azar, plano, curva, tramo, punto, explorar, capturar } = DIN;
const Dc = h => (Math.exp(1 + h) - Math.exp(1 - h)) / (2 * h), ec = k => Math.max(1e-13, Math.abs(Dc(10 ** -k) - Math.E)), cota = h => 1 / h + h * h / 12, kk = Array.from({ length: 14 }, (_, i) => i + 1);
actividad({ id: '3.4', unidad: 'Unidad III. Interpolación y Diferenciación Numérica', tema: 'Errores de diferenciación', titulo: 'El paso justo',
  intro: 'Muy grande, malo. Muy pequeño, peor. Encuentra el equilibrio.',
  logro: 'Eliges un tamaño de paso y mejoras derivadas con Richardson.',
  niveles: [
    ['Busca el fondo', 'Equilibrista', 'Encuentra dos pasos óptimos.', 'Un paso grande trunca y uno pequeño amplifica el error de los datos.', explorar([
      { t: 'Derivada de e^x en x = 1. Consigue un error menor que 0.0000000001', nota: 'El paso es h = 10^{-k}. La gráfica muestra el exponente del error y tu teléfono hace la cuenta de verdad.', c: [['k', 'k', 1, 14, 1, 14]], ver: v => plano([-1.4, 15, -13, 1], [curva(() => -10, '#8b8d92', { w: 2, guion: '6 5' }), ...kk.slice(1).map(k => tramo([k - 1, Math.log10(ec(k - 1))], [k, Math.log10(ec(k))], '#f6b9be')), ...kk.map(k => punto([k, Math.log10(ec(k))], '#8b8d92', { r: 3 })), punto([v.k, Math.log10(ec(v.k))], '#e30613', { r: 8 })], { igual: false, paso: [2, 2] }) + rejilla(['h', 'Error'], [['10⁻' + String(v.k).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''), ec(v.k).toExponential(1)]]), meta: v => ec(v.k) < 1e-10 ? '' : v.k > 6 ? 'Domina el redondeo. Aumenta h, es decir, baja k.' : 'Domina el truncamiento. Reduce h, es decir, sube k.', sol: { k: 5 }, e: 'Cerca de h = 10^{-5} se equilibran los dos errores.' },
      { t: 'Un GPS se equivoca hasta 1 m. Elige el tiempo entre datos con la menor cota de error', nota: 'La cota es {1/h} + {h^2/12} en m/s.', c: [['h', 'h (segundos)', .2, 5, .2, .2]], ver: v => plano([0, 5, 0, 5], [curva(h => h > .05 ? 1 / h : NaN, '#8b8d92', { w: 2, guion: '6 5' }), curva(h => h * h / 12, '#8b8d92', { w: 2, guion: '2 4' }), curva(h => h > .05 ? cota(h) : NaN), punto([v.h, cota(v.h)], '#2b2b2e')], { igual: false }) + rejilla(['Datos', 'Truncamiento', 'Total'], [[(1 / v.h).toFixed(2), (v.h ** 2 / 12).toFixed(2), cota(v.h).toFixed(3)]]), meta: v => Math.abs(v.h - 1.8) < 1e-6 ? '' : v.h < 1.8 ? 'Pesa más el error de los datos. Separa las mediciones.' : 'Pesa más el truncamiento. Acerca las mediciones.', sol: { h: 1.8 }, e: 'El óptimo exacto es la raíz cúbica de 6, cerca de 1.82 s.' }])],
    ['Mide y mejora', 'Afinador', 'Resuelve seis ejercicios.', 'Richardson: D = {4D(h/2) - D(h)/3}. Escribe dos decimales.', capturar([
      { t: 'Centrada: el error es 0.36 con h = 0.6. ¿Cuánto será con h = 0.3?', c: [['Error', .09]], pista: 'El error se divide entre 4.', e: '0.36/4 = 0.09.' },
      { t: 'Hacia adelante: el error es 0.36 con h = 0.6. ¿Cuánto será con h = 0.3?', c: [['Error', .18]], pista: 'Es de primer orden.', e: '0.36/2 = 0.18.' },
      { t: 'Aplica Richardson a D(0.2) = 5.12 y D(0.1) = 5.03', c: [['D =', 5]], pista: '(4 · 5.03 - 5.12)/3.', e: '15/3 = 5.' },
      () => { const L = azar(2, 9), c = azar(1, 4); return { t: `D(h) = ${L + 4 * c / 10} y D(h/2) = ${L + c / 10}. Aplica Richardson`, c: [['D =', L]], pista: 'Multiplica la segunda por 4, resta la primera y divide entre 3.', e: 'Se canceló el error principal.' }; },
      { t: 'Los datos tienen error de 0.02 y h = 0.1. ¿Cuál es la cota del error por los datos en la centrada?', c: [['ε/h =', .2]], pista: '0.02/0.1.', e: 'Con h = 0.01 subiría a 2.' },
      { t: 'ε = 1 y M = 3. Calcula el paso óptimo', nota: 'Es la raíz cúbica de 3ε/M.', c: [['h =', 1]], pista: '3 · 1/3 = 1.', e: 'La raíz cúbica de 1 es 1.' }])],
    ['Reto final', 'Paso maestro', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Al reducir h, el error de truncamiento', 'Baja', 'Sube', 'No cambia', 'Oscila', 'El que sube es el de los datos.'],
      ['Con h = 10^{-15}, la derivada numérica', 'Es muy mala por el redondeo', 'Es exacta', 'Es mejor que con 10^{-5}', 'Vale siempre cero', 'La resta pierde casi todas las cifras.'],
      ['La diferencia centrada es de orden', '2', '1', '4', '0', 'Su error es proporcional a h^2.'],
      ['Richardson combina', 'Dos resultados con distinto paso', 'Dos funciones', 'Dos nodos iguales', 'Integral y derivada', 'Cancela la parte principal del error.'],
      ['Con datos muy ruidosos conviene', 'No usar pasos muy pequeños', 'El paso más pequeño posible', 'No usar datos', 'Derivar dos veces', 'La división entre h amplifica el ruido.'],
      ['Para entrenar redes neuronales se prefiere', 'La diferenciación automática', 'Las diferencias finitas', 'La bisección', 'Derivar a mano', 'Es exacta y más rápida.']])]] });
})();
