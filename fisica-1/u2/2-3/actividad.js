(() => {
const { bloque, sen, cosg, actividad, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, explorar, capturar } = DIN;
const cm = (F, a) => [F * cosg(a), F * sen(a)];
actividad({ id: '2.3', unidad: 'Unidad II. Estática de la Partícula', tema: 'Componentes en el plano y en el espacio', titulo: 'Sombras de una fuerza',
  intro: 'Toda fuerza inclinada proyecta sombras sobre los ejes. Aprende a medirlas.',
  logro: 'Descompones fuerzas en dos y tres dimensiones.',
  niveles: [
    ['Ajusta la sombra', 'Proyector', 'Resuelve tres retos.', 'Las líneas oscuras sobre los ejes son las componentes.', explorar([
      { t: 'Consigue F_x = 400 N y F_y = 300 N', c: [['F', 'Magnitud (N)', 100, 700, 50, 300], ['p', 'Sube, por cada 4 de avance', 0, 8, 1, 6]], ver: v => { const h = Math.hypot(4, v.p), x = v.F * 4 / h, y = v.F * v.p / h; return plano([-1, 7.5, -1, 7], [punto([4, 3], '#2b2b2e', { hueco: true, r: 9 }), tramo([0, 0], [x / 100, 0], '#2b2b2e', { w: 6 }), tramo([0, 0], [0, y / 100], '#2b2b2e', { w: 6 }), vector([x / 100, y / 100])], { num: false }) + rejilla(['Fx', 'Fy'], [[x.toFixed(0) + ' N', y.toFixed(0) + ' N']]); }, meta: v => v.F === 500 && v.p === 3 ? '' : v.p !== 3 ? 'La relación entre componentes debe ser de 3 a 4.' : 'La dirección es correcta. Ajusta la magnitud.', sol: { F: 500, p: 3 }, e: 'Con pendiente 3 a 4, las componentes son 4/5 y 3/5 de la fuerza.' },
      { t: 'Jala con 100 N y logra que la mitad sea vertical', c: [['a', 'Ángulo con la horizontal (°)', 0, 90, 5, 60]], ver: v => { const [x, y] = cm(6, v.a); return plano([-1, 7, -1, 7], [tramo([-1, 3], [7, 3], '#8b8d92', { w: 2, guion: '5 5' }), tramo([0, 0], [x, 0], '#2b2b2e', { w: 6 }), tramo([0, 0], [0, y], '#2b2b2e', { w: 6 }), vector([x, y])], { num: false }) + rejilla(['Horizontal', 'Vertical'], [[(100 * cosg(v.a)).toFixed(1) + ' N', (100 * sen(v.a)).toFixed(1) + ' N']]); }, meta: v => v.a === 30 ? '' : v.a > 30 ? 'La parte vertical pasa de 50 N.' : 'La parte vertical no llega a 50 N.', sol: { a: 30 }, e: 'sen 30° = 0.5. A 45° las dos componentes son iguales, no de 50 N.' },
      { t: 'En el espacio: α = 60° y β = 60°. Encuentra γ', nota: 'La suma de los cosenos al cuadrado debe ser 1.', c: [['g', 'γ (°)', 0, 90, 5, 80]], ver: v => { const s = .5 + cosg(v.g) ** 2; return plano([0, 2, 0, 1], [bloque(0, .3, .5, .7), bloque(.5, .3, s, .7, '#e30613'), tramo([1, .1], [1, .9], '#2b2b2e', { w: 3, guion: '6 5' })], { igual: false, alto: 120, paso: [.5, 1] }) + rejilla(['Suma de cosenos al cuadrado'], [[N(s)]]); }, meta: v => v.g === 45 ? '' : v.g > 45 ? 'La suma no llega a 1. Baja γ.' : 'La suma pasa de 1. Sube γ.', sol: { g: 45 }, e: '0.25 + 0.25 + 0.5 = 1.' }])],
    ['Componentes exactas', 'Tres dimensiones', 'Resuelve seis ejercicios.', 'Con dos puntos de un cable no hace falta medir ángulos.', capturar([
      { t: 'F = 80 N a 60° del eje x', c: [['F_x =', 40], ['F_y =', 69.28]], pista: 'cos 60° = 0.5 y sen 60° = 0.866.', e: '40 N y 69.3 N.' },
      () => { const k = azar(2, 9) * 13; return { t: `Una fuerza de ${k} N tiene pendiente 5 vertical por 12 horizontal`, c: [['F_x =', k * 12 / 13], ['F_y =', k * 5 / 13]], pista: 'La hipotenusa mide 13.', e: `${k}/13 = ${k / 13}. Se multiplica por 12 y por 5.` }; },
      { t: 'Magnitud de F = (2, -6, 3) N', c: [['F =', 7]], pista: '√(4 + 36 + 9).', e: '√49 = 7 N.' },
      { t: 'Vector unitario de r = (0, 3, 4)', c: [['u_x =', 0], ['u_y =', .6], ['u_z =', .8]], pista: 'Divide entre 5.', e: '(0, 0.6, 0.8).' },
      { t: 'Un cable va de (0, 0, 0) a (1, 2, 2) y tiene 90 N', c: [['F_x =', 30], ['F_y =', 60], ['F_z =', 60]], pista: 'La longitud es 3.', e: '90/3 = 30. Se multiplica por 1, 2 y 2.' },
      { t: 'F = (0, 50, 50) N. ¿Qué ángulo forma con el eje z?', c: [['γ (°) =', 45]], pista: 'cos γ = {50/70.7}.', e: 'cos γ = 0.707.' }])],
    ['Reto final', 'Luz y sombra', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Si el ángulo se mide desde el eje y, la componente en x es', 'F sen θ', 'F cos θ', 'F tan θ', 'F', 'Seno y coseno se intercambian.'],
      ['Las componentes de una fuerza', 'Producen juntas el mismo efecto que ella', 'Se suman a ella', 'Son siempre iguales', 'Son escalares sin signo', 'La sustituyen.'],
      ['Los cosenos directores son las componentes', 'Del vector unitario', 'De la fuerza', 'De la posición', 'Del peso', 'Valen entre -1 y 1.'],
      ['Para conocer la dirección de un cable basta', 'La posición de sus extremos', 'Su peso', 'Su color', 'Su tensión', 'Con ellos se calcula el vector unitario.'],
      ['¿Puede una componente ser mayor que la fuerza?', 'No, si los ejes son perpendiculares', 'Sí, siempre', 'Solo en el espacio', 'Solo si es negativa', 'El seno y el coseno no pasan de 1.'],
      ['Una fuerza es paralela al eje z. Su ángulo α con el eje x es de', '90°', '0°', '45°', '180°', 'cos 90° = 0, así que F_x = 0.']])]] });
})();
