/* Plano cartesiano en SVG para las figuras del libro y los laboratorios web. */
(function (raiz) {
  const R = '#E30613', K = '#2B2B2E', G = '#6B6D72', L = '#D9DADD';
  const num = v => String(Math.round(v * 1e4) / 1e4).replace('-', '−');
  function plano(o) {
    const [a, b] = o.x, [c, d] = o.y, W = o.w || 640, H = o.h || 420, m = o.m ?? 14, z = (o.z || 19) * (typeof innerWidth !== 'undefined' && innerWidth < 600 ? 1.55 : 1);
    const X = x => m + (x - a) / (b - a) * (W - 2 * m), Y = y => H - m - (y - c) / (d - c) * (H - 2 * m);
    const id = 'c' + (plano.n = (plano.n || 0) + 1), px = o.px || paso(b - a), py = o.py || paso(d - c); let s = '', t = '';
    function paso(r) { const p = 10 ** Math.floor(Math.log10(r / 5)); return [1, 2, 5, 10].map(k => k * p).find(k => r / k <= 9) || p; }
    const lin = (x1, y1, x2, y2, c, w, d) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${d ? ' stroke-dasharray="7 6"' : ''}/>`;
    const y0 = Math.min(Math.max(0, c), d), x0 = Math.min(Math.max(0, a), b);
    if (!o.sinrejilla) { for (let x = Math.ceil(a / px) * px; x <= b + 1e-9; x += px) s += lin(X(x), m, X(x), H - m, L, 1); for (let y = Math.ceil(c / py) * py; y <= d + 1e-9; y += py) s += lin(m, Y(y), W - m, Y(y), L, 1); }
    s += lin(m, Y(y0), W - m, Y(y0), K, 2) + lin(X(x0), m, X(x0), H - m, K, 2);
    if (!o.sinnum) { const h = o.halo === false ? '' : 'paint-order="stroke" stroke="#fff" stroke-width="4"';
      for (let x = Math.ceil(a / px + 1e-9) * px; x < b - 1e-9; x += px) if (Math.abs(x) > 1e-9 && X(x) > m + 8 && X(x) < W - m - 8) t += `<text x="${X(x)}" y="${Math.min(Y(y0) + z + 1, H - 2)}" font-size="${z * .82}" text-anchor="middle" fill="${G}" ${h}>${o.tx ? o.tx(x) : num(x)}</text>`;
      for (let y = Math.ceil(c / py + 1e-9) * py; y < d - 1e-9; y += py) if (Math.abs(y) > 1e-9 && Y(y) > m + 8 && Y(y) < H - m - 6) t += `<text x="${X(x0) - 6 < 34 ? X(x0) + 6 : X(x0) - 6}" y="${Y(y) + z * .3}" font-size="${z * .82}" text-anchor="${X(x0) - 6 < 34 ? 'start' : 'end'}" fill="${G}" ${h}>${num(y)}</text>`; }
    const dentro = y => isFinite(y) && y > c - 3 * (d - c) && y < d + 3 * (d - c);
    const P = {
      X, Y,
      f(fn, q = {}) { const u = q.de ?? a, v = q.a ?? b, n = q.n || 320; let ds = '', pv = false, ay; for (let i = 0; i <= n; i++) { const x = u + (v - u) * i / n; let y; try { y = fn(x); } catch { y = NaN; } if (!dentro(y)) { pv = false; continue; } if (pv && Math.abs(y - ay) > (d - c) * .9) pv = false; ds += (pv ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pv = true; ay = y; } s += `<path d="${ds}" fill="none" stroke="${q.s || R}" stroke-width="${q.w || 4}" stroke-linejoin="round"${q.d ? ' stroke-dasharray="9 7"' : ''} clip-path="url(#${id})"/>`; return P; },
      param(fx, fy, u, v, q = {}) { let ds = ''; for (let i = 0; i <= 300; i++) { const t = u + (v - u) * i / 300; ds += (i ? 'L' : 'M') + X(fx(t)).toFixed(1) + ' ' + Y(fy(t)).toFixed(1); } s += `<path d="${ds}" fill="${q.f || 'none'}" stroke="${q.s || R}" stroke-width="${q.w || 4}" clip-path="url(#${id})"/>`; return P; },
      area(fn, u, v, q = {}) { const g = q.g || (() => 0); let ds = '', r = ''; for (let i = 0; i <= 160; i++) { const x = u + (v - u) * i / 160; ds += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(fn(x)).toFixed(1); r = 'L' + X(x).toFixed(1) + ' ' + Y(g(x)).toFixed(1) + r; } s += `<path d="${ds}${r}Z" fill="${q.f || R}" fill-opacity="${q.o ?? .18}" clip-path="url(#${id})"/>`; return P; },
      rect(x1, x2, h, q = {}) { const yy = Math.min(Y(0), Y(h)); s += `<rect x="${X(x1).toFixed(1)}" y="${yy.toFixed(1)}" width="${(X(x2) - X(x1)).toFixed(1)}" height="${Math.abs(Y(h) - Y(0)).toFixed(1)}" fill="${q.f || R}" fill-opacity="${q.o ?? .2}" stroke="${q.s || R}" stroke-width="${q.w ?? 1.5}" clip-path="url(#${id})"/>`; return P; },
      banda(x1, x2, y1, y2, q = {}) { s += `<rect x="${X(x1).toFixed(1)}" y="${Y(y2).toFixed(1)}" width="${(X(x2) - X(x1)).toFixed(1)}" height="${(Y(y1) - Y(y2)).toFixed(1)}" fill="${q.f || R}" fill-opacity="${q.o ?? .12}" clip-path="url(#${id})"/>`; return P; },
      seg(x1, y1, x2, y2, q = {}) { s += lin(X(x1), Y(y1), X(x2), Y(y2), q.s || K, q.w || 2.5, q.d).replace('/>', ` clip-path="url(#${id})"/>`); return P; },
      recta(x1, y1, m, q = {}) { return m === Infinity ? P.seg(x1, c, x1, d, q) : P.seg(a, y1 + m * (a - x1), b, y1 + m * (b - x1), { w: 3, ...q }); },
      pt(x, y, q = {}) { t += `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="${q.r || 7}" fill="${q.h ? '#fff' : q.f || K}" stroke="${q.f || K}" stroke-width="3"/>`; if (q.t) P.txt(x, y, q.t, { dx: 12, dy: -12, ...q, f: q.ft || K }); return P; },
      txt(x, y, v, q = {}) { t += `<text x="${(X(x) + (q.dx || 0)).toFixed(1)}" y="${(Y(y) + (q.dy || 0)).toFixed(1)}" font-size="${q.z ? q.z * z / (o.z || 19) : z}" font-weight="${q.b || 700}" text-anchor="${q.an || 'start'}" fill="${q.f || K}" paint-order="stroke" stroke="#fff" stroke-width="5">${String(v).replace(/</g, '&lt;')}</text>`; return P; },
      svg(q = {}) { const g = `<defs><clipPath id="${id}"><rect x="${m}" y="${m}" width="${W - 2 * m}" height="${H - 2 * m}"/></clipPath></defs>${s}${t}`; return q.solo ? g : `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt || 'Gráfica'}" style="width:100%;height:auto;display:block">${g}</svg>`; }
    };
    return P;
  }
  Object.assign(plano, { R, K, G, L, num });
  if (typeof module !== 'undefined') module.exports = plano; else raiz.plano = plano;
})(this);
