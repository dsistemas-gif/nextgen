/* Dinámicas del libro Simulación. Se apoya en motor.js. */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla, barra } = M;

  /* Atajos para escribir actividades. grupos: 'Nombre|descripción'. fichas: [texto, grupo, explicación] */
  const clasificar = (grupos, fichas) => M.clasificar(grupos.map(g => { const [n, d = ''] = g.split('|'); return { n, d }; }), fichas.map(([t, g, e]) => ({ t, g, e })));
  /* preguntas: [pregunta, correcta, otra, otra, otra, explicación] */
  const cuestionario = lista => M.cuestionario(lista.map(p => ({ q: p[0], o: p.slice(1, -1), e: p.at(-1) })));
  /* series: [título, inicio, fin, pista, [[paso, explicación], ...]] */
  const ordenar = series => M.ordenar(series.map(([t, inicio, fin, pista, pasos]) => ({ t, inicio, fin, pista, pasos: pasos.map(([n, e]) => ({ n, e })) })));
  const { calcular, encontrar } = M;
  /* Escenas para encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! \S)(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const lineas = l => l.map(v => zonaH(v.replace(/^([a-z]:)?( {2,})/, (x, a = '', b) => a + '\u00a0'.repeat(b.length)), 'span', 'ln-c')).join('');
  const rejilla = (cols, filas) => `<div class="hoja-xl"><table style="min-width:0"><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => `<td class="n">${esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* ---------- Cálculo ---------- */
  /* Generador reproducible: azar(semilla) devuelve una función con números entre 0 y 1 */
  const azar = s => { let a = (s * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  /* Runge-Kutta de cuarto orden. f(t, y) devuelve derivadas. Entrega [[t, ...y], ...] */
  const rk4 = (f, y, T, n = 400, t0 = 0) => {
    const dt = T / n, sal = [[t0, ...y]]; let t = t0; const mas = (a, k, h) => a.map((v, i) => v + h * k[i]);
    for (let i = 0; i < n; i++) { const a = f(t, y), b = f(t + dt / 2, mas(y, a, dt / 2)), c = f(t + dt / 2, mas(y, b, dt / 2)), d = f(t + dt, mas(y, c, dt)); y = y.map((v, j) => v + dt / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); t += dt; sal.push([t, ...y]); }
    return sal;
  };
  const media = l => { const n = l.length, m = l.reduce((a, b) => a + b, 0) / n, s = Math.sqrt(l.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, n - 1)); return { n, m, s, ee: s / Math.sqrt(n) }; };
  /* Un día en la ventanilla: llegadas y servicios exponenciales. Tasas por hora, tiempos en minutos. */
  const cola = ({ llegan = 12, atiende = 15, cajas = 1, minutos = 600, semilla = 1 } = {}) => {
    const r = azar(semilla), e = tasa => -Math.log(1 - r()) * 60 / tasa, libre = Array(cajas).fill(0), esperas = [], fila = [[0, 0]], ev = []; let t = 0, uso = 0;
    while ((t += e(llegan)) < minutos) { const k = libre.indexOf(Math.min(...libre)), i = Math.max(t, libre[k]), s = e(atiende); libre[k] = i + s; if (i <= minutos) { esperas.push(i - t); uso += Math.min(minutos, i + s) - i; } ev.push([t, 1], [i, -1]); }
    let n = 0; for (const [x, d] of ev.sort((a, b) => a[0] - b[0] || b[1] - a[1])) { if (x > minutos) break; fila.push([x, n], [x, n += d]); } fila.push([minutos, n]);
    return { esperas, fila, espera: esperas.length ? media(esperas).m : 0, uso: uso / minutos / cajas };
  };

  /* ---------- Gráfica ---------- */
  const TONO = ['#e30613', '#2b2b2e', '#1f4e9e', '#77797f'], datos = new Map(); let folio = 0;
  const num = (v, d) => { const a = Math.abs(v); return v.toLocaleString('es-MX', { maximumFractionDigits: d ?? (a >= 100 ? 0 : a >= 10 ? 1 : 2), useGrouping: a >= 10000 }).replace(/^-/, '−'); };
  const pasos = (a, b, n) => { const g = (b - a) / n, p = 10 ** Math.floor(Math.log10(g)), q = [1, 2, 2.5, 5, 10].find(x => x * p >= g - 1e-12) * p, r = []; for (let v = Math.ceil(a / q - 1e-9) * q; v <= b + q * 1e-6; v += q) r.push(Math.abs(v) < q * 1e-9 ? 0 : v); return r; };
  /* graf({t, xl, x:[a,b], y:[c,d], s:[{n, p:[[x,y]...], c?, d?}], pt:[[x,y,texto,color]], h:[[y,texto]], v:[[x,texto]], banda:[y1,y2], alto?}) */
  const graf = o => {
    const W = 640, H = o.alto || 330, L = 72, R = 16, U = 16, D = 48, [a, b] = o.x, [c, d] = o.y;
    const X = v => L + (v - a) / (b - a) * (W - L - R), Y = v => U + (d - Math.max(c - (d - c) * .02, Math.min(d + (d - c) * .02, v))) / (d - c) * (H - U - D), S = (o.s || []).map((q, i) => ({ ...q, c: q.c || TONO[i] }));
    let s = o.banda ? `<rect x="${L}" y="${Y(o.banda[1])}" width="${W - L - R}" height="${Math.max(2, Y(o.banda[0]) - Y(o.banda[1]))}" fill="#e8f4ec"/>` : '';
    for (const v of pasos(c, d, 4)) s += `<path d="M${L} ${Y(v)}H${W - R}" stroke="#d9dadd" stroke-width="1"/><text x="${L - 8}" y="${Y(v) + 5}" text-anchor="end">${num(v)}</text>`;
    for (const v of pasos(a, b, 5)) s += `<path d="M${X(v)} ${H - D}v5" stroke="#5f6166"/><text x="${X(v)}" y="${H - D + 22}" text-anchor="middle">${num(v)}</text>`;
    s += `<path d="M${L} ${H - D}H${W - R}" stroke="#5f6166"/>`;
    if (o.ejes) s += `<path d="M${X(0)} ${U}V${H - D}M${L} ${Y(0)}H${W - R}" stroke="#2b2b2e" stroke-width="1.5"/>`;
    for (const [v, n] of o.h || []) s += `<path d="M${L} ${Y(v)}H${W - R}" stroke="#5f6166" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${W - R - 4}" y="${Y(v) - 6}" text-anchor="end">${esc(n)}</text>`;
    for (const [v, n] of o.v || []) s += `<path d="M${X(v)} ${U}V${H - D}" stroke="#5f6166" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${X(v) + 6}" y="${U + 14}">${esc(n)}</text>`;
    for (const q of S) { if (q.puntos) s += q.p.map(([u, v]) => `<circle cx="${X(u).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${q.r || 4}" fill="${q.c}" stroke="#fff"/>`).join(''); else if (q.p.length) s += `<path d="M${q.p.map(([u, v]) => X(u).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L')}" fill="none" stroke="${q.c}" stroke-width="2.5" stroke-linejoin="round" ${q.d ? 'stroke-dasharray="8 6"' : ''}/>`; }
    for (const [u, v, n, k] of o.pt || []) { const izq = X(u) > W * .7; s += `<circle cx="${X(u)}" cy="${Y(v)}" r="7" fill="${k || TONO[0]}" stroke="#fff" stroke-width="2"/>${n ? `<text x="${X(u) + (izq ? -12 : 12)}" y="${Y(v) - 9}" text-anchor="${izq ? 'end' : 'start'}" class="fuerte">${esc(n)}</text>` : ''}`; }
    s += `<text x="${W - R}" y="${H - 4}" text-anchor="end">${esc(o.xl || '')}</text><g class="lupa"></g>`;
    const id = 'g' + (++folio); datos.set(id, { X, Y, a, b, L, R, W, H, U, D, S: S.filter(q => q.n), xl: o.xl }); if (datos.size > 60) datos.delete(datos.keys().next().value);
    return `<figure class="graf" id="${id}"><figcaption>${esc(o.t || '')}</figcaption>${S.filter(q => q.n).length > 1 ? `<p class="claves">${S.filter(q => q.n).map(q => `<span><i style="border-top:3px ${q.d ? 'dashed' : 'solid'} ${q.c}"></i>${esc(q.n)}</span>`).join('')}</p>` : ''}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.t || 'Gráfica')}">${s}</svg><p class="lectura" aria-hidden="true"></p></figure>`;
  };
  /* Al pasar el cursor o el dedo se leen los valores */
  document.addEventListener('pointermove', e => {
    const svg = e.target.closest?.('.graf svg'), fig = svg?.parentElement, g = fig && datos.get(fig.id); if (!g || !g.S.length) return;
    const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * g.W, x = Math.max(g.a, Math.min(g.b, g.a + (px - g.L) / (g.W - g.L - g.R) * (g.b - g.a)));
    const c = g.S.map(q => [q, q.p.reduce((m, p) => Math.abs(p[0] - x) < Math.abs(m[0] - x) ? p : m, q.p[0])]).filter(k => k[1]);
    svg.querySelector('.lupa').innerHTML = `<path d="M${g.X(x)} ${g.U}V${g.H - g.D}" stroke="#77797f"/>` + c.map(([q, p]) => `<circle cx="${g.X(p[0])}" cy="${g.Y(p[1])}" r="5" fill="${q.c}" stroke="#fff" stroke-width="2"/>`).join('');
    fig.querySelector('.lectura').textContent = `${g.xl || 'x'}: ${num(c[0][1][0])}. ` + c.map(([q, p]) => `${q.n}: ${num(p[1])}`).join('. ');
  });

  /* ---------- Laboratorio con controles ----------
     retos: {t, guia, c:[[id, nombre, min, max, paso, inicio, unidad] o [id, nombre, [[clave, texto]...], inicio]], ver(v) -> {html, filas:[[dato, valor, bien?, mensaje]]}, sol, pista, e}
     Las filas con true o false son metas. */
  const labo = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i], v = {}; let fallos = 0, ayuda = false, listo = false; api.parcial(i / retos.length);
      for (const c of C.c) v[c[0]] = Array.isArray(c[2]) ? c[3] : c[5];
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div>${C.guia ? `<p class="guia">${esc(C.guia)}</p>` : ''}<div class="lab"><div class="vista-lab"></div><div><div class="panel">${C.c.map(c => Array.isArray(c[2]) ? `<div class="grupo"><h3>${esc(c[1])}</h3><div class="ops chicas">${c[2].map(([k, n]) => `<button class="op" data-c="${c[0]}" data-k="${esc(k)}">${esc(n)}</button>`).join('')}</div></div>` : `<label class="desl"><span>${esc(c[1])}: <output data-o="${c[0]}"></output></span><input type="range" data-c="${c[0]}" min="${c[2]}" max="${c[3]}" step="${c[4]}"></label>`).join('')}<div class="metas" aria-live="polite"></div><div class="fila"><button class="btn probar">Comprobar</button><button class="btn sec pista">Pista</button><button class="btn sec sol" hidden>Ver una solución</button></div></div><div class="pie" style="margin-top:14px" aria-live="polite"></div></div></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s); let r;
      const pinta = () => {
        for (const c of C.c) { if (Array.isArray(c[2])) zona.querySelectorAll(`.op[data-c="${c[0]}"]`).forEach(b => { const s = b.dataset.k === String(v[c[0]]); b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); }); else { $(`input[data-c="${c[0]}"]`).value = v[c[0]]; $(`[data-o="${c[0]}"]`).textContent = num(v[c[0]], Math.max(0, (String(c[4]).split('.')[1] || '').length)) + (c[6] ? ' ' + c[6] : ''); } }
        r = C.ver(v); $('.vista-lab').innerHTML = r.html; $('.metas').innerHTML = tabla(r.filas.map(f => [esc(f[0]), esc(f[1]), f[2]]));
      };
      let turno; const luego = () => { cancelAnimationFrame(turno); turno = requestAnimationFrame(pinta); };
      zona.querySelectorAll('input[data-c]').forEach(n => n.oninput = () => { v[n.dataset.c] = +n.value; luego(); });
      zona.querySelectorAll('.op[data-c]').forEach(b => b.onclick = () => { v[b.dataset.c] = b.dataset.k; pinta(); });
      const fin = (ok, titulo, p) => {
        listo = true; if (p) api.sumar(p);
        $('.pie').innerHTML = respuesta(ok, titulo, C.e) + `<button class="btn sig">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
        $('.probar').hidden = $('.pista').hidden = $('.sol').hidden = true;
        const b = $('.sig'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
      };
      $('.probar').onclick = () => { pinta(); const mal = r.filas.find(f => f[2] === false); if (!mal) return fin(true, 'Lo lograste', fallos || ayuda ? Math.ceil(valor * .7) : valor); fallos++; $('.pie').innerHTML = respuesta(false, 'Todavía no', mal[3] || 'Falta: ' + mal[0].toLowerCase() + '.'); if (fallos > 1) $('.sol').hidden = false; $('.pie').scrollIntoView({ block: 'nearest' }); };
      $('.pista').onclick = () => { ayuda = true; $('.sol').hidden = false; $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); $('.pie').scrollIntoView({ block: 'nearest' }); };
      $('.sol').onclick = () => { Object.assign(v, C.sol); pinta(); fin(true, 'Una solución posible', 0); };
      pinta();
    };
    uno();
  }, { tipo: 'labo', datos: retos, max: retos.length * valor });

  /* ---------- Decisiones por turnos ----------
     retos: {t, guia, ini() -> estado, ops(estado) -> [[clave, texto]...], paso(estado, clave) -> aviso?, ver(estado) -> html, fin(estado) -> null | true | mensaje, sol:[claves] o función(estado) -> clave, pista, e} */
  const turnos = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let S = C.ini(), fallos = 0, ayuda = false, listo = false, aviso = ''; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><div class="lab"><div class="vista-lab"></div><div><div class="panel"><p class="aviso nota" aria-live="polite"></p><div class="ops chicas mandos-t"></div><div class="fila"><button class="btn sec otra">Volver a empezar</button><button class="btn sec pista">Pista</button><button class="btn sec sol" hidden>Ver una solución</button></div></div><div class="pie" style="margin-top:14px" aria-live="polite"></div></div></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s);
      const pinta = () => {
        const f = C.fin(S); $('.vista-lab').innerHTML = C.ver(S); $('.aviso').textContent = aviso || 'Elige tu siguiente decisión.';
        $('.mandos-t').innerHTML = f === null ? C.ops(S).map(([k, n]) => `<button class="op" data-k="${esc(k)}"><b>${esc(n)}</b></button>`).join('') : '';
        zona.querySelectorAll('.mandos-t .op').forEach((b, k) => b.onclick = () => { aviso = C.paso(S, b.dataset.k) || ''; pinta(); zona.querySelectorAll('.mandos-t .op')[k]?.focus({ preventScroll: true }); });
        if (f === null || listo) return;
        if (f === true) {
          listo = true; const p = ayuda === 'sol' ? 0 : ayuda || fallos ? Math.ceil(valor * .7) : valor; if (p) api.sumar(p);
          $('.pie').innerHTML = respuesta(true, ayuda === 'sol' ? 'Una solución posible' : 'Lo lograste', C.e) + `<button class="btn sig">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          $('.otra').hidden = $('.pista').hidden = $('.sol').hidden = true; const b = $('.sig'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else { fallos++; $('.pie').innerHTML = respuesta(false, 'Todavía no', f + ' Vuelve a empezar y prueba otra estrategia.'); $('.sol').hidden = false; }
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.otra').onclick = () => { S = C.ini(); aviso = ''; $('.pie').innerHTML = ''; pinta(); };
      $('.pista').onclick = () => { ayuda ||= true; $('.sol').hidden = false; $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); $('.pie').scrollIntoView({ block: 'nearest' }); };
      $('.sol').onclick = () => { ayuda = 'sol'; S = C.ini(); let k = 0; while (C.fin(S) === null && k < 500) C.paso(S, typeof C.sol === 'function' ? C.sol(S) : C.sol[k]), k++; aviso = ''; pinta(); };
      pinta();
    };
    uno();
  }, { tipo: 'turnos', datos: retos, max: retos.length * valor });

  /* Diagramas de bloques: bloque(x, y, texto), en SVG de 640 de ancho */
  const placa = (h, s) => `<svg class="placa-b" viewBox="0 0 640 ${h}" role="img" aria-label="Diagrama de bloques"><defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2b2b2e"/></marker></defs>${s}</svg>`;
  const flecha = (d, t, x, y) => `<path d="${d}" fill="none" stroke="#2b2b2e" stroke-width="2.5" marker-end="url(#pf)"/>${t ? `<text x="${x}" y="${y}">${esc(t)}</text>` : ''}`;
  const bloque = (x, y, t, w = 100) => `<rect x="${x - w / 2}" y="${y - 28}" width="${w}" height="56" rx="8" fill="#f4f4f5" stroke="#5f6166" stroke-width="2"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="fuerte">${esc(t)}</text>`;
  const punto = (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="#2b2b2e" stroke-width="2.5"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="fuerte">Σ</text>`;

  /* El tanque de Río Claro: 2·dh/dt = q - k·√h. q puede ser número o función del tiempo. */
  const tanque = ({ q = 1, k = .5, h0 = 4, T = 60, n = 400 } = {}) => rk4((t, [h]) => [((typeof q === 'function' ? q(t) : q) - k * Math.sqrt(Math.max(h, 0))) / 2], [h0], T, n);
  /* Lazo completo de Río Claro: PID, válvula con límites de 0 a 2, tanque no lineal y sensor.
     sp consigna, ses sesgo del sensor, ru ruido, aw antisaturación, k1 y tp: demanda nueva y su minuto, lin: sin límites ni curva */
  const lazo = ({ kp = 1, ti = 0, td = 0, sp = 4, T = 60, dt = .02, aw = true, ses = 0, ru = 0, N = 10, k1 = .5, tp = 1e9, lin = false } = {}) => {
    let h = 4, v = 1, m = 4, I = 0, mf = 4 + ses, u = 1, ua = 1, z = 0, mueve = 0; const r = azar(3), p = [];
    for (let i = 0; i * dt <= T; i++) {
      const t = i * dt; if (i % 10 === 0) z = ru * (r() + r() + r() - 1.5);
      const y = m + ses + z, e = sp - y; let d = 0; if (td) { d = (y - mf) / (td / N); mf += dt * d; }
      const o = 1 + kp * e + I - kp * td * d; u = lin ? o : Math.min(2, Math.max(0, o)); if (ti && (!aw || o === u)) I += dt * kp / ti * e;
      mueve += Math.abs(u - ua); ua = u; if (i % 10 === 0) p.push([t, h, u, y]);
      v += dt * (u - v) / 2; h += dt * (v - (lin ? 1 + .125 * (h - 4) : (t >= tp ? k1 : .5) * Math.sqrt(Math.max(0, h)))) / 2; m += dt * (h - m);
    }
    const hs = p.map(q => q[1]), max = Math.max(...hs), min = Math.min(...hs), fin = hs.at(-1), amp = (a, b) => { const q = p.filter(x => x[0] >= a && x[0] <= b).map(x => x[1]); return Math.max(...q) - Math.min(...q); };
    return { p, max, min, fin, amp, mueve, nivel: p.map(q => [q[0], q[1]]), orden: p.map(q => [q[0], q[2]]), sobre: sp === 4 ? 0 : Math.max(0, (max - sp) / (sp - 4) * 100), entra: p.filter(q => Math.abs(q[1] - sp) > .05).at(-1)?.[0] ?? 0 };
  };
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });

  window.SIM = { actividad, tanque, lazo, clasificar, cuestionario, ordenar, encontrar, calcular, labo, turnos, graf, rk4, azar, cola, media, rejilla, barra, esc, lineas, num, placa, flecha, bloque, punto };
})();
