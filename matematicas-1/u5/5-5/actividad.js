(() => {
const { actividad, cuestionario, rejilla, plano, curva, punto, zona, explorar, capturar } = DIN;
actividad({ id: '5.5', unidad: 'Unidad V. Aplicaciones del Álgebra Lineal', tema: 'Programación lineal', titulo: 'La mejor decisión',
  intro: 'Tienes madera, horas y un taller. Encuentra el plan que deja más dinero.',
  logro: 'Planteas problemas de programación lineal y encuentras su óptimo.',
  niveles: [
    ['Explora la región', 'Plan óptimo', 'Encuentra dos planes.', 'Mueve el punto. No puedes salir de la zona rosa.', (() => {
      const r = (t, nota, R, V, z, opt, esc_, mx, uni, e) => ({ t, nota, c: [['x', uni[0], 0, mx[0], 1, 1], ['y', uni[1], 0, mx[1], 1, 1]], ver: v => plano([-1, mx[0] + 1, -1, mx[1] + 1], [zona(V, '#fdecee', '#e30613', { op: 1 }), curva(x => (z(v.x, v.y) - z(1, 0) * x) / z(0, 1), '#8b8d92', { w: 2, guion: '6 5' }), punto([v.x, v.y], '#2b2b2e', { r: 7 })], { paso: esc_ }) + rejilla(['Recurso', 'Usado', 'Disponible'], R.map(([n, a, b, l]) => [n, String(a * v.x + b * v.y), String(l)]), i => R[i][1] * v.x + R[i][2] * v.y > R[i][3]) + `<p class="reto obj"><small>Ganancia</small><strong>${z(v.x, v.y)} pesos</strong></p>`,
        meta: v => { const m = R.find(([, a, b, l]) => a * v.x + b * v.y > l); return m ? `No alcanza: ${m[0].toLowerCase()}.` : z(v.x, v.y) === z(...opt) ? '' : `Es posible y deja ${z(v.x, v.y)} pesos, pero hay un plan mejor. Prueba los vértices.`; }, sol: { x: opt[0], y: opt[1] }, e });
      return explorar([
        r('Mesas y sillas', 'Una mesa usa 4 tablas y 2 horas y deja 300 pesos. Una silla usa 3 tablas y 1 hora y deja 200.', [['Tablas', 4, 3, 36], ['Horas', 2, 1, 16]], [[0, 0], [8, 0], [6, 4], [0, 12]], (x, y) => 300 * x + 200 * y, [6, 4], 2, [10, 13], ['Mesas', 'Sillas'], '6 mesas y 4 sillas dejan 2600 pesos y agotan los dos recursos.'),
        r('Pasteles y galletas', 'Un pastel usa 2 kg de harina y 3 huevos y deja 90 pesos. Una charola de galletas usa 1 kg y 3 huevos y deja 60.', [['Harina (kg)', 2, 1, 10], ['Huevos', 3, 3, 21]], [[0, 0], [5, 0], [3, 4], [0, 7]], (x, y) => 90 * x + 60 * y, [3, 4], 1, [7, 8], ['Pasteles', 'Charolas'], '3 pasteles y 4 charolas dejan 510 pesos.')]); })()],
    ['Evalúa los vértices', 'Cálculo decisivo', 'Resuelve cinco ejercicios.', 'El óptimo está en un vértice.', capturar([
      { t: 'Encuentra el cruce de x + y = 8 ; 2x + y = 12', c: [['x =', 4], ['y =', 4]], pista: 'Resta la primera de la segunda.', e: 'Es un vértice de la región.' },
      { t: 'Z = 5x + 4y en los vértices (6, 0), (4, 4) y (0, 8)', c: [['(6, 0)', 30], ['(4, 4)', 36], ['(0, 8)', 32]], pista: 'Sustituye cada punto.', e: 'El máximo es 36 en (4, 4).' },
      { t: 'Con los mismos vértices, ahora Z = 9x + 4y. ¿Cuál es el máximo?', nota: 'Vértices (0, 0), (6, 0), (4, 4) y (0, 8).', c: [['Z =', 54]], pista: 'Compara 54, 52 y 32.', e: 'Al subir la ganancia de x, el mejor plan cambia a (6, 0).' },
      { t: 'Minimiza Z = 2x + 3y con x + y ≥ 4, x ≥ 1, y ≥ 0', c: [['x =', 4], ['y =', 0], ['Z =', 8]], pista: 'Los vértices son (4, 0) y (1, 3).', e: 'Z vale 8 en (4, 0) y 11 en (1, 3).' },
      { t: 'En el óptimo (4, 4) con x + y ≤ 8 y 2x + y ≤ 15, ¿cuántas unidades sobran del segundo recurso?', c: [['Sobran', 3]], pista: 'Calcula 15 - (2 · 4 + 4).', e: 'Esa restricción no está activa.' }])],
    ['Reto final', 'Mejor decisión', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La función objetivo expresa', 'Lo que se quiere maximizar o minimizar', 'Los límites', 'Los vértices', 'Los errores', 'Por ejemplo, la ganancia o el costo.'],
      ['La región factible contiene', 'Los puntos que cumplen todas las restricciones', 'Solo los vértices', 'Todos los puntos del plano', 'Los puntos imposibles', 'Cada punto es un plan posible.'],
      ['Si empatan dos vértices vecinos', 'Todo el lado que los une es óptimo', 'No hay solución', 'Hay un error', 'Se elige el origen', 'Hay varios planes igual de buenos.'],
      ['Una restricción activa es la que', 'Se cumple con igualdad en el óptimo', 'Sobra', 'No se usa', 'Tiene coeficientes negativos', 'Ese recurso se agota.'],
      ['El óptimo es 10.5 sillas. Lo correcto es', 'Buscar el mejor punto entero factible', 'Redondear siempre hacia arriba', 'Fabricar media silla', 'Quitar una restricción', 'Redondear puede salirse de la región.'],
      ['¿Quién propuso el método símplex?', 'George Dantzig', 'Isaac Newton', 'René Descartes', 'Carl Gauss', 'En 1947.']])]] });
})();
