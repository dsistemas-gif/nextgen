/* Dibujo 2.3. Torno y tubería */
const { nivel, quiz, clas, modelo } = INSUCO;
const logro = 'Ya puedes reconocer y construir revoluciones y barridos.';
const perfil = [[0, 0], [18, 0], [18, 5], [8, 9], [6, 24], [14, 27], [14, 36], [0, 36]];
const gira = v => [V3.revolver(perfil.map(([r, y]) => [r + v.d, y]), v.a), V3.color(V3.tubo(.4, 46), '#e30613')];
const ruta = R => [...Array.from({ length: 6 }, (_, i) => [-34, i * (30 - R) / 5, 0]), ...PZ.arco(-34 + R, 30 - R, R, 180, 90).map(([x, y]) => [x, y, 0]), ...PZ.arco(34 - R, 30 - R, R, 90, 0).map(([x, y]) => [x, y, 0]), ...Array.from({ length: 6 }, (_, i) => [34, (30 - R) * (1 - (i + 1) / 6), 0])].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > .05);
const tubo = v => V3.barrer(ruta(v.R), V3.circ(v.d / 2, 0, 0, 24));
const niveles = [
  nivel('Taller de giro y trayecto', 'Tornero', 'Controla una revolución y un barrido.', 'Mueve los controles y observa qué límites tiene cada operación.', modelo([
    { t: 'Termina la perilla: gira el perfil una vuelta completa', ctrl: [{ k: 'a', n: 'Ángulo de revolución', min: 30, max: 360, paso: 15, u: '°' }], ini: { a: 90, d: 0 }, sol: { a: 360 }, forma: gira, ok: v => v.a === 360 || 'Todavía se ve el corte del perfil.', e: 'Un perfil de ocho puntos generó una pieza completa.' },
    { t: 'Convierte la perilla en un anillo con un barreno de Ø16', guia: 'Separa el perfil del eje. La línea roja es el eje de revolución.', ctrl: [{ k: 'd', n: 'Distancia del perfil al eje', min: 0, max: 20, paso: 1, u: 'mm' }], ini: { a: 360, d: 0 }, sol: { d: 8 }, forma: gira, ver: { vista: [-35, 50] }, datos: v => [['Diámetro del hueco', 2 * v.d + ' mm']], ok: v => v.d === 8 || 'El diámetro es el doble de la distancia al eje.', e: 'Si el perfil no toca el eje, la pieza queda hueca. Si lo cruza, la operación falla.' },
    { t: 'Dobla el tubo de Ø16 con el radio más cerrado posible', guia: 'El radio al eje no puede ser menor que la mitad del diámetro. El taller pide además 4 mm de margen.', ctrl: [{ k: 'R', n: 'Radio de doblez', min: 4, max: 28, paso: 1, u: 'mm' }], ini: { R: 24, d: 16 }, sol: { R: 12 }, forma: tubo, ver: { vista: [-20, 15] }, datos: v => [['Radio interior', v.R - 8 + ' mm', v.R >= 12]], ok: v => v.R < 8 ? 'El perfil choca consigo mismo.' : v.R < 12 ? 'Faltan los 4 mm de margen.' : v.R === 12 || 'Se puede cerrar más.', e: 'Mitad del diámetro, 8, más 4 de margen: 12 mm.' }])),
  nivel('¿Cómo se hizo?', 'Detective de formas', 'Clasifica ocho objetos.', 'Busca un eje, un camino o una dirección recta.', clas(
    [['Extrusión', 'Dirección recta'], ['Revolución', 'Alrededor de un eje'], ['Barrido', 'A lo largo de un camino'], ['Recubrir', 'La sección cambia']], [
      ['Una botella de vidrio', 1, 'Todas sus secciones horizontales son círculos.'], ['El asa de una taza', 2, 'Una sección constante sigue una curva.'], ['Un riel de aluminio', 0, 'La misma sección en línea recta.'],
      ['Una tobera de cuadrado a círculo', 3, 'Une dos secciones diferentes.'], ['Una polea', 1, 'Es redonda alrededor de su eje.'], ['Una manguera enrollada', 2, 'El trayecto puede ser una hélice.'], ['Un engrane recto', 0, 'El contorno dentado se extruye.'], ['El mango de un destornillador de sección variable', 3, 'La forma cambia a lo largo del mango.']])),
  nivel('Reto final', 'Experto en curvas', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué necesita una revolución?', ['Perfil y eje', 'Perfil y trayecto', 'Dos perfiles', 'Solo un eje'], 'El eje suele ser una línea constructiva.'],
    ['¿Qué pasa si el perfil cruza el eje?', ['La operación falla', 'La pieza queda hueca', 'Gira al revés', 'Se crea un barrido'], 'El sólido se intersectaría consigo mismo.'],
    ['¿Dónde debe comenzar el trayecto?', ['En el plano del perfil', 'En el origen siempre', 'Lejos del perfil', 'En una cara plana cualquiera'], 'El perfil se desplaza desde ahí.'],
    ['¿Qué máquina sugiere una pieza de revolución?', ['El torno', 'La dobladora', 'La cortadora láser', 'La prensa de papel'], 'El torno gira el material frente a la herramienta.'],
    ['Un cable de Ø6 se modela más rápido con:', ['Barrido de perfil circular', 'Revolución', 'Vaciado', 'Recubrir'], 'Solo pide trayecto y diámetro.']]))];
INSUCO.iniciar({ id: "2.3", unidad: "Unidad II. Modelado de piezas sólidas básicas", tema: "Operaciones de revolución y barrido", titulo: "Torno y tubería", intro: "Gira perfiles, recorre trayectos y clasifica objetos reales según la operación que los crea.", logro, niveles });
