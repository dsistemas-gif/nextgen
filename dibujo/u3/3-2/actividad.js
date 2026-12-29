/* Dibujo 3.2. Refuerzo inteligente */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes dar rigidez con forma y no con material.';
const T = 2.5;
const f = v => { const n = v.n, o = [PZ.placa({ w: 90, d: 50, t: T })]; for (let i = 0; i < n; i++) o.push(V3.caja(90, v.h, v.t, 0, T + v.h / 2, n === 1 ? 0 : -18 + 36 * i / (n - 1), { c: '#e8636b' })); return o; };
/* inercia de placa de 50 mm con n nervios, por ejes paralelos */
const I = v => { const p = [[50 * T, T / 2, 50 * T ** 3 / 12], [v.n * v.t * v.h, T + v.h / 2, v.n * v.t * v.h ** 3 / 12]], A = p.reduce((a, q) => a + q[0], 0), y = p.reduce((a, q) => a + q[0] * q[1], 0) / A; return p.reduce((a, q) => a + q[2] + q[0] * (q[1] - y) ** 2, 0); };
const I0 = 50 * T ** 3 / 12, mas = v => 100 * v.n * v.t * v.h / (50 * T);
const lee = v => [['Rigidez', (I(v) / I0).toFixed(1) + ' veces'], ['Material extra', mas(v).toFixed(0) + ' %'], ['Espesor / pared', (v.t / T * 100).toFixed(0) + ' %', v.t / T >= .4 && v.t / T <= .6], ['Altura / espesor', (v.h / v.t).toFixed(1) + ' t', v.h <= 3 * v.t + 1e-9]];
const regla = v => v.t < 1 ? 'El nervio es menor que 40% de la pared.' : v.t > 1.5 ? 'El nervio supera 60% de la pared: habrá hundimiento.' : v.h > 3 * v.t + 1e-9 ? 'La altura supera 3 veces el espesor.' : '';
const c = [{ k: 't', n: 'Espesor del nervio', min: .5, max: 3, paso: .25, u: 'mm' }, { k: 'h', n: 'Altura', min: 1, max: 9, paso: .5, u: 'mm' }];
const niveles = [
  nivel('Dimensiona los nervios', 'Reforzador', 'Gana rigidez sin romper las reglas.', 'Pared de 2.5 mm. Espesor de 40 a 60% y altura máxima de 3t.', modelo([
    { t: 'Un nervio que cumpla las dos reglas y sea lo más alto posible', ctrl: c, ini: { t: 3, h: 9, n: 1 }, sol: { t: 1.5, h: 4.5 }, forma: f, datos: lee, ok: v => regla(v) || (v.t === 1.5 && v.h === 4.5) || 'Cumple, pero todavía puede ser más alto.', e: '60% de 2.5 es 1.5 mm; tres veces 1.5 es 4.5 mm.' },
    { t: 'Rigidez de 6 veces o más, con 35% de material extra como máximo', guia: 'Ahora también controlas la cantidad de nervios.', ctrl: [...c, { k: 'n', n: 'Número de nervios', min: 1, max: 8, paso: 1 }], ini: { t: 1.5, h: 3, n: 1 }, sol: { t: 1.5, h: 4.5, n: 6 }, forma: f, datos: lee, ok: v => regla(v) || (I(v) / I0 < 6 ? 'Falta rigidez. Agrega nervios en lugar de engrosarlos.' : mas(v) <= 35 || 'Usas demasiado material.'), e: 'Varios nervios bajos multiplican la rigidez sin provocar hundimientos.' }], { valor: 20 })),
  nivel('La fuerza de la altura', 'Calculista de rigidez', 'Compara secciones.', 'Usa I = b h³ / 12.', calcular([
    { t: 'Regla acostada: b = 30, h = 2', vista: '<p class="total">30 × 2³ ÷ 12</p>', pide: 'I en mm⁴', r: 20, pista: '2³ = 8.', e: '30 × 8 ÷ 12 = 20 mm⁴.' },
    { t: 'La misma regla de canto: b = 2, h = 30', vista: '<p class="total">2 × 30³ ÷ 12</p>', pide: 'I en mm⁴', r: 4500, tol: 1, pista: '30³ = 27,000.', e: '4,500 mm⁴: 225 veces más rígida, con el mismo material.' },
    { t: 'Un nervio pasa de 4 a 8 mm de altura', vista: '<p class="total">(8 ÷ 4)³</p>', pide: '¿Cuántas veces crece su I?', r: 8, pista: 'La altura está al cubo.', e: '2³ = 8.' }])),
  nivel('Reto final', 'Arquitecto de nervios', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué croquis basta para crear un nervio?', ['Una línea abierta', 'Un rectángulo cerrado', 'Un círculo', 'Un texto'], 'El programa la prolonga hasta las paredes.'],
    ['El comando Nervio marca error. ¿Qué revisas primero?', ['El sentido de la flecha', 'El color', 'La escala', 'La plantilla'], 'Si apunta hacia afuera no encuentra material.'],
    ['Pared de 3 mm. ¿Qué nervio conviene?', ['1.5 mm', '3 mm', '5 mm', '0.3 mm'], 'Está entre 1.2 y 1.8 mm.'],
    ['Necesitas más rigidez y ya llegaste a 3t. ¿Qué haces?', ['Agregar otro nervio', 'Hacerlo de 10t', 'Quitar la pared', 'Usar un nervio del doble de grueso'], 'Varios nervios bajos son más fáciles de moldear.'],
    ['¿Para qué lleva ángulo de salida?', ['Para desprenderse del molde', 'Para verse más alto', 'Para pesar más', 'Para acotarse'], 'De 0.5 a 1.5° por lado.']]))];
INSUCO.iniciar({ id: "3.2", unidad: "Unidad III. Técnicas de modelado avanzadas", tema: "Diseño de nervios de refuerzo", titulo: "Refuerzo inteligente", intro: "Dimensiona nervios que respeten las reglas, compara la rigidez y evita hundimientos.", logro, niveles });
