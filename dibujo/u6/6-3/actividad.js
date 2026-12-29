/* Dibujo 6.3. Taller de estructuras */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes diseñar una estructura y convertirla en una lista de cortes.';
const p = PZ.ptr, b = 20;
const mesa = v => { const { W, D, H } = v, x = W / 2 - 10, z = D / 2 - 10, o = []; for (const s of [-1, 1]) { for (const t of [-1, 1]) o.push(p('y', H, s * x, H / 2, t * z)); o.push(p('x', W - 40, 0, H - 10, s * z), p('z', D - 40, s * x, H - 10, 0)); if (v.n) o.push(p('x', W - 40, 0, 40, s * z)); } return o; };
const lon = v => 4 * v.H + 2 * (W4(v)) + 2 * (v.D - 40) + (v.n ? 2 * W4(v) : 0), W4 = v => v.W - 40, kg = v => 144 * lon(v) * 7.85e-6;
const S = (k, n, min, max, paso) => ({ k, n, min, max, paso, u: 'mm' });
const c = [S('W', 'Largo', 300, 900, 50), S('D', 'Fondo', 200, 500, 50), S('H', 'Altura', 300, 800, 50)];
const lee = v => [['Metros de perfil', (lon(v) / 1000).toFixed(2) + ' m'], ['Peso', kg(v).toFixed(2) + ' kg']];
const tr = (t, nota, L, n, e) => { const por = Math.floor(6000 / L), need = Math.ceil(n / por); return { t, vista: `<p class="total">${n} × ${L / 1000} m</p><p>${nota}</p>`, pide: 'Tramos de 6 m', r: need, pista: `Primero calcula cuántos de ${L / 1000} m salen de un solo tramo.`, e: `Salen ${por} por tramo: ${n} ÷ ${por} se redondea a ${need}. ${e}` }; };
const niveles = [
  nivel('Dimensiona el bastidor', 'Estructurista', 'Cumple medidas y peso.', 'Perfil PTR 20 × 20 × 2 mm, de 144 mm² de área. Mueves el esqueleto y la estructura se actualiza.', modelo([
    { t: 'Banco de 600 × 300 y 450 mm de altura', ctrl: c, ini: { W: 300, D: 200, H: 800, n: 0 }, sol: { W: 600, D: 300, H: 450 }, forma: mesa, ver: { zoom: 1 }, datos: lee, ok: v => v.W !== 600 ? 'El largo es de 600 mm.' : v.D !== 300 ? 'El fondo es de 300 mm.' : v.H === 450 || 'La altura es de 450 mm.', e: 'Tres cotas del croquis de esqueleto controlaron ocho tubos.' },
    { t: 'Añade travesaños sin pasar de 6 kg', guia: 'Largo mínimo: 600 mm. Altura mínima: 400 mm. Fondo mínimo: 250 mm.', ctrl: [{ k: 'n', n: 'Travesaños inferiores', ops: [[0, 'No'], [1, 'Sí']] }, ...c], ini: { W: 800, D: 400, H: 700, n: 0 }, sol: { n: 1, W: 600, D: 300, H: 450 }, forma: mesa, ver: { zoom: 1 }, datos: lee, ok: v => !v.n ? 'Faltan los travesaños.' : v.W < 600 || v.H < 400 || v.D < 250 ? 'No cumple las medidas mínimas.' : kg(v) <= 6 || 'Pesa más de 6 kg.', e: 'Los travesaños evitan que las patas se abran.' }])),
  nivel('Optimiza los cortes', 'Cortador', 'Calcula material y uniones.', 'Los tramos comerciales miden 6 m. No se pueden unir sobrantes. Ignora el grosor del corte.', calcular([
    tr('10 tubos de 1.30 m', 'Largo comercial: 6 m.', 1300, 10, 'Sobran 0.8 m en cada tramo completo.'),
    tr('10 tubos de 1.60 m', 'Largo comercial: 6 m.', 1600, 10, 'Dividir 16 ÷ 6 daría 3, y faltaría un tubo.'),
    { t: 'Peso de 6 m de PTR 20 × 20 × 2', vista: '<p class="total">144 mm² × 6,000 mm</p><p>Acero: 7.85 g/cm³</p>', pide: 'Peso en kg', r: 6.78, tol: .05, pista: '864,000 mm³ son 864 cm³.', e: '864 × 7.85 = 6,782 g, es decir, 6.78 kg.' },
    { t: 'Garganta de un filete de 3 mm', vista: '<p class="total">0.707 × 3</p>', pide: 'Garganta en mm', r: 2.12, tol: .02, pista: 'Multiplica el cateto por 0.707.', e: '2.12 mm.' }])),
  nivel('Reto final', 'Maestro de estructuras', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué dibujas primero en una estructura soldada?', ['El croquis de esqueleto', 'Los cordones', 'La lista de cortes', 'Las tapas'], 'Los perfiles recorren sus líneas.'],
    ['Quieres esquinas cerradas y buen aspecto. ¿Qué tratamiento usas?', ['A inglete', 'A tope', 'Ninguno', 'Redondeo'], 'Los extremos se cortan a 45°.'],
    ['¿Qué contiene la lista de cortes?', ['Cantidad, perfil, longitud y ángulos', 'Precios de venta', 'Vistas', 'Colores'], 'Es la BOM de la estructura.'],
    ['¿Para qué sirve una cartela?', ['Reforzar una esquina', 'Cerrar un tubo', 'Medir', 'Pintar'], 'Es una placa triangular.'],
    ['¿Por qué usar cordones intermitentes?', ['Reducen calor y deformación', 'Son más vistosos', 'Son obligatorios', 'Eliminan el plano'], 'Se usan cuando la carga lo permite.']]))];
INSUCO.iniciar({ id: "6.3", unidad: "Unidad VI. Funciones avanzadas y aplicaciones", tema: "Diseño de estructuras soldadas y símbolos de soldadura", titulo: "Taller de estructuras", intro: "Construye un bastidor, elige las esquinas, optimiza cortes y coloca los símbolos.", logro, niveles });
