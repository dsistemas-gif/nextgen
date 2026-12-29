/* Dibujo 6.5. Laboratorio de vigas */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes comparar diseños con números y elegir con argumentos.';
const E = { ac: 200000, al: 69000 }, N = { ac: 'Acero', al: 'Aluminio' }, den = { ac: 7.85, al: 2.7 };
const I = v => 200 * v.h ** 3 / 12, fl = v => { const L = v.ap ? v.L / 2 : v.L; return v.F * L ** 3 / (48 * E[v.m] * I(v)); }, kg = v => v.L * 200 * v.h * den[v.m] / 1e6;
/* entrepaño escalado a 1:5 */
const f = v => { const k = .2, L = v.L * k, n = 30, d = Math.min(26, fl(v) * 1.6), y = x => { const u = v.ap ? (x + L / 2) / L * 2 % 1 : (x + L / 2) / L; return -d * Math.sin(Math.PI * u); }; const p = [], q = [], h = Math.max(1.2, v.h * k * 1.6); for (let i = 0; i <= n; i++) { const x = -L / 2 + L * i / n; p.push([x, y(x)]); q.unshift([x, y(x) + h]); } const s = x => V3.caja(4, 30, 40, x, -15, -20, { c: '#5b6067' }); return [V3.extruir([...p, ...q], 40, { plano: true, c: fl(v) > 3 ? '#e8636b' : '#b9bec6' }), s(-L / 2 + 2), s(L / 2 - 2), ...(v.ap ? [s(0)] : [])]; };
const L = { k: 'L', n: 'Claro', min: 300, max: 1000, paso: 50, u: 'mm' }, H = { k: 'h', n: 'Espesor', min: 3, max: 14, paso: 1, u: 'mm' }, mt = { k: 'm', n: 'Material', ops: [['ac', 'Acero'], ['al', 'Aluminio']] }, ap = { k: 'ap', n: 'Apoyo intermedio', ops: [[0, 'No'], [1, 'Sí']] };
const lee = v => [['Flecha', fl(v).toFixed(2) + ' mm', fl(v) <= 3], ['Peso', kg(v).toFixed(2) + ' kg']];
const ver = { vista: [-25, 15] }, b0 = { L: 800, h: 5, m: 'ac', ap: 0, F: 300 };
const niveles = [
  nivel('Domina la flecha', 'Laboratorista', 'Logra que un entrepaño no ceda más de 3 mm.', 'Ancho de 200 mm y carga de 300 N al centro de cada claro. La deformación se dibuja exagerada.', modelo([
    { t: 'Solo con el espesor: el menor que cumpla', ctrl: [H], ini: { ...b0, h: 3 }, sol: { h: 7 }, forma: f, ver, datos: lee, ok: v => fl(v) > 3 ? 'Cede más de 3 mm.' : fl({ ...v, h: v.h - 1 }) > 3 || 'Cumple, pero sobra material.', e: 'El espesor está al cubo: pocos milímetros cambian mucho.' },
    { t: 'Sin aumentar los 5 mm de espesor ni acortar el entrepaño', guia: 'Busca la solución que no agrega peso a la lámina.', ctrl: [mt, ap], ini: { ...b0, m: 'al' }, sol: { m: 'ac', ap: 1 }, forma: f, ver, datos: lee, ok: v => fl(v) <= 3 || 'Todavía cede demasiado.', e: 'El apoyo reduce el claro a la mitad y la flecha a la octava parte. En aluminio también cumple.' },
    { t: 'El entrepaño más ligero que cumpla sin apoyo intermedio', guia: 'Claro de 800 mm. Debe pesar 5 kg o menos.', ctrl: [mt, H], ini: { ...b0, h: 9 }, sol: { m: 'al', h: 10 }, forma: f, ver, datos: lee, ok: v => fl(v) > 3 ? 'Cede más de 3 mm.' : kg(v) <= 5 || 'Pesa más de 5 kg.', e: 'El aluminio es menos rígido, pero con más espesor resulta más ligero.' }])),
  nivel('Casos con fórmula', 'Validador', 'Resuelve cuatro casos conocidos.', 'Compáralos con tu simulación cuando uses el programa.', calcular([
    { t: 'Barra de 10 × 10 mm con 8,000 N en tracción', vista: '<p class="total">σ = F ÷ A</p>', pide: 'Tensión en MPa', r: 80, pista: 'El área es de 100 mm².', e: '8,000 ÷ 100 = 80 MPa.' },
    { t: 'Alargamiento de esa barra: L = 500 mm, acero', vista: '<p class="total">δ = F L ÷ (A E)</p><p>E = 200,000 MPa</p>', pide: 'Alargamiento en mm', r: .2, tol: .005, pista: '8,000 × 500 ÷ (100 × 200,000).', e: '0.2 mm.' },
    { t: 'Una viga cede 8 mm. Reduces el claro a la mitad', vista: '<p class="total">8 ÷ 2³</p>', pide: 'Nueva flecha en mm', r: 1, pista: 'La longitud está al cubo.', e: '1 mm.' },
    { t: 'Simulación: 38 MPa. Cálculo: 36 MPa', vista: '<p class="total">(38 − 36) ÷ 36</p>', pide: 'Diferencia en %', r: 5.6, tol: .15, pista: 'Divide la diferencia entre el valor calculado.', e: '5.6%: es razonable, pero conviene refinar la malla.' }])),
  nivel('Reto final', 'Decisor técnico', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué propiedad mide la rigidez de un material?', ['El módulo de elasticidad', 'El límite elástico', 'La densidad', 'La dureza'], 'Se expresa en GPa.'],
    ['Cambias a un acero de doble límite elástico. ¿Qué pasa con la flecha?', ['No cambia', 'Baja a la mitad', 'Se duplica', 'Desaparece'], 'E es casi igual en todos los aceros.'],
    ['¿Por qué empezar con un caso de solución conocida?', ['Para saber si el estudio está bien planteado', 'Para ahorrar color', 'Porque es obligatorio', 'Para evitar la malla'], 'Si no coincide, hay que revisar datos.'],
    ['Comparas tres diseños. ¿Qué debe mantenerse igual?', ['Carga, sujeciones y criterio', 'La forma', 'El color', 'El nombre'], 'Solo así la comparación es justa.'],
    ['Duplicas la altura de una viga. ¿Cómo queda su flecha?', ['En la octava parte', 'En la mitad', 'Igual', 'En la cuarta parte'], 'h está al cubo en I.']]))];
INSUCO.iniciar({ id: "6.5", unidad: "Unidad VI. Funciones avanzadas y aplicaciones", tema: "Estudios de casos simples en SolidWorks Simulation", titulo: "Laboratorio de vigas", intro: "Resuelve casos de barra y viga, compara alternativas y elige el mejor diseño.", logro, niveles });
