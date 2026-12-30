(() => {
const { sen, cosg, actividad, cuestionario, rejilla, N, azar, plano, tramo, vector, explorar, capturar } = DIN;
const comp = (F, a) => [F * cosg(a), F * sen(a)];
actividad({ id: '2.2', unidad: 'Unidad II. Estática de la Partícula', tema: 'Resultante de fuerzas coplanares', titulo: 'Tira y afloja',
  intro: 'Dos cuerdas jalan un mismo gancho. Tú decides cuánto y hacia dónde.',
  logro: 'Calculas la resultante de varias fuerzas y sabes cómo dirigirla.',
  niveles: [
    ['Dirige la resultante', 'Remolcador', 'Resuelve tres retos.', 'Las flechas oscuras son las fuerzas y la roja es la resultante.', explorar([
      { t: 'Logra una resultante de 5 kN con F1 = 3 kN y F2 = 4 kN', c: [['a', 'Ángulo entre las fuerzas (°)', 0, 180, 5, 30]], ver: v => { const b = comp(4, v.a); return plano([-5, 8, -1, 6], [vector([3, 0], '#2b2b2e'), vector(b, '#2b2b2e'), tramo([3, 0], [3 + b[0], b[1]], '#8b8d92', { w: 2, guion: '5 5' }), tramo(b, [3 + b[0], b[1]], '#8b8d92', { w: 2, guion: '5 5' }), vector([3 + b[0], b[1]])]) + rejilla(['Resultante'], [[Math.hypot(3 + b[0], b[1]).toFixed(2) + ' kN']]); }, meta: v => v.a === 90 ? '' : v.a < 90 ? 'Es mayor que 5. Abre más el ángulo.' : 'Es menor que 5. Cierra el ángulo.', sol: { a: 90 }, e: 'Perpendiculares: √(3^2 + 4^2) = 5.' },
      { t: 'Haz que el barco avance derecho hacia la derecha', nota: 'F1 = 60 kN a 30° hacia arriba. Ajusta F2, que jala 45° hacia abajo.', c: [['f', 'F2 (kN)', 10, 80, 2, 70]], ver: v => { const a = comp(6, 30), b = comp(v.f / 10, -45); return plano([-1, 12, -6, 4], [vector(a, '#2b2b2e'), vector(b, '#2b2b2e'), vector([a[0] + b[0], a[1] + b[1]])], { num: false }) + rejilla(['Fuerza lateral'], [[N(60 * sen(30) - v.f * sen(45)) + ' kN']]); }, meta: v => v.f === 42 ? '' : v.f > 42 ? 'Se desvía hacia abajo. Reduce F2.' : 'Se desvía hacia arriba. Aumenta F2.', sol: { f: 42 }, e: '60 sen 30° = 30 y 42 sen 45° = 29.7. La desviación casi desaparece.' },
      { t: 'Dos fuerzas de 100 N: logra una resultante de 100 N', c: [['a', 'Ángulo entre las fuerzas (°)', 0, 180, 10, 40]], ver: v => { const b = comp(4, v.a); return plano([-5, 9, -1, 5], [vector([4, 0], '#2b2b2e'), vector(b, '#2b2b2e'), vector([4 + b[0], b[1]])], { num: false }) + rejilla(['Resultante'], [[N(200 * Math.abs(cosg(v.a / 2))) + ' N']]); }, meta: v => v.a === 120 ? '' : v.a < 120 ? 'La resultante todavía es mayor. Abre más.' : 'Ya es menor que 100 N.', sol: { a: 120 }, e: 'A 120° forman un triángulo equilátero.' }])],
    ['Suma de fuerzas', 'Calculadora humana', 'Resuelve seis ejercicios.', 'Se acepta un error pequeño por redondeo.', capturar([
      { t: 'Fuerzas perpendiculares de 8 N y 15 N', c: [['R (N) =', 17]], pista: 'Usa Pitágoras.', e: '√(64 + 225) = 17 N.' },
      () => { const a = azar(5, 9) * 10, b = azar(1, 4) * 10; return { t: `Dos fuerzas opuestas de ${a} N y ${b} N`, c: [['R (N) =', a - b]], pista: 'Resta las magnitudes.', e: `${a} - ${b} = ${a - b} N, hacia el lado de la mayor.` }; },
      { t: '100 N a 0° y 100 N a 60°', c: [['R_x =', 150], ['R_y =', 86.6]], pista: '100 + 100 cos 60° y 100 sen 60°.', e: 'La resultante mide 173.2 N y queda a 30°.' },
      { t: 'Tres fuerzas: (10, 0), (-4, 6) y (0, 2) N', c: [['R_x =', 6], ['R_y =', 8], ['R =', 10]], pista: 'Suma cada columna y luego usa Pitágoras.', e: 'R = √(36 + 64) = 10 N.' },
      { t: '20 N y 30 N con 60° entre ellas', c: [['R (N) =', 43.6]], pista: '√(400 + 900 + 2 · 20 · 30 · 0.5).', e: '√1900 = 43.6 N.' },
      { t: 'R_x = -5 N y R_y = 5 N. ¿Cuál es el ángulo desde el eje x positivo?', c: [['θ (°) =', 135]], pista: 'Está en el segundo cuadrante.', e: '180° - 45° = 135°.' }])],
    ['Reto final', 'Fuerza única', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La resultante es', 'La fuerza única que produce el mismo efecto', 'La fuerza más grande', 'La suma de las magnitudes', 'La fuerza que falta', 'Sustituye a todo el sistema.'],
      ['Dos fuerzas de 6 N y 10 N. ¿Qué resultante es imposible?', '3 N', '4 N', '12 N', '16 N', 'Va de 4 N a 16 N.'],
      ['Con cinco fuerzas conviene', 'Sumar componentes', 'Usar la ley de los senos', 'Dibujar un paralelogramo', 'Sumar magnitudes', 'Es ordenado y no depende del dibujo.'],
      ['Al abrir el ángulo entre dos fuerzas, la resultante', 'Disminuye', 'Aumenta', 'No cambia', 'Se duplica', 'Es máxima con 0° y mínima con 180°.'],
      ['La equilibrante es', 'Igual y opuesta a la resultante', 'Igual a la resultante', 'Siempre cero', 'Perpendicular a la resultante', 'Al agregarla, la suma es cero.'],
      ['En programación, ¿qué función da el ángulo en el cuadrante correcto?', 'atan2(y, x)', 'sin(x)', 'atan(x)', 'sqrt(y)', 'Recibe los signos de ambas componentes.']])]] });
})();
