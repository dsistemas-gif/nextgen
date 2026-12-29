/* 1.1 Entorno de Excel */
const { V, HOJA, miles, pesos, dma, fecha, calc, tablaXL, lista, grafico, dinamica, formulas, localizar, sim, taller, formato, clas, orden } = XL, { encontrar, calcular, tabla, barra, esc } = INSUCO;
const act = c => XL.act('1.1', "Entorno de Excel", "Explora la ventana", c);
const t = (x, y, s, z = 15, w = 400, a = 'start', f = '#2b2b2e') => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" text-anchor="${a}" fill="${f}">${esc(s)}</text>`;
const z = (k, n, x, y, w, h, s = '', f = '#fff') => `<g data-k="${k}" data-n="${n}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#c9cacd"/>${s}</g>`;
const col = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], w = i => 44 + i * 107;
let s = `<rect width="900" height="452" fill="#f4f4f5"/><rect width="900" height="30" fill="#2b2b2e"/>${t(450, 21, 'Ventas.xlsx', 15, 600, 'middle', '#fff')}`;
s += z('ficha', 'Fichas', 0, 30, 900, 30, ['Archivo', 'Inicio', 'Insertar', 'Fórmulas', 'Datos', 'Revisar', 'Vista'].map((x, i) => t(18 + i * 92, 51, x, 15, i === 1 ? 700 : 400)).join(''));
s += [['Portapapeles', 0, 150], ['Fuente', 150, 230], ['Alineación', 380, 230], ['Número', 610, 290]].map(([n, x, a]) => z(n, 'Grupo ' + n, x, 60, a, 72, t(x + a / 2, 122, n, 13, 400, 'middle', '#5f6166') + t(x + a / 2, 94, { Portapapeles: 'Pegar', Fuente: 'N  K  S  Bordes', 'Alineación': 'Izq.  Centro  Der.', 'Número': '$   %   ,   .00' }[n], 16, 600, 'middle'))).join('');
s += z('nombres', 'Cuadro de nombres', 0, 132, 110, 32, t(55, 153, 'H2', 15, 600, 'middle')) + z('barra', 'Barra de fórmulas', 110, 132, 790, 32, t(124, 153, 'fx   =F2*G2'));
s += z('esquina', 'Seleccionar toda la hoja', 0, 164, 44, 28, '', '#e6e7e9') + col.map((c, i) => z(i === 7 ? 'colH' : 'col', 'Encabezado de columna', w(i), 164, 107, 28, t(w(i) + 53, 183, c, 14, 600, 'middle'), '#ececee')).join('');
[XL.ENC, ...V.slice(0, 6).map(v => [v.folio, dma(v.fecha), v.suc, v.cat, v.prod, v.uni, miles(v.precio), miles(v.imp)])].forEach((f, r) => { const y = 192 + r * 30; s += z(r === 4 ? 'fila5' : 'fila', 'Encabezado de fila', 0, y, 44, 30, t(22, y + 20, r + 1, 14, 600, 'middle'), '#ececee') + f.map((c, i) => z(r === 1 && i === 7 ? 'activa' : r === 4 && i === 2 ? 'c5' : 'celda', 'Celda ' + col[i] + (r + 1), w(i), y, 107, 30, t(w(i) + (i > 4 && r ? 100 : 7), y + 20, c, 13, r ? 400 : 700, i > 4 && r ? 'end' : 'start'))).join(''); });
s += `<rect x="794" y="223" width="105" height="29" fill="none" stroke="#2b2b2e" stroke-width="3" pointer-events="none"/>` + z('relleno', 'Controlador de relleno', 886, 244, 13, 13, '', '#2b2b2e');
s += z('hoja', 'Pestañas de hoja', 0, 412, 330, 40, t(20, 437, 'Ventas', 15, 700) + t(110, 437, 'Catálogo') + t(215, 437, 'Listas')) + z('zoom', 'Zoom', 700, 412, 200, 40, t(800, 437, '−   100%   +', 15, 400, 'middle'));
act({ i: 'Localiza en la ventana las partes que vas a usar durante todo el curso.', l: 'Ya sabes dónde mirar y dónde hacer clic en Excel.', n: 'Explorador', r: 'Encuentra ocho elementos en la ventana.', g: 'Haz clic o toca la parte que se pide. En el celular puedes desplazar la imagen.',
  m: localizar(`<svg viewBox="0 0 900 452" role="group" aria-label="Ventana de Excel">${s}</svg>`, [
    { t: '¿Dónde ves la fórmula que contiene H2?', k: 'barra', e: 'La barra de fórmulas muestra el contenido real. La celda solo muestra el resultado, 1,080.' },
    { t: '¿Dónde escribirías H200 para viajar a esa celda?', k: 'nombres', e: 'El cuadro de nombres indica la celda activa y también te lleva a otra.' },
    { t: 'Localiza la celda activa', k: 'activa', e: 'H2 tiene el borde grueso y aparece en el cuadro de nombres.' },
    { t: 'Localiza la celda C5', k: 'c5', e: 'Columna C, fila 5. La letra siempre va primero.' },
    { t: '¿Dónde haces clic para seleccionar toda la fila 5?', k: 'fila5', e: 'El número selecciona la fila completa.' },
    { t: '¿Qué grupo usarías para poner el signo de pesos?', k: 'Número', e: 'El grupo Número controla moneda, porcentaje, miles y decimales.' },
    { t: '¿Dónde cambias de la hoja Ventas a Catálogo?', k: 'hoja', e: 'Cada pestaña es una hoja del mismo libro.' },
    { t: '¿Qué arrastras para copiar la fórmula hacia abajo?', k: 'relleno', e: 'El controlador de relleno está en la esquina inferior derecha de la selección.' }], { valor: 5 }),
  q: [['¿Cuál es la dirección correcta de la celda en la columna D, fila 12?', ['D12', '12D', 'D:12', 'D-12'], 'Primero la columna y después la fila.'],
    ['¿Qué significa A1:C3?', ['Un rango de nueve celdas', 'Dos celdas separadas', 'Una división', 'Tres hojas'], 'Son tres columnas por tres filas.'],
    ['La celda muestra 1,080 y la barra de fórmulas muestra =F2*G2. ¿Qué contiene la celda?', ['La fórmula', 'El número 1,080 escrito a mano', 'Un texto', 'Un comentario'], 'La barra revela el contenido real.'],
    ['¿Cuántas filas tiene una hoja de Excel actual?', ['1 048 576', '65 536', '10 000', 'Son ilimitadas'], 'Es 2 elevado a 20. El límite de 65 536 era de versiones antiguas.']] });
