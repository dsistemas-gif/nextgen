(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, tramo, punto, explorar, capturar } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Ecuaciones Diferenciales de Primer Orden', tema: 'Difusión de información', titulo: 'Se hace viral',
  intro: 'Innovadores que se lanzan e imitadores que los siguen. Tú gradúas la mezcla.',
  logro: 'Calculas el pico de una difusión y distingues sus dos motores.',
  niveles: [
    ['Gradúa la mezcla', 'Mezclador', 'Cumple tres retos.', 'La curva muestra adopciones nuevas por semana, en porcentaje del mercado. p mide la influencia externa y q la imitación.', (() => {
      const F = (p, q, t) => (1 - Math.exp(-(p + q) * t)) / (1 + q / p * Math.exp(-(p + q) * t)), f = (p, q) => t => { const x = F(p, q, t); return 100 * (p + q * x) * (1 - x); }, T = (p, q) => q > p ? Math.log(q / p) / (p + q) : 0;
      const ver = (p, q, extra = []) => plano([0, 20, 0, 26], [...extra, curva(f(p, q)), punto([T(p, q), f(p, q)(T(p, q))], '#2b2b2e')], { igual: false, paso: 5 }) + rejilla(['Pico (semana)', 'Altura (%)'], [[N(Math.round(T(p, q) * 10) / 10), N(Math.round(f(p, q)(T(p, q)) * 10) / 10)]]);
      return explorar([
        { t: 'Adelanta el pico a antes de la semana 6', nota: 'La imitación está fija en q = 0.4. Usa la menor publicidad posible.', c: [['p', 'Influencia externa p', .01, .1, .01, .01]], ver: v => ver(v.p, .4, [tramo([6, 0], [6, 26], '#8b8d92', { w: 2, guion: '6 5' })]), meta: v => T(v.p, .4) >= 6 ? 'El pico todavía llega en la semana 6 o después.' : v.p > .041 ? 'Lo lograste, pero gastas de más. Busca un valor menor.' : '', sol: { p: .04 }, e: 'Con p = 0.04, el pico llega en ln(10)/0.44 = 5.2 semanas.' },
        { t: 'Logra que en el pico adopte al menos 15% del mercado por semana', nota: 'La influencia externa está fija en p = 0.02.', c: [['q', 'Imitación q', .1, .9, .1, .3]], ver: v => ver(.02, v.q, [curva(() => 15, '#8b8d92', { w: 2, guion: '6 5' })]), meta: v => (.02 + v.q) ** 2 / (4 * v.q) >= .15 ? '' : 'El pico queda abajo de la línea. La imitación decide su altura.', sol: { q: .6 }, e: 'La altura del pico es (p + q)^2/(4q). Con q = 0.6 vale 16%.' },
        { t: 'Consigue un producto sin subida: que baje desde el primer día', c: [['p', 'Influencia externa p', .02, .2, .02, .02], ['q', 'Imitación q', .05, .5, .05, .4]], ver: v => ver(v.p, v.q), meta: v => v.q <= v.p + 1e-9 ? '' : 'Todavía hay subida. ¿Qué motor debe dominar?', sol: { p: .2, q: .1 }, e: 'Si q no supera a p, no hay efecto de imitación suficiente para crecer.' }]); })()],
    ['Calcula la ola', 'Cronometrista', 'Calcula seis resultados.', 'Redondea a dos decimales cuando se indique.', capturar([
      { t: 'p = 0.02 y q = 0.4. Calcula t* con dos decimales', nota: 'ln 20 = 2.9957.', c: [['t* =', 7.13]], pista: 'ln(q/p)/(p + q).', e: '2.9957/0.42 = 7.13.' },
      { t: 'p = 0.04 y q = 0.4. ¿Qué fracción adoptó al llegar el pico?', c: [['F =', .45]], pista: '1/2 - p/(2q).', e: '0.5 - 0.05 = 0.45.' },
      () => { const n = azar(5, 12) * 100; return { t: `Un rumor empezó con 10 de ${n} personas. Calcula A en I = N/(1 + Ae^{-qt})`, c: [['A =', n / 10 - 1]], pista: '(N - 10)/10.', e: `${n - 10}/10.` }; },
      { t: 'En I′ = 0.5I(1 - I/800), ¿con cuántas personas se propaga más rápido?', c: [['I =', 400]], pista: 'Es logístico.', e: 'La mitad de 800.' },
      { t: 'Un aviso externo cumple I′ = 0.1(500 - I). ¿Cuántas personas por hora se enteran cuando I = 0 y cuando I = 300?', c: [['I = 0', 50], ['I = 300', 20]], pista: 'Sustituye en la ecuación.', e: 'La velocidad solo baja.' },
      { t: 'p = 0.05, q = 0.2 y F = 0.5. ¿Qué parte de F′ viene de innovadores y qué parte de imitadores? Usa tres decimales', c: [['Innovadores', .025], ['Imitadores', .05]], pista: 'p(1 - F) y qF(1 - F).', e: '0.05 · 0.5 = 0.025 y 0.2 · 0.5 · 0.5 = 0.05.' }])],
    ['Reto final', 'Creador de tendencias', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En el modelo de Bass, p mide', 'La influencia externa', 'La imitación', 'El precio', 'El tamaño del mercado', 'Por ejemplo, la publicidad.'],
      ['El pico de Bass llega', 'Antes de la mitad del mercado', 'Justo al final', 'Siempre el primer día', 'Cuando adoptan todos', 'F(t*) = 1/2 - p/(2q).'],
      ['Un rumor sin medios de comunicación sigue el modelo', 'Por contacto', 'Externo', 'Constante', 'Lineal', 'Depende de quienes ya lo saben.'],
      ['Si aumentas p, el pico', 'Se adelanta', 'Se atrasa', 'Desaparece siempre', 'No cambia', 'Arrancan más innovadores.'],
      ['Un lanzamiento tiene 5% de adopción en la semana 3. ¿Es un fracaso?', 'Depende del pronóstico para esa semana', 'Sí, siempre', 'No, siempre', 'Solo si hay competencia', 'La curva en S empieza lento.'],
      ['El modelo de Bass no considera', 'Cambios de precio y competidores', 'La imitación', 'La publicidad', 'El tiempo', 'Son límites que hay que declarar.']])]] });
})();
