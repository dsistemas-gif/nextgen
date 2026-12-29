/* Dibujo 2.1. Taller de extrusión */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes construir piezas con extrusiones y verificar su volumen a mano.';
const f = v => { const h = []; if (v.dia) for (let i = 0; i < v.n; i++) h.push(V3.circ(v.dia / 2, v.n === 1 ? 0 : -v.sep / 2 + v.sep * i / (v.n - 1), 0, 48)); return PZ.placa({ w: v.w, d: 50, t: v.t, h }); };
const vol = v => v.w * 50 * v.t - (v.dia ? v.n * Math.PI * (v.dia / 2) ** 2 * v.t : 0);
const base = { w: 80, t: 10, dia: 10, n: 2, sep: 56 };
const C = { w: { k: 'w', n: 'Ancho', min: 40, max: 100, paso: 5, u: 'mm' }, t: { k: 't', n: 'Profundidad de extrusión', min: 2, max: 30, paso: 1, u: 'mm' }, dia: { k: 'dia', n: 'Diámetro del corte', min: 0, max: 30, paso: 2, u: 'mm' }, n: { k: 'n', n: 'Número de barrenos', ops: [[1, '1'], [2, '2'], [3, '3']] } };
const lee = v => [['Volumen', Math.round(vol(v)).toLocaleString('es-MX') + ' mm³'], ['Masa en acero', (vol(v) * .00785).toFixed(0) + ' g']];
const niveles = [
  nivel('Iguala la muestra', 'Extrusor', 'Ajusta la pieza hasta cumplir tres pedidos.', 'La silueta roja translúcida es la meta. Cuando coincide, casi no se distingue.', modelo([
    { t: 'La base del soporte', guia: 'Iguala la muestra roja: ancho, profundidad y barrenos.', ctrl: [C.w, C.t, C.dia], ini: { ...base, w: 60, t: 20, dia: 0 }, sol: base, forma: f, fantasma: 1, datos: lee, ok: v => v.w !== 80 ? 'El ancho no coincide con la muestra.' : v.t !== 10 ? 'La altura no coincide con la muestra.' : v.dia !== 10 ? 'Los barrenos no tienen el diámetro de la muestra.' : true, e: '80 × 50 × 10 con dos cortes de Ø10: 38,429 mm³.' },
    { t: 'Aligera la placa sin cambiar su tamaño exterior', guia: 'Usa cortes para que pese 260 g o menos. Los barrenos no deben pasar de Ø20.', ctrl: [C.dia, C.n], ini: { ...base, dia: 6 }, sol: { dia: 18, n: 3 }, forma: f, datos: lee, ok: v => v.dia > 20 ? 'Un barreno mayor que Ø20 debilita la placa.' : vol(v) * .00785 <= 260 || 'Todavía pesa demasiado.', e: 'Cortar material reduce el peso sin cambiar el tamaño exterior.' },
    { t: 'Un bloque de 60,000 mm³ sin barrenos', guia: 'La base mide 50 mm de fondo. Encuentra ancho y profundidad.', ctrl: [C.w, C.t], ini: { ...base, w: 40, t: 10, dia: 0 }, sol: { w: 80, t: 15 }, forma: f, datos: lee, ok: v => Math.round(vol(v)) === 60000 || 'Busca ancho × 50 × profundidad = 60,000.', e: 'Hay varias soluciones, porque basta con que ancho × profundidad sea 1,200.' }])),
  nivel('Volumen a mano', 'Verificador', 'Calcula tres piezas.', 'Volumen es área del croquis por profundidad. Los cortes se restan. Usa π = 3.1416.', calcular([
    { t: 'Bloque de 40 × 30 × 20 mm', vista: '<p class="total">40 × 30 × 20</p>', pide: 'Volumen en mm³', r: 24000, tol: 1, pista: 'Multiplica las tres medidas.', e: '40 × 30 × 20 = 24,000 mm³.' },
    { t: 'La misma placa, con un barreno pasante de Ø10', vista: '<p class="total">24,000 − barreno</p><p>El barreno atraviesa los 20 mm.</p>', pide: 'Volumen en mm³', r: 22429, tol: 15, pista: 'Barreno: π × 5² × 20.', e: 'Barreno: 1,571. Resultado: 22,429 mm³.' },
    { t: 'Masa de una pieza de aluminio', vista: '<p class="total">50,000 mm³</p><p>Densidad: 2.7 g/cm³. Un cm³ son 1,000 mm³.</p>', pide: 'Masa en gramos', r: 135, tol: .5, pista: '50,000 mm³ son 50 cm³.', e: '50 × 2.7 = 135 g.' }])),
  nivel('Reto final', 'Constructor', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Cuál debe ser el primer croquis?', ['El que mejor describe la forma', 'El más pequeño', 'El de los redondeos', 'El que tenga más líneas'], 'La operación base define el tamaño y el origen.'],
    ['Extruyes sobre una cara y aparecen dos sólidos. ¿Qué olvidaste?', ['Fusionar resultado', 'Invertir dirección', 'Guardar', 'El ángulo de salida'], 'Sin fusionar, cada saliente queda como sólido separado.'],
    ['¿Para qué sirve el ángulo de salida?', ['Para que la pieza salga del molde', 'Para girar la cámara', 'Para medir', 'Para hacer roscas'], 'Suele ser de 1° a 2° en plástico inyectado.'],
    ['Necesitas un barreno para tornillo M6 avellanado. ¿Qué usas?', ['Asistente para taladro', 'Una spline', 'Vaciado', 'Simetría'], 'Contiene las medidas normalizadas.'],
    ['El volumen del programa difiere 12% de tu cálculo. ¿Qué haces?', ['Revisar profundidades y cortes', 'Confiar en el programa', 'Cambiar el material', 'Exportar'], 'Una diferencia así señala un error de alguna de las dos partes.']]))];
INSUCO.iniciar({ id: "2.1", unidad: "Unidad II. Modelado de piezas sólidas básicas", tema: "Operaciones de extrusión y corte", titulo: "Taller de extrusión", intro: "Ajusta profundidad, ancho y barrenos hasta igualar una pieza de muestra en 3D y calcula su volumen.", logro, niveles });
