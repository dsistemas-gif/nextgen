const { iniciar, cuestionario, ordenar, simulador, barra, respuesta, subir } = INSUCO;
const $ = (s, r) => r.querySelector(s);
const resolver = n => { const r = [], f = i => { if (i === n) return true; for (let c = 0; c < n; c++) if (r.every((x, k) => x !== c && Math.abs(x - c) !== i - k)) { r.push(c); if (f(i + 1)) return true; r.pop(); } return false; }; f(0); return r; };
/* Tablero propio: una reina por fila, se coloca y se deshace como en el algoritmo */
const reinas = (tams, valor) => Object.assign((zona, api) => {
  let i = 0;
  const uno = () => {
    if (i >= tams.length) return api.terminar();
    const n = tams[i]; let r = [], desh = 0, rech = 0, listo = false; api.parcial(i / tams.length);
    zona.innerHTML = `<div class="reto"><small>Tablero ${i + 1} de ${tams.length}</small><strong>Coloca ${n} reinas sin que se ataquen</strong></div><p class="pide" aria-live="polite"></p><div class="lab tz"><div class="lienzo"></div><div><div class="vista-sim"></div><div class="out" role="status"></div><div class="fila"><button class="btn deshacer">Deshacer la última</button><button class="btn sec sol" hidden>Ver una solución</button></div></div></div>`;
    subir(zona);
    const ataca = (f, c) => r.findIndex((x, k) => x === c || Math.abs(x - c) === f - k);
    const pintar = mala => {
      const f = r.length, libres = f < n ? Array.from({ length: n }, (_, c) => c).filter(c => ataca(f, c) < 0).length : 0;
      $('.pide', zona).innerHTML = listo ? '<b>Tablero resuelto</b>' : `<b>Fila ${f + 1}</b> Elige una columna que ninguna reina ataque.`;
      $('.lienzo', zona).innerHTML = `<div class="tablero" style="grid-template-columns:repeat(${n},1fr)">${Array.from({ length: n * n }, (_, k) => { const y = k / n | 0, x = k % n, t = !listo && y === f ? 'button' : 'span'; return `<${t} ${t === 'button' ? `data-c="${x}" aria-label="Fila ${y + 1}, columna ${x + 1}"` : ''} class="${(x + y) % 2 ? 'o' : ''} ${mala === y ? 'mala' : ''}">${r[y] === x ? '♛' : ''}</${t}>`; }).join('')}</div>`;
      $('.vista-sim', zona).innerHTML = barra('Reinas colocadas', f, n, `${f} de ${n}`) + barra('Casillas posibles en esta fila', listo ? 0 : libres, n, listo ? 'Terminado' : String(libres), !listo && !libres) + INSUCO.tabla([['Podas', rech], ['Vueltas atrás', desh]]);
      zona.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const c = +b.dataset.c, a = ataca(r.length, c); if (a >= 0) { rech++; $('.out', zona).innerHTML = respuesta(false, 'Poda', `La reina de la fila ${a + 1} ataca esa casilla. Se descarta sin explorar lo que sigue.`); pintar(a); return; } r.push(c); $('.out', zona).innerHTML = ''; if (r.length === n) fin(valor, 'Cada reina quedó en una columna y una diagonal distintas.'); pintar(); if (listo) $('.deshacer', zona).focus({ preventScroll: true }); });
      if (!listo) { $('.deshacer', zona).disabled = !r.length; if (!libres) $('.out', zona).innerHTML = respuesta(false, 'Callejón sin salida', 'Ninguna columna sirve en esta fila. Deshaz la última reina y prueba otra posición.'); }
      if (desh > 3 && !listo) $('.sol', zona).hidden = false;
    };
    const fin = (p, e) => { listo = true; if (p) api.sumar(p); $('.out', zona).innerHTML = respuesta(true, 'Solución completa', e); $('.sol', zona).hidden = true; const b = $('.deshacer', zona); b.disabled = false; b.textContent = i + 1 < tams.length ? 'Siguiente tablero' : 'Terminar nivel'; b.onclick = () => { i++; uno(); }; };
    $('.deshacer', zona).onclick = () => { r.pop(); desh++; $('.out', zona).innerHTML = ''; pintar(); };
    $('.sol', zona).onclick = () => { r = resolver(n); fin(0, 'Esta es la primera solución que encuentra el algoritmo.'); pintar(); };
    pintar();
  };
  uno();
}, { max: tams.length * valor, prueba: z => { for (const n of tams) { for (const c of resolver(n)) $(`[data-c="${c}"]`, z).click(); $('.deshacer', z).click(); } } });
const pago = (t, nota, meta, f) => { const sols = []; for (let m = 1; m < 2 ** f.length; m++) { let s = 0; f.forEach((x, i) => { if (m >> i & 1) s += x; }); if (s === meta) sols.push(f.map((_, i) => String(i)).filter(i => m >> i & 1)); } if (sols.length !== 1) throw Error(`${t}: ${sols.length} soluciones`);
  return { t, nota, sol: { f: sols[0] }, e: `${sols[0].map(i => '$' + f[i]).join(' + ')} = $${meta}. Es la única combinación entre ${2 ** f.length}.`, grupos: [{ id: 'f', n: 'Facturas pendientes', multi: 1, fila: 1, ops: f.map((x, i) => ({ k: String(i), n: '$' + x })) }], evaluar({ f: s }) { const v = s.reduce((a, k) => a + f[k], 0); return { ok: v === meta, msg: v > meta ? `Te pasaste por $${v - meta}. Aquí el algoritmo poda: agregar más facturas solo aumenta la suma.` : `Faltan $${meta - v}.`, vista: barra('Suma', v, meta, `$${v} de $${meta}`, v > meta) }; } }; };
iniciar({
  id: '2.4', unidad: 'Unidad II. Técnicas de diseño', tema: 'Algoritmos de backtracking', titulo: 'Vuelta atrás',
  intro: 'Avanzar, equivocarse y regresar también es un método. La clave está en notar pronto que el camino no sirve.',
  logro: 'Ya sabes explorar con orden, podar a tiempo y deshacer sin dejar rastro.',
  niveles: [
    { nombre: 'Reinas en paz', insignia: 'Estratega del tablero', resumen: 'Coloca reinas fila por fila.', guia: 'Una reina ataca en su fila, su columna y sus diagonales. Si te atoras, deshaz.', montar: reinas([4, 5, 6], 15) },
    { nombre: 'Pagos exactos', insignia: 'Conciliador', resumen: 'Descubre qué facturas cubre cada depósito.', guia: 'Un cliente depositó sin decir qué pagó. Encuentra las facturas que suman justo esa cantidad.', montar: simulador([
      pago('Depósito de $640', 'Prueba primero con las facturas grandes: las podas llegan antes.', 640, [310, 240, 170, 120, 90, 50]),
      pago('Depósito de $865', 'Una terminación en 5 da una pista.', 865, [420, 365, 290, 210, 185, 130, 75]),
      ], { valor: 15 }) },
    { nombre: 'El esquema', insignia: 'Arquitecto recursivo', resumen: 'Ordena los pasos del algoritmo general.', guia: 'El esquema es el mismo para casi todos los problemas de backtracking.', montar: ordenar([
      { t: 'Función explorar(solución)', inicio: 'Empieza la función', fin: 'Regresa a la llamada anterior', pista: 'Primero se revisa si ya terminaste. Después, por cada opción: revisar, elegir, explorar y deshacer.', pasos: [{ n: 'Si la solución está completa, guardarla y regresar', e: 'Es el caso base.' }, { n: 'Tomar la siguiente opción disponible', e: 'Un ciclo recorre las opciones del nivel.' }, { n: 'Si la opción viola una restricción, saltarla', e: 'Es la poda. Evita explorar toda la rama.' }, { n: 'Agregar la opción a la solución', e: 'Elegir.' }, { n: 'Llamar a explorar con la solución ampliada', e: 'Explorar.' }, { n: 'Quitar la opción de la solución', e: 'Deshacer. Deja todo como estaba para probar la siguiente.' }] }]) },
    { nombre: 'Reto final', insignia: 'Explorador incansable', resumen: 'Ocho preguntas del tema.', guia: 'Lee con calma y elige la mejor respuesta.', montar: cuestionario([
      { q: '¿Qué recorre un algoritmo de backtracking?', o: ['Un árbol de decisiones en profundidad', 'Una lista ordenada por valor', 'Una tabla llenada de izquierda a derecha', 'Una red por niveles'], e: 'Baja por una rama y regresa cuando no hay salida.' },
      { q: '¿Qué ocurre si olvidas deshacer una elección?', o: ['Las ramas siguientes heredan datos ajenos', 'El programa termina más rápido', 'Solo aumenta un poco el uso del procesador', 'Se poda una rama de más'], e: 'Los resultados salen mezclados. Es el error más común de la técnica.' },
      { q: '¿Qué hace una poda?', o: ['Descarta una rama que no puede tener solución', 'Elimina datos de la entrada', 'Borra la solución encontrada', 'Reduce el número de restricciones del problema'], e: 'Ahorra más cuanto más cerca de la raíz ocurre.' },
      { q: 'Acomodar 8 tareas distintas en orden, sin podas, produce:', o: ['40,320 secuencias', '256 secuencias', '64 secuencias', '8 secuencias'], e: '8! = 40,320.' },
      { q: '¿Cuál es el peor caso típico de backtracking?', o: ['Exponencial o factorial', 'Lineal', 'Logarítmico', 'Θ(n log n) o menos'], e: 'La poda ayuda mucho en la práctica, pero no siempre cambia el peor caso.' },
      { q: '¿Qué añade ramificación y poda al backtracking?', o: ['Una cota para descartar lo que no superará al mejor', 'Una tabla que guarda todos los subproblemas resueltos', 'Una elección al azar', 'Un orden alfabético'], e: 'Sirve para optimizar, no solo para encontrar soluciones válidas.' },
      { q: 'En un sudoku, ¿qué casilla conviene llenar primero?', o: ['La que tiene menos opciones', 'La de la esquina superior', 'La que tiene más opciones', 'Una al azar'], e: 'Fallar pronto corta ramas enormes.' },
      { q: '¿Cuánta memoria usa la recursión con profundidad n?', o: ['Θ(n), más la solución parcial', 'Θ(2ⁿ), por cada rama', 'Θ(1), siempre', 'Θ(n!), por todos los órdenes'], e: 'Solo guarda el camino actual, no todo el árbol.' }]) }]
});
