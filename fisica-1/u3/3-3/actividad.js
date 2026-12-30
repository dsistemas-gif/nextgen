(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, texto, explorar, capturar } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Estática del Cuerpo Rígido', tema: 'Momento respecto a un punto', titulo: 'Coordenadas que giran',
  intro: 'Olvida la escuadra. Con coordenadas, el momento y su signo salen solos.',
  logro: 'Calculas momentos con coordenadas y con el producto vectorial.',
  niveles: [
    ['El signo del giro', 'Brújula', 'Resuelve tres retos.', 'La fuerza roja se aplica en el punto que tú eliges. O es el origen.', explorar([
      { t: 'Coloca F = (0, 3) N para que su momento respecto a O sea +12 N·m', c: [['x', 'x (m)', -5, 5, 1, 1], ['y', 'y (m)', -4, 4, 1, 2]], ver: v => plano([-6, 7, -5, 8], [tramo([0, 0], [v.x, v.y], '#8b8d92', { w: 2, guion: '5 5' }), punto([0, 0], '#2b2b2e'), vector([v.x, v.y + 3], '#e30613', [v.x, v.y])]) + rejilla(['x · F_y', 'y · F_x', 'Momento'], [[N(3 * v.x), '0', N(3 * v.x) + ' N·m']]), meta: v => v.x === 4 ? '' : v.x <= 0 ? 'A la izquierda de O el giro es negativo.' : 'El momento debe ser 3x = 12.', sol: { x: 4, y: 2 }, e: 'Solo importa x = 4. La altura no cambia el momento: es la misma línea de acción.' },
      { t: 'Haz que F = (4, 2) N no produzca giro alrededor de O', nota: 'No vale colocarla en O.', c: [['x', 'x (m)', -4, 5, 1, 1], ['y', 'y (m)', -4, 4, 1, 3]], ver: v => plano([-6, 10, -5, 7], [tramo([v.x - 20, v.y - 10], [v.x + 20, v.y + 10], '#8b8d92', { w: 2, guion: '6 5' }), punto([0, 0], '#2b2b2e'), vector([v.x + 4, v.y + 2], '#e30613', [v.x, v.y])], { paso: 2 }) + rejilla(['Momento'], [[N(2 * v.x - 4 * v.y) + ' N·m']]), meta: v => !v.x && !v.y ? 'Ese es el punto O. Busca otro.' : 2 * v.x - 4 * v.y === 0 ? '' : 'La línea punteada debe pasar por O.', sol: { x: 4, y: 2 }, e: 'Si la línea de acción pasa por O, el brazo es cero.' },
      { t: 'La fuerza (0, -5) N está en x = 3. Mueve el centro C para que el momento sea +10 N·m', c: [['c', 'x del centro C (m)', -5, 8, 1, 0]], ver: v => plano([-6, 9, -4, 4], [tramo([-6, 0], [9, 0], '#8b8d92', { w: 5 }), punto([v.c, 0], '#2b2b2e', { r: 9 }), texto([v.c, 0], 'C'), vector([3, 0], '#e30613', [3, 3.4])]) + rejilla(['Momento respecto a C'], [[N((3 - v.c) * -5) + ' N·m']]), meta: v => v.c === 5 ? '' : v.c <= 3 ? 'Con C a la izquierda, la fuerza gira como las manecillas.' : 'El brazo debe ser de 2 m.', sol: { c: 5 }, e: '(3 - 5)(-5) = +10. La misma fuerza cambia de signo según el centro.' }])],
    ['Producto vectorial', 'Mano derecha', 'Resuelve seis ejercicios.', 'M = x F_y - y F_x en el plano. En el espacio, calcula cada componente.', capturar([
      () => { const x = azar(1, 5), y = azar(1, 5), a = azar(-4, 4), b = azar(1, 6); return { t: `F = (${a}, ${b}) N aplicada en (${x}, ${y}) m`, c: [['M (N·m) =', x * b - y * a]], pista: 'Multiplica x por F_y y resta y por F_x.', e: `${x}(${b}) - ${y}(${a}) = ${x * b - y * a}.` }; },
      { t: 'F = (50, 0) N aplicada en (0, 2) m', c: [['M (N·m) =', -100]], pista: '0 - 2 · 50.', e: 'Gira como las manecillas del reloj.' },
      { t: 'r = (2, 0, 0) m y F = (0, 0, 5) N', c: [['M_x =', 0], ['M_y =', -10], ['M_z =', 0]], pista: 'M_y = z F_x - x F_z.', e: '0 - 2 · 5 = -10.' },
      { t: 'r = (1, 2, 0) m y F = (3, 4, 0) N', c: [['M_x =', 0], ['M_y =', 0], ['M_z =', -2]], pista: 'M_z = x F_y - y F_x.', e: '4 - 6 = -2. En el plano xy solo hay componente z.' },
      { t: 'r = (1, 1, 2) m y F = (2, 0, 3) N', c: [['M_x =', 3], ['M_y =', 1], ['M_z =', -2]], pista: 'M_x = y F_z - z F_y, M_y = z F_x - x F_z.', e: '3 - 0, 4 - 3 y 0 - 2.' },
      { t: 'M = (2, 3, 6) N·m. ¿Cuál es su magnitud?', c: [['N·m =', 7]], pista: '√(4 + 9 + 36).', e: '√49 = 7.' }])],
    ['Reto final', 'Punto exacto', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En el plano, el momento respecto al origen es', 'x F_y - y F_x', 'x F_x + y F_y', 'x F_x - y F_y', 'F_x F_y', 'La otra expresión es un producto escalar.'],
      ['El vector momento es', 'Perpendicular a r y a F', 'Paralelo a F', 'Paralelo a r', 'Siempre horizontal', 'Lo indica la regla de la mano derecha.'],
      ['Si se invierte el orden, F × r', 'Cambia de signo', 'No cambia', 'Vale cero', 'Se duplica', 'El producto vectorial no es conmutativo.'],
      ['Un momento positivo en el plano significa', 'Giro contrario a las manecillas', 'Giro como las manecillas', 'Que no hay giro', 'Que la fuerza es positiva', 'Es la convención del libro.'],
      ['Si r y F son paralelos, el momento', 'Es cero', 'Es máximo', 'Es negativo', 'No se puede calcular', 'El seno del ángulo es cero.'],
      ['¿Qué función de NumPy calcula r × F?', 'np.cross', 'np.dot', 'np.sum', 'np.sqrt', 'np.dot da el producto escalar.']])]] });
})();
