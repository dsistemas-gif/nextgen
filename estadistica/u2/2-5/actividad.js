(() => {
const { actividad, cuestionario, rejilla, barra, N, plano, curva, tramo, punto, explorar, capturar, cuantil, pnorm } = DIN;
const zc = c => cuantil(x => pnorm(x), .5 + c / 200, 1, 4);
const nP = (c, m) => Math.ceil((zc(c) * 50 / m) ** 2 - 1e-9);
const miles = x => String(x).replace(/\B(?=(\d{3})+$)/g, ' ');
actividad({ id: '2.5', unidad: 'Unidad II. Estimación', tema: 'Determinación del tamaño de muestra', titulo: 'La muestra justa',
  intro: 'Pocos datos no alcanzan. Demasiados cuestan de más.',
  logro: 'Calculas el tamaño de muestra que cumple con la precisión y el presupuesto.',
  niveles: [
    ['Mesa de negociación', 'Buen trato', 'Equilibra confianza, margen y costo en tres retos.', 'Mueve los controles hasta cumplir todas las condiciones.', explorar([
      { t: 'El cliente pide 95% de confianza o más y un margen de 5 puntos o menos. Hay $10 000 y cada encuesta cuesta $25', c: [['c', 'Confianza (%)', 90, 99, 1, 99], ['m', 'Margen (puntos)', 2, 10, .5, 3]], ver: v => { const n = nP(v.c, v.m); return barra('Costo de $10 000 disponibles', n * 25, 10000, '$' + miles(n * 25), n * 25 > 10000) + rejilla(['Encuestas', 'Costo'], [[miles(n), '$' + miles(n * 25)]], () => n * 25 > 10000); }, meta: v => v.c < 95 ? 'El cliente pide al menos 95% de confianza.' : v.m > 5 ? 'El margen es mayor de lo pedido.' : nP(v.c, v.m) * 25 > 10000 ? 'Te pasaste del presupuesto.' : '', sol: { c: 95, m: 5 }, e: 'Son 385 encuestas y $9 625. Pedir 96% de confianza ya no alcanza.' },
      { t: 'Puedes medir hasta 100 entregas. Consigue el margen más pequeño con 95% de confianza', nota: 'σ = 12 minutos.', c: [['m', 'Margen en minutos', 1, 5, .1, 1.5]], ver: v => rejilla(['Margen', 'Cálculo', 'Entregas'], [[N(v.m), `(23.52/${N(v.m)})^2 = ${((23.52 / v.m) ** 2).toFixed(1)}`, Math.ceil((23.52 / v.m) ** 2)]]) + plano([-6, 6, 0, 2], [tramo([-v.m, 1], [v.m, 1], '#e30613', { w: 6 })], { igual: false, alto: 100, paso: [1, 5] }), meta: v => v.m < 2.4 ? 'Necesitas más de 100 entregas.' : v.m > 2.4 ? 'Todavía puedes pedir un margen más pequeño.' : '', sol: { m: 2.4 }, e: 'Con 2.4 minutos se necesitan 97 entregas. Con 2.3 serían 105.' },
      { t: 'Encuentra la población más grande para la que basta una muestra de 200', nota: 'La muestra sin ajustar es de 385. Se corrige con n = 385/(1 + 384/N).', c: [['N', 'Tamaño de la población', 100, 2000, 10, 1000]], ver: v => plano([0, 2000, 0, 420], [curva(x => x < 1 ? 0 : 385 / (1 + 384 / x), '#8b8d92'), punto([v.N, 385 / (1 + 384 / v.N)]), tramo([0, 200], [2000, 200], '#2b2b2e', { w: 1.5, guion: '6 5' })], { igual: false, paso: [500, 100] }) + rejilla(['Población', 'Muestra ajustada'], [[miles(v.N), Math.ceil(385 / (1 + 384 / v.N) - 1e-9)]]), meta: v => v.N === 410 ? '' : v.N > 410 ? 'La muestra necesaria pasa de 200.' : 'Con una población más grande también alcanza.', sol: { N: 410 }, e: 'Para 410 personas bastan 199. En poblaciones grandes la muestra casi no pasa de 385.' }])],
    ['¿Cuántos datos?', 'Cuenta exacta', 'Resuelve seis ejercicios.', 'Usa z = 1.96 y redondea siempre hacia arriba.', capturar([
      { t: 'σ = 10 y margen de 2. Calcula n', c: [['n =', 97]], pista: '(1.96 · 10/2)^2 = 9.8^2.', e: '96.04 se redondea a 97.' },
      { t: 'σ = 25 y margen de 5. Calcula n', c: [['n =', 97]], pista: '1.96 · 25/5 = 9.8.', e: 'El resultado es el mismo: importa la relación entre σ y el margen.' },
      { t: 'Proporción sin información previa y margen de 0.10. Calcula n', c: [['n =', 97]], pista: '(1.96 · 0.5/0.10)^2.', e: '9.8^2 = 96.04.' },
      { t: 'Proporción con p = 0.2 y margen de 0.04. Calcula n', c: [['n =', 385]], pista: '(1.96 · 0.4/0.04)^2 = 19.6^2.', e: '384.16 se redondea a 385.' },
      { t: 'Muestra sin ajustar de 385 y población de 500. Calcula la muestra ajustada', c: [['n =', 218]], pista: '385/(1 + 384/500) = 385/1.768.', e: '217.8 se redondea a 218.' },
      { t: 'Diferencia de medias: σ_1 = 3, σ_2 = 4 y margen de 1. ¿Cuántos datos por grupo?', c: [['n =', 97]], pista: '1.96^2 · (9 + 16)/1^2.', e: '3.8416(25) = 96.04.' }])],
    ['Reto final', 'Diseño de estudio', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Para reducir el margen a la tercera parte, n debe ser', '9 veces mayor', '3 veces mayor', '6 veces mayor', 'Igual', 'n depende del cuadrado del margen.'],
      ['Si el cálculo da 61.2, se usan', '62 datos', '61 datos', '60 datos', '61.2 datos', 'Con 61 no se alcanza la precisión.'],
      ['¿Cómo se obtiene σ antes del estudio?', 'Con una prueba piloto o estudios anteriores', 'Se inventa', 'Siempre vale 1', 'No hace falta', 'La piloto da una primera idea de la variación.'],
      ['Una encuesta para un país de 130 millones con margen de 5 puntos necesita', 'Cerca de 385 personas', 'Un millón', '10% del país', '13 000 personas', 'El tamaño de una población grande casi no influye.'],
      ['Usar p = 0.5 cuando no se sabe nada es', 'Lo más seguro, porque da la n mayor', 'Un error', 'Lo más barato', 'Obligatorio siempre', 'Es el caso de mayor variación.'],
      ['Si 20% no suele contestar y necesitas 400 respuestas, conviene invitar a', '500 personas', '400 personas', '420 personas', '320 personas', '400/0.8 = 500.']])]] });
})();
