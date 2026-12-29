/* Dinámicas de inteligencia de negocios para Informática IV: medidas DAX, pasos de Power Query y expresiones de M. */
(() => {
  const { esc, respuesta, subir } = INSUCO;
  const M = { 'Total ventas': 'SUMX(Ventas, Ventas[Unidades] * Ventas[Precio])', 'Costo total': 'SUMX(Ventas, Ventas[Unidades] * RELATED(Producto[Costo]))', 'Unidades vendidas': 'SUM(Ventas[Unidades])', 'Margen': '[Total ventas] - [Costo total]', 'Meta': 'SUM(Metas[Meta])' };
  const Y26 = { 'Calendario[Año]': 2026 };
  const sol = f => f.replace(/^[^=()"]*:?=\s*/, '');
  const ver = (v, p) => v === null || v === undefined ? '' : typeof v === 'number' ? p ? (v * 100).toLocaleString('es-MX', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%' : v.toLocaleString('es-MX', { maximumFractionDigits: 2 }) : v === true ? 'Verdadero' : v === false ? 'Falso' : String(v);
  const uno = (f, vis, seg) => { try { return { v: DAX.medida(sol(f), M, vis, seg) }; } catch (e) { return { e: e.dax || 'No se puede leer la fórmula. Revisa paréntesis, comas y comillas.' }; } };
  const igual = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 : a === b;
  const celdas = (enc, filas, cls = '') => `<div class="hoja-xl ${enc.length > 5 ? 'ancha ' : ''}${cls}"><table><tr class="enc-pq">${enc.map(x => `<td class="cab-xl">${x}</td>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => v && v.h !== undefined ? v.h : `<td class="${typeof v === 'number' ? 'n' : ''}">${esc(ver(v))}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* ---- Escribir una medida y ver su valor en cada fila. retos: {t, k columna de filas, sol, seg?, nota?, base?, pct?, usa?, falta?, pista, e, fichas} ---- */
  const dax = (retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const paso = () => {
      if (i >= retos.length) return api.terminar();
      const R = retos[i], seg = R.seg || Y26, ks = DAX.valores(R.k, seg).filter(v => !R.solo || R.solo.includes(v)), vis = [...ks.map(v => ({ [R.k]: v })), {}], meta = vis.map(v => uno(R.sol, v, seg).v); let n = 0, listo = false;
      api.parcial(i / retos.length);
      const base = R.base === undefined ? ['Total ventas'] : R.base;
      zona.innerHTML = `<div class="reto"><small>Medida ${i + 1} de ${retos.length}</small><strong>${esc(R.t)}</strong></div>${R.nota ? `<p class="guia">${esc(R.nota)}</p>` : ''}<div class="efecto"></div><form class="formula dax"><label class="campo">Tu medida =<textarea rows="3" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></label><div class="fichas-dax" aria-label="Insertar en la fórmula">${R.fichas.map(f => `<button type="button" class="opc" data-x="${esc(f)}">${esc(f)}</button>`).join('')}</div><button class="btn">Comprobar</button></form><div class="pie" role="status"></div>`;
      subir(zona);
      const inp = zona.querySelector('textarea'), ef = zona.querySelector('.efecto'), pie = zona.querySelector('.pie');
      const calc = () => vis.map(v => inp.value.trim() ? uno(inp.value.trim(), v, seg) : { v: null });
      const pinta = () => { const r = calc(), vacio = !inp.value.trim(); ef.innerHTML = celdas([R.k.replace(/.*\[|\]/g, ''), ...base, 'Meta del reto', 'Tu medida'], vis.map((v, j) => { const nom = j === ks.length ? 'Total' : ks[j], bien = !vacio && !r[j].e && igual(r[j].v, meta[j]); return [{ h: `<td>${j === ks.length ? '<b>Total</b>' : esc(nom)}</td>` }, ...base.map(b => uno('[' + b + ']', v, seg).v), { h: `<td class="n">${esc(ver(meta[j], R.pct))}</td>` }, { h: `<td class="n" style="font-weight:700;background:${vacio ? '#fff' : r[j].e ? '#fdecee' : bien ? '#e7f3ea' : '#fdecee'}">${r[j].e ? 'Error' : esc(ver(r[j].v, R.pct))}</td>` }]; })); return r; };
      zona.querySelectorAll('.opc').forEach(b => b.onclick = () => { if (listo) return; const s = inp.selectionStart ?? inp.value.length; inp.setRangeText(b.dataset.x, s, inp.selectionEnd ?? s, 'end'); inp.focus({ preventScroll: true }); pinta(); });
      inp.oninput = pinta; pinta();
      zona.querySelector('form').onsubmit = ev => {
        ev.preventDefault(); if (listo) { i++; return paso(); }
        const f = inp.value.trim(), r = pinta(); if (!f) { pie.innerHTML = respuesta(false, 'Falta la fórmula', 'Escribe la medida o usa los botones para insertar sus partes.'); return; } if (!zona.dataset.nc) n++;
        const er = r.find(x => x.e), bien = !er && r.every((x, j) => igual(x.v, meta[j]));
        /* Se repite con 2025 para rechazar números escritos a mano */
        const otra = bien && vis.every(v => { const a = uno(f, v, { 'Calendario[Año]': 2025 }), b = uno(R.sol, v, { 'Calendario[Año]': 2025 }); return !a.e && igual(a.v, b.v); }), firme = bien && otra && (!R.usa || R.usa.test(f));
        if (firme) { listo = true; inp.disabled = true; api.sumar(n === 1 ? valor : Math.ceil(valor * .6)); pie.innerHTML = respuesta(true, 'Correcto', R.e); const b = zona.querySelector('form .btn'); b.textContent = i + 1 < retos.length ? 'Siguiente medida' : 'Terminar nivel'; b.focus({ preventScroll: true }); }
        else pie.innerHTML = respuesta(false, er ? 'La fórmula no se puede calcular' : bien ? 'Coincide, pero falta algo' : 'Todavía no', (er ? er.e : bien ? (otra ? R.falta : 'Con los datos de 2025 da otro resultado. Usa columnas y medidas, no números escritos a mano.') : 'Compara fila por fila tu columna con la meta.') + (n > 1 ? ' Pista: ' + R.pista : '') + (n > 3 ? ' Una solución es ' + R.sol : ''));
      };
    };
    paso();
  }, { max: retos.length * valor, prueba(zona) { for (const R of retos) { const p = (x, nc) => { if (nc) zona.dataset.nc = 1; else delete zona.dataset.nc; const q = zona.querySelector('textarea'); q.value = x; q.oninput(); zona.querySelector('form').requestSubmit(); }; for (const x of ['zzz', '1', R.trampa].filter(Boolean)) { p(x, 1); if (zona.querySelector('.resp.ok')) throw Error('acepta ' + x + ' en ' + R.t); } p('Mi medida = ' + R.sol); if (!zona.querySelector('.resp.ok')) throw Error('dax ' + R.t + ': ' + zona.querySelector('.resp')?.textContent); zona.querySelector('form').requestSubmit(); } } });

  /* ---- Pasos aplicados. casos: {t, nota?, c nombres, y tipos, r filas, ops:[{k, n, d, f(tabla)->tabla}], sol:[k], ok(tabla)->'' o mensaje, e} ---- */
  const pasos = (casos, { valor = 20 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const paso = () => {
      if (i >= casos.length) return api.terminar();
      const C = casos[i]; let ap = [], n = 0, listo = false, pie = ''; api.parcial(i / casos.length);
      const hasta = l => { let t = { c: [...C.c], y: [...C.y], r: C.r.map(f => [...f]) }; for (const k of l) { t = C.ops.find(o => o.k === k).f({ c: [...t.c], y: [...t.y], r: t.r.map(f => [...f]) }); } return t; };
      const pinta = () => {
        const t = hasta(ap);
        zona.innerHTML = `<div class="reto"><small>Consulta ${i + 1} de ${casos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<p class="nota">${t.r.length} filas y ${t.c.length} columnas</p>${celdas(t.c.map((x, j) => `<small class="tipo">${esc(t.y[j])}</small> ${esc(x)}`), t.r.map(f => f.map(v => v === null ? { h: '<td class="nulo">null</td>' } : v && v.err ? { h: '<td class="err">Error</td>' } : v)))}<div class="lab"><div><h3>Transformaciones</h3><div class="ops chicas">${C.ops.map(o => `<button class="op" data-k="${o.k}" ${listo || ap.includes(o.k) ? 'disabled' : ''}><b>${esc(o.n)}</b>${o.d ? `<small>${esc(o.d)}</small>` : ''}</button>`).join('')}</div></div><div class="panel"><h3>Pasos aplicados</h3><ol class="aplicados"><li>Origen</li>${ap.map((k, j) => `<li>${esc(C.ops.find(o => o.k === k).n)}${listo ? '' : ` <button class="quita" data-j="${j}" aria-label="Eliminar el paso ${j + 1}">×</button>`}</li>`).join('')}</ol><div class="fila"><button class="btn revisa">${listo ? i + 1 < casos.length ? 'Siguiente consulta' : 'Terminar nivel' : 'Cerrar y cargar'}</button></div><div class="pie" role="status">${pie}</div></div></div>`;
        zona.querySelectorAll('.op').forEach(b => b.onclick = () => { ap.push(b.dataset.k); pie = ''; pinta(); });
        zona.querySelectorAll('.quita').forEach(b => b.onclick = () => { ap.splice(+b.dataset.j, 1); pie = ''; pinta(); });
        zona.querySelector('.revisa').onclick = () => {
          if (listo) { i++; return paso(); }
          if (!zona.dataset.nc) n++; const m = C.ok(hasta(ap), ap); if (!m) { listo = true; api.sumar(n === 1 ? valor : n < 4 ? Math.ceil(valor * .6) : Math.ceil(valor * .3)); }
          pie = respuesta(!m, m ? 'Todavía no' : 'Consulta lista', m ? m + (n > 3 ? ' Una solución: ' + C.sol.map(k => C.ops.find(o => o.k === k).n).join('; ') + '.' : '') : C.e); pinta(); zona.querySelector('.pie').scrollIntoView({ block: 'nearest' });
        };
      };
      pinta(); subir(zona);
    };
    paso();
  }, { max: casos.length * valor, prueba(zona) { for (const C of casos) { zona.dataset.nc = 1; zona.querySelector(".revisa").click(); delete zona.dataset.nc; if (zona.querySelector('.resp.ok')) throw Error('acepta sin pasos: ' + C.t); for (const k of C.sol) zona.querySelector(`.op[data-k="${k}"]`).click(); zona.querySelector('.revisa').click(); if (!zona.querySelector('.resp.ok')) throw Error(C.t + ': ' + zona.querySelector('.resp').textContent); zona.querySelector('.revisa').click(); } } });
  /* Transformaciones listas para usar en pasos */
  const TR = {
    encabezado: t => ({ c: t.r[0].map(v => String(v ?? 'Column')), y: t.y, r: t.r.slice(1) }),
    quita: f => t => ({ ...t, r: t.r.filter((x, i) => !f(x, i, t)) }),
    cada: (c, f, y) => t => { const j = t.c.indexOf(c); if (j < 0) return t; return { c: t.c, y: y ? t.y.map((v, k) => k === j ? y : v) : t.y, r: t.r.map(q => q.map((v, k) => k === j ? f(v, q) : v)) }; },
    unicos: c => t => { const j = t.c.indexOf(c), s = new Set(); if (j < 0) return t; return { ...t, r: t.r.filter(f => s.has(f[j]) ? false : s.add(f[j])) }; },
    aNumero: v => v === null || v === '' ? null : typeof v === 'number' ? v : isNaN(v) ? { err: 1 } : +v,
    aFecha: v => { const m = /^(\d\d?)\/(\d\d?)\/(\d{4})$/.exec(v || ''); return v === null || v === '' ? null : m && +m[2] < 13 ? v : { err: 1 }; },
    suma: (t, c) => t.r.reduce((a, f) => a + (typeof f[t.c.indexOf(c)] === 'number' ? f[t.c.indexOf(c)] : 0), 0)
  };

  /* ---- Expresiones de M evaluadas en cada fila. Admite [Campo], textos, números, if then else, and, or, not, & y algunas funciones ---- */
  const FM = { 'Text.Upper': s => s.toUpperCase(), 'Text.Lower': s => s.toLowerCase(), 'Text.Trim': s => s.trim(), 'Text.Proper': s => s.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()), 'Text.Start': (s, n) => s.slice(0, n), 'Text.Length': s => s.length, 'Text.From': v => String(v), 'Number.Round': (x, d = 0) => Math.round(x * 10 ** d) / 10 ** d, 'Date.Month': f => +f.split('/')[1], 'Date.Year': f => +f.split('/')[2], 'Date.Day': f => +f.split('/')[0], 'Date.QuarterOfYear': f => Math.ceil(f.split('/')[1] / 3) };
  function m(texto, fila) {
    const tk = texto.replace(/^\s*(=\s*)?(each\s+)?/, '').match(/"[^"]*"|\[[^\]]*\]|\d+\.?\d*|<=|>=|<>|[A-Za-z][\w.]*|\S/g) || []; let i = 0; const mal = s => { throw Error(s); }, come = x => tk[i] === x ? i++ : mal(tk[i] === undefined ? `Falta «${x}».` : `Se esperaba «${x}» y hay «${tk[i]}».`);
    const e = () => { if (tk[i] === 'if') { i++; const c = e(); come('then'); const a = e(); come('else'); const b = e(); if (typeof c !== 'boolean') mal('La condición de if debe ser verdadera o falsa.'); return c ? a : b; } return o(); };
    const bin = (sig, ops, f) => () => { let a = sig(); while (ops.includes(tk[i])) { const p = tk[i++]; a = f(p, a, sig()); } return a; };
    const at = () => { const s = tk[i++]; if (s === undefined) mal('La expresión está incompleta.'); if (s === '(') { const v = e(); come(')'); return v; } if (s === '-') return -at(); if (s === 'not') return !at(); if (s[0] === '"') return s.length > 1 && s.at(-1) === '"' ? s.slice(1, -1) : mal('Falta cerrar comillas.'); if (/^\d/.test(s)) return +s; if (s[0] === '[') { const k = s.slice(1, -1); return k in fila ? fila[k] : mal(`No existe el campo [${k}]. M distingue mayúsculas.`); } if (s === 'true' || s === 'false') return s === 'true'; if (tk[i] === '(') { const f = FM[s] || mal(`No se reconoce ${s}. M distingue mayúsculas y minúsculas.`); i++; const a = []; if (tk[i] !== ')') do a.push(e()); while (tk[i] === ',' && ++i); come(')'); try { return f(...a); } catch { mal(`${s} recibió un tipo de dato que no acepta.`); } } mal(/^(If|IF|Then|Else)$/.test(s) ? 'En M, if, then y else van en minúsculas.' : `No se reconoce «${s}». Los campos van entre corchetes y los textos entre comillas.`); };
    const num = (a, b) => typeof a === 'number' && typeof b === 'number' || mal('No se puede operar un texto con un número.');
    const p = bin(at, ['*', '/'], (q, a, b) => (num(a, b), q === '*' ? a * b : a / b)), s = bin(p, ['+', '-', '&'], (q, a, b) => q === '&' ? typeof a === 'string' && typeof b === 'string' ? a + b : mal('& solo une textos. Convierte el número con Text.From.') : (num(a, b), q === '+' ? a + b : a - b));
    const c = bin(s, ['=', '<>', '<', '>', '<=', '>='], (q, a, b) => q === '=' ? a === b : q === '<>' ? a !== b : typeof a !== typeof b ? mal('Se compara un texto con un número.') : q === '<' ? a < b : q === '>' ? a > b : q === '<=' ? a <= b : a >= b), y = bin(c, ['and'], (_, a, b) => a && b), o = bin(y, ['or'], (_, a, b) => a || b);
    const v = e(); if (i < tk.length) mal(`Sobra «${tk[i]}».`); return v;
  }
  /* reto para XL.taller: columna nueva calculada en cada fila */
  const colM = (t, filas, s, pista, e, nom = 'Nueva') => ({ t, pide: 'Fórmula de la columna personalizada: each', sol: s, pista, e, v: x => { const C = Object.keys(filas[0]), meta = filas.map(f => m(s, f)); let r, er = ''; try { r = filas.map(f => m(x, f)); } catch (q) { er = q.message; } const vacio = !x.trim(); return { ok: !er && r.every((v, j) => v === meta[j]) && /\[/.test(x), msg: vacio ? 'Escribe la expresión.' : er || (/\[/.test(x) ? 'Compara tu columna con la meta.' : 'Usa los campos entre corchetes.'), h: celdas([...C, 'Meta', nom], filas.map((f, j) => [...C.map(k => f[k]), meta[j], { h: `<td style="font-weight:700;background:${vacio ? '#fff' : er ? '#fdecee' : r[j] === meta[j] ? '#e7f3ea' : '#fdecee'}">${vacio ? '' : er ? 'Error' : esc(ver(r[j]))}</td>` }])) }; } });

  window.BI = { M, Y26, dax, pasos, TR, m, colM, celdas, ver, medida: (f, v, s = Y26) => uno(f, v, s).v };
})();
