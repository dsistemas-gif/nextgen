(() => {
const { actividad, cuestionario, simular, rejilla, plano, curva, punto, seguido, explorar, capturar } = DIN;
const X8 = [2, 3, 4, 5, 6, 7, 8, 9], R8 = [.336, 1.954, -3.426, 1.193, -.189, -1.57, 2.05, -.348];
const mod = (b, k) => { const P = X8.map((x, i) => [x, 50 + b * (x - 5.5) + k * R8[i]]), e = k * k * R8.reduce((t, r) => t + r * r, 0), r = b * b * 42, s = Math.sqrt(e / 6); return { P, e, r, R2: r / (r + e), t: b / (s / Math.sqrt(42)) }; };
const ver511 = (b, k) => { const m = mod(b, k); return plano([0, 11, 20, 80], [curva(x => 50, '#8b8d92', { w: 1.5, guion: '6 5' }), curva(x => 50 + b * (x - 5.5)), ...m.P.map(q => punto(q, '#2b2b2e', { r: 5 }))], { igual: false, paso: [1, 10] }) + rejilla(['Explicada', 'Sin explicar', 'R^2', 't'], [[m.r.toFixed(0), m.e.toFixed(0), m.R2.toFixed(3), m.t.toFixed(2)]]); };
let ruido = 1; while (mod(4, ruido + .5).R2 >= .8) ruido += .5;
let pend = .1; while (mod(pend, 4).t <= 2.447) pend = Math.round((pend + .1) * 10) / 10;
const RES = { nube: [[1, .6], [2, -.8], [3, .2], [4, 1], [5, -.5], [6, -.9], [7, .7], [8, .1], [9, -.6], [10, .5]], arco: [[1, 1.4], [2, .5], [3, -.2], [4, -.8], [5, -1], [6, -1], [7, -.7], [8, -.1], [9, .6], [10, 1.4]], embudo: [[1, .1], [2, -.2], [3, .3], [4, -.4], [5, .6], [6, -.8], [7, 1], [8, -1.2], [9, 1.5], [10, -1.7]], solo: [[1, .1], [2, -.3], [3, .2], [4, -.1], [5, .2], [6, -.2], [7, 1.9], [8, -.3], [9, .1], [10, -.2]] };
const DX = [['nube', 'Todo bien', 'La nube no tiene forma'], ['arco', 'Falta una curva', 'Los residuos forman un arco'], ['embudo', 'La variación crece', 'Los residuos se abren'], ['solo', 'Hay un dato extraño', 'Un punto está muy lejos']], QH = [['nube', 'Usar el modelo', ''], ['arco', 'Probar un modelo curvo', ''], ['embudo', 'Transformar y', ''], ['solo', 'Revisar ese registro', '']];
const diag = (t, k, e) => ({ t, nota: 'Gráfica de residuos contra el valor estimado.', html: plano([0, 11, -2.2, 2.2], RES[k].map(q => punto(q, '#e30613', { r: 5 })), { igual: false, alto: 220, paso: [11, 1], num: false }), g: [['d', 'Diagnóstico', DX], ['q', '¿Qué haces?', QH]], ver: s => ({ filas: [['Diagnóstico', DX.find(x => x[0] === s.d)[1], s.d === k, 'Mira la forma general de los puntos.'], ['Acción', QH.find(x => x[0] === s.q)[1], s.q === k, 'Esa acción no corrige este problema.']] }), sol: { d: k, q: k }, e });
actividad({ id: '5.1.1', unidad: 'Unidad V. Regresión lineal simple y múltiple', tema: 'Prueba de hipótesis y calidad del ajuste en regresión lineal simple', titulo: '¿Relación o ruido?',
  intro: 'Siempre se puede trazar una recta. No siempre significa algo.',
  logro: 'Calculas R^2 y t, y revisas los residuos.',
  niveles: [
    ['Señal y ruido', 'Señal captada', 'Mueve el ruido y la pendiente en dos retos.', 'Línea roja: la recta ajustada. Línea punteada: el promedio.', explorar([
      { t: 'Encuentra la mayor cantidad de ruido con la que R^2 todavía es de 0.8 o más', c: [['k', 'Ruido', 1, 12, .5, 1]], ver: v => ver511(4, v.k), meta: v => v.k === ruido ? '' : v.k < ruido ? 'R^2 todavía es alta. Agrega ruido.' : 'R^2 ya bajó de 0.8.', sol: { k: ruido }, e: 'La recta es la misma. Lo que cambió es qué tan cerca están los puntos.' },
      { t: 'El ruido es constante. Encuentra la pendiente más pequeña que resulta significativa', nota: 'Con 6 grados de libertad y α = 0.05, el crítico es 2.447.', c: [['b', 'Pendiente', 0, 6, .1, .5]], ver: v => ver511(v.b, 4), meta: v => v.b === pend ? '' : v.b < pend ? 't todavía no pasa de 2.447.' : 'Es significativa, pero una pendiente menor también.', sol: { b: pend }, e: 'Una pendiente débil se confunde con el ruido.' }])],
    ['Cuentas claras', 'Calidad medida', 'Resuelve seis ejercicios.', 'SCT = SCR + SCE y R^2 = SCR/SCT.', capturar([
      { t: 'SCT = 500 y SCE = 100. Calcula SCR y R^2', c: [['SCR =', 400], ['R^2 =', .8]], pista: 'Resta y después divide.', e: '400/500 = 0.8: la recta explica 80%.' },
      { t: 'SCE = 72 y n = 10. Calcula s', c: [['s =', 3]], pista: '√(72/8).', e: '√9 = 3.' },
      { t: 's = 3 y S_{xx} = 36. Calcula el error estándar de la pendiente', c: [['Error', .5]], pista: '3/√36.', e: '3/6 = 0.5.' },
      { t: 'b_1 = 2 y error estándar de 0.5. Calcula t', c: [['t =', 4]], pista: 'Divide.', e: '2/0.5 = 4, mayor que 2.306 con 8 grados de libertad.' },
      { t: 'r = 0.9. Calcula R^2', c: [['R^2 =', .81]], pista: 'Eleva al cuadrado.', e: 'La recta explica 81% de la variación.' },
      { t: 'b_1 = 2, error de 0.5 y t crítica de 2.306. Escribe el intervalo de la pendiente', c: [['Inferior', .847], ['Superior', 3.153]], pista: 'El margen es 2.306(0.5) = 1.153.', e: 'No contiene al cero: la pendiente es significativa.' }])],
    ['Diagnóstico de residuos', 'Médico de modelos', 'Diagnostica cuatro modelos y responde seis preguntas.', 'Un buen modelo deja residuos sin forma.', seguido(simular([
      diag('Paciente 1: ventas según la temperatura', 'arco', 'El arco indica una relación curva que la recta no sigue.'), diag('Paciente 2: consumo de luz según los metros cuadrados', 'nube', 'Es una nube sin forma: la recta es adecuada.'), diag('Paciente 3: gasto según el ingreso', 'embudo', 'Los hogares con más ingreso varían más. Un logaritmo suele ayudar.'), diag('Paciente 4: tiempo de entrega según la distancia', 'solo', 'Un punto se separa de todos. Quizá sea un error o un caso especial.')]), cuestionario([
      ['La hipótesis nula de la pendiente es', 'β_1 = 0', 'β_1 = 1', 'b_1 = 0', 'R^2 = 1', 'Dice que x no ayuda a predecir.'],
      ['R^2 = 0.6 significa que', 'La recta explica 60% de la variación', 'Acierta 60% de las veces', 'r = 0.6', 'p = 0.6', 'No es un porcentaje de aciertos.'],
      ['Los grados de libertad en regresión simple son', 'n - 2', 'n - 1', 'n', '2', 'Se estiman dos parámetros.'],
      ['Con R^2 alta', 'Todavía hay que ver los residuos', 'El modelo es perfecto', 'Hay causa y efecto', 'No hay errores', 'Una curva también puede dar una R^2 alta con una recta.'],
      ['Con R^2 = 0.1 y p = 0.001', 'Hay relación, pero predice poco', 'No hay relación', 'Predice muy bien', 'Hay un error', 'Con muchos datos se detectan relaciones débiles.'],
      ['El residuo es', 'Valor real menos estimado', 'Estimado menos promedio', 'La pendiente', 'El error de captura', 'Es lo que la recta no explica.']]))]] });
})();
