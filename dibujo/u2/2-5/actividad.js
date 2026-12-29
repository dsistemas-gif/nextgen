/* Dibujo 2.5. Adiós, filos */
const { nivel, quiz, clas, modelo } = INSUCO;
const logro = 'Ya puedes justificar cada redondeo y cada chaflán.';
/* perfil en L con esquina interior ri y exterior según tipo */
const f = v => { let p = [[0, 0], [50, 0], [50, 10], [10, 10], [10, 50], [0, 50]]; if (v.ri) p = V3.esquinas(p, v.ri, [3]); const u = p.length - 2; if (v.x) p = V3.esquinas(p, v.x, [0], v.tipo === 'c'); return PZ.lado(p.map(([a, b]) => [25 - a, b]), 40); };
const K = v => v.ri ? +(1 + 1.2 / Math.sqrt(1 + v.ri)).toFixed(2) : 3;
const eje = v => { const q = v.tipo === 'c' ? [[10 - v.x, 60], [10, 60 - v.x]] : PZ.arco(10 - v.x, 60 - v.x, v.x || .01, 90, 0, 6); return V3.revolver([[0, 0], [10, 0], ...q.reverse(), [0, 60]]); };
const tipo = { k: 'tipo', n: 'Acabado', ops: [['r', 'Redondeo'], ['c', 'Chaflán']] };
const niveles = [
  nivel('Trata las aristas', 'Afinador de bordes', 'Resuelve tres problemas con radios y chaflanes.', 'Cada arista tiene una razón para cambiar.', modelo([
    { t: 'La palanca se agrieta en la esquina interior', guia: 'Aumenta el radio interior hasta que el factor de concentración sea de 1.5 o menos. Es una estimación didáctica.', ctrl: [{ k: 'ri', n: 'Radio interior', min: 0, max: 12, paso: 1, u: 'mm' }], ini: { ri: 0, x: 0, tipo: 'r' }, sol: { ri: 5 }, forma: f, datos: v => [['Factor de concentración', K(v).toFixed(2), K(v) <= 1.5]], ok: v => K(v) <= 1.5 || 'La esquina sigue siendo demasiado brusca.', e: 'El radio reparte el esfuerzo sin aumentar el espesor.' },
    { t: 'El eje debe entrar con facilidad en su barreno', guia: 'Elige un acabado fácil de tornear que guíe la entrada: 2 mm a 45°.', ctrl: [tipo, { k: 'x', n: 'Tamaño', min: 0, max: 5, paso: .5, u: 'mm' }], ini: { tipo: 'r', x: 0 }, sol: { tipo: 'c', x: 2 }, forma: eje, ok: v => v.tipo !== 'c' ? 'Un plano inclinado guía mejor y se tornea más rápido.' : v.x === 2 || 'Debe medir 2 mm.', e: 'Se anota en el plano como 2 × 45°.' },
    { t: 'El borde exterior toca la mano del usuario', guia: 'Hazlo cómodo: curvo y de 4 mm o más. No debe pasar de 8.', ctrl: [tipo, { k: 'x', n: 'Tamaño', min: 0, max: 10, paso: 1, u: 'mm' }], ini: { ri: 5, tipo: 'c', x: 1 }, sol: { tipo: 'r', x: 5 }, forma: f, ver: { vista: [145, 20] }, ok: v => v.tipo !== 'r' ? 'El chaflán deja dos aristas.' : v.x < 4 ? 'Todavía se siente el filo.' : v.x <= 8 || 'El radio deja muy poca pared en la esquina.', e: 'Una curva amplia es segura y agradable al tacto.' }])),
  nivel('¿Redondeo o chaflán?', 'Consejero de taller', 'Decide en siete situaciones.', 'Piensa en resistencia, ensamble, seguridad y fabricación.', clas(
    [['Redondeo', 'Transición curva'], ['Chaflán', 'Corte plano'], ['Arista viva', 'Sin tratamiento']], [
      ['Cambio de diámetro en un eje con carga', 0, 'Reduce la concentración de tensiones.'], ['Entrada de una rosca M8', 1, 'Protege el primer hilo y guía al tornillo.'], ['Esquinas verticales de una caja fresada', 0, 'La herramienta cilíndrica las deja así.'], ['Cara de apoyo que debe asentar por completo en una esquina', 2, 'Un radio impediría el contacto total o exigiría un alivio.'], ['Borde de una mesa infantil', 0, 'Evita golpes con filo.'], ['Borde de una placa antes de soldar en V', 1, 'El bisel crea espacio para el cordón.'], ['Filo de una cuchilla', 2, 'Su función es cortar.']])),
  nivel('Reto final', 'Maestro del acabado', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Dónde suele comenzar una grieta?', ['En una esquina interior viva', 'En una cara plana', 'En el centro del material', 'En un redondeo amplio'], 'Ahí se concentra la tensión.'],
    ['¿En qué orden conviene aplicar los radios?', ['De mayor a menor', 'De menor a mayor', 'Alfabético', 'Al azar'], 'Los pequeños se adaptan mejor a los grandes.'],
    ['¿Qué hace la propagación tangente?', ['Continúa por las aristas tangentes', 'Duplica el radio', 'Crea un croquis', 'Calcula el peso'], 'Una selección puede redondear todo el contorno.'],
    ['¿Requieren croquis los redondeos?', ['No, se aplican a aristas o caras', 'Sí, siempre', 'Solo en ensamblajes', 'Solo en plástico'], 'Son operaciones aplicadas.'],
    ['En una esquina interior, el redondeo:', ['Agrega material', 'Quita material', 'No cambia nada', 'Rompe el sólido'], 'Rellena el rincón; por fuera ocurre lo contrario.']]))];
INSUCO.iniciar({ id: "2.5", unidad: "Unidad II. Modelado de piezas sólidas básicas", tema: "Aplicación de redondeos y chaflanes", titulo: "Adiós, filos", intro: "Modifica radios y chaflanes en una pieza 3D y decide el mejor acabado para cada situación.", logro, niveles });
