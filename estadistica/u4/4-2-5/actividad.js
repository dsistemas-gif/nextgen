(() => {
const { actividad, clasificar, cuestionario, rejilla, plano, curva, punto, seguido, explorar, capturar, cuantil, pnorm } = DIN;
const Z10 = Array.from({ length: 10 }, (_, i) => cuantil(z => pnorm(z), (i + 1 - .375) / 10.25, -4, 4));
const ESP = [.6, .8, 1.1, 1.2, 1.5, 1.9, 2.1, 3.2, 5.7, 9.4], ARE = [7, 14, 21, 27, 33, 39, 47, 55, 67, 88];
const tr = (X, l) => X.map(x => l === 0 ? Math.log(x) : (x ** l - 1) / l);
const corr = Y => { const m = Y.reduce((a, b) => a + b) / 10; let a = 0, b = 0, c = 0; Y.forEach((y, i) => { a += (y - m) * Z10[i]; b += (y - m) ** 2; c += Z10[i] ** 2; }); return a / Math.sqrt(b * c); };
const qq = Y => { const m = Y.reduce((a, b) => a + b) / 10, s = Math.sqrt(Y.reduce((t, y) => t + (y - m) ** 2, 0) / 9), W = Y.map(y => (y - m) / s); return plano([-2.2, 2.2, -2.2, 3.2], [curva(x => x, '#8b8d92', { w: 2 }), ...W.map((w, i) => punto([Z10[i], w], '#e30613', { r: 5 }))], { igual: false, paso: 1 }); };
const nomL = l => ({ 1: 'Datos originales', '0.5': 'Raíz cuadrada', 0: 'Logaritmo', '-1': 'Inverso' }[l] || 'Potencia ' + l);
const reto425 = (X, t, bueno, e) => ({ t, c: [['l', 'Potencia', -1, 1, .25, 1]], ver: v => qq(tr(X, v.l)) + rejilla(['Transformación', 'R'], [[nomL(v.l), corr(tr(X, v.l)).toFixed(3)]]), meta: v => v.l === bueno ? '' : 'Todavía hay una potencia con una R mayor. Mira si los puntos se curvan.', sol: { l: bueno }, e });
const PL = Array.from({ length: 9 }, (_, i) => -1 + i * .25), mejor = X => PL.reduce((a, l) => corr(tr(X, l)) > corr(tr(X, a)) ? l : a, 1);
actividad({ id: '4.2.5', unidad: 'Unidad IV. Pruebas de bondad de ajuste y pruebas no paramétricas', tema: 'Pruebas de Ryan-Joiner y de Shapiro-Wilk, con software estadístico', titulo: 'Examen de normalidad',
  intro: 'Muchos métodos piden datos normales. Aquí se les hace el examen.',
  logro: 'Lees gráficas de probabilidad y salidas de software, y decides qué hacer.',
  niveles: [
    ['Endereza los puntos', 'Línea recta', 'Transforma dos conjuntos de datos y clasifica seis gráficas.', 'Si los puntos siguen la recta, los datos parecen normales. R mide el parecido.', seguido(explorar([
      reto425(ESP, 'Tiempos de espera: encuentra la transformación con la R más alta', mejor(ESP), 'R original: 0.863. Al transformar, los datos extremos se acercan y los puntos se enderezan.'),
      reto425(ARE, 'Superficies de terrenos: encuentra la transformación con la R más alta', mejor(ARE), 'La asimetría es menor, así que basta una transformación más suave.')]), clasificar(['Parece normal', 'No parece normal'], [
      ['Los puntos siguen la recta con pequeños saltos', 0, 'Nunca es perfecto, y está bien.'], ['Los puntos forman un arco', 1, 'Un arco indica asimetría.'], ['Nueve puntos en la recta y uno muy lejos', 1, 'Hay un valor extremo que se debe revisar.'], ['R = 0.995 con 10 datos', 0, 'Pasa del crítico de 0.918.'], ['Los puntos forman una S marcada', 1, 'Las colas son distintas a las de una normal.'], ['R = 0.863 con 10 datos', 1, 'Es menor que 0.918.']]))],
    ['Lee la salida', 'Traductor de software', 'Lee cuatro salidas y clasifica seis resultados.', 'H_0 dice que los datos vienen de una normal.', seguido(capturar([
      { t: 'Escribe W y el valor p', html: '<div class="hoja" style="margin-bottom:16px"><pre>&gt;&gt;&gt; stats.shapiro(diam)\nstatistic=0.980\npvalue=0.963</pre></div>', c: [['W =', .98], ['p =', .963]], pista: 'statistic es W.', e: 'p es grande: no hay evidencia contra la normalidad.' },
      { t: 'Minitab muestra este resultado. ¿Cuánto vale R?', html: '<div class="hoja" style="margin-bottom:16px"><pre>Prueba de normalidad\nMedia      2.75\nDesv.Est.  2.79\nN          10\nRJ         0.863\nValor p    &lt;0.010</pre></div>', c: [['R =', .863]], pista: 'RJ son las iniciales de Ryan-Joiner.', e: 'Con p menor que 0.010 se rechaza la normalidad.' },
      { t: 'El crítico de R para 10 datos es 0.918. ¿Por cuánto pasa una R de 0.968?', c: [['Diferencia', .05]], pista: '0.968 - 0.918.', e: 'Está arriba del crítico: no se rechaza la normalidad.' },
      { t: 'La salida dice pvalue=4.0E-03. Escríbelo como decimal', c: [['p =', .004]], pista: 'Recorre el punto tres lugares a la izquierda.', e: '0.004 es menor que 0.05.' }]), clasificar(['No se rechaza la normalidad', 'Se rechaza la normalidad'], [
      ['Shapiro: W = 0.755, p = 0.004', 1, 'p es menor que 0.05.'], ['Shapiro: W = 0.971, p = 0.52', 0, 'p es grande.'], ['Ryan-Joiner: R menor que el crítico', 1, 'Aquí se rechaza cuando el valor es pequeño.'], ['Anderson-Darling: p = 0.31', 0, 'No hay evidencia en contra.'], ['Lilliefors: p = 0.02', 1, 'p es menor que 0.05.'], ['Ryan-Joiner: R = 0.98, crítico 0.94', 0, 'R es mayor que el crítico.']]))],
    ['¿Y ahora qué?', 'Médico de datos', 'Elige qué hacer en seis casos y responde seis preguntas.', 'Rechazar la normalidad no es el final del estudio.', seguido(clasificar(['Usar la prueba t', 'Transformar o usar no paramétrica', 'Revisar los datos'], [
      ['25 datos, p = 0.45 y gráfica recta', 0, 'No hay motivo para evitarla.'], ['10 esperas con arco muy claro, p = 0.004', 1, 'Son pocas y muy asimétricas.'], ['Aparece una estatura de 17.5 metros', 2, 'Es un error de captura.'], ['5 000 datos, p = 0.03, puntos casi en la recta', 0, 'La desviación existe, pero no tiene importancia práctica.'], ['Una balanza registró tres pesos negativos', 2, 'Un peso negativo es imposible.'], ['12 calificaciones ordinales de un servicio', 1, 'La escala no permite usar medias.']]), cuestionario([
      ['En Shapiro-Wilk, H_0 dice que los datos', 'Vienen de una normal', 'No son normales', 'Son iguales', 'Son grandes', 'Por eso un valor p pequeño es mala noticia.'],
      ['W cercana a 1 indica', 'Parecido con la normal', 'Asimetría fuerte', 'Un error', 'Que p = 1', 'W va de 0 a 1.'],
      ['Con muestras enormes, estas pruebas', 'Rechazan por detalles sin importancia', 'Nunca rechazan', 'No se pueden calcular', 'Dan W = 0', 'Conviene mirar también la gráfica.'],
      ['Con muestras muy pequeñas', 'Casi nunca rechazan', 'Siempre rechazan', 'Son perfectas', 'Dan p = 0', 'Tienen poca potencia.'],
      ['Una transformación útil para datos con cola larga a la derecha es', 'El logaritmo', 'Elevar al cuadrado', 'Sumar 10', 'Ordenarlos', 'Acerca los valores extremos.'],
      ['Borrar un valor extremo', 'Requiere una razón y debe informarse', 'Siempre es correcto', 'Está prohibido', 'No cambia nada', 'Primero se averigua si es un error.']]))]] });
})();
