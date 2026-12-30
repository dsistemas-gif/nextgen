/* Personajes y escenas del curso. Agrega INSUCO.figura al motor de actividades. */
(() => {
  const PIEL = '#c9987a', PELO = '#3a3230';
  const linea = (d, w, s) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const punto = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const oscuro = c => { const n = parseInt(c.slice(1), 16); return '#' + [16, 8, 0].map(b => Math.max(0, ((n >> b) & 255) - 28).toString(16).padStart(2, '0')).join(''); };

  /* boca: feliz, neutra, tensa. mira: frente, abajo, lado */
  const cabeza = ({ gira = 0, largo = 0, boca = 'feliz', mira = 'frente', casco = 0, lentes = 0 } = {}) => {
    const dy = mira === 'abajo' ? 6 : 0, dx = mira === 'lado' ? 7 : 0;
    const ojos = mira === 'abajo' ? `<path d="M-14 12h9M6 12h9" stroke="#2b2b2e" stroke-width="2.6" stroke-linecap="round"/>` : punto(-9 + dx, 6, 2.8, '#2b2b2e') + punto(10 + dx, 6, 2.8, '#2b2b2e');
    const b = { feliz: 'M-9 19q9 7 18 0', neutra: 'M-7 21h14', tensa: 'M-8 23q8 -5 16 0' }[boca];
    return `<g transform="rotate(${gira})">${largo ? `<path d="M-34 52C-44 10-42-46 0-47 42-46 44 10 34 52Q0 66-34 52z" fill="${PELO}"/><path d="M-10 20h20v34h-20z" fill="${PIEL}"/>` : ''}<path d="M-31 6C-37-40-12-47 2-46c26-1 37 20 30 52z" fill="${PELO}"/><ellipse cy="4" rx="26" ry="32" fill="${PIEL}"/><path d="M-27 ${dy}C-26 ${-28 + dy}-8 ${-30 + dy} 6 ${-26 + dy} 18 ${-23 + dy} 27 ${-18 + dy} 27 ${-1 + dy} 30-32 16-42 0-42-20-42-32-28-27 ${dy}z" fill="${PELO}"/>${ojos}<path d="${b}" fill="none" stroke="#2b2b2e" stroke-width="2.6" stroke-linecap="round" transform="translate(${dx} 0)"/>${lentes ? '<rect x="-20" y="-3" width="17" height="16" rx="5" fill="none" stroke="#5f6166" stroke-width="3"/><rect x="3" y="-3" width="17" height="16" rx="5" fill="none" stroke="#5f6166" stroke-width="3"/>' : ''}${casco ? '<path d="M-36 -14C-34-52 34-52 36-14z" fill="#f2c200"/><path d="M-42 -14h84" stroke="#c99f00" stroke-width="6" stroke-linecap="round"/>' : ''}</g>`;
  };

  const BRAZOS = {
    relajados: ['M-44 32L-58 100L-54 148', 'M44 32L58 100L54 148', [-54, 164], [54, 164]],
    cruzados: ['M-42 28L-52 84L18 92', 'M44 28L52 92L-18 78', [26, 92], [-26, 77]],
    abiertos: ['M-42 28L-66 80L-88 52', 'M42 28L66 80L88 52', [-94, 38], [94, 38]],
    telefono: ['M-42 32L-52 96L-8 92', 'M44 32L58 100L54 148', [2, 90], [54, 164]],
    bolsillos: ['M-44 32L-66 96L-42 150', 'M44 32L66 96L42 150', null, null],
    cadera: ['M-44 32L-86 92L-46 128', 'M44 32L86 92L46 128', [-42, 130], [42, 130]],
    juntas: ['M-44 32L-56 92L-12 106', 'M44 32L56 92L12 106', [-5, 107], [8, 107]],
    saluda: ['M-44 32L-58 100L-54 148', 'M44 32L68 78L112 74', [-54, 164], [122, 74]],
    señala: ['M-44 32L-56 92L-12 106', 'M44 32L72 66L112 30', [-5, 107], [118, 24]]
  };
  /* ropa: playera, camisa, sueter, blazer, traje, chaleco. Colores en c (torso), d (interior), p (pantalón), z (zapato) */
  const persona = ({ x = 0, y = 0, s = 1, brazos = 'relajados', lean = 0, ropa = 'camisa', c = '#e30613', d = '#ffffff', p = '#2b2b2e', z = '#111111', falda = 0, corbata = 0, abierto = 0, espejo = 0, ...cab } = {}) => {
    const B = BRAZOS[brazos], corta = ropa === 'playera' || ropa === 'chaleco', manga = oscuro(c), blanco = c === '#ffffff', borde = blanco ? ' stroke="#b4b6bb" stroke-width="2.5"' : '';
    const pier = falda ? `<path d="M-42 170h84l10 74h-104z" fill="${p}"/>` + linea('M-18 244L-19 292', 18, PIEL) + linea('M18 244L19 292', 18, PIEL) : linea('M-18 180L-20 292', 34, p) + linea('M18 180L20 292', 34, p);
    const zap = `<path d="M-42 306q2-14 20-14h18v18h-38zM42 306q-2-14-20-14H4v18h38z" fill="${abierto ? PIEL : z}"/>` + (abierto ? `<path d="M-40 309h36M4 309h36M-30 296l12 8M30 296l-12 8" stroke="${z}" stroke-width="4"/>` : '');
    const brazo = (r, m) => { const col = corta ? PIEL : blanco ? '#ffffff' : manga; const pts = r.match(/-?\d+/g).map(Number); return (blanco && !corta ? linea(r, 27, '#b4b6bb') : '') + linea(r, corta ? 18 : 23, col) + (corta ? linea(`M${pts[0]} ${pts[1]}L${(pts[0] + pts[2]) / 2} ${(pts[1] + pts[3]) / 2}`, 27, ropa === 'chaleco' ? d : manga) : '') + (m ? punto(m[0], m[1], 12, PIEL) : ''); };
    const atras = brazos === 'cruzados' || brazos === 'telefono' || brazos === 'juntas' || brazos === 'señala';
    const brz = brazo(B[0], B[2]) + brazo(B[1], B[3]) + (brazos === 'telefono' ? '<rect x="-6" y="62" width="21" height="36" rx="4" fill="#111" stroke="#fff" stroke-width="2"/>' : '');
    const torso = `<path d="M-48 60Q-50 2 0-2Q50 2 48 60L42 186H-42z" fill="${ropa === 'chaleco' ? d : c}"${borde}/>`;
    const cuello = `<path d="M-11-22h22v26q-11 12-22 0z" fill="${PIEL}"/>`;
    const det = {
      playera: `<path d="M-18-4Q0 18 18-4" fill="none" stroke="${manga}" stroke-width="4"/>`,
      sueter: `<path d="M-19-4L0 26L19-4L11-7Q0 8-11-7z" fill="${d}"/>`,
      camisa: `<path d="M-20-4L0 24L20-4L11-8Q0 8-11-8z" fill="${blanco ? '#ecedef' : manga}"/><path d="M0 24V184" stroke="${blanco ? '#b4b6bb' : manga}" stroke-width="2.5"/>`,
      blazer: `<path d="M-22-2L0 100L22-2L11-8Q0 8-11-8z" fill="${d}"/><path d="M-22-3L0 104L-34 42zM22-3L0 104L34 42z" fill="${manga}"/><path d="M0 104V186" stroke="${manga}" stroke-width="3"/>`,
      traje: `<path d="M-22-2L0 92L22-2L11-8Q0 8-11-8z" fill="${d}"/>${corbata ? '<path d="M-6 8h12l5 58-11 16-11-16z" fill="#e30613"/>' : ''}<path d="M-22-3L0 96L-34 40zM22-3L0 96L34 40z" fill="${manga}"/>${punto(0, 118, 3.5, '#b4b6bb')}${punto(0, 142, 3.5, '#b4b6bb')}`,
      chaleco: `<path d="M-44 40Q-44 6-16 0L-8 60V186H-42zM44 40Q44 6 16 0L8 60V186H42z" fill="${c}"/><path d="M-43 96h35M8 96h35M-43 130h35M8 130h35" stroke="#fff" stroke-width="8"/>`
    }[ropa];
    return `<g transform="translate(${x} ${y}) scale(${espejo ? -s : s} ${s})">${pier}${zap}<g transform="rotate(${lean} 0 180)">${atras ? '' : brz}${torso}${cuello}${det}${atras ? brz : ''}<g transform="translate(0 -48)">${cabeza(cab)}</g></g></g>`;
  };
  const texto = (x, y, t, z = 14, f = '#2b2b2e', b = 600, a = 'middle') => String(t).split('|').map((l, i) => `<text x="${x}" y="${y + i * (z + 4)}" font-size="${z}" fill="${f}" font-weight="${b}" text-anchor="${a}">${l}</text>`).join('');
  const globo = (x, y, w, t, f = '#fff') => { const h = String(t).split('|').length * 18 + 16; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${f}" stroke="#8b8d92" stroke-width="2"/>${texto(x + w / 2, y + 22, t, 14)}`; };
  const lienzo = (w, h, c, alt = 'Escena') => `<svg class="red" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}" style="width:100%;height:auto;display:block;margin-bottom:12px">${c}</svg>`;
  /* Radar de cinco componentes. v: [presencia, comunicación, conducta, competencia, huella] */
  const radar = (v, rojo = -1) => {
    const n = ['Presencia', 'Comunicación', 'Conducta', 'Competencia', 'Huella digital'], cx = 200, cy = 142, r = 96, p = (i, k) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [cx + Math.cos(a) * r * k / 10, cy + Math.sin(a) * r * k / 10].map(q => q.toFixed(1)); };
    return lienzo(490, 260, '<g transform="translate(45 0)">' + [2.5, 5, 7.5, 10].map(k => `<path d="M${n.map((_, i) => p(i, k).join(' ')).join('L')}Z" fill="none" stroke="#d9dadd" stroke-width="1.6"/>`).join('') + `<path d="M${v.map((k, i) => p(i, k).join(' ')).join('L')}Z" fill="#e30613" fill-opacity=".18" stroke="#e30613" stroke-width="3.5" stroke-linejoin="round"/>` + v.map((k, i) => { const [a, b] = p(i, k); return punto(a, b, i === rojo ? 8 : 5, i === rojo ? '#2b2b2e' : '#e30613'); }).join('') + [[200, 32, 'middle'], [302, 110, 'start'], [262, 240, 'start'], [138, 240, 'end'], [98, 110, 'end']].map(([x, y, a], i) => texto(x, y, `${n[i]} ${v[i]}`, 14, '#2b2b2e', 700, a)).join('') + '</g>', 'Radar con cinco componentes: ' + n.map((q, i) => q + ' ' + v[i]).join(', '));
  };
  INSUCO.figura = { persona, cabeza, texto, globo, lienzo, radar, linea, punto };
})();
