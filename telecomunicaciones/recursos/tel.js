/* Dinámicas del libro Teoría de las Telecomunicaciones. Se apoya en motor.js. */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla, barra } = M;
  const css = document.createElement('style');
  css.textContent = `.mando{display:block;margin:0 0 14px;font-weight:600}.mando span{display:flex;justify-content:space-between;gap:12px}.mando output{color:var(--rojo2);white-space:nowrap}
.mando input{width:100%;height:32px;margin:2px 0 0;accent-color:var(--rojo);cursor:pointer}.vista-lab{min-width:0}.vista-lab [data-b]{cursor:pointer}.vista-lab [data-b]:focus-visible{outline:3px solid var(--tinta)}
.vista-lab p{margin:0 0 10px}.vista-lab .datos{margin-bottom:8px}.vista-lab .datos td{padding:6px;font-size:16px}.bits{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.bits button{min-width:44px;min-height:44px;padding:4px 10px;border:2px solid var(--linea);border-radius:8px;background:#fff;font-weight:700;cursor:pointer}.bits button[aria-pressed=true]{background:var(--rojo);border-color:var(--rojo);color:#fff}
.teclas{display:grid;grid-template-columns:repeat(3,64px);gap:8px;margin-bottom:12px}.teclas button{height:52px;border:2px solid var(--linea);border-radius:8px;background:#fff;font-size:20px;font-weight:700;cursor:pointer}.teclas button:active{background:var(--rosa)}`;
  document.head.append(css);

  /* Atajos. grupos: 'Nombre|descripción'. fichas: [texto, grupo, explicación] */
  const clasificar = (grupos, fichas) => M.clasificar(grupos.map(g => { const [n, d = ''] = g.split('|'); return { n, d }; }), fichas.map(([t, g, e]) => ({ t, g, e })));
  /* preguntas: [pregunta, correcta, otra, otra, otra, explicación] */
  const cuestionario = lista => M.cuestionario(lista.map(p => ({ q: p[0], o: p.slice(1, -1), e: p.at(-1) })));
  /* series: [título, inicio, fin, pista, [[paso, explicación], ...]] */
  const ordenar = series => M.ordenar(series.map(([t, inicio, fin, pista, pasos]) => ({ t, inicio, fin, pista, pasos: pasos.map(([n, e]) => ({ n, e })) })));
  /* cuentas: [título, vista html, pregunta, respuesta, pista, explicación, tolerancia?] */
  const calcular = lista => M.calcular(lista.map(([t, vista, pide, r, pista, e, tol = 0.01]) => ({ t, vista: `<p>${vista}</p>`, pide, r, pista, e, tol })));
  /* casos: {t, nota, g:[[id, título, [[clave, nombre, detalle]], multi]], ver(sel) -> {filas:[[dato, valor, bien, mensaje]], html}, e, sol} */
  const simular = casos => M.simulador(casos.map(c => ({
    t: c.t, nota: c.nota, e: c.e, sol: c.sol,
    grupos: c.g.map(([id, n, ops, multi]) => ({ id, n, multi: !!multi, opcional: multi === 'opcional', ops: ops.map(([k, nombre, d]) => ({ k, n: nombre, d })) })),
    evaluar(sel) {
      const listo = c.g.every(([id, , , m]) => m ? m === 'opcional' || sel[id].length : sel[id] !== null);
      if (!listo) return { vista: (c.previo || '') + '<p class="nota">Elige una opción de cada grupo y aquí verás el resultado.</p>', ok: false, msg: 'Falta elegir.' };
      const r = c.ver(sel), mal = r.filas.find(f => f[2] === false);
      return { vista: (c.previo || '') + (r.html || '') + tabla(r.filas.map(f => f.slice(0, 3))), ok: !mal, msg: mal ? mal[3] || 'Revisa: ' + mal[0].toLowerCase() + '.' : '' };
    }
  })));

  /* Dibujo. Las curvas reciben f(u) con u entre 0 y 1 y devuelven alturas entre -1 y 1 */
  const R = '#e30613', K = '#2b2b2e', G = '#5f6166', L = '#d9dadd', P = '#f4f4f5';
  const svg = (w, h, c) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-bottom:12px" font-family="inherit" role="img" aria-label="Diagrama de la actividad">${c}</svg>`;
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 15}" text-anchor="${o.a || 'middle'}" fill="${o.f || K}" font-weight="${o.b || 400}">${esc(s)}</text>`;
  const lin = (d, c = K, w = 2, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${x}/>`;
  const cir = (x, y, r, f = R, s = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="2.5"/>`;
  const rec = (x, y, w, h, f = P, s = 'none') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="4" fill="${f}" stroke="${s}" stroke-width="2"/>`;
  const cur = (f, x, y, w, h, c = R, g = 3, x2 = '', n = 300) => { let d = ''; for (let i = 0; i <= n; i++) { const u = i / n; d += (i ? 'L' : 'M') + (x + u * w).toFixed(1) + ' ' + (y - f(u) * h).toFixed(1); } return lin(d, c, g, x2); };
  const PUNT = 'stroke-dasharray="6 5"';
  /* Números pseudoaleatorios repetibles, uniformes y con distribución normal */
  const azar = s => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r());
  const num = (x, d = 1) => (+x.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }).replace(/,/g, '\u00a0').replace('-', '−');

  /* Sonido: tocar(f(t), segundos) reproduce una función del tiempo */
  let audio;
  const tocar = (f, seg = 1, fs = 22050) => {
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
      const n = Math.round(seg * fs), b = audio.createBuffer(1, n, fs), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = .3 * f(i / fs) * Math.min(1, i / 200, (n - i) / 200);
      const s = audio.createBufferSource(); s.buffer = b; s.connect(audio.destination); s.start();
    } catch { }
  };

  /* Dinámica: laboratorio. Mandos deslizantes o bits y una vista que responde al instante.
     retos: {t, guia, c:[[id, etiqueta, mín, máx, paso, inicial, unidad]], b:{id: 0|1}, bits:[[id, etiqueta]], ver(v) -> html, meta(v) -> true | mensaje, sol, pista, e, son?(v) -> {f, seg}}
     Un elemento de la vista con data-b="id" cambia ese bit al pulsarlo. */
  const laboratorio = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i], c = C.c || [], v = { ...C.b }; let intentos = 0, listo = false, ayuda = false; api.parcial(i / retos.length);
      c.forEach(m => { v[m[0]] = m[5]; });
      zona.innerHTML = `<div class="reto"><small>Laboratorio ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><div class="lab"><div class="panel vista-lab"></div><div><div class="mandos-lab">${c.map(([id, n, a, b, p]) => `<label class="mando"><span>${esc(n)}<output></output></span><input type="range" data-c="${id}" min="${a}" max="${b}" step="${p}"></label>`).join('')}${C.bits ? `<div class="bits">${C.bits.map(([id, n]) => `<button type="button" data-b="${id}">${esc(n)}</button>`).join('')}</div>` : ''}</div>${C.son ? '<p><button type="button" class="btn sec son">Escuchar</button></p>' : ''}<div class="out" role="status"></div><div class="fila"><button class="btn probar">Comprobar</button><button class="btn sec pista">Pista</button><button class="btn sec sol" hidden>Ver una solución</button></div></div></div>`;
      subir(zona); const $ = s => zona.querySelector(s), out = $('.out');
      const pinta = () => {
        $('.vista-lab').innerHTML = C.ver(v);
        c.forEach(([id, , , , , , u, fmt]) => { const e = $(`[data-c="${id}"]`); e.value = v[id]; const t = (fmt ? fmt(v[id]) : num(v[id], 3)) + (u ? ' ' + u : ''); e.parentNode.querySelector('output').textContent = t; e.setAttribute('aria-valuetext', t); });
        zona.querySelectorAll('[data-b]').forEach(e => { e.setAttribute('aria-pressed', !!v[e.dataset.b]); e.setAttribute('tabindex', 0); if (e.tagName !== 'BUTTON') { e.setAttribute('role', 'button'); e.setAttribute('aria-label', e.dataset.n || e.dataset.b); } });
      };
      const cambia = el => { if (listo) return; const id = el.dataset.b; v[id] = v[id] ? 0 : 1; out.innerHTML = ''; pinta(); zona.querySelector(`.vista-lab [data-b="${id}"],.bits [data-b="${id}"]`)?.focus({ preventScroll: true }); };
      zona.querySelector('.lab').onclick = e => { const b = e.target.closest('[data-b]'); if (b) cambia(b); };
      zona.querySelector('.lab').onkeydown = e => { const b = e.target.closest('[data-b]'); if (b && b.tagName !== 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); cambia(b); } };
      zona.querySelectorAll('[data-c]').forEach(e => e.oninput = () => { if (listo) return pinta(); v[e.dataset.c] = +e.value; out.innerHTML = ''; pinta(); });
      if (C.son) $('.son').onclick = () => { const s = C.son(v); tocar(s.f, s.seg); };
      const acabar = p => { listo = true; if (p) api.sumar(p); $('.pista').hidden = $('.sol').hidden = true; zona.querySelectorAll('[data-c]').forEach(e => { e.disabled = true; }); const b = $('.probar'); b.textContent = i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'; b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
      $('.probar').onclick = () => {
        const r = C.meta(v); intentos++;
        out.innerHTML = respuesta(r === true, r === true ? 'Lo lograste' : 'Todavía no', r === true ? C.e : r);
        if (r === true) acabar(intentos === 1 && !ayuda ? valor : Math.ceil(valor * .6)); else if (intentos > 1) $('.sol').hidden = false;
      };
      $('.pista').onclick = () => { ayuda = true; out.innerHTML = respuesta(true, 'Pista', C.pista); $('.sol').hidden = false; };
      $('.sol').onclick = () => { Object.assign(v, C.sol); pinta(); out.innerHTML = respuesta(true, 'Una solución posible', C.e); acabar(0); };
      pinta();
    };
    uno();
  }, { tipo: 'laboratorio', datos: retos, max: retos.length * valor });

  /* Dinámica: construir un árbol de Huffman uniendo siempre los dos nodos de menor peso.
     retos: {t, guia, s:[[símbolo, peso]], e} */
  const arbol = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let nodos = C.s.map(([n, p], k) => ({ n, p, k })), sel = null, k = 99, fallas = 0, msg = ''; api.parcial(i / retos.length);
      const total = C.s.reduce((a, s) => a + s[1], 0);
      const pinta = () => {
        const fin = nodos.length === 1, hojas = []; let prof = 0;
        const baja = (n, c) => { prof = Math.max(prof, c.length); if (n.h) { baja(n.h[0], c + '0'); baja(n.h[1], c + '1'); n.x = (n.h[0].x + n.h[1].x) / 2; } else { n.x = 34 + hojas.length * (440 / Math.max(1, C.s.length - 1)) * .93; hojas.push([n, c]); } n.d = c.length; };
        nodos.forEach(n => baja(n, ''));
        let l = '', o = ''; const Y = n => 34 + n.d * 58;
        const dib = n => { if (n.h) n.h.forEach((m, j) => { l += lin(`M${n.x} ${Y(n)}L${m.x} ${Y(m)}`, K, 2.5) + txt((n.x + m.x) / 2 + (j ? 13 : -13), (Y(n) + Y(m)) / 2 + 3, j, { b: 800, f: R }); dib(m); }); o += cir(n.x, Y(n), 22, n.h ? P : R, n.h ? K : R) + txt(n.x, Y(n) + 5, n.h ? n.p : n.n, { b: 800, f: n.h ? K : '#fff' }); };
        nodos.forEach(dib);
        const bits = hojas.reduce((a, [n, c]) => a + n.p * c.length, 0);
        zona.innerHTML = `<div class="reto"><small>Árbol ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><div class="lab"><div class="panel">${svg(480, 60 + prof * 58 + 10, l + o)}${fin ? tabla(hojas.map(([n, c]) => [`${n.n}, aparece ${n.p}`, `<b>${c}</b>`]).concat([['Total con Huffman', bits + ' bits'], ['Con código fijo', total * Math.ceil(Math.log2(C.s.length)) + ' bits']])) : ''}</div><div>${fin ? '' : `<p class="campo">Nodos disponibles. Elige dos.</p><div class="bits">${[...nodos].map(n => `<button type="button" data-n="${n.k}" aria-pressed="${sel === n}">${esc(n.n)}: ${n.p}</button>`).join('')}</div>`}<div class="out" role="status">${msg}</div>${fin ? `<button class="btn">${i + 1 < retos.length ? 'Siguiente árbol' : 'Terminar nivel'}</button>` : ''}</div></div>`;
        zona.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
          const n = nodos.find(x => x.k == b.dataset.n); msg = '';
          if (sel === n) sel = null; else if (!sel) sel = n; else {
            const [a, z] = nodos.map(x => x.p).sort((x, y) => x - y), par = [sel, n].sort((x, y) => x.p - y.p);
            if (par[0].p === a && par[1].p === z) { nodos = nodos.filter(x => !par.includes(x)).concat({ n: par[0].n + par[1].n, p: par[0].p + par[1].p, h: par, k: ++k }); msg = nodos.length === 1 ? respuesta(true, 'Árbol completo', C.e) : respuesta(true, 'Bien unidos', `El nuevo nodo pesa ${par[0].p + par[1].p} y vuelve a la lista.`); }
            else { fallas++; msg = respuesta(false, 'Esos no', `Une siempre los dos de menor peso. Ahora los menores pesan ${a} y ${z}.`); }
            sel = null; if (nodos.length === 1) api.sumar(Math.max(Math.ceil(valor / 3), valor - fallas * 3));
          }
          pinta();
        });
        const b = zona.querySelector('.btn'); if (b) { b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); }
      };
      pinta(); subir(zona);
    };
    uno();
  }, { tipo: 'arbol', datos: retos, max: retos.length * valor });

  /* Teclado de tonos: cada tecla suma una frecuencia de renglón y una de columna */
  const FILAS = [697, 770, 852, 941], COLS = [1209, 1336, 1477], TECLAS = '123456789*0#';
  const tonos = t => { const k = TECLAS.indexOf(t); return [FILAS[k / 3 | 0], COLS[k % 3]]; };
  const espectroTecla = t => { const [a, b] = tonos(t); return svg(460, 170, lin('M20 130H440', K) + [a, b].map(f => { const x = 20 + (f - 600) * .44; return rec(x - 6, 40, 12, 90, R) + txt(x, 30, f + ' Hz', { b: 700 }); }).join('') + [600, 900, 1200, 1500].map(f => txt(20 + (f - 600) * .44, 152, f, { f: G, a: f === 600 ? 'start' : 'middle' })).join('')); };
  document.addEventListener('click', e => { const b = e.target.closest('[data-tono]'); if (b) { const f = b.dataset.tono.split(',').map(Number); tocar(t => f.reduce((a, x) => a + Math.sin(2 * Math.PI * x * t), 0) / f.length, .5); } });
  const teclado = `<div class="teclas">${[...TECLAS].map(t => `<button type="button" data-tono="${tonos(t)}" aria-label="Escuchar la tecla ${t}">${t}</button>`).join('')}</div>`;
  const tablaTonos = `<div class="hoja-xl"><table style="min-width:0"><tr><th>Hz</th>${COLS.map(c => `<th>${c}</th>`).join('')}</tr>${FILAS.map((f, r) => `<tr><th>${f}</th>${COLS.map((c, j) => `<td>${TECLAS[r * 3 + j]}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* Escenas para la dinámica encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! \S)(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v, 'span', 'ln-c')).join('');
  /* escenas: [título, html, {id:[nombre, explicación]}, mensaje] */
  const encontrar = l => M.encontrar(l.map(([t, html, f, bien]) => ({ t, html, fallas: Object.fromEntries(Object.entries(f).map(([k, [n, e]]) => [k, { n, e }])), bien })));

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.TEL = { actividad, clasificar, cuestionario, ordenar, calcular, simular, laboratorio, arbol, encontrar, ficha, lineas, tabla, barra, svg, txt, lin, cir, rec, cur, PUNT, azar, gauss, num, tocar, tonos, espectroTecla, teclado, tablaTonos, esc, R, K, G, L, P };
})();
