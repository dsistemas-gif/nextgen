(() => {
const { actividad, cuestionario, esc, N, azar, plano, tramo, vector, explorar, capturar } = DIN;
actividad({ id: '4.4', unidad: 'Unidad IV. Transformaciones Lineales', tema: 'Valores y vectores propios', titulo: 'Direcciones que resisten',
  intro: 'Gira el vector hasta que la matriz no logre cambiar su dirección.',
  logro: 'Encuentras valores y vectores propios e interpretas su significado.',
  niveles: [
    ['Alinea las flechas', 'Pulso firme', 'Encuentra tres direcciones propias.', 'La flecha gris es v y la roja, Av. Gira hasta que queden sobre la misma recta.', (() => {
      const r = (A, t, ok, lam, sol, e) => ({ t, c: [['g', 'Ángulo de v en grados', 0, 180, 5, 20]], ver: v => { const a = v.g * Math.PI / 180, x = 1.5 * Math.cos(a), y = 1.5 * Math.sin(a), q = [A[0] * x + A[1] * y, A[2] * x + A[3] * y], cr = Math.abs(x * q[1] - y * q[0]) / (1.5 * Math.hypot(...q)); return plano([-5.5, 5.5, -5, 5], [tramo([-8 * x, -8 * y], [8 * x, 8 * y], '#d4d6da', { w: 1.5, guion: '5 5' }), vector(q), vector([x, y], '#5f6166')]) + `<div style="text-align:center;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap">${esc(`A = ⟦${A[0]} ${A[1]}; ${A[2]} ${A[3]}⟧`)} Ángulo entre las flechas: <b>${N(Math.round(Math.asin(Math.min(1, cr)) * 180 / Math.PI))}°</b></div>`; }, meta: v => ok.includes(v.g) ? '' : lam.includes(v.g) ? 'Es una dirección propia, pero no la que se pide.' : 'Las flechas aún forman un ángulo. Sigue girando.', sol: { g: sol }, e });
      return explorar([r([2, 1, 1, 2], 'Encuentra la dirección que se triplica', [45], [135], 45, 'v apunta a (1, 1): Av = 3v.'), r([2, 1, 1, 2], 'Ahora encuentra la dirección que no cambia', [135], [45], 135, 'v apunta a (-1, 1): Av = v.'), r([-1, 0, 0, 2], 'Encuentra la dirección que se invierte', [0, 180], [90], 0, 'En el eje x, Av = -v.')]); })()],
    ['Ecuación característica', 'Raíces propias', 'Calcula siete resultados.', 'Usa la traza y el determinante: λ^2 - (traza)λ + det = 0.', capturar([
      { t: 'Traza y determinante de ⟦4 1; 2 3⟧', c: [['Traza', 7], ['Determinante', 10]], pista: 'La traza es la suma de la diagonal.', e: 'λ^2 - 7λ + 10 = 0.' },
      { t: 'Valores propios de ⟦4 1; 2 3⟧', c: [['λ_1 =', 5], ['λ_2 =', 2]], libre: true, pista: 'Factoriza λ^2 - 7λ + 10.', e: '(λ - 5)(λ - 2) = 0.' },
      () => { const a = azar(-4, -1), d = azar(1, 6), b = azar(1, 9); return { t: `Valores propios de ⟦${a} ${b}; 0 ${d}⟧`, c: [['λ_1 =', a], ['λ_2 =', d]], libre: true, pista: 'En una matriz triangular se leen en la diagonal.', e: `(${a} - λ)(${d} - λ) = 0.` }; },
      { t: 'Valores propios de ⟦2 3; 3 2⟧', c: [['λ_1 =', 5], ['λ_2 =', -1]], libre: true, pista: 'λ^2 - 4λ - 5 = 0.', e: 'Suman 4 y multiplicados dan -5.' },
      { t: 'Completa el vector propio (1, y) de ⟦4 1; 2 3⟧ para λ = 2', c: [['y =', -2]], pista: '(4 - 2) · 1 + y = 0.', e: 'A(1, -2) = (2, -4).' },
      { t: 'Si Av = 4v, ¿qué múltiplo de v es A^2v?', c: [['=', 16]], pista: 'Aplica A dos veces.', e: 'A(4v) = 4Av = 16v.' }])],
    ['Reto final', 'Valor propio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un vector propio es aquel que', 'Conserva su recta al aplicar A', 'Siempre mide 1', 'Se convierte en cero', 'Gira 90°', 'Av = λv.'],
      ['La ecuación característica es', 'det(A - λI) = 0', 'det(A) = λ', 'Aλ = 0', 'A + λ = 0', 'Exige que A - λI sea singular.'],
      ['Si λ = 0 es valor propio, la matriz', 'Es singular', 'Es la identidad', 'Es invertible', 'Es simétrica', 'Hay un vector no nulo con Av = 0.'],
      ['La suma de los valores propios es', 'La traza', 'El determinante', 'El rango', 'Cero', 'El producto es el determinante.'],
      ['Un giro de 90° en el plano', 'No tiene valores propios reales', 'Tiene λ = 1', 'Tiene λ = 90', 'Tiene λ = 0', 'Ninguna dirección queda fija.'],
      ['Si v es vector propio, 5v', 'También lo es, con el mismo λ', 'Lo es, con 5λ', 'No lo es', 'Es cero', 'A(5v) = 5λv = λ(5v).']])]] });
})();
