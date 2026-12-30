(() => {
const { sen, cosg, actividad, clasificar, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, seguido, explorar, capturar } = DIN;
const puerta = (r, a, F) => plano([-1, 7, -4, 5], [tramo([0, 0], [6, 0], '#8b8d92', { w: 10 }), punto([0, 0], '#2b2b2e', { r: 9 }), vector([r * 6 + F / 20 * cosg(a), F / 20 * sen(a)], '#e30613', [r * 6, 0])], { num: false });
actividad({ id: '3.5', unidad: 'Unidad III. Estática del Cuerpo Rígido', tema: 'Momento respecto a un eje', titulo: 'La bisagra decide',
  intro: 'Una puerta solo obedece a una parte de tu fuerza. Descubre cuál.',
  logro: 'Calculas el momento que realmente hace girar un eje.',
  niveles: [
    ['¿Gira o no gira?', 'Portero', 'Clasifica siete fuerzas.', 'La puerta gira sobre el eje vertical z.', clasificar(['Hace girar la puerta', 'No produce giro'], [
      ['Empujar la perilla de frente', 0, 'Es perpendicular a la puerta y tiene brazo.'], ['Jalar la perilla hacia arriba', 1, 'Es paralela al eje.'], ['Empujar el canto hacia la bisagra', 1, 'La línea corta al eje.'], ['Empujar de frente a la mitad de la puerta', 0, 'Gira, aunque necesita más fuerza.'], ['Empujar de frente justo en la bisagra', 1, 'El brazo es cero.'], ['Colgarse de la perilla', 1, 'El peso es paralelo al eje. Carga las bisagras.'], ['Empujar la perilla en diagonal, a 45°', 0, 'Una de sus componentes produce giro.']])],
    ['Abre con lo justo', 'Bisagra maestra', 'Resuelve dos retos y calcula cinco resultados.', 'La puerta se ve desde arriba. El punto negro es la bisagra.', seguido(explorar([
      { t: 'El cierre automático pide 18 N·m. La puerta mide 1 m', nota: 'La fuerza es perpendicular. Encuentra la menor fuerza que la abre.', c: [['F', 'Fuerza (N)', 5, 60, 1, 40], ['r', 'Distancia a la bisagra (m)', .1, .9, .1, .3]], ver: v => puerta(v.r, 90, v.F) + rejilla(['Momento'], [[N(v.F * v.r) + ' N·m']]), meta: v => v.F * v.r < 18 - 1e-9 ? 'No se abre. Falta momento.' : v.F > 20 ? 'Se abre, pero puedes hacerlo con menos fuerza. Aléjate de la bisagra.' : '', sol: { F: 20, r: .9 }, e: '20 · 0.9 = 18 N·m. Con el brazo mayor basta la menor fuerza.' },
      { t: 'Empujas con 40 N a 0.9 m, pero inclinado. Logra al menos 18 N·m con el menor ángulo', c: [['a', 'Ángulo con la puerta (°)', 0, 90, 5, 10]], ver: v => puerta(.9, v.a, 40) + rejilla(['Componente útil', 'Momento'], [[(40 * sen(v.a)).toFixed(1) + ' N', (36 * sen(v.a)).toFixed(1) + ' N·m']]), meta: v => v.a < 30 ? 'La componente perpendicular es muy pequeña.' : v.a > 30 ? 'Funciona. Busca un ángulo menor.' : '', sol: { a: 30 }, e: '40 sen 30° = 20 N y 20 · 0.9 = 18 N·m.' }]), capturar([
      { t: 'r = (0.8, 0, 1) m y F = (10, 30, -20) N. Momento respecto al eje z', c: [['M_z (N·m) =', 24]], pista: 'x F_y - y F_x.', e: '0.8 · 30 - 0 = 24.' },
      { t: 'M_O = (12, -5, 9) N·m. Momento respecto al eje x', c: [['N·m =', 12]], pista: 'Es la componente x.', e: 'El vector unitario es (1, 0, 0).' },
      { t: 'M_O = (10, 5, 0) N·m y u = (0.6, 0.8, 0)', c: [['N·m =', 10]], pista: '0.6 · 10 + 0.8 · 5.', e: '6 + 4 = 10.' },
      { t: 'Vector unitario del eje que va de O a (0, 6, 8)', c: [['u_y =', .6], ['u_z =', .8]], pista: 'Divide entre 10.', e: '√(36 + 64) = 10.' },
      () => { const a = azar(1, 9), b = azar(1, 9), c = azar(1, 9); return { t: `M_O = (${a * 3}, ${b * 3}, ${-c * 3}) y u = (2/3, 1/3, 2/3)`, c: [['N·m =', 2 * a + b - 2 * c]], pista: 'Multiplica componente a componente y suma.', e: `${2 * a} + ${b} - ${2 * c} = ${2 * a + b - 2 * c}.` }; }]))],
    ['Reto final', 'Eje central', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['El momento respecto a un eje es', 'Un escalar con signo', 'Un vector perpendicular al eje', 'Siempre positivo', 'Una fuerza', 'Es la proyección del momento sobre el eje.'],
      ['Una fuerza paralela al eje produce', 'Momento cero respecto a él', 'El momento máximo', 'Un momento negativo', 'Una rotación lenta', 'No puede girar algo alrededor de su propia dirección.'],
      ['Para calcularlo con vectores se usa', 'u · (r × F)', 'r · F', 'u × F', 'r + F', 'Es el triple producto escalar.'],
      ['¿Qué parte de una máquina soporta las componentes que no hacen girar?', 'Los rodamientos', 'El tornillo', 'La pintura', 'El interruptor', 'Por eso también se calculan.'],
      ['Si la línea de la fuerza corta al eje, el brazo es', 'Cero', 'Máximo', 'Negativo', 'Igual a r', 'No hay distancia entre ellos.'],
      ['El vector u debe ser', 'Unitario', 'Vertical', 'Igual a la fuerza', 'Muy grande', 'Si no mide 1, altera el resultado.']])]] });
})();
