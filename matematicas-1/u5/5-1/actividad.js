(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, tramo, vector, texto, explorar, capturar } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Aplicaciones del Álgebra Lineal', tema: 'Producto interno', titulo: 'Radar de ángulos',
  intro: 'Mide ángulos sin transportador y descubre quién tiene gustos parecidos.',
  logro: 'Usas el producto interno para medir ángulos, distancias y proyecciones.',
  niveles: [
    ['Escuadra digital', 'A 90 grados', 'Logra tres condiciones.', 'Mueve el vector rojo y observa el producto punto.', (() => {
      const u = [3, 2], ver = v => { const w = [v.x, v.y], d = u[0] * v.x + u[1] * v.y, n = Math.hypot(...w), a = n ? Math.acos(Math.max(-1, Math.min(1, d / n / Math.hypot(...u)))) * 180 / Math.PI : 0, k = d / 13; return plano([-6, 6, -5, 5], [tramo([-9, -6], [9, 6], '#d4d6da', { w: 1.5 }), tramo(w, [k * 3, k * 2], '#8b8d92', { guion: '5 5' }), vector(u, '#2b2b2e'), vector(w), texto(u, 'u')]) + rejilla(['u · v', 'Longitud de v', 'Ángulo'], [[N(d), N(Math.round(n * 100) / 100), n ? N(Math.round(a)) + '°' : 'No definido']]); };
      const c = [['x', 'x de v', -5, 5, 1, 1], ['y', 'y de v', -4, 4, 1, 3]], cero = v => !v.x && !v.y;
      return explorar([
        { t: 'Haz que v sea ortogonal a u = (3, 2)', c, ver, meta: v => cero(v) ? 'El vector cero no tiene dirección. Busca otro.' : 3 * v.x + 2 * v.y === 0 ? '' : `El producto punto es ${N(3 * v.x + 2 * v.y)}. Debe ser 0.`, sol: { x: -2, y: 3 }, e: '3(-2) + 2(3) = 0. También sirven (2, -3), (-4, 6) y sus múltiplos.' },
        { t: 'Haz que v mida 5 y forme un ángulo mayor que 90° con u', c, ver, meta: v => v.x ** 2 + v.y ** 2 !== 25 ? `Mide ${N(Math.hypot(v.x, v.y))}. Busca x^2 + y^2 = 25.` : 3 * v.x + 2 * v.y < 0 ? '' : 'Ya mide 5. Ahora el producto punto debe ser negativo.', sol: { x: -3, y: -4 }, e: 'La longitud es la raíz de v · v.' },
        { t: 'Haz que la proyección de v sobre u sea el mismo u', nota: 'Usa un v distinto de u. La línea punteada marca la proyección.', c, ver, meta: v => v.x === 3 && v.y === 2 ? 'Ese es u. Busca otro vector con la misma sombra.' : 3 * v.x + 2 * v.y === 13 ? '' : `u · u = 13 y u · v = ${N(3 * v.x + 2 * v.y)}. Deben ser iguales.`, sol: { x: 5, y: -1 }, e: 'Todos los vectores de esa perpendicular dan la misma proyección.' }]); })()],
    ['Gustos y sombras', 'Medida precisa', 'Calcula siete resultados.', 'Redondea a dos decimales cuando haga falta.', capturar([
      () => { const [a, b, c, d, e, f] = Array.from({ length: 6 }, () => azar(-3, 4)); return { t: `(${a}, ${b}, ${c}) · (${d}, ${e}, ${f})`, c: [['=', a * d + b * e + c * f]], pista: 'Multiplica componente a componente y suma.', e: `${a * d} + (${b * e}) + (${c * f}) = ${a * d + b * e + c * f}.` }; },
      { t: 'Norma de (2, 3, 6)', c: [['=', 7]], pista: '4 + 9 + 36.', e: 'La raíz de 49.' },
      { t: 'Distancia entre (1, 2) y (7, 10)', c: [['=', 10]], pista: 'Es la norma de la diferencia (6, 8).', e: 'La raíz de 36 + 64.' },
      { t: 'Eva calificó tres géneros con (2, -1, 2) y Leo con (1, 2, 2). ¿Cuál es su similitud coseno?', c: [['Coseno', 4 / 9]], pista: 'El producto punto es 4 y las dos normas valen 3.', e: '4/9, cerca de 0.44: se parecen un poco.' },
      { t: 'Eva (2, -1, 2) y Sol (-4, 2, -4). ¿Cuál es el coseno?', c: [['Coseno', -1]], pista: 'Sol es -2 veces Eva.', e: 'Sus gustos son opuestos.' },
      { t: 'Proyección de (4, 6) sobre (1, 1)', c: [['x =', 5], ['y =', 5]], pista: 'u · v = 10 y v · v = 2.', e: '(10/2)(1, 1).' },
      { t: '¿Para qué k son ortogonales (4, k, 1) y (2, -3, 1)?', c: [['k =', 3]], pista: '8 - 3k + 1 = 0.', e: '9 = 3k.' }])],
    ['Reto final', 'Radar calibrado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Dos vectores son ortogonales si', 'Su producto punto es 0', 'Miden lo mismo', 'Su suma es 0', 'Son múltiplos', 'En el plano, forman 90°.'],
      ['Un conjunto ortonormal cumple', 'Ortogonales y de norma 1', 'Solo ortogonales', 'Solo de norma 1', 'Paralelos', 'La base canónica es un ejemplo.'],
      ['v · v es igual a', 'La norma al cuadrado', 'La norma', '0', '1', 'Por eso nunca es negativo.'],
      ['La similitud coseno no depende de', 'La longitud de los vectores', 'La dirección', 'El ángulo', 'Los componentes', 'Solo compara direcciones.'],
      ['El proceso de Gram-Schmidt produce', 'Una base ortogonal', 'Un determinante', 'Valores propios', 'Una inversa', 'Resta proyecciones una por una.'],
      ['Un coseno de -1 significa', 'Direcciones opuestas', 'Direcciones iguales', 'Perpendiculares', 'Vector cero', 'El ángulo es de 180°.']])]] });
})();
