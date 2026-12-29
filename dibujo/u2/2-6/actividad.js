/* Dibujo 2.6. Ajuste fino */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes calcular y controlar cualquier chaflán o redondeo.';
const tan = g => Math.tan(g * Math.PI / 180);
const f = v => { const o = v.D * tan(v.A), p = [[-25, 0], [25, 0], [25, 30 - o], [25 - v.D, 30], [-25, 30]]; return V3.extruir(p, 40, { plano: true }); };
const D = { k: 'D', n: 'Distancia D', min: 1, max: 12, paso: 1, u: 'mm' }, A = { k: 'A', n: 'Ángulo A', min: 15, max: 60, paso: 15, u: '°' };
const lee = v => [['Otro cateto', (v.D * tan(v.A)).toFixed(2) + ' mm'], ['Cara inclinada', (v.D / Math.cos(v.A * Math.PI / 180)).toFixed(2) + ' mm']];
/* redondeo en placa: verticales y borde superior */
const g = v => V3.extruir(V3.esquinas(V3.rect(70, v.t), v.r, null), 40, { plano: true });
const niveles = [
  nivel('Ajusta los parámetros', 'Calibrador', 'Cumple tres especificaciones.', 'El otro cateto mide D × tan(A).', modelo([
    { t: 'Chaflán con catetos iguales de 6 mm', ctrl: [D, A], ini: { D: 3, A: 30 }, sol: { D: 6, A: 45 }, forma: f, ver: { vista: [-25, 20] }, datos: lee, ok: v => v.A !== 45 ? 'Los catetos solo son iguales a 45°.' : v.D === 6 || 'Los catetos deben medir 6 mm.', e: 'tan(45°) = 1. Se anota 6 × 45°.' },
    { t: 'Chaflán que baja entre 5.5 y 6 mm y avanza 10 mm', guia: 'D es el avance sobre la cara superior.', ctrl: [D, A], ini: { D: 6, A: 45 }, sol: { D: 10, A: 30 }, forma: f, ver: { vista: [-25, 20] }, datos: lee, ok: v => v.D !== 10 ? 'El avance debe ser de 10 mm.' : v.A === 30 || 'Busca un ángulo cuya tangente sea cercana a 0.58.', e: '10 × tan(30°) = 5.77 mm.' },
    { t: 'Canto completamente redondo en una placa de 8 mm', guia: 'El radio debe ser el mayor que cabe. Uno mayor produce error.', ctrl: [{ k: 'r', n: 'Radio', min: 1, max: 7, paso: 1, u: 'mm' }], ini: { r: 1, t: 8 }, sol: { r: 4 }, forma: g, ver: { vista: [-25, 20], zoom: 1.2 }, datos: v => [['Suma de dos radios', 2 * v.r + ' mm', v.r <= 4], ['Espesor', '8 mm']], ok: v => v.r > 4 ? 'No caben dos radios de ese tamaño en 8 mm: el programa marcaría error.' : v.r === 4 || 'Aún queda una franja plana en el canto.', e: 'Con radio igual a la mitad del espesor se obtiene un redondeo completo.' }])),
  nivel('Trigonometría de taller', 'Trigonómetra', 'Resuelve cuatro cálculos.', 'Datos útiles: tan 30° = 0.577, tan 60° = 1.732, cos 45° = 0.707.', calcular([
    { t: 'Chaflán de D = 8 mm a 30°', vista: '<p class="total">8 × tan 30°</p>', pide: 'Otro cateto en mm', r: 4.62, tol: .03, pista: '8 × 0.577.', e: '4.62 mm.' },
    { t: 'Chaflán de D = 3 mm a 60°', vista: '<p class="total">3 × tan 60°</p>', pide: 'Otro cateto en mm', r: 5.2, tol: .03, pista: '3 × 1.732.', e: '5.20 mm. Con más de 45°, el otro cateto es mayor que D.' },
    { t: 'Cara inclinada de un chaflán de 5 × 45°', vista: '<p class="total">5 ÷ cos 45°</p>', pide: 'Longitud en mm', r: 7.07, tol: .03, pista: '5 ÷ 0.707.', e: '7.07 mm.' },
    { t: 'Redondeo completo en un canto de 12 mm', vista: '<p class="total">Espesor 12 mm</p>', pide: 'Radio en mm', r: 6, pista: 'El arco es tangente a ambas caras.', e: 'La mitad del espesor: 6 mm.' }])),
  nivel('Reto final', 'Especialista en parámetros', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['Doce aristas siempre tendrán el mismo radio. ¿Qué conviene?', ['Una sola operación', 'Doce operaciones', 'Doce archivos', 'Un croquis por arista'], 'Un cambio actualiza todas.'],
    ['¿Qué tipo pasa de R2 a R10 en una misma arista?', ['Variable', 'Constante', 'Completo', 'De vértice'], 'Interpola entre los radios asignados.'],
    ['¿Qué novedad ofrece SOLIDWORKS 2027 en redondeos constantes?', ['Definirlos por ancho de cuerda', 'Eliminarlos', 'Usar colores', 'Imprimirlos'], 'Es una alternativa al valor del radio.'],
    ['«Radios no indicados R2» en un plano significa:', ['Todo radio sin cota mide 2 mm', 'Hay dos radios', 'Falta información', 'La escala es 2'], 'Una nota sustituye muchas cotas.'],
    ['Un redondeo falló después de editar la pieza. ¿Cuál es una causa común?', ['La arista elegida desapareció', 'El material es metálico', 'La pantalla es pequeña', 'Hay demasiadas vistas'], 'Hay que volver a seleccionar la arista.']]))];
INSUCO.iniciar({ id: "2.6", unidad: "Unidad II. Modelado de piezas sólidas básicas", tema: "Control de parámetros de redondeo y chaflán", titulo: "Ajuste fino", intro: "Calcula catetos, combina radio y chaflán hasta cumplir una especificación y repara operaciones con error.", logro, niveles });
