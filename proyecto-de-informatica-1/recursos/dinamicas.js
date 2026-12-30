/* Dinámicas para las actividades de los libros. Se apoya en motor.js y, para simular la placa, en arduino.js. */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;

  /* Atajos para escribir actividades. grupos: 'Nombre|descripción'. fichas: [texto, grupo, explicación] */
  const clasificar = (grupos, fichas) => M.clasificar(grupos.map(g => { const [n, d = ''] = g.split('|'); return { n, d }; }), fichas.map(([t, g, e]) => ({ t, g, e })));
  /* preguntas: [pregunta, correcta, otra, otra, otra, explicación] */
  const cuestionario = lista => M.cuestionario(lista.map(p => ({ q: Array.isArray(p[0]) ? p[0][0] : p[0], caso: Array.isArray(p[0]) ? p[0][1] : '', o: p.slice(1, -1), e: p.at(-1) })));
  /* series: [título, inicio, fin, pista, [[paso, explicación], ...]] */
  const ordenar = series => M.ordenar(series.map(([t, inicio, fin, pista, pasos]) => ({ t, inicio, fin, pista, pasos: pasos.map(([n, e]) => ({ n, e })) })));
  /* casos: {t, nota, g:[[id, título, [[clave, nombre, detalle]], multi]], ver(sel) -> {filas:[[dato, valor, bien, mensaje]], html}, e, sol} */
  const simular = casos => M.simulador(casos.map(c => ({
    t: c.t, nota: c.nota, e: c.e, sol: c.sol,
    grupos: c.g.map(([id, n, ops, multi]) => ({ id, n, multi: !!multi, opcional: multi === 'opcional', ops: ops.map(([k, nombre, d]) => ({ k, n: nombre, d })) })),
    evaluar(sel) {
      const listo = c.g.every(([id, , , m]) => m ? m === 'opcional' || sel[id].length : sel[id] !== null);
      if (!listo) return { vista: '<p class="nota">Elige una opción de cada grupo y aquí verás el resultado.</p>', ok: false, msg: 'Falta elegir.' };
      const r = c.ver(sel), mal = r.filas.find(f => f[2] === false);
      return { vista: (r.html || '') + tabla(r.filas.map(f => f.slice(0, 3))), ok: !mal, msg: mal ? mal[3] || 'Revisa: ' + mal[0].toLowerCase() + '.' : '' };
    }
  })));
  /* Tabla de datos para las vistas. marca(i, fila) devuelve true en las filas que se resaltan */
  const rejilla = (cols, filas, marca = () => false) => `<div class="hoja-xl"><table style="min-width:0"><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map((f, i) => `<tr${marca(i, f) ? ' style="background:var(--rosa)"' : ''}>${f.map(v => `<td>${v === null ? '<i style="color:var(--gris)">nulo</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* Escenas para la dinámica encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! \S)(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v, 'span', 'ln-c')).join('');

  /* Dinámica: escribir un programa de Arduino y ejecutarlo en una placa simulada con arduino.js.
     retos: {t, guia, sol, ini, pista, e, sim?:{ms, eventos:[[ms, pin, valor]], pines:{pin: valor}, cm}, casos?:[sim...], usa?:[[regex, mensaje]], nom?:{pin: 'nombre'}}
     Se comparan en el tiempo los pines, el servo, la pantalla LCD y el monitor serie con los de la solución. */
  const cc = String.raw;
  const liso = t => t.replace(/[ \t]+/g, ' ').trim();
  const linea = (r, k) => r.regs.filter(x => x[1] === k);
  const en = (L, t) => { let v; for (const x of L) { if (x[0] > t) break; v = x[2]; } return v; };
  const NOM = (k, R) => k === 'lcd' ? 'Pantalla LCD' : k.startsWith('servo') ? 'Servo, pin ' + k.slice(5) : k.startsWith('tono') ? 'Zumbador, pin ' + k.slice(4) : (R.nom?.[k.slice(1)] || (k === 'p13' ? 'LED de la placa' : 'LED')) + ', pin ' + k.slice(1);
  const claves = r => [...new Set(r.regs.map(x => x[1]))].filter(k => k !== 'serie');
  const compara = (R, a, b, ms) => {
    for (const k of claves(b)) {
      const A = linea(a, k), B = linea(b, k); if (!A.length) return `No hay actividad en: ${NOM(k, R).toLowerCase()}. Revisa el número de pin y pinMode.`;
      const cerca = (x, y) => x === y || typeof x === 'number' && typeof y === 'number' && !k.startsWith('tono') && Math.abs(x - y) <= 3; let mal = 0, cuando;
      for (let t = 60; t < ms - 60; t += 20) { const y = en(B, t); if (cerca(en(A, t), y)) continue; if ([-50, -30, -15, 15, 30, 50].some(d => cerca(en(A, t + d), y))) continue; cuando ??= t; mal++; }
      if (mal) return `${NOM(k, R)}: a los ${(cuando / 1000).toFixed(1)} segundos no está como se pide.`;
      const cam = L => L.reduce((n, x, i) => n + (i && !cerca(x[2], L[i - 1][2]) ? 1 : 0), 0), na = cam(A), nb = cam(B); if (Math.abs(na - nb) > 2 + nb * .1) return `${NOM(k, R)}: cambia ${na > nb ? 'más' : 'menos'} veces de las que se piden.`;
    }
    const x = a.salida.split('\n').map(liso).filter(Boolean), y = b.salida.split('\n').map(liso).filter(Boolean), n = Math.min(x.length, y.length);
    if (y.length && !x.length) return 'El monitor serie está vacío.'; if (y.length) { const i = y.slice(0, n).findIndex((l, i) => l !== x[i]); if (i >= 0) return `El monitor serie dice «${x[i]}» y se esperaba «${y[i]}».`; if (Math.abs(x.length - y.length) > (y.length > 3 ? 1 : 0)) return `El monitor serie tiene ${x.length} ${x.length === 1 ? 'renglón' : 'renglones'} y se esperaban ${y.length}.`; }
    return '';
  };
  /* Placa animada: focos, servo, zumbador, pantalla, entradas y monitor serie */
  const placa = (cont, r, R, S) => {
    const ms = Math.max(1, r.ms), K = claves(r).filter(k => k !== 'lcd'), col = v => v === undefined ? 0 : v / 255;
    const franja = k => { const L = linea(r, k), mx = k.startsWith('servo') ? 180 : k.startsWith('tono') ? Math.max(1, ...L.map(x => x[2])) : 255; let d = '', u = 0; for (const [t, , v] of L) { const X = (t / ms * 300).toFixed(1), Y = (22 - v / mx * 18).toFixed(1); d += d ? `H${X}V${Y}` : `M${X} ${Y}`; u++; if (u > 700) break; } return `<svg viewBox="0 0 300 26" preserveAspectRatio="none" style="width:100%;height:30px;display:block;background:#f4f4f5"><path d="${d}H300" fill="none" stroke="#e30613" stroke-width="2" vector-effect="non-scaling-stroke"/><line class="cur" x1="0" x2="0" y1="0" y2="26" stroke="#2b2b2e" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`; };
    const evs = (S.eventos || []).map(([t, p, v]) => [t, p === 'serie' ? `Se envía «${v.trim()}»` : p >= 14 ? `A${p - 14} recibe ${v}` : `Pin ${p} pasa a ${v ? 'HIGH' : 'LOW'}`]);
    cont.innerHTML = `<div class="uno">${K.map(k => `<div class="sal" data-s="${k}"><span class="luz">${k.startsWith('servo') ? '<svg viewBox="0 0 44 44"><circle cx="22" cy="26" r="16" fill="#2b2b2e"/><g class="brazo"><rect x="19" y="4" width="6" height="24" rx="3" fill="#fff" stroke="#2b2b2e"/></g></svg>' : '<svg viewBox="0 0 44 44"><circle class="foco" cx="22" cy="22" r="15" fill="#e30613" stroke="#2b2b2e" stroke-width="2"/></svg>'}</span><div><b>${esc(NOM(k, R))}</b>${franja(k)}<small class="val"></small></div></div>`).join('')}${linea(r, 'lcd').length ? '<pre class="lcd"></pre>' : ''}${evs.length ? '<p class="nota ev"></p>' : ''}<p class="nota reloj-u"></p></div>${r.salida ? '<p class="etq">Monitor serie</p><pre class="cod osc serie"></pre>' : ''}`;
    const ser = linea(r, 'serie'), q = s => cont.querySelector(s);
    const pinta = t => {
      for (const k of K) { const e = q(`[data-s="${k}"]`), v = en(linea(r, k), t); e.querySelector('.cur').setAttribute('x1', t / ms * 300); e.querySelector('.cur').setAttribute('x2', t / ms * 300); const f = e.querySelector('.foco'); if (f) f.setAttribute('fill-opacity', k.startsWith('tono') ? (v ? 1 : 0) : col(v)); else e.querySelector('.brazo').setAttribute('transform', `rotate(${90 - (v ?? 90)} 22 26)`); e.querySelector('.val').textContent = v === undefined ? 'sin señal' : k.startsWith('servo') ? v + ' grados' : k.startsWith('tono') ? (v ? v + ' Hz' : 'en silencio') : v === 255 ? 'HIGH' : v ? 'PWM ' + v : 'LOW'; }
      const l = q('.lcd'); if (l) l.textContent = en(linea(r, 'lcd'), t) || ' \n ';
      const s = q('.serie'); if (s) { let x = ''; for (const y of ser) { if (y[0] > t) break; x += y[2]; } s.textContent = x.split('\n').slice(-9).join('\n') || ' '; }
      const e = q('.ev'); if (e) { const u = evs.filter(x => x[0] <= t).at(-1); e.textContent = u ? 'Entrada: ' + u[1] : 'Entrada: sin cambios'; }
      q('.reloj-u').textContent = `Tiempo: ${(t / 1000).toFixed(1)} de ${(ms / 1000).toFixed(1)} s`;
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return pinta(ms);
    const t0 = performance.now(), cuadro = now => { if (!cont.isConnected || cont.dataset.v !== marca) return; pinta(Math.max(0, now - t0) % (ms + 700) > ms ? ms : Math.max(0, now - t0) % (ms + 700)); requestAnimationFrame(cuadro); }, marca = String(Math.random()); cont.dataset.v = marca; pinta(0); requestAnimationFrame(cuadro);
  };
  const programa = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const R = retos[i], limpia = t => t.replace(/^\n+|\s+$/g, '') + '\n', sol = limpia(R.sol), ini = limpia(R.ini), casos = (R.casos || [R.sim || {}]).map(c => ({ ms: 4000, ...c })); let ayuda = false, listo = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(R.t)}</strong></div><p class="guia">${esc(R.guia)}</p><div class="editor"><label class="campo">Tu programa<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" rows="${Math.max(8, sol.split('\n').length + 1)}"></textarea></label></div><div class="teclas" aria-label="Teclas rápidas">${['{', '}', '(', ')', ';', '"', '=', '<', '>', '&', '|', '!', ','].map(k => `<button type="button" data-t="${esc(k)}">${esc(k)}</button>`).join('')}</div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Subir a la placa</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="pie"></div><div class="salida"></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = ini;
      const revisar = texto => {
        let msg = '', visto = null;
        for (const S of casos) {
          const a = UNO.ejecutar(texto, S), b = UNO.ejecutar(sol, S), donde = x => x ? `Línea ${x}. ` : '';
          if (b.error) throw Error('solución con error: ' + b.error.msg);
          msg = a.error ? donde(a.error.linea) + a.error.msg : compara(R, a, b, S.ms); if (msg && !a.error && a.avisos.length) msg = donde(a.avisos[0].l) + a.avisos[0].m;
          visto = [a, S]; if (msg) break;
        }
        const falta = !msg && (R.usa || []).find(([r]) => !r.test(texto.replace(/\/\/.*|\/\*[^]*?\*\//g, ''))); if (falta) msg = falta[1];
        return { visto, ok: !msg, msg };
      };
      const probar = () => {
        const r = revisar(ta.value), [a, S] = r.visto; if (a.error && !a.regs.length) $('.salida').innerHTML = ''; else placa($('.salida'), a, R, S);
        if (r.ok) {
          $('.pie').innerHTML = respuesta(true, 'Programa correcto', R.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', r.msg);
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', R.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = sol; probar(); };
      zona.querySelectorAll('.teclas button').forEach(b => { b.onpointerdown = ev => ev.preventDefault(); b.onclick = () => { ta.setRangeText(b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); }; });
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
    };
    uno();
  }, { tipo: 'programa', datos: retos, max: retos.length * valor });

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, programa, cc, rejilla, barra: M.barra, esc };
})();
