(() => {
const { actividad, clasificar, cuestionario, rejilla, N, azar, plano, curva, vector, seguido, explorar, capturar } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Transformaciones Lineales', tema: 'Núcleo e imagen', titulo: 'Lo que se pierde',
  intro: 'Algunas transformaciones aplastan el espacio. Encuentra qué se convierte en cero.',
  logro: 'Calculas núcleo e imagen y sabes cuándo una transformación se puede deshacer.',
  niveles: [
    ['Caza del cero', 'Cazador', 'Encuentra dos vectores del núcleo.', 'Mueve el vector gris. El rojo es su imagen. Haz que la imagen sea cero sin usar el vector cero.', (() => {
      const r = (A, reg, dir, e) => ({ t: `Encuentra un vector del núcleo de T(x, y) = ${reg}`, c: [['x', 'x', -4, 4, 1, 2], ['y', 'y', -4, 4, 1, 3]], ver: v => { const q = [A[0] * v.x + A[1] * v.y, A[2] * v.x + A[3] * v.y]; return plano([-10, 10, -8, 8], [curva(x => x * A[2] / A[0], '#f6b9be', { w: 6 }), vector([v.x, v.y], '#5f6166'), vector(q)], { paso: 2 }) + rejilla(['v', 'T(v)'], [[`(${N(v.x)}, ${N(v.y)})`, `(${N(q[0])}, ${N(q[1])})`]]); },
        meta: v => !v.x && !v.y ? 'El vector cero siempre está en el núcleo. Busca otro.' : A[0] * v.x + A[1] * v.y === 0 ? '' : 'T(v) todavía no es (0, 0). Iguala la regla a cero.', sol: { x: dir[0], y: dir[1] }, e });
      return explorar([r([1, -1, 1, -1], '(x - y, x - y)', [1, 1], 'El núcleo es la recta y = x. La imagen es la recta rosa.'), r([2, 1, 4, 2], '(2x + y, 4x + 2y)', [1, -2], 'El núcleo es la recta y = -2x.')]); })()],
    ['Mide y decide', 'Balance exacto', 'Calcula cinco medidas y clasifica seis transformaciones.', 'Usa el teorema de la dimensión.', seguido(capturar([
      { t: '⟦1 0 2; 0 1 3⟧ representa T de R^3 a R^2', c: [['dim núcleo', 1], ['dim imagen', 2]], pista: 'La imagen se mide con los pivotes; el núcleo, con las columnas sin pivote.', e: '1 + 2 = 3.' },
      { t: 'Con esa matriz, completa el vector (2, y, -1) del núcleo', nota: 'Matriz ⟦1 0 2; 0 1 3⟧.', c: [['y =', 3]], pista: 'y + 3z = 0.', e: '2 + 2(-1) = 0 y 3 + 3(-1) = 0.' },
      () => { const n = azar(5, 8), k = azar(1, 3); return { t: `T sale de R^${n} y su núcleo tiene dimensión ${k}. ¿Qué dimensión tiene la imagen?`, c: [['=', n - k]], pista: 'Núcleo más imagen es igual al espacio de partida.', e: `${n} - ${k} = ${n - k}.` }; },
      { t: 'T(x, y, z) = (x + y + z, 0). ¿Dimensión del núcleo?', c: [['=', 2]], pista: 'Hay una sola condición: x + y + z = 0.', e: 'Es un plano.' },
      { t: 'La imagen de ⟦1 3; 2 6⟧ es una recta. Completa (5, y)', c: [['y =', 10]], pista: 'La imagen está formada por los múltiplos de (1, 2).', e: '5(1, 2) = (5, 10).' }]), clasificar(['Se puede deshacer|Es invertible', 'No se puede|Pierde información o no llena el espacio'], [
      ['Girar 30°', 0, 'Se deshace con un giro de -30°.'], ['Proyectar sobre el eje x', 1, 'Se pierde la altura.'], ['Foto a color convertida a grises', 1, 'Tres números por píxel se reducen a uno.'], ['⟦2 0; 0 5⟧', 0, 'Su inversa divide entre 2 y entre 5.'], ['⟦1 2; 2 4⟧', 1, 'El determinante es cero.'], ['T de R^3 a R^2', 1, 'El núcleo tiene al menos dimensión 1.']]))],
    ['Reto final', 'Nada se escapa', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El núcleo de T está formado por', 'Los vectores que van al cero', 'Los resultados posibles', 'Los vectores que no cambian', 'La base canónica', 'Es un subespacio del espacio de partida.'],
      ['T es inyectiva cuando', 'Su núcleo es solo el cero', 'Su imagen es cero', 'Es una proyección', 'Su núcleo es todo V', 'Vectores distintos tienen imágenes distintas.'],
      ['La imagen de T(v) = Av la generan', 'Las columnas de A', 'Las filas de A', 'Los ceros de A', 'Las soluciones de Ax = 0', 'Av es una combinación de las columnas.'],
      ['¿Puede una transformación de R^2 a R^3 ser sobreyectiva?', 'No, su imagen tiene a lo más dimensión 2', 'Sí, siempre', 'Solo si es giro', 'Sí, si es inyectiva', 'No alcanza a llenar R^3.'],
      ['Si T(u) = T(v), entonces', 'u - v está en el núcleo', 'u = v siempre', 'u + v = 0', 'T es invertible', 'T(u - v) = T(u) - T(v) = 0.'],
      ['Una matriz cuadrada con núcleo {0} es', 'Invertible', 'Singular', 'La identidad', 'Simétrica', 'También es sobreyectiva, por el teorema.']])]] });
})();
