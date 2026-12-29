(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, punto, explorar, capturar, rk, traza } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Introducción a las Ecuaciones Diferenciales', tema: 'Aplicaciones en marketing digital', titulo: 'Laboratorio de campañas',
  intro: 'Tienes un presupuesto, un mercado que olvida y una meta. Mueve los controles.',
  logro: 'Calculas vidas medias y equilibrios, y explicas los rendimientos decrecientes.',
  niveles: [
    ['Mesa de control', 'Estratega', 'Cumple tres metas.', 'El modelo es S′ = 4A(1 - S/100) - λS. A es el gasto y λ el olvido semanal.', (() => {
      const eq = (A, l) => 4 * A / (4 * A / 100 + l), ver = (A, l, meta) => plano([0, 20, 0, 100], [curva(() => meta, '#2b2b2e', { w: 2, guion: '6 5' }), traza(rk((t, z) => [4 * A * (1 - z[0] / 100) - l * z[0]], [20], 20)), punto([0, 20], undefined, { r: 5 })], { igual: false, paso: [5, 20] }) + rejilla(['Gasto', 'Olvido', 'Equilibrio'], [[N(A), N(l), N(Math.round(eq(A, l) * 10) / 10)]]);
      return explorar([
        { t: 'Encuentra el gasto que sostiene ventas de 80', nota: 'El olvido está fijo en 0.1.', c: [['A', 'Gasto (miles)', 1, 20, 1, 3]], ver: v => ver(v.A, .1, 80), meta: v => v.A === 10 ? '' : v.A < 10 ? 'El equilibrio queda abajo de 80.' : 'El equilibrio rebasa 80. Gastas de más.', sol: { A: 10 }, e: '40/(0.4 + 0.1) = 80.' },
        { t: 'Llega al menos a 88 con un gasto máximo de 10', nota: 'Ahora también puedes invertir en lealtad y reducir el olvido.', c: [['A', 'Gasto (miles)', 1, 20, 1, 16], ['l', 'Olvido', .05, .5, .05, .3]], ver: v => ver(v.A, v.l, 88), meta: v => v.A > 10 ? 'El gasto rebasa el límite de 10.' : eq(v.A, v.l) >= 88 ? '' : 'El equilibrio no llega a 88. ¿Qué otro control tienes?', sol: { A: 10, l: .05 }, e: 'Con olvido de 0.05 el equilibrio es 88.9. Es lo mismo que lograrías con el doble de gasto.' },
        { t: 'Ajusta la vida media para que la curva pase por los datos', nota: 'Vistas por hora de una publicación.', c: [['h', 'Vida media (horas)', 1, 12, 1, 10]], ver: v => plano([0, 20, 0, 900], [curva(t => 800 * .5 ** (t / v.h)), ...[0, 3, 5, 8, 10, 15, 20].map((t, i) => punto([t, 800 * .5 ** (t / 5) + [0, 12, -8, 10, -7, 6, -4][i]], '#2b2b2e', { r: 5 }))], { igual: false, paso: [5, 200] }), meta: v => v.h === 5 ? '' : v.h > 5 ? 'La curva cae demasiado lento.' : 'La curva cae demasiado rápido.', sol: { h: 5 }, e: 'Cada 5 horas el interés baja a la mitad: 800, 400, 200, 100.' }]); })()],
    ['Números de campaña', 'Analista', 'Calcula seis resultados.', 'Usa ln 2 = 0.6931.', capturar([
      () => { const n = azar(2, 5); return { t: `Un video recibe 6400 vistas por hora y su vida media es de 4 horas. ¿Cuántas recibe a las ${4 * n} horas?`, c: [['Vistas por hora', 6400 / 2 ** n]], pista: `Pasaron ${n} vidas medias.`, e: `6400 dividido ${n} veces entre 2.` }; },
      { t: 'La vida media es de 5 horas. Calcula k con dos decimales', c: [['k =', .14]], pista: 'k = 0.6931/5.', e: '0.1386, cerca de 0.14 por hora.' },
      { t: 'Equilibrio de S′ = 60 - 0.75S', c: [['S =', 80]], pista: '60/0.75.', e: 'Entradas y salidas se igualan en 80.' },
      { t: 'Con r = 4, A = 20, M = 100 y λ = 0.1, escribe S′ = a - bS', c: [['a =', 80], ['b =', .9]], pista: 'a = rA. b = rA/M + λ.', e: 'S′ = 80 - 0.9S.' },
      { t: 'Con S′ = 80 - 0.9S, ¿cuál es el equilibrio? Usa dos decimales', c: [['S =', 88.89]], pista: '80/0.9.', e: 'Duplicar el gasto subió las ventas de 80 a 88.9.' },
      { t: 'Un anuncio alcanza cada día al 20% de quienes no lo han visto. Hay 5000 personas y nadie lo ha visto. ¿Con qué velocidad inicia el alcance?', c: [['Personas por día', 1000]], pista: 'A′ = 0.2(5000 - A), con A = 0.', e: 'Es la velocidad máxima. Después solo disminuye.' }])],
    ['Reto final', 'Dirección de campaña', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Al apagar la publicidad, en el modelo de Vidale y Wolfe las ventas', 'Decaen poco a poco', 'Caen a cero de inmediato', 'Suben', 'Quedan fijas', 'Queda S′ = -λS.'],
      ['La vida media es el tiempo en que una cantidad', 'Se reduce a la mitad', 'Desaparece', 'Se duplica', 'Llega al máximo', 'Es ln 2 entre k.'],
      ['¿Por qué hay rendimientos decrecientes?', 'Queda menos gente por convencer', 'El dinero pierde valor', 'El tiempo se acaba', 'Los anuncios son iguales', 'El factor 1 - S/M se acerca a cero.'],
      ['Reducir λ equivale a', 'Mejorar la lealtad', 'Gastar más', 'Aumentar el mercado', 'Cambiar el precio', 'La gente olvida más despacio.'],
      ['Las ventas casi no bajaron el primer mes sin anuncios. Eso indica que', 'El olvido puede ser lento', 'La publicidad no sirve', 'El mercado creció', 'No hay competencia', 'Hay que observar más tiempo antes de concluir.'],
      ['En A′ = k(M - A), el alcance crece más rápido', 'Al principio', 'A la mitad', 'Al final', 'Nunca', 'Cuando falta más gente por alcanzar.']])]] });
})();
