(() => {
const { actividad, cuestionario, rejilla, N, azar, elige, plano, curva, punto, explorar, capturar, rk, traza } = DIN;
actividad({ id: '4.5', unidad: 'Unidad IV. Sistemas de Ecuaciones Diferenciales', tema: 'Análisis de redes sociales', titulo: 'Red en movimiento',
  intro: 'Un rumor avanza y una red discute. Tú tienes los controles.',
  logro: 'Calculas el número reproductivo, el pico de una propagación y el consenso de una red.',
  niveles: [
    ['Control del rumor', 'Moderador', 'Cumple tres misiones.', 'En las gráficas del rumor, la curva gris es quien no lo ha visto; la roja, quien lo comparte; la negra, quien perdió el interés.', (() => {
      const s = (b, g) => rk((t, z) => [-b * z[0] * z[1], b * z[0] * z[1] - g * z[1]], [.99, .01], 40, 400);
      const ver = (b, g, m) => { const P = s(b, g), k = P.reduce((a, q) => q[2] > a[2] ? q : a), f = 1 - P.at(-1)[1]; return plano([0, 40, 0, 100], [m ? curva(() => m, '#8b8d92', { w: 2, guion: '6 5' }) : null, traza(P.map(q => [q[0], 100 * q[1]]), '#b9bbc0'), traza(P.map(q => [q[0], 100 * (1 - q[1] - q[2])]), '#2b2b2e'), traza(P.map(q => [q[0], 100 * q[2]])), punto([k[0], 100 * k[2]], undefined, { r: 5 })], { igual: false, paso: [10, 20] }) + rejilla(['R_0', 'Pico', 'Alcance a las 40 h'], [[N(Math.round(b / g * 100) / 100), N(Math.round(1000 * k[2]) / 10) + '%', N(Math.round(100 * f)) + '%']]); };
      const pico = (b, g) => Math.max(...s(b, g).map(q => q[2]));
      return explorar([
        { t: 'Baja el pico del rumor a menos de 10%', nota: 'No puedes cambiar los contactos: β = 0.9. Publica aclaraciones para subir γ.', c: [['g', 'Pérdida de interés γ', .1, 1, .1, .2]], ver: v => ver(.9, v.g, 10), meta: v => pico(.9, v.g) < .1 ? v.g > .85 ? 'Funciona, pero basta con menos esfuerzo.' : '' : 'El pico rebasa la línea de 10%.', sol: { g: .6 }, e: 'Con γ = 0.6, R_0 = 1.5 y el pico queda cerca de 7%.' },
        { t: 'Ahora evita que se vuelva viral', nota: 'Controla los dos parámetros. El rumor no debe crecer en ningún momento.', c: [['b', 'Contactos β', .1, 1, .1, .9], ['g', 'Pérdida de interés γ', .1, 1, .1, .3]], ver: v => ver(v.b, v.g), meta: v => v.b <= v.g + 1e-9 ? '' : 'R_0 es mayor que 1: el rumor crece antes de apagarse.', sol: { b: .4, g: .5 }, e: 'Si R_0 no rebasa 1, cada persona informa a lo más a otra y el rumor se apaga.' },
        { t: 'Elige la opinión de la cuenta del centro para que el consenso sea 5', nota: 'Tres cuentas en cadena. Las de los extremos opinan 9 y 0. La curva negra es la del centro.', c: [['m', 'Opinión del centro', 0, 10, 1, 1]], ver: v => { const P = rk((t, z) => [z[1] - z[0], z[0] - 2 * z[1] + z[2], z[1] - z[2]], [9, v.m, 0], 6); return plano([0, 6, 0, 10.5], [curva(() => 5, '#8b8d92', { w: 2, guion: '6 5' }), traza(P.map(q => [q[0], q[1]])), traza(P.map(q => [q[0], q[2]]), '#2b2b2e'), traza(P.map(q => [q[0], q[3]]), '#8b8d92')], { igual: false, paso: [1, 2] }) + rejilla(['Consenso'], [[N(Math.round((9 + v.m) / 3 * 100) / 100)]]); }, meta: v => v.m === 6 ? '' : 'El consenso es el promedio de las tres opiniones.', sol: { m: 6 }, e: '(9 + 6 + 0)/3 = 5. El promedio no cambia durante la conversación.' }]); })()],
    ['Mide la red', 'Analista de redes', 'Calcula seis resultados.', 'R_0 = β/γ. El pico ocurre cuando S = γ/β.', capturar([
      () => { const r = azar(2, 5), g = elige([.1, .2]); return { t: `β = ${N(r * g)} y γ = ${g}. Calcula R_0`, c: [['R_0 =', r]], pista: 'Divide β entre γ.', e: `Cada persona informa a ${r} al inicio.` }; },
      { t: 'R_0 = 5. ¿Qué fracción no ha visto el contenido en el momento del pico?', c: [['S =', .2]], pista: '1/R_0.', e: '1/5 = 0.2.' },
      { t: 'β = 0.8, γ = 0.2, S = 0.5, I = 0.3. Calcula S′ e I′', c: [['S′ =', -.12], ['I′ =', .06]], pista: 'βSI = 0.12 y γI = 0.06.', e: 'Todavía crece: S es mayor que 0.25.' },
      { t: 'R_0 = 4. Calcula la altura del pico con dos decimales', nota: 'ln 4 = 1.3863.', c: [['I =', .4]], pista: '1 - 1/4 - 1.3863/4.', e: '0.75 - 0.3466 = 0.4034.' },
      { t: 'Tres cuentas en cadena: la 2 está conectada con la 1 y la 3. Escribe la fila 2 de la laplaciana', col: 3, c: [['Columna 1', -1], ['Columna 2', 2], ['Columna 3', -1]], pista: 'En la diagonal va el grado.', e: 'La cuenta 2 tiene dos conexiones.' },
      { t: 'Cinco cuentas conectadas opinan 2, 4, 6, 8 y 10. ¿Cuál será el consenso?', c: [['Consenso', 6]], pista: 'Es el promedio.', e: '30/5 = 6.' }])],
    ['Reto final', 'Nodo central', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un contenido se vuelve viral si', 'R_0 es mayor que 1', 'R_0 es menor que 1', 'γ es mayor que β', 'S es cero', 'Cada persona informa a más de una.'],
      ['Aclarar pronto un rumor busca', 'Subir γ', 'Subir β', 'Bajar γ', 'Subir S', 'La gente deja de compartir antes.'],
      ['Una aclaración después del pico', 'Cambia poco el alcance final', 'Lo reduce a cero', 'Lo duplica', 'Reinicia el rumor', 'La mayoría ya lo escuchó.'],
      ['El grado de un nodo es', 'Su número de conexiones', 'Su opinión', 'Su antigüedad', 'Su valor propio', 'Va en la diagonal de la laplaciana.'],
      ['Si la red está partida en dos grupos sin contacto', 'Cada grupo llega a su propio acuerdo', 'Todos llegan al mismo', 'Nadie cambia', 'Gana el grupo grande', 'La laplaciana tiene dos valores propios cero.'],
      ['Agregar conexiones entre grupos distantes suele', 'Acelerar el consenso', 'Impedirlo', 'Cambiar el promedio inicial', 'Eliminar nodos', 'Crece el segundo valor propio de la laplaciana.']])]] });
})();
