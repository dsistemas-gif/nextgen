/* Dibujo 4.2. Quita los grados de libertad */
const { nivel, quiz, modelo, simulador } = INSUCO;
const logro = 'Ya puedes dejar libre solo el movimiento que necesita el producto.';
const R = [['n', 'Ninguna'], ['co', 'Coincidente'], ['pa', 'Paralela'], ['pe', 'Perpendicular'], ['cc', 'Concéntrica']];
const quita = { n: 0, co: 3, pa: 2, pe: 1, cc: 4 };
const G = '#b9bec6', J = '#e8636b';
/* cubo o perno rojo sobre bloque gris con barreno */
const f = v => { const r = v.r, y = r === 'co' ? 0 : v.y, x = r === 'cc' ? 0 : v.x, g = v.g; let m = v.p === 'perno' ? V3.color(V3.tubo(8, 45), J) : V3.caja(24, 16, 18, 0, 8, 9, { c: J }); m = V3.mover(m, 0, v.p === 'perno' ? -22 : 0, 0); if (r === 'n') m = V3.girar(m, 'z', 28); if (r === 'pe') m = V3.girar(m, 'z', 90); m = V3.girar(m, 'y', g); m = V3.mover(m, 0, v.p === 'perno' ? 22 : r === 'pe' ? 12 : 0, 0); return [V3.mover(PZ.placa({ w: 90, d: 60, t: 18, h: v.p === 'perno' ? [V3.circ(8.4)] : [] }), 0, -18, 0), V3.mover(m, x, y, 0)]; };
const mov = [{ k: 'x', n: 'Intentar deslizar', min: -30, max: 30, paso: 5, u: 'mm' }, { k: 'y', n: 'Intentar levantar', min: 0, max: 30, paso: 5, u: 'mm' }, { k: 'g', n: 'Intentar girar', min: 0, max: 180, paso: 15, u: '°' }];
const reto = (t, guia, p, r, m, e, ini = 'n') => ({ t, guia, ctrl: [{ k: 'r', n: 'Relación con la pieza gris', ops: R }, ...mov], ini: { p, r: ini, x: 0, y: 10, g: 0 }, sol: { r, x: 0, y: 0, g: 0 }, forma: f, ver: { centro: [0, 6, 0], radio: 62, vista: [-35, 25] }, datos: v => [['Grados de libertad', 6 - quita[v.r]]], ok: v => v.r === r || m, e });
const caso = (t, nota, meta, sol, e, ops) => ({ t, nota, sol: { r: sol }, e, grupos: [{ id: 'r', n: 'Relaciones', multi: 1, ops: ops.map(([k, n]) => ({ k, n })) }], evaluar({ r }) { const d = 6 - r.reduce((a, k) => a + ops.find(o => o[0] === k)[2], 0); return { ok: d === meta, msg: d < meta ? 'Quitaste demasiado movimiento o repetiste información.' : `Quedan ${d} grados de libertad y se necesita${meta === 1 ? '' : 'n'} ${meta}.`, vista: `<p class="etq">Grados de libertad</p><p class="total ${d < 0 ? 'mal' : ''}">${d < 0 ? 'Sobredefinido' : d}</p>` + INSUCO.barra('Libertad que queda', Math.max(0, d), 6, Math.max(0, d) + ' de 6') }; } });
const niveles = [
  nivel('Prueba el movimiento', 'Explorador de libertad', 'Elige una relación y trata de mover la pieza roja.', 'Si un control no produce efecto, la relación quitó ese movimiento.', modelo([
    reto('El cubo debe deslizarse sobre la mesa sin despegarse', 'La cara inferior y la mesa comparten plano.', 'cubo', 'co', 'La pieza todavía se separa o queda inclinada.', 'Coincidente quita 3 grados: subir y dos giros.'),
    reto('El perno debe girar y avanzar dentro del barreno', 'Sus ejes deben ser el mismo.', 'perno', 'cc', 'El perno se sale del barreno al deslizarlo.', 'Concéntrica quita 4 grados y deja 2.'),
    reto('La tapa flota, pero siempre nivelada con la mesa', 'Puede estar a cualquier altura.', 'cubo', 'pa', 'La pieza debe poder subir y conservar su orientación.', 'Paralela solo controla la orientación: quita 2 grados.'),
    reto('La pieza debe quedar de pie, a 90° de la mesa', '', 'cubo', 'pe', 'Todavía no está a 90°.', 'Perpendicular quita 1 grado.')], { valor: 10 })),
  nivel('Libertad exacta', 'Contador de grados', 'Combina relaciones para tres mecanismos.', 'Un cuerpo libre tiene 6. Deja solo lo que se mueve en la realidad.', simulador([
    caso('Una puerta con bisagra: debe quedar 1', 'Solo puede girar.', 1, ['c', 'p'], 'Concéntrica en la bisagra (4) y coincidente en la altura (1).', [['c', 'Concéntrica en la bisagra', 4], ['p', 'Coincidente de la cara inferior', 1], ['a', 'Paralela con el marco', 1]]),
    caso('Una tapa atornillada: debe quedar 0', 'Nada puede moverse.', 0, ['co', 'c1', 'c2'], 'Cara con cara (3), un barreno (2) y otro barreno (1).', [['co', 'Coincidente cara con cara', 3], ['c1', 'Concéntrica en un barreno', 2], ['c2', 'Concéntrica en el barreno opuesto', 1], ['c3', 'Concéntrica en un tercer barreno', 1]]),
    caso('Un cajón: debe quedar 1', 'Solo avanza y retrocede.', 1, ['a', 'b'], 'Fondo sobre riel (3) y costado contra guía (2).', [['a', 'Coincidente con el riel', 3], ['b', 'Coincidente con la guía lateral', 2], ['d', 'Distancia fija al frente', 1]])], { valor: 10 })),
  nivel('Reto final', 'Maestro de relaciones', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Cuántos grados de libertad tiene un cuerpo libre?', ['6', '3', '4', '9'], 'Tres traslaciones y tres rotaciones.'],
    ['¿Qué relación alinea dos cilindros?', ['Concéntrica', 'Paralela', 'Perpendicular', 'Distancia'], 'Comparten el mismo eje.'],
    ['La bisagra no gira y tiene tres relaciones. ¿Qué haces?', ['Eliminar la que quita el giro', 'Agregar otra', 'Fijar la puerta', 'Cambiar el color'], 'Una relación sobrante congela el mecanismo.'],
    ['¿Por qué conviene elegir caras y no aristas?', ['Son más estables al cambiar la pieza', 'Son más bonitas', 'Ocupan menos memoria', 'Tienen color'], 'Es la recomendación del manual oficial.'],
    ['Quieres que una puerta abra solo hasta 110°. ¿Qué usas?', ['Un ángulo límite', 'Coincidente', 'Bloquear', 'Vaciado'], 'Los límites permiten movimiento dentro de un rango.']]))];
INSUCO.iniciar({ id: "4.2", unidad: "Unidad IV. Ensamblaje de piezas", tema: "Uso de relaciones de posición (coincidente, paralela, perpendicular)", titulo: "Quita los grados de libertad", intro: "Combina relaciones, observa en 3D el movimiento que queda y logra la posición pedida.", logro, niveles });
