const { iniciar, cuestionario, clasificar, ordenar, respuesta } = INSUCO;
const correos = [
  ['«Ganaste un viaje gratis, entra aquí»', 1, 0, 1, 1], ['Tu tía: «Clase gratis de baile, mira el enlace»', 1, 1, 1, 0],
  ['Boletín escolar con un enlace', 0, 0, 1, 0], ['Desconocido: «Dinero gratis, contesta ya»', 1, 0, 0, 1],
  ['Tu equipo: «¿A qué hora ensayamos?»', 0, 1, 0, 0], ['Aviso de la biblioteca, remitente nuevo', 0, 0, 0, 0]];
const neurona = Object.assign((zona, api) => {
  const w = { g: .2, c: .2, e: .2, s: 0 }, n = { g: 'Peso de «gratis»', c: 'Peso de «remitente conocido»', e: 'Peso de «tiene enlace»', s: 'Sesgo' };
  let listo = false, ayuda = false;
  zona.innerHTML = `<div class="reto"><small>Meta</small><strong>Clasifica bien los seis correos</strong></div><p class="guia">Si la suma es mayor que 0, la neurona responde spam. Piensa qué dato debe aumentar la sospecha y cuál debe quitarla.</p><div class="lab"><div class="panel">${Object.keys(n).map(k => `<label class="desl">${n[k]}<span></span><input type="range" min="-1" max="1" step="0.1" value="${w[k]}" data-w="${k}"></label>`).join('')}<div class="out" role="status"></div><div class="fila"><button class="btn" disabled>Terminar nivel</button><button class="btn sec">Ver una solución</button></div></div><div class="panel"><p class="total"></p><table class="datos"></table></div></div>`;
  const ds = [...zona.querySelectorAll('[data-w]')], b = zona.querySelector('.btn'), s = zona.querySelector('.sec');
  const pinta = () => {
    let bien = 0;
    zona.querySelector('.datos').innerHTML = correos.map(([t, g, c, e, y]) => { const v = Math.round((g * w.g + c * w.c + e * w.e + w.s) * 10) / 10, r = v > 0 ? 1 : 0; if (r === y) bien++; return `<tr class="${r === y ? 'bien' : 'mal'}"><td>${t}<br><small>Es ${y ? 'spam' : 'legítimo'}</small></td><td>${v.toFixed(1)}<br>${r ? 'spam' : 'legítimo'}</td></tr>`; }).join('');
    ds.forEach(d => { d.value = w[d.dataset.w]; d.previousElementSibling.textContent = w[d.dataset.w].toFixed(1); });
    zona.querySelector('.total').textContent = `${bien} de 6 correctos`;
    if (bien === 6 && !listo) { listo = true; api.sumar(ayuda ? 10 : 30); b.disabled = false; s.hidden = true; ds.forEach(d => d.disabled = true); zona.querySelector('.out').innerHTML = respuesta(true, 'La neurona aprendió', '«Gratis» suma sospecha, «remitente conocido» la resta y el sesgo exige evidencia. En un sistema real, un algoritmo hace estos ajustes.'); }
  };
  ds.forEach(d => d.oninput = () => { if (!listo) { w[d.dataset.w] = +d.value; pinta(); } });
  s.onclick = () => { ayuda = true; Object.assign(w, { g: .6, c: -.8, e: .3, s: -.5 }); pinta(); };
  b.onclick = () => api.terminar();
  pinta();
}, { max: 30, prueba: z => { [.6, -.8, .3, -.5].forEach((v, i) => { const d = z.querySelectorAll('[data-w]')[i]; d.value = v; d.oninput(); }); z.querySelector('.btn').click(); } });
iniciar({
  id: '1.1', unidad: 'Unidad I. Fundamentos de la IA', tema: 'Conceptos básicos', titulo: 'Entrena una neurona',
  intro: 'Descubre cómo aprende una máquina: reconoce los tipos de aprendizaje, ajusta una neurona con tus manos y organiza un proyecto.',
  logro: 'Ya puedes explicar cómo un modelo obtiene reglas a partir de ejemplos.',
  niveles: [
    { nombre: 'Tres formas de aprender', insignia: 'Clasificador', resumen: 'Decide qué tipo de aprendizaje usa cada caso.', guia: 'Fíjate en lo que recibe el sistema: respuestas conocidas, solo datos o premios.', montar: clasificar(
      [{ n: 'Supervisado', d: 'Ejemplos con respuesta' }, { n: 'No supervisado', d: 'Datos sin respuesta' }, { n: 'Por refuerzo', d: 'Premios y castigos' }], [
      { t: 'Predecir ventas con el historial de dos años', g: 0, e: 'Cada día pasado incluye la respuesta: cuánto se vendió.' },
      { t: 'Agrupar clientes con hábitos parecidos', g: 1, e: 'Nadie dio los grupos. El algoritmo los busca.' },
      { t: 'Un robot aprende a caminar y pierde puntos si cae', g: 2, e: 'Aprende por las consecuencias de sus acciones.' },
      { t: 'Reconocer frutas en fotos etiquetadas', g: 0, e: 'La etiqueta es la respuesta correcta.' },
      { t: 'Detectar compras raras sin saber cuáles son fraude', g: 1, e: 'Busca casos que se alejan de lo común, sin etiquetas.' },
      { t: 'Un programa mejora en ajedrez jugando millones de partidas', g: 2, e: 'Ganar es la recompensa.' }]) },
    { nombre: 'Mueve los pesos', insignia: 'Entrenador', resumen: 'Ajusta una neurona que detecta spam.', guia: 'Mueve los controles y observa la tabla. Cada cambio afecta a los seis correos.', montar: neurona },
    { nombre: 'Del problema al modelo', insignia: 'Jefe de proyecto', resumen: 'Ordena los pasos de un proyecto.', guia: 'Elige el paso que sigue. Un error se corrige, pero no suma.', montar: ordenar([
      { t: 'Una panadería quiere pronosticar su demanda', inicio: 'Inicio: hay desperdicio de pan', fin: 'Final: el modelo ayuda y se vigila', pista: 'Primero se entiende el problema. La prueba usa datos que el modelo no vio.', pasos: [
        { n: 'Definir la decisión y el costo del error', e: 'Sin una pregunta clara no hay buen modelo.' }, { n: 'Reunir y limpiar las ventas', e: 'Los datos deben representar la realidad.' },
        { n: 'Separar entrenamiento y prueba', e: 'La prueba se guarda sin mirarla.' }, { n: 'Entrenar el modelo', e: 'Aquí se ajustan los parámetros.' },
        { n: 'Evaluar con los datos de prueba', e: 'Se compara también con una regla sencilla.' }, { n: 'Usarlo y vigilar sus fallas', e: 'Los hábitos cambian y el modelo envejece.' }] }]) },
    { nombre: 'Reto final', insignia: 'Mente analítica', resumen: 'Ocho preguntas del subtema.', guia: 'Lee con calma y elige la mejor respuesta.', montar: cuestionario([
      { q: '¿Qué ocurre en el aprendizaje automático?', o: ['El modelo obtiene patrones de los datos', 'Una persona escribe todas las reglas', 'La computadora copia respuestas de internet', 'El programa funciona sin datos'], e: 'Las reglas salen de los ejemplos en lugar de escribirse a mano.' },
      { q: '¿Cuál es la relación correcta?', o: ['El aprendizaje profundo es parte del aprendizaje automático', 'El aprendizaje automático es parte del profundo', 'La IA es parte de una red neuronal', 'Son tres nombres de lo mismo'], e: 'La IA contiene al aprendizaje automático y este al profundo.' },
      { caso: 'Un modelo acierta 98% en entrenamiento y 55% en prueba.', q: '¿Qué problema tiene?', o: ['Sobreajuste', 'Inferencia', 'Exceso de pruebas', 'Falta de conexión'], e: 'Memorizó los ejemplos y no generaliza.' },
      { caso: 'Entradas 1 y 1. Pesos 0.7 y −0.4. Sesgo −0.2.', q: '¿Cuánto vale la suma?', o: ['0.1', '0.3', '0.9', '1.3'], e: '0.7 − 0.4 − 0.2 = 0.1.' },
      { caso: 'Un filtro marca 10 correos y 8 son spam.', q: '¿Cuál es su precisión?', o: ['80%', '8%', '20%', '100%'], e: 'De lo que marcó, 8 de 10 era correcto.' },
      { caso: 'Había 40 fraudes y el sistema encontró 30.', q: '¿Cuál es la exhaustividad?', o: ['75%', '30%', '40%', '133%'], e: '30 ÷ 40 = 75%.' },
      { q: '¿Por qué puede engañar una exactitud de 95%?', o: ['Porque una clase puede ser mucho más común', 'Porque siempre es falsa', 'Porque solo mide velocidad', 'Porque incluye el sesgo de la neurona'], e: 'Si 95 de cada 100 casos son iguales, no hacer nada ya acierta 95%.' },
      { q: '¿Cuál problema NO necesita aprendizaje automático?', o: ['Calcular el IVA de una compra', 'Reconocer voces', 'Detectar correo no deseado', 'Estimar la demanda de un producto'], e: 'El IVA tiene una regla exacta y conocida.' }]) }]
});
