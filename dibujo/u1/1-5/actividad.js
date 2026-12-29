/* Dibujo 1.5. Rendimiento al máximo */
const { nivel, quiz, modelo, simulador } = INSUCO;
const logro = 'Ya puedes elegir cómo ver una pieza y encontrar la causa de la lentitud.';
const modos = [['aristas', 'Sombreado con aristas'], ['sombra', 'Sombreado'], ['ocultas', 'Sin líneas ocultas'], ['visibles', 'Líneas ocultas visibles'], ['alambre', 'Estructura alámbrica']];
const ctrl = [{ k: 'm', n: 'Estilo de visualización', ops: modos }];
const g = [PZ.gabinete(), V3.mover(V3.caja(20, 10, 20, -10, 7.5, 0), 0, 0, 0)];
const pide = (t, m, ini, msg, e, forma) => ({ t, ctrl, ini: { m: ini }, sol: { m }, forma: () => forma, al: (E, v) => E.ponModo(v.m), ok: v => v.m === m || msg, e });
const cfg = (t, nota, sol, meta, e) => ({ t, nota, sol, e, grupos: [{ id: 'a', n: 'Activa los ajustes que ayudan', multi: 1, ops: [{ k: 'ros', n: 'Suprimir roscas y logotipos' }, { k: 'cal', n: 'Bajar la calidad de imagen' }, { k: 'som', n: 'Quitar sombras y transparencias' }, { k: 'ali', n: 'Abrir el ensamblaje aligerado' }, { k: 'fon', n: 'Cambiar el color del fondo' }] }],
  evaluar(s) { const a = s.a, f = Math.round(9 + (a.includes('cal') ? 16 : 0) + (a.includes('som') ? 19 : 0) + (a.includes('ros') ? 6 : 0)), r = 95 - (a.includes('ros') ? 60 : 0) - (a.includes('ali') ? 22 : 0); const ok = meta === 'giro' ? f >= 40 && !a.includes('fon') && !a.includes('ros') : r <= 15 && !a.includes('fon') && !a.includes('som');
    return { ok, msg: meta === 'giro' ? 'Necesitas 40 cuadros por segundo sin suprimir operaciones y sin cambios inútiles.' : 'Necesitas reconstruir en 15 segundos o menos, solo con ajustes que afecten el cálculo.', vista: INSUCO.barra('Fluidez al girar', f, 60, f + ' cuadros/s', f < 40) + INSUCO.barra('Tiempo de reconstrucción', r, 100, r + ' s', r > 15) }; } });
const niveles = [
  nivel('El estilo adecuado', 'Observador', 'Elige el estilo según la tarea.', 'Prueba los cinco estilos y fíjate en qué se ve y qué se oculta.', modelo([
    pide('Comprueba si hay un bloque dentro de la caja sin abrirla ni girarla', 'visibles', 'sombra', 'Necesitas ver en gris lo que está detrás de las paredes.', 'Las líneas ocultas visibles aparecen atenuadas y no se confunden con las del frente.', g),
    pide('Prepara una imagen limpia, sin aristas, para un cartel', 'sombra', 'alambre', 'La imagen debe tener volumen, pero no líneas negras.', 'El sombreado sin aristas se parece más a una fotografía.', PZ.soporte()),
    pide('Imprime el contorno en blanco y negro, sin líneas de atrás', 'ocultas', 'aristas', 'Debe quedar solo el dibujo de lo que está a la vista.', 'Sin líneas ocultas equivale a un dibujo a tinta.', PZ.soporte())])),
  nivel('Acelera el equipo', 'Afinador', 'Resuelve dos casos de lentitud.', 'Girar depende de la tarjeta gráfica. Reconstruir depende del procesador.', simulador([
    cfg('El modelo salta al girarlo', 'Ajusta solo lo que afecta la imagen. Meta: 40 cuadros por segundo.', { a: ['cal', 'som'] }, 'giro', 'Menos triángulos y menos efectos: la tarjeta gráfica respira.'),
    cfg('Cada cambio tarda 95 segundos', 'Ajusta solo lo que afecta el cálculo. Meta: 15 segundos o menos.', { a: ['ros', 'ali'] }, 'calc', 'Se dejaron de calcular 1,200 roscas y los componentes se cargaron de forma parcial.')])),
  nivel('Reto final', 'Ingeniero de rendimiento', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué herramienta mide el tiempo de cada operación?', ['Evaluación de rendimiento', 'Vista de sección', 'Buscar comandos', 'Propiedades físicas'], 'Muestra qué operación tarda más.'],
    ['La pieza se ve con esquinas en un círculo. ¿Qué pasa?', ['La calidad de imagen es baja', 'El círculo es un polígono', 'El croquis está abierto', 'Falta memoria'], 'Es solo la apariencia: el modelo sigue siendo exacto.'],
    ['¿Qué componente influye más al reconstruir?', ['El procesador', 'El monitor', 'El teclado', 'La bocina'], 'Gran parte del cálculo se hace en un solo núcleo.'],
    ['¿Qué ganas al suprimir roscas cosméticas pesadas?', ['Menos cálculo', 'Más resistencia', 'Mejor precisión', 'Un croquis definido'], 'Son muy detalladas y casi nunca hacen falta en pantalla.'],
    ['Antes de comprar otra computadora conviene:', ['Medir y corregir un cambio a la vez', 'Borrar la pieza', 'Usar solo alambre', 'Quitar el origen'], 'Medir evita gastar donde no está el problema.']]))];
INSUCO.iniciar({ id: "1.5", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Opciones de visualización y rendimiento", titulo: "Rendimiento al máximo", intro: "Ajusta una estación simulada para alcanzar la fluidez pedida y reconoce cada estilo de visualización.", logro, niveles });
