/* Piezas del libro de Dibujo hechas con el visor. Unidades en milímetros, eje Y hacia arriba. */
(() => {
  const V = V3, GR = '#b9bec6', OS = '#5b6067', VE = '#2f8a57';
  const planta = (p, h, o = {}) => V.mover(V.girar(V.extruir(p, h, o), 'x', -90), 0, o.y || 0, 0);
  const lado = (p, w, o = {}) => V.girar(V.extruir(p, w, { plano: true, ...o }), 'y', -90); // perfil [z, y]
  const TOR = [[-43, 29], [43, 29], [43, -29], [-43, -29]];
  const P = {
    planta, lado, TOR,
    /* soporte en L. paso: 1 base, 2 respaldo, 3 nervio, 4 barrenos, 5 redondeos */
    soporte({ w = 80, d = 50, h = 50, t = 10, paso = 5, dia = 10, sep = 28, nervio = 8, r = 8 } = {}) {
      const b = paso >= 4 && dia ? [V.circ(dia / 2, -sep, -d * .16), V.circ(dia / 2, sep, -d * .16)] : [], rr = paso >= 5 ? r : 0;
      const f = [planta(V.esquinas(V.rect(w, d), rr, [0, 1]), t, { huecos: b })];
      if (paso >= 2) f.push(V.mover(V.extruir(V.esquinas(V.rect(w, h - t), paso >= 5 ? r + 2 : 0, [2, 3]), t, { huecos: paso >= 4 && dia ? [V.circ(dia / 2, -sep, 5), V.circ(dia / 2, sep, 5)] : [] }), 0, t + (h - t) / 2, -d / 2));
      if (paso >= 3 && nervio) f.push(lado([[-d / 2 + t, t], [d / 2 - t, t], [-d / 2 + t, h - t]], nervio)); return f; },
    placa: ({ w = 80, d = 50, t = 10, h = [], r = 0, c = GR } = {}) => planta(r ? V.esquinas(V.rect(w, d), r) : V.rect(w, d), t, { huecos: h, c }),
    gabinete({ w = 100, d = 72, h = 30, e = 2.5, r = 8, postes = true, c = GR } = {}) {
      const o = V.esquinas(V.rect(w, d), r), i = V.esquinas(V.rect(w - 2 * e, d - 2 * e), Math.max(.01, r - e));
      return [planta(o, e, { c }), planta(o, h - e, { huecos: [i], y: e, c }), ...(postes ? TOR.map(([x, z]) => V.mover(V.color(V.tubo(3.4, h - e - 3, { ri: 1.3 }), c), x, e, z)) : [])]; },
    tapa: ({ c = GR, ran = 7 } = {}) => planta(V.esquinas(V.rect(100, 72), 8), 3, { c, huecos: [...TOR.map(([x, z]) => V.circ(1.8, x, -z, 16)), ...Array.from({ length: ran }, (_, i) => V.esquinas(V.rect(3, 30, (i - (ran - 1) / 2) * 7.5), 1.49, null, false, 4))] }),
    pcb: () => [planta(V.rect(85, 56), 1.6, { c: VE, huecos: [[-39, 24], [19, 24], [19, -25], [-39, -25]].map(([x, y]) => V.circ(1.4, x, y, 12)) }), V.caja(14, 2, 14, -10, 2.6, -7, { c: '#33363b' }), V.caja(16, 13, 21, 32, 8, -18, { c: '#9aa0a8' }), V.caja(16, 13, 13, 32, 8, 8, { c: '#9aa0a8' }), V.caja(9, 4, 7, -26, 3.6, 20, { c: '#33363b' })],
    tornillo: ({ c = '#8a9099' } = {}) => [V.color(V.revolver([[0, 0], [2.9, 0], [2.6, 1.3], [0, 1.8]]), c), V.mover(V.color(V.tubo(1.4, 14), c), 0, -14, 0)],
    /* ensamble con separación por componente: {torn, tapa, pcb} en mm sobre su posición */
    ensamble: ({ torn = 0, tapa = 0, pcb = 0, ver = 'btpc' } = {}) => [ver.includes('b') ? P.gabinete({ c: OS }) : [], ver.includes('p') ? V.mover(V.plana(P.pcb()), 0, 8 + pcb, 0) : [], ver.includes('t') ? V.mover(P.tapa(), 0, 30 + tapa, 0) : [], ver.includes('c') ? TOR.map(([x, z]) => V.mover(P.tornillo(), x, 33 + torn, z)) : []],
    brida: ({ n = 6, dia = 8, paso = 60, R = 40, ang = 360, t = 8 } = {}) => [planta(V.circ(R, 0, 0, 60), t, { huecos: [V.circ(11), ...Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * ang / 360 * i / (ang >= 360 ? n : Math.max(1, n - 1)); return V.circ(dia / 2, paso / 2 * Math.cos(a), paso / 2 * Math.sin(a), 20); })] }), V.mover(V.tubo(18, 20, { ri: 11 }), 0, t, 0)],
    arco: (cx, cy, r, a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }),
    /* lámina en L: ala horizontal L1, ala que gira ang grados, ancho w */
    lamina({ L1 = 40, L2 = 30, T = 1.5, R = 2, ang = 90, w = 50, c = GR } = {}) {
      const m = L1 - R - T, n = L2 - R - T, g = ang * Math.PI / 180, ext = [[0, 0], [m, 0]], int = [[0, T], [m, T]];
      for (let i = 1; i <= 10; i++) { const a = g * i / 10; ext.push([m + (R + T) * Math.sin(a), R + T - (R + T) * Math.cos(a)]); int.push([m + R * Math.sin(a), R + T - R * Math.cos(a)]); }
      const dx = Math.cos(g) * n, dy = Math.sin(g) * n; ext.push([ext.at(-1)[0] + dx, ext.at(-1)[1] + dy]); int.push([int.at(-1)[0] + dx, int.at(-1)[1] + dy]);
      return V.extruir([...ext, ...int.reverse()], w, { plano: true, c }); },
    /* tubo cuadrado sobre un segmento de eje x, y o z */
    ptr: (eje, L, x, y, z, b = 20, e = 2, c = GR) => { let m = V.extruir(V.rect(b, b), L, { plano: true, huecos: [V.rect(b - 2 * e, b - 2 * e)], c }); if (eje === 'x') m = V.girar(m, 'y', 90); if (eje === 'y') m = V.girar(m, 'x', 90); return V.mover(m, x, y, z); }
  };
  window.PZ = P;
})();
