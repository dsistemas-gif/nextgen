/* Dinámica «traza» y dibujos para algoritmos: arreglos, tablas, barras, árboles y grafos. */
(() => {
  const { esc, respuesta, subir } = INSUCO;
  const $ = (s, r = document) => r.querySelector(s);

  /* Dinámica: seguir un algoritmo paso a paso.
     casos: [{t, nota?, pasos:[{pide, r:id|[ids], e, pista, vista, ops?:[[id, texto]]}], fin, cierre?}]
     En la vista, data-t="id" marca lo que se puede tocar. */
  const traza = (casos, { valor = 5 } = {}) => {
    const lista = r => (Array.isArray(r) ? r : [r]).map(String);
    return Object.assign((zona, api) => {
      let i = 0; const total = casos.reduce((a, c) => a + c.pasos.length, 0); let hechos = 0;
      const caso = () => {
        if (i >= casos.length) return api.terminar();
        const C = casos[i]; let k = 0, fallos = 0;
        zona.innerHTML = `<div class="reto"><small>Caso ${i + 1} de ${casos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<p class="pide" aria-live="polite"></p><div class="lab tz"><div class="lienzo"></div><div><div class="ops lista"></div><div class="out" role="status"></div><div class="pie"></div></div></div>`;
        subir(zona);
        const paso = () => {
          const P = C.pasos[k]; api.parcial(hechos / total); fallos = 0;
          $('.pide', zona).innerHTML = P ? `<b>Paso ${k + 1} de ${C.pasos.length}</b> ${esc(P.pide)}` : '<b>Traza completa</b>';
          $('.lienzo', zona).innerHTML = P ? P.vista : C.fin;
          const nq = $('.rej td.negro', zona), rj = nq?.closest('.rej-m'); if (rj) rj.scrollLeft = Math.max(0, nq.offsetLeft - rj.clientWidth * .6);
          $('.lab', zona).classList.toggle('conops', !!P?.ops);
          $('.ops', zona).innerHTML = P?.ops ? P.ops.map(([id, t]) => `<button class="op" data-t="${esc(id)}">${esc(t)}</button>`).join('') : '';
          if (!P) {
            zona.querySelectorAll('.lienzo [data-t]').forEach(e => { e.removeAttribute('data-t'); if ('disabled' in e) e.disabled = true; });
            if (C.cierre) $('.out', zona).insertAdjacentHTML('beforeend', `<div class="resp"><b>Qué aprendiste</b>${esc(C.cierre)}</div>`);
            $('.pie', zona).innerHTML = `<button class="btn">${i + 1 < casos.length ? 'Siguiente caso' : 'Terminar nivel'}</button>`;
            const b = $('.pie .btn', zona); b.onclick = () => { i++; caso(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
            return;
          }
          const bien = lista(P.r);
          zona.querySelectorAll('[data-t]').forEach(e => {
            if (e.tagName !== 'BUTTON') { e.setAttribute('tabindex', 0); e.setAttribute('role', 'button'); }
            const tocar = () => {
              if (bien.includes(e.dataset.t)) {
                if (!fallos) api.sumar(valor); else if (fallos === 1) api.sumar(Math.floor(valor / 2));
                hechos++; k++; $('.out', zona).innerHTML = respuesta(true, 'Correcto', P.e); paso();
              } else {
                fallos++; e.classList.add('errado');
                $('.out', zona).innerHTML = respuesta(false, 'Todavía no', P.pista);
                if (fallos > 1) zona.querySelectorAll('[data-t]').forEach(x => bien.includes(x.dataset.t) && x.classList.add('guiado'));
              }
            };
            e.onclick = tocar; e.onkeydown = ev => { if (e.tagName !== 'BUTTON' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); tocar(); } };
          });
        };
        paso();
      };
      caso();
    }, { max: casos.reduce((a, c) => a + c.pasos.length, 0) * valor, casos,
      prueba: z => { for (const C of casos) { for (const [k, P] of C.pasos.entries()) { const ts = [...z.querySelectorAll('[data-t]')], b = lista(P.r), e = ts.find(x => b.includes(x.dataset.t)); if (!e) throw Error(`sin respuesta: ${C.t} paso ${k + 1}`); if (ts.every(x => b.includes(x.dataset.t))) throw Error(`todo es correcto: ${C.t} paso ${k + 1}`); if (new Set(ts.map(x => x.dataset.t)).size < ts.length) throw Error(`id repetido: ${C.t} paso ${k + 1}`); e.dispatchEvent(new MouseEvent('click', { bubbles: true })); if ($('.out .no', z)) throw Error(`traza ${C.t} paso ${k + 1}`); } $('.pie .btn', z).click(); } } });
  };

  /* Opciones numéricas o de texto: la correcta y distractores sin repetir */
  let semilla = 11;
  const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647;
  const opciones = (r, ...otras) => { const s = [...new Set([r, ...otras].map(String))].slice(0, 4); for (let i = s.length - 1; i > 0; i--) { const j = azar() * (i + 1) | 0; [s[i], s[j]] = [s[j], s[i]]; } return s.map(x => [x, x]); };

  const toca = (t, i) => t === true || (Array.isArray(t) && t.map(String).includes(String(i)));
  /* Arreglo de celdas. c: {i: clase}, t: índices que se pueden tocar */
  const celdas = (v, { c = {}, t, idx = true, pie = {}, id = i => i } = {}) => `<div class="celdas">${v.map((x, i) => { const T = toca(t, i); return `<span class="cel"><${T ? `button data-t="${id(i)}" aria-label="Posición ${i}, valor ${esc(x)}"` : 'span'} class="cz ${c[i] || ''}">${esc(x)}</${T ? 'button' : 'span'}>${idx ? `<small>${pie[i] ?? i}</small>` : ''}</span>`; }).join('')}</div>`;
  const barras = (v, { c = {}, t } = {}) => { const m = Math.max(...v); return `<div class="barras">${v.map((x, i) => { const T = toca(t, i); return `<${T ? `button data-t="${i}" aria-label="Barra ${i + 1}, valor ${x}"` : 'span'} class="bz ${c[i] || ''}"><i style="height:${Math.round(24 + x / m * 120)}px"></i>${x}</${T ? 'button' : 'span'}>`; }).join('')}</div>`; };
  /* Tabla. filas: [[encabezado, ...celdas]], c y t con claves "f,c" */
  const rejilla = (cab, filas, { c = {}, t } = {}) => `<div class="rej-m"><table class="rej"><tr>${cab.map(x => `<th>${esc(x)}</th>`).join('')}</tr>${filas.map((f, i) => `<tr>${f.map((x, j) => { if (!j) return `<th>${esc(x)}</th>`; const k = i + ',' + (j - 1); return `<td class="${c[k] || ''}" ${toca(t, k) ? `data-t="${k}"` : ''}>${esc(x)}</td>`; }).join('')}</tr>`).join('')}</table></div>`;

  /* Grafo. G: {v:{A:[x,y]}, a:[[u,v,peso]], dir?, w?, h?}; o: {v, a, n, tv, ta} */
  const llave = (u, v) => u < v ? u + '-' + v : v + '-' + u;
  const grafo = (G, { v = {}, a = {}, n = {}, tv, ta, sinpeso } = {}) => {
    const W = G.w || 470, H = G.h || 230;
    const lin = G.a.map(([p, q, w]) => {
      const [x1, y1] = G.v[p], [x2, y2] = G.v[q], k = G.dir ? p + '-' + q : llave(p, q), T = toca(ta, k), d = Math.hypot(x2 - x1, y2 - y1), f = G.dir ? (d - 27) / d : 1, X = x1 + (x2 - x1) * f, Y = y1 + (y2 - y1) * f, m = G.m?.[k] ?? .5, mx = x1 + (x2 - x1) * m, my = y1 + (y2 - y1) * m;
      return `<g class="ar ${a[k] || ''}" ${T ? `data-t="${k}" aria-label="Tramo ${k}${w === undefined ? '' : ', costo ' + w}"` : ''}><line class="hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line class="ln" x1="${x1}" y1="${y1}" x2="${X}" y2="${Y}"${G.dir ? ' marker-end="url(#fl)"' : ''}/>${w === undefined || sinpeso ? '' : `<circle cx="${mx}" cy="${my}" r="14"/><text x="${mx}" y="${my + 6}">${w}</text>`}</g>`;
    }).join('');
    const ver = Object.entries(G.v).map(([k, [x, y]]) => `<g class="ve ${v[k] || ''}" ${toca(tv, k) ? `data-t="${k}" aria-label="Vértice ${k}"` : ''}><circle class="hit" cx="${x}" cy="${y}" r="32"/><circle class="ci" cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${y + 7}">${esc(G.r?.[k] ?? k)}</text>${n[k] === undefined ? '' : `<text class="et" x="${x}" y="${y < H / 2 - 5 ? y - 29 : y + 42}">${esc(n[k])}</text>`}</g>`).join('');
    return `<svg class="graf-a" viewBox="0 -14 ${W} ${H + 28}" role="group" aria-label="Grafo">${G.dir ? '<defs><marker id="fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#77797f"/></marker></defs>' : ''}${lin}${ver}</svg>`;
  };
  /* El grafo de la Unidad IV del libro */
  const ciudad = { v: { A: [45, 115], B: [150, 40], C: [150, 190], D: [320, 40], E: [320, 190], F: [425, 115] }, a: [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'D', 8], ['C', 'E', 7], ['D', 'E', 2], ['D', 'F', 6], ['E', 'F', 3]], m: { 'C-D': .4 } };
  const vecinos = G => { const V = Object.fromEntries(Object.keys(G.v).map(k => [k, {}])); G.a.forEach(([u, v, w = 1]) => { V[u][v] = w; if (!G.dir) V[v][u] = w; }); return V; };

  const cod = (lineas, viva, t) => `<ol class="cod-l">${lineas.map((l, i) => `<li class="${i === viva ? 'viva' : ''}" ${toca(t, i) ? `data-t="${i}"` : ''}><code>${esc(l)}</code></li>`).join('')}</ol>`;
  const mil = n => Math.round(n).toLocaleString('es-MX');
  /* Gráfica de líneas para simuladores. series: [{n, d:[y...], c}] */
  const lineas = (series, { x0 = 0, x1, yMax, ejeX = '', meta } = {}) => { const m = yMax || Math.max(...series.flatMap(s => s.d)), L = Math.max(...series.map(s => s.d.length)) - 1, X = i => 42 + i / L * 405, Y = y => 178 - Math.min(1, y / m) * 160; return `<svg class="graf-l" viewBox="22 -6 440 234" role="img" aria-label="${esc(series.map(s => s.n).join(' y '))}"><path d="M42 18V178H452" fill="none" stroke="#8b8d92" stroke-width="2"/>${meta === undefined ? '' : `<path d="M42 ${Y(meta)}H452" stroke="#1c6e3d" stroke-width="2" stroke-dasharray="7 6"/>`}<text x="48" y="14">${mil(m)}</text><text x="36" y="183" text-anchor="end">0</text><text x="42" y="200">${x0}</text><text x="452" y="200" text-anchor="end">${x1 ?? L}</text><text x="247" y="222" text-anchor="middle">${esc(ejeX)}</text>${series.map(s => `<path d="${s.d.map((y, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(y).toFixed(1)).join('')}" fill="none" stroke="${s.c}" stroke-width="4" stroke-linejoin="round"/>`).join('')}</svg><p class="leyenda">${series.map(s => `<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</p>`; };
  Object.assign(INSUCO, { traza, opciones, celdas, barras, rejilla, grafo, ciudad, vecinos, llave, cod, mil, lineas });
})();
