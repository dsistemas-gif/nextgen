/* Dibujo 1.1. Cazador de la interfaz */
const { nivel, quiz, clas, tocar } = INSUCO;
const logro = 'Ya puedes encontrar cualquier comando por más de un camino.';
const z = (p, x, y, w, h, extra, f = '#fff') => `<g data-p="${p}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="#8b8d92" stroke-width="2"/>${extra}</g>`;
const t = (x, y, s, o = '') => `<text x="${x}" y="${y}" font-size="17" fill="#2b2b2e" ${o}>${s}</text>`;
const ventana = `<svg viewBox="0 0 640 560" role="group" aria-label="Ventana simulada de una pieza">
${z('menu', 2, 2, 446, 48, t(14, 32, 'Archivo  Edición  Ver  Insertar  Herramientas'), '#ececee')}
${z('buscar', 450, 2, 188, 48, `<circle cx="474" cy="25" r="8" fill="none" stroke="#6b6d72" stroke-width="3"/><path d="M480 31l8 8" stroke="#6b6d72" stroke-width="3"/>` + t(496, 32, 'vaciado'))}
${z('cinta', 2, 52, 636, 86, [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${16 + i * 70}" y="60" width="48" height="38" rx="5" fill="#f4f4f5" stroke="#b5b7bb"/>`).join('') + `<path d="M28 90v-20h24v20zM98 90v-20h12c16 0 16 20 0 20zM170 90l12-20 12 20zM240 90c8-26 14 8 26-20" fill="none" stroke="#e30613" stroke-width="3"/>` + t(16, 126, '<tspan font-weight="700" fill="#b5040f">Operaciones</tspan>   Croquis   Calcular   Superficies'))}
${z('arbol', 2, 140, 180, 368, ['Soporte', 'Sensores', 'Material', 'Alzado', 'Planta', 'Vista lateral', 'Origen', 'Saliente-Extruir1', 'Nervio1'].map((s, i) => t(16 + (i ? 12 : 0), 172 + i * 36, s, i ? '' : 'font-weight="700"')).join(''))}
<path d="M10 492h164" stroke="#1f4e9e" stroke-width="5"/>
${z('grafica', 184, 140, 398, 368, '<g fill="#b9bec6" stroke="#2b2b2e" stroke-width="2.5" stroke-linejoin="round"><path d="M280 400l110 62 104-60-110-62z"/><path d="M280 400v22l110 62v-22z" fill="#8f949c"/><path d="M390 462v22l104-60v-22z" fill="#a4a9b1"/><path d="M340 366v-110l26-15 110 62v110l-26 15z" fill="#d0d4da"/><path d="M366 372l70-40-70-60z" fill="#a4a9b1"/></g><path d="M212 478v-40M212 478h36M212 478l-18 16" stroke="#e30613" stroke-width="4" fill="none"/>', '#fafbfc')}
${z('barrav', 270, 148, 230, 44, [0, 1, 2, 3, 4].map(i => `<circle cx="${296 + i * 44}" cy="170" r="12" fill="none" stroke="#6b6d72" stroke-width="3"/>`).join(''))}
${z('tareas', 584, 140, 54, 368, [0, 1, 2, 3, 4].map(i => `<rect x="596" y="${156 + i * 48}" width="30" height="30" rx="5" fill="#fff" stroke="#b5b7bb" stroke-width="2"/>`).join(''), '#ececee')}
${z('estado', 2, 510, 636, 48, t(16, 540, 'Completamente definido      Editando pieza      MMGS'), '#ececee')}</svg>`;
const niveles = [
  nivel('Señala la zona', 'Explorador', 'Encuentra ocho zonas en la ventana.', 'La ventana cambia según lo que haces, pero sus zonas están siempre en el mismo lugar.', tocar(ventana, [
    { q: '¿Dónde ves las operaciones de la pieza en orden?', r: 'arbol', e: 'Es el árbol FeatureManager, la historia de la pieza.', pista: 'Busca una lista vertical con los planos y el origen.' },
    { q: '¿Dónde están los comandos agrupados en pestañas?', r: 'cinta', e: 'El Administrador de comandos cambia según el documento.', pista: 'Mira debajo de los menús.' },
    { q: '¿Dónde compruebas las unidades y si el croquis está definido?', r: 'estado', e: 'La barra de estado informa sin que preguntes.', pista: 'Está en el borde inferior.' },
    { q: '¿Dónde giras y seleccionas la pieza?', r: 'grafica', e: 'La zona de gráficos es la ventana al espacio 3D.', pista: 'Es la zona más grande.' },
    { q: '¿Dónde cambias rápido el estilo visual o haces una sección?', r: 'barrav', e: 'La barra transparente flota sobre la pieza.', pista: 'Son iconos sobre la zona de gráficos.' },
    { q: '¿Dónde abres la biblioteca de diseño y las apariencias?', r: 'tareas', e: 'El Panel de tareas está a la derecha.', pista: 'Es una columna delgada.' },
    { q: 'No sabes en qué pestaña está «Vaciado». ¿Dónde preguntas?', r: 'buscar', e: 'Buscar comandos encuentra la herramienta y muestra su ubicación.', pista: 'Busca una lupa.' },
    { q: '¿Dónde están todas las órdenes, incluso las poco frecuentes?', r: 'menu', e: 'Los menús contienen el conjunto completo.', pista: 'Empieza por «Archivo».' }])),
  nivel('El camino más corto', 'Estratega', 'Decide cómo llegar a cada comando.', 'Piensa en qué sabes del comando y en cuántas veces lo usarás.', clas(
    [['Tecla S o ratón', 'Comandos que repites'], ['Administrador de comandos', 'Tarea nueva o ayuda visual'], ['Buscar comandos', 'Solo sabes el nombre']], [
      ['Acotarás treinta líneas seguidas', 0, 'Un atajo junto al cursor evita treinta viajes a la cinta.'],
      ['Leíste sobre «Envoltura» y no sabes dónde está', 2, 'Con el nombre basta. La búsqueda te enseña el lugar.'],
      ['Vas a empezar tu primera pieza de chapa', 1, 'La pestaña Chapa metálica muestra juntas las herramientas que necesitas.'],
      ['Alternas entre línea y círculo todo el tiempo', 0, 'Son buenos candidatos para la barra S o los movimientos del ratón.'],
      ['Quieres ver qué opciones hay para superficies', 1, 'Los iconos agrupados permiten explorar.'],
      ['Un video menciona «Partir línea» y no la ves', 2, 'Escribe el nombre y sigue la flecha.']])),
  nivel('Reto final', 'Dueño de la interfaz', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['Activaste «Redondeo». ¿Dónde escribes el radio?', ['En el PropertyManager', 'En la barra de estado', 'En el Panel de tareas', 'En el menú Ver'], 'El panel izquierdo cambia para mostrar los valores del comando.'],
    ['La pestaña Chapa metálica no aparece. ¿Qué haces primero?', ['Clic derecho en una pestaña y activarla', 'Reinstalar el programa', 'Crear un ensamblaje', 'Cambiar las unidades'], 'Las pestañas pueden ocultarse o mostrarse.'],
    ['¿Por qué cambia el Administrador de comandos al abrir un dibujo?', ['Porque muestra herramientas para ese tipo de documento', 'Porque hay un error', 'Porque se cerró la pieza', 'Porque cambió el idioma'], 'La interfaz es sensible al contexto.'],
    ['¿Qué ventaja tienen los movimientos del ratón?', ['No apartas la vista del modelo', 'Aumentan la memoria', 'Crean croquis definidos', 'Guardan el archivo'], 'La dirección del arrastre ejecuta el comando.'],
    ['¿Qué tecla cancela un comando?', ['Esc', 'S', 'F', 'Ctrl + 8'], 'También sirve la cruz roja del panel.', 'Abriste un comando por error.']]))];
INSUCO.iniciar({ id: "1.1", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Barras de herramientas y menús", titulo: "Cazador de la interfaz", intro: "Localiza zonas en una ventana simulada, decide dónde vive cada comando y supera el reto final.", logro, niveles });
