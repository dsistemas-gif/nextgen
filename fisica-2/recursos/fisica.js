/* Dibujos de física en SVG para los laboratorios: cargas, flechas, imanes y líneas de campo. */
(function () {
  const R = '#E30613', K = '#2B2B2E', G = '#6B6D72', L = '#D9DADD', P = '#F4F4F5';
  const n = x => (+x).toFixed(1);
  const fis = {
    R, K, G, L, P,
    svg: (w, h, s, alt) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}" style="width:100%;height:auto;display:block" font-family="inherit">${s}</svg>`,
    t: (x, y, s, o = {}) => `<text x="${n(x)}" y="${n(y)}" font-size="${o.z || 20}" font-weight="${o.b || 700}" text-anchor="${o.a || 'middle'}" fill="${o.c || K}" paint-order="stroke" stroke="#fff" stroke-width="${o.h ?? 5}">${s}</text>`,
    ln: (x1, y1, x2, y2, c = K, w = 3, d) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d ? ' stroke-dasharray="7 7"' : ''}/>`,
    p: (d, o = {}) => `<path d="${d}" fill="${o.f || 'none'}" stroke="${o.c || K}" stroke-width="${o.w ?? 3}" stroke-linejoin="round" stroke-linecap="round"${o.d ? ' stroke-dasharray="7 7"' : ''}${o.o ? ` opacity="${o.o}"` : ''}/>`,
    c: (x, y, r, o = {}) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${o.f || 'none'}" stroke="${o.c || K}" stroke-width="${o.w ?? 3}"${o.d ? ' stroke-dasharray="7 7"' : ''}/>`,
    r: (x, y, w, h, o = {}) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${o.r ?? 4}" fill="${o.f || 'none'}" stroke="${o.c || K}" stroke-width="${o.w ?? 0}"${o.o ? ` opacity="${o.o}"` : ''}/>`,
    // flecha con punta proporcional; muy corta no se dibuja
    fl(x1, y1, x2, y2, c = K, w = 5) { const l = Math.hypot(x2 - x1, y2 - y1); if (l < 3) return ''; const h = Math.min(w * 3.2, l * .75), u = (x2 - x1) / l, v = (y2 - y1) / l, a = x2 - u * h, b = y2 - v * h, m = h * .5; return fis.ln(x1, y1, a, b, c, w) + `<path d="M${n(x2)} ${n(y2)}L${n(a - v * m)} ${n(b + u * m)}L${n(a + v * m)} ${n(b - u * m)}Z" fill="${c}"/>`; },
    q: (x, y, k, r = 18) => fis.c(x, y, r, { f: k > 0 ? R : k < 0 ? K : G, c: '#fff', w: 2 }) + fis.t(x, y + r * .42, k > 0 ? '+' : k < 0 ? '−' : '0', { z: r * 1.5, c: '#fff', h: 0 }),
    sale: (x, y, r = 14, c = K) => fis.c(x, y, r, { f: '#fff', c }) + fis.c(x, y, r * .3, { f: c, c }),
    entra: (x, y, r = 14, c = K) => fis.c(x, y, r, { f: '#fff', c }) + fis.x(x, y, r * .5, c),
    x: (x, y, r = 6, c = '#A9ABB0') => fis.p(`M${n(x - r)} ${n(y - r)}L${n(x + r)} ${n(y + r)}M${n(x + r)} ${n(y - r)}L${n(x - r)} ${n(y + r)}`, { c, w: 2.4 }),
    malla(w, h, c, dx = 80, dy = 60) { let s = ''; for (let x = dx / 2; x < w; x += dx) for (let y = dy / 2; y < h; y += dy) s += fis.x(x, y, 6, c); return s; },
    iman: (x, y, nd = 1, w = 130, h = 46) => fis.r(x, y, w / 2, h, { f: nd ? K : R }) + fis.r(x + w / 2, y, w / 2, h, { f: nd ? R : K }) + fis.t(x + w / 4, y + h * .7, nd ? 'S' : 'N', { z: 26, c: '#fff', h: 0 }) + fis.t(x + w * .75, y + h * .7, nd ? 'N' : 'S', { z: 26, c: '#fff', h: 0 }),
    onda(x0, x1, y, A, lam, o = {}) { let d = ''; for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240; d += (i ? 'L' : 'M') + n(x) + ' ' + n(y - A * Math.sin(2 * Math.PI * (x - x0) / lam + (o.f || 0))); } return fis.p(d, { c: o.c || R, w: o.w || 4 }); },
    // líneas de campo eléctrico: cargas [[x, y, q]]
    lineas(Q, w, h, m = 12, c = R) { let s = ''; const E = (x, y) => { let a = 0, b = 0; for (const [u, v, k] of Q) { const r = Math.hypot(x - u, y - v) ** 3 || 1; a += k * (x - u) / r; b += k * (y - v) / r; } const l = Math.hypot(a, b) || 1; return [a / l, b / l]; }; const M = Math.max(...Q.map(q => Math.abs(q[2])));
      Q.forEach(([u, v, k], j) => { const N = Math.round(m * Math.abs(k) / M), sg = Math.sign(k); for (let i = 0; i < N; i++) { const t = (i + .5) * 2 * Math.PI / N; let x = u + 18 * Math.cos(t), y = v + 18 * Math.sin(t), d = [[x, y]], sale = 0; for (let z = 0; z < 700; z++) { const [a, b] = E(x, y), [e, f] = E(x + 2 * sg * a, y + 2 * sg * b); x += 4 * sg * e; y += 4 * sg * f; if (x < 0 || y < 0 || x > w || y > h) { sale = 1; break; } if (Q.some(([p, q], l) => l !== j && Math.hypot(x - p, y - q) < 18)) break; d.push([x, y]); } if (d.length < 4 || (k < 0 && !sale)) continue; s += fis.p('M' + d.map(z => n(z[0]) + ' ' + n(z[1])).join('L'), { c, w: 2.4 }); const g = Math.min(18, d.length >> 1), [a, b] = d[g], [e, f] = E(a, b); s += fis.fl(a - 8 * e, b - 8 * f, a + 8 * e, b + 8 * f, c, 4); } }); return s; }
  };
  window.fis = fis;
})();
