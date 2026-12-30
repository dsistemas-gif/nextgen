(() => {
const { actividad, clasificar, cuestionario, rejilla, plano, tramo, seguido, explorar, capturar, barras, sorteo } = DIN;
const PC = [.14, .15, .14, .15, .14, .28];
const tiros = (s, n) => { const u = sorteo(s), c = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) { let r = u(), k = 0; while (k < 5 && r > PC[k]) r -= PC[k++]; c[k]++; } return c; };
const ji = (O, E) => O.reduce((t, o, i) => t + (o - E[i]) ** 2 / E[i], 0);
const jd = (s, n) => ji(tiros(s, n), Array(6).fill(n / 6));
const primero = s => { for (let n = 30; n <= 600; n += 30) if (jd(s, n) > 11.07) return n; return 0; };
let sd = 1; while (!(primero(sd) >= 120 && primero(sd) <= 240)) sd++;
const caja = (O, E) => plano([.4, 6.6, 0, Math.max(...O, ...E) * 1.15], [barras(O.map((o, i) => [i + .65, i + 1.35, o, '#e30613'])), ...E.map((e, i) => tramo([i + .6, e], [i + 1.4, e], '#2b2b2e', { w: 3 }))], { igual: false, paso: [1, Math.max(...O) > 60 ? 20 : 10] });
const OB = [40, 42, 38, 41, 39, 100], ES = q => [...Array(5).fill(300 * (1 - q) / 5), 300 * q];
actividad({ id: '4.1.1', unidad: 'Unidad IV. Pruebas de bondad de ajuste y pruebas no paramétricas', tema: 'Análisis ji-cuadrada y prueba de bondad de ajuste', titulo: '¿Dado cargado?',
  intro: 'El seis sale mucho. ¿Suerte o trampa?',
  logro: 'Comparas lo observado con lo esperado y decides si un modelo se sostiene.',
  niveles: [
    ['El dado sospechoso', 'Detective de dados', 'Lanza el dado y busca el modelo que lo describe.', 'Barras rojas: lo observado. Líneas negras: lo esperado.', explorar([
      { t: 'Lanza el dado hasta reunir evidencia de que no es justo', nota: 'Detente en la primera cantidad con ji-cuadrada mayor que 11.070, el crítico con 5 grados de libertad.', c: [['n', 'Lanzamientos', 30, 600, 30, 30]], ver: v => caja(tiros(sd, v.n), Array(6).fill(v.n / 6)) + rejilla(['Lanzamientos', 'Esperado por cara', 'Ji-cuadrada'], [[v.n, v.n / 6, jd(sd, v.n).toFixed(2)]]), meta: v => v.n === primero(sd) ? '' : v.n < primero(sd) ? 'Todavía podría ser azar. Lanza más.' : 'Ya había evidencia antes. Regresa un poco.', sol: { n: primero(sd) }, e: 'Con pocos lanzamientos, hasta un dado cargado parece justo.' },
      { t: 'En 300 tiros, el seis salió 100 veces. Encuentra la probabilidad del seis que hace mínima a ji-cuadrada', nota: 'Las otras cinco caras se reparten el resto por igual.', c: [['q', 'Probabilidad del seis (%)', 10, 50, 1, 17]], ver: v => caja(OB, ES(v.q / 100)) + rejilla(['P(seis)', 'Ji-cuadrada'], [[v.q + '%', ji(OB, ES(v.q / 100)).toFixed(2)]]), meta: v => v.q === 33 ? '' : v.q < 33 ? 'El modelo espera menos seises de los que salieron.' : 'El modelo espera más seises de los que salieron.', sol: { q: 33 }, e: 'El mejor modelo pone al seis en 1 de cada 3 tiros: justo 100/300.' }])],
    ['Observado y esperado', 'Contador experto', 'Resuelve seis ejercicios.', 'Suma (O - E)^2/E de cada categoría.', capturar([
      { t: 'Un dado justo se lanza 90 veces. ¿Cuántas veces se espera cada cara?', c: [['E =', 15]], pista: '90/6.', e: '15 veces cada una.' },
      { t: 'De 200 dulces, el fabricante dice que 30% son azules. ¿Cuántos se esperan?', c: [['E =', 60]], pista: '200(0.30).', e: '60 dulces azules.' },
      { t: 'O = 24 y E = 20. Calcula su aporte a χ^2', c: [['Aporte', .8]], pista: '4^2/20.', e: '16/20 = 0.8.' },
      { t: 'Moneda lanzada 100 veces: 60 caras y 40 cruces. Calcula χ^2', c: [['χ^2 =', 4]], pista: 'Cada lado espera 50.', e: '100/50 + 100/50 = 4. El crítico con 1 gl es 3.841: hay evidencia de que no es justa.' },
      { t: 'Cinco días de la semana, sin estimar parámetros. ¿Cuántos grados de libertad hay?', c: [['Grados', 4]], pista: 'Categorías menos 1.', e: '5 - 1 = 4.' },
      { t: 'Observados: 30, 50, 40. Se espera lo mismo en cada uno. Calcula E y χ^2', c: [['E =', 40], ['χ^2 =', 5]], pista: 'El total es 120. Suma 100/40 + 100/40 + 0.', e: '2.5 + 2.5 = 5. El crítico con 2 gl es 5.991: no se rechaza.' }])],
    ['¿Se sostiene el modelo?', 'Perito en azar', 'Decide en seis casos y responde seis preguntas.', 'Críticos con α = 0.05: 3.841 (1 gl), 5.991 (2 gl), 7.815 (3 gl), 9.488 (4 gl) y 11.070 (5 gl).', seguido(clasificar(['El modelo se sostiene', 'El modelo se rechaza'], [
      ['χ^2 = 1.71 con 2 gl', 0, '1.71 es menor que 5.991.'], ['χ^2 = 33.4 con 4 gl', 1, 'Pasa por mucho de 9.488.'], ['χ^2 = 5.1 con 5 gl', 0, 'Es menor que 11.070.'], ['χ^2 = 8.2 con 3 gl', 1, 'Pasa de 7.815.'], ['χ^2 = 8.2 con 4 gl', 0, 'El mismo valor no alcanza con más grados.'], ['p = 0.004', 1, 'Es menor que 0.05.']]), cuestionario([
      ['La hipótesis nula de esta prueba dice que', 'Los datos siguen el modelo', 'Los datos no siguen el modelo', 'Las medias son iguales', 'El dado está cargado', 'Lo esperado sale de ese modelo.'],
      ['χ^2 = 0 significa que', 'Lo observado es idéntico a lo esperado', 'Hay un error', 'Se rechaza H_0', 'No hay datos', 'No hay ninguna diferencia.'],
      ['Si una frecuencia esperada es 3', 'Se junta con una categoría vecina', 'Se borra', 'Se duplica', 'No pasa nada', 'Se pide un esperado de 5 o más.'],
      ['En las celdas se usan', 'Conteos', 'Porcentajes', 'Promedios', 'Rangos', 'Con porcentajes el resultado cambia y es incorrecto.'],
      ['La prueba es de cola', 'Derecha', 'Izquierda', 'Doble', 'Ninguna', 'Solo un valor grande indica mal ajuste.'],
      ['No rechazar significa que el dado', 'Es compatible con uno justo', 'Es perfecto', 'Está cargado', 'Tiene seis unos', 'Puede tener una carga pequeña que no se detectó.']]))]] });
})();
