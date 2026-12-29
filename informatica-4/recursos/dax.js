/* Modelo de Papelería Nova y evaluador de un subconjunto de DAX para las actividades de Informática IV.
   Cubre contexto de fila, contexto de filtro, transición de contexto, CALCULATE e inteligencia de tiempo. */
(raiz => {
  const dia = (a, m, d) => Math.round(Date.UTC(a, m - 1, d) / 864e5) + 25569, deSerie = n => new Date((n - 25569) * 864e5);
  const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const Producto = [['P1', 'Bolígrafos', 'Escritura', 54], ['P2', 'Resma carta', 'Papel', 77], ['P3', 'Engrapadora', 'Oficina', 117], ['P4', 'Plumones', 'Escritura', 84], ['P5', 'Cuaderno', 'Papel', 27], ['P6', 'Archivero', 'Oficina', 900]].map(([ProductoID, Producto, c, Costo]) => ({ ProductoID, Producto, 'Categoría': c, Costo }));
  const Sucursal = [['S1', 'Centro', 'Ana Ruiz'], ['S2', 'Norte', 'Luis Mora'], ['S3', 'Sur', 'Eva Solís']].map(([SucursalID, Sucursal, Gerente]) => ({ SucursalID, Sucursal, Gerente }));
  /* mes, día, sucursal, producto, unidades */
  const V25 = [[1, 9, 1, 2, 14], [1, 16, 2, 5, 24], [1, 23, 3, 1, 20], [2, 6, 2, 6, 1], [2, 13, 1, 4, 11], [2, 20, 3, 2, 26], [3, 6, 3, 3, 9], [3, 13, 2, 2, 25], [3, 24, 1, 1, 28], [4, 8, 1, 5, 30], [4, 15, 2, 1, 18], [4, 24, 3, 2, 12], [5, 7, 2, 4, 13], [5, 14, 3, 5, 36], [5, 22, 1, 3, 8], [6, 5, 3, 1, 15], [6, 12, 1, 2, 21], [6, 19, 2, 3, 7], [7, 8, 2, 2, 30], [7, 17, 1, 5, 80], [7, 24, 3, 4, 16], [8, 6, 1, 5, 120], [8, 13, 2, 5, 110], [8, 20, 3, 1, 45], [9, 4, 3, 2, 18], [9, 11, 2, 1, 22], [9, 25, 1, 6, 1], [10, 9, 1, 4, 9], [10, 16, 3, 5, 28], [10, 23, 2, 2, 19], [11, 6, 2, 3, 11], [11, 13, 1, 1, 26], [11, 20, 3, 6, 2], [12, 4, 3, 4, 14], [12, 11, 1, 2, 24], [12, 17, 2, 5, 32]];
  const V26 = [[1, 5, 1, 1, 12], [1, 8, 2, 2, 20], [1, 14, 3, 3, 6], [1, 21, 1, 2, 15], [2, 3, 2, 4, 10], [2, 9, 3, 5, 40], [2, 17, 1, 3, 4], [2, 25, 2, 5, 30], [3, 4, 3, 1, 25], [3, 11, 1, 2, 22], [3, 19, 2, 6, 2], [3, 27, 3, 4, 8]];
  const PRE = { P1: 90, P2: 110, P3: 180, P4: 140, P5: 45, P6: 1250 };
  const fila = (a, pre) => ([m, d, s, p, u], i) => ({ Folio: pre + String(i + 1).padStart(2, '0'), Fecha: dia(a, m, d), SucursalID: 'S' + s, ProductoID: 'P' + p, Unidades: u, Precio: PRE['P' + p] });
  const Ventas = [...V25.map(fila(2025, 'A')), ...V26.map(fila(2026, 'V'))];
  const Calendario = []; for (let f = dia(2025, 1, 1); f <= dia(2026, 12, 31); f++) { const d = deSerie(f), m = d.getUTCMonth(); Calendario.push({ Fecha: f, 'Año': d.getUTCFullYear(), MesNum: m + 1, Mes: MES[m], Trimestre: 'T' + (1 + Math.floor(m / 3)) }); }
  const Metas = [1, 2, 3].flatMap(m => [['S1', 2000], ['S2', 2300], ['S3', 2000]].map(([SucursalID, Meta]) => ({ Fecha: dia(2026, m, 1), SucursalID, Meta })));
  const T = { Ventas, Producto, Sucursal, Calendario, Metas };
  const REL = [['Ventas', 'ProductoID', 'Producto', 'ProductoID'], ['Ventas', 'SucursalID', 'Sucursal', 'SucursalID'], ['Ventas', 'Fecha', 'Calendario', 'Fecha'], ['Metas', 'SucursalID', 'Sucursal', 'SucursalID'], ['Metas', 'Fecha', 'Calendario', 'Fecha']];

  const error = m => { const e = Error(m); e.dax = m; throw e; };
  const id = (t, c) => t + '[' + c + ']', tab = k => k.slice(0, k.indexOf('['));
  const exp = {}; /* filas con claves Tabla[Columna]; Ventas y Metas incluyen las dimensiones */
  for (const t in T) exp[t] = T[t].map(r => Object.fromEntries(Object.entries(r).map(([c, v]) => [id(t, c), v])));
  REL.forEach(([h, fk, d, pk]) => { const m = new Map(exp[d].map(x => [x[id(d, pk)], x])); exp[h].forEach(r => Object.assign(r, m.get(r[id(h, fk)]))); });
  const propias = t => Object.keys(T[t][0]).map(c => id(t, c)), todas = t => Object.keys(exp[t][0]);
  const llave = (r, cols) => cols.map(c => r[c]).join('¦');
  const pasa = (r, t, F) => F.every(f => !f.cols.every(c => c in r) || f.set.has(llave(r, f.cols)));
  const unicas = (rows, cols) => { const s = new Set(), o = []; for (const r of rows) { const k = llave(r, cols); if (!s.has(k)) { s.add(k); o.push(Object.fromEntries(cols.map(c => [c, r[c]]))); } } return o; };
  const filtro = tv => ({ cols: tv.cols, set: new Set(tv.rows.map(r => llave(r, tv.cols))) });
  const poner = (F, f) => [...F.filter(x => !(x.cols.every(c => f.cols.includes(c)) || (f.cols.includes('Calendario[Fecha]') && x.cols.every(c => tab(c) === 'Calendario')))), f];

  /* ---- Lectura de la fórmula ---- */
  function leer(s) {
    s = s.replace(/^\s*[^="[(]*?(?::=|=(?!=))/, m => /[<>]/.test(m) ? m : ''); s = s.replace(/^\s*=/, '');
    const tk = [], re = /\s*(?:("(?:[^"]|"")*")|(\d+(?:\.\d+)?)|('[^']+'|[\p{L}_][\p{L}\p{N}_.]*)|(\[[^\]]+\])|(<>|<=|>=|&&|\|\||[-+*/&=<>(),;{}]))/uy; let m;
    while (re.lastIndex < s.length) { const p = re.lastIndex; if (!(m = re.exec(s))) { if (/^\s*$/.test(s.slice(p))) break; error('No se reconoce «' + s.slice(p).trim()[0] + '».'); } tk.push(m[1] ? { k: 's', v: m[1].slice(1, -1).replace(/""/g, '"') } : m[2] ? { k: 'n', v: +m[2] } : m[3] ? { k: 'i', v: m[3].replace(/'/g, '') } : m[4] ? { k: 'c', v: m[4].slice(1, -1) } : { k: 'o', v: m[5] === ';' ? ',' : m[5] }); }
    if (!tk.length) error('Escribe una fórmula.');
    let i = 0; const ver = v => tk[i]?.k === 'o' && tk[i].v === v, come = v => ver(v) ? i++ : error(tk[i] ? `Se esperaba «${v}» antes de «${tk[i].v}».` : `Falta «${v}» al final.`);
    const nivel = [['||'], ['&&'], ['=', '<>', '<', '>', '<=', '>='], ['&'], ['+', '-'], ['*', '/']];
    const bin = n => { if (n === nivel.length) return uni(); let a = bin(n + 1); for (;;) { if (tk[i]?.k === 'o' && nivel[n].includes(tk[i].v)) { const o = tk[i++].v; a = { t: 'b', o, a, b: bin(n + 1) }; } else if (n === 2 && tk[i]?.k === 'i' && tk[i].v.toUpperCase() === 'IN') { i++; a = { t: 'in', a, b: uni() }; } else return a; } };
    const uni = () => { if (ver('-')) { i++; return { t: 'b', o: '-', a: { t: 'n', v: 0 }, b: uni() }; } return pri(); };
    const pri = () => {
      const x = tk[i]; if (!x) error('La fórmula está incompleta.');
      if (x.k === 'n' || x.k === 's') { i++; return { t: 'n', v: x.v }; }
      if (x.k === 'c') { i++; return { t: 'm', v: x.v }; }
      if (ver('(')) { i++; const e = expr(); come(')'); return e; }
      if (ver('{')) { i++; const a = []; do a.push(expr()); while (ver(',') && ++i); come('}'); return { t: 'l', a }; }
      if (x.k === 'i') { i++; if (tk[i]?.k === 'c') return { t: 'c', v: id(x.v, tk[i++].v), T: x.v }; if (ver('(')) { i++; const a = []; if (!ver(')')) do a.push(expr()); while (ver(',') && ++i); come(')'); return { t: 'f', f: x.v.toUpperCase(), a }; } return { t: 'i', v: x.v }; }
      error(`No se esperaba «${x.v}».`);
    };
    const expr = () => { if (tk[i]?.k === 'i' && tk[i].v.toUpperCase() === 'VAR') { const vs = []; while (tk[i]?.k === 'i' && tk[i].v.toUpperCase() === 'VAR') { i++; const n = tk[i++]?.v; come('='); vs.push([n, bin(0)]); } if (tk[i++]?.v?.toString().toUpperCase() !== 'RETURN') error('Después de VAR falta RETURN.'); return { t: 'v', vs, r: bin(0) }; } return bin(0); };
    const e = expr(); if (i < tk.length) error(`Sobra «${tk[i].v}» o falta un operador.`); return e;
  }

  /* ---- Evaluación. x: {F filtros, S filtros de segmentación, R filas activas, M medidas, V variables} ---- */
  const num = v => v === null || v === '' ? 0 : v === true ? 1 : v === false ? 0 : v;
  const tablaDe = (t, x) => { if (!T[t]) error(`No existe la tabla «${t}».`); return { cols: todas(t), base: t, rows: exp[t].filter(r => pasa(r, t, x.F)) }; };
  const colOk = k => { if (!T[tab(k)]) error(`No existe la tabla «${tab(k)}».`); if (!propias(tab(k)).includes(k)) error(`No existe la columna ${k}.`); return k; };
  const fechas = (x, f) => { const r = exp.Calendario.filter(r => pasa(r, 'Calendario', x.F)).map(r => r['Calendario[Fecha]']); return { cols: ['Calendario[Fecha]'], rows: f(r).map(v => ({ 'Calendario[Fecha]': v })) }; };
  const mover = (n, q, m) => { const d = deSerie(n), D = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + q * m, 1)), fin = new Date(Date.UTC(D.getUTCFullYear(), D.getUTCMonth() + 1, 0)).getUTCDate(); return dia(D.getUTCFullYear(), D.getUTCMonth() + 1, Math.min(d.getUTCDate(), fin)); };
  const ytd = r => { if (!r.length) return []; const u = Math.max(...r), a = dia(deSerie(u).getUTCFullYear(), 1, 1); return Array.from({ length: u - a + 1 }, (_, i) => a + i); };
  const colFecha = n => n?.t === 'c' && n.v === 'Calendario[Fecha]' || error('Las funciones de tiempo necesitan la columna Calendario[Fecha].');
  function tabla(n, x) {
    if (n.t === 'i') { if (x.V[n.v]?.rows) return x.V[n.v]; return tablaDe(n.v, x); }
    if (n.t !== 'f') error('Aquí se espera una tabla.');
    const a = n.a;
    switch (n.f) {
      case 'FILTER': { const t = tabla(a[0], x); return { ...t, rows: t.rows.filter(r => ev(a[1], conFila(x, r, t))) }; }
      case 'ALL': case 'REMOVEFILTERS': case 'ALLNOBLANKROW': return a[0].t === 'i' ? tablaDe(a[0].v, { F: [] }) : { cols: a.map(c => colOk(c.v)), rows: unicas(exp[tab(a[0].v)], a.map(c => c.v)) };
      case 'ALLSELECTED': return tabla({ ...n, f: 'ALL' }, x).base ? tablaDe(a[0].v, { F: x.S }) : { cols: a.map(c => c.v), rows: unicas(tablaDe(tab(a[0].v), { F: x.S }).rows, a.map(c => c.v)) };
      case 'VALUES': case 'DISTINCT': if (a[0].t === 'i') return tablaDe(a[0].v, x); colOk(a[0].v); return { cols: [a[0].v], rows: unicas(tablaDe(tab(a[0].v), x).rows, [a[0].v]) };
      case 'RELATEDTABLE': return tablaDe(a[0].v, { F: contexto(x).F });
      case 'CALCULATETABLE': return tabla(a[0], calcula(a.slice(1), x));
      case 'DATESYTD': colFecha(a[0]); return fechas(x, ytd);
      case 'SAMEPERIODLASTYEAR': colFecha(a[0]); return fechas(x, r => [...new Set(r.map(f => mover(f, -1, 12)))]);
      case 'PREVIOUSMONTH': colFecha(a[0]); return fechas(x, r => { if (!r.length) return []; const p = mover(Math.min(...r), -1, 1), m = deSerie(p); return exp.Calendario.map(q => q['Calendario[Fecha]']).filter(f => { const d = deSerie(f); return d.getUTCMonth() === m.getUTCMonth() && d.getUTCFullYear() === m.getUTCFullYear(); }); });
      case 'DATEADD': { colFecha(a[0]); const q = ev(a[1], x), u = { MONTH: 1, QUARTER: 3, YEAR: 12 }[a[2]?.v?.toUpperCase()] || error('El intervalo debe ser MONTH, QUARTER o YEAR.'); return fechas(x, r => { const s = new Set(r), o = []; for (const c of exp.Calendario) { const f = c['Calendario[Fecha]'], g = mover(f, -q, u); if (s.has(g)) o.push(f); } return o; }); }
    }
    error(FN[n.f] || ['CALCULATE', 'SUMX'].includes(n.f) ? `${n.f} devuelve un valor y aquí se espera una tabla.` : `La función ${n.f} no está disponible en este simulador.`);
  }
  const conFila = (x, r, t) => ({ ...x, R: [...x.R, { r, cols: t.cols, base: t.base }] });
  const contexto = x => { let F = x.F; for (const { r, cols } of x.R) for (const c of cols) F = poner(F, { cols: [c], set: new Set([String(r[c])]) }); return { ...x, F, R: [] }; };
  const colsDe = n => { const s = new Set(); (function w(n) { if (!n || typeof n !== 'object') return; if (n.t === 'm') error('Una condición simple de CALCULATE no puede usar una medida. Usa FILTER.'); if (n.t === 'f' && ['SUM', 'MAX', 'MIN', 'CALCULATE', 'AVERAGE'].includes(n.f)) return; if (n.t === 'c') s.add(colOk(n.v)); Object.values(n).forEach(v => Array.isArray(v) ? v.forEach(w) : w(v)); })(n); return [...s]; };
  function calcula(args, x) {
    const y = contexto(x); let F = y.F, quita = [], pone = [];
    for (let n of args) {
      let keep = false; if (n.t === 'f' && n.f === 'KEEPFILTERS') { keep = true; n = n.a[0]; }
      if (n.t === 'f' && ['ALL', 'REMOVEFILTERS', 'ALLSELECTED', 'ALLEXCEPT'].includes(n.f)) {
        let cs; if (!n.a.length) cs = null; else if (n.f === 'ALLEXCEPT') { const q = n.a.slice(1).map(c => colOk(c.v)); cs = todas(n.a[0].v).filter(c => !q.includes(c)); } else if (n.a[0].t === 'i') { if (!T[n.a[0].v]) error(`No existe la tabla «${n.a[0].v}».`); cs = todas(n.a[0].v); } else cs = n.a.map(c => colOk(c.v));
        quita.push([cs, n.f === 'ALLSELECTED']); continue;
      }
      if (n.t === 'b' || n.t === 'in' || (n.t === 'f' && n.f === 'NOT')) { const cs = colsDe(n); if (!cs.length) error('El filtro debe mencionar una columna.'); if (new Set(cs.map(tab)).size > 1) error('Un filtro simple solo puede usar columnas de una tabla.'); const t = { cols: cs, rows: unicas(exp[tab(cs[0])], cs) }; pone.push([filtro({ cols: cs, rows: t.rows.filter(r => ev(n, conFila({ ...x, R: [] }, r, t))) }), keep]); continue; }
      if (n.t === 'n' || n.t === 'm' || n.t === 'c') error('El filtro de CALCULATE debe ser una condición o una tabla.');
      pone.push([filtro(tabla(n, x)), keep]);
    }
    for (const [cs, sel] of quita) { F = cs ? F.filter(f => !f.cols.every(c => cs.includes(c))) : []; if (sel) for (const f of x.S) if (!cs || f.cols.every(c => cs.includes(c))) F = [...F, f]; }
    for (const [f, k] of pone) F = k ? [...F, f] : poner(F, f);
    return { ...y, F };
  }
  const agrega = { SUM: v => v.length ? v.reduce((a, b) => a + num(b), 0) : null, AVERAGE: v => v.length ? v.reduce((a, b) => a + num(b), 0) / v.length : null, MIN: v => v.length ? v.reduce((a, b) => a < b ? a : b) : null, MAX: v => v.length ? v.reduce((a, b) => a > b ? a : b) : null, COUNT: v => v.length || null };
  const FN = {
    COUNTROWS: (a, x) => (a.length ? tabla(a[0], x) : error('COUNTROWS necesita una tabla.')).rows.length || null,
    DISTINCTCOUNT: (a, x) => tabla({ t: 'f', f: 'VALUES', a }, x).rows.length || null,
    DIVIDE: (a, x) => { const p = ev(a[0], x), q = num(ev(a[1], x)); return q ? p === null ? null : num(p) / q : a[2] ? ev(a[2], x) : null; },
    IF: (a, x) => ev(a[0], x) ? ev(a[1], x) : a[2] ? ev(a[2], x) : null,
    SWITCH: (a, x) => { const v = ev(a[0], x); let i = 1; for (; i + 1 < a.length; i += 2) if (ev(a[i], x) === v) return ev(a[i + 1], x); return i < a.length ? ev(a[i], x) : null; },
    CALCULATE: (a, x) => { if (!a.length) error('CALCULATE necesita una expresión.'); return ev(a[0], calcula(a.slice(1), x)); },
    TOTALYTD: (a, x) => { colFecha(a[1]); return ev(a[0], calcula([{ t: 'f', f: 'DATESYTD', a: [a[1]] }], x)); },
    RELATED: (a, x) => { const q = x.R.at(-1); if (!q) error('RELATED necesita un contexto de fila.'); colOk(a[0].v); if (!(a[0].v in q.r)) error(`Desde ${q.base || 'esta tabla'} no se llega a ${a[0].v} por el lado uno.`); return q.r[a[0].v]; },
    HASONEVALUE: (a, x) => tabla({ t: 'f', f: 'VALUES', a }, x).rows.length === 1,
    SELECTEDVALUE: (a, x) => { const r = tabla({ t: 'f', f: 'VALUES', a: [a[0]] }, x).rows; return r.length === 1 ? r[0][a[0].v] : a[1] ? ev(a[1], x) : null; },
    RANKX: (a, x) => { const t = tabla(a[0], x), yo = num(ev(a[1], x)); return 1 + t.rows.filter(r => num(ev(a[1], conFila(x, r, t))) > yo + 1e-9).length; },
    ISBLANK: (a, x) => ev(a[0], x) === null, BLANK: () => null, TRUE: () => true, FALSE: () => false, NOT: (a, x) => !ev(a[0], x), AND: (a, x) => !!ev(a[0], x) && !!ev(a[1], x), OR: (a, x) => !!ev(a[0], x) || !!ev(a[1], x),
    COALESCE: (a, x) => { for (const n of a) { const v = ev(n, x); if (v !== null) return v; } return null; },
    ROUND: (a, x) => { const p = 10 ** num(ev(a[1], x)); return Math.round(num(ev(a[0], x)) * p) / p; }, ABS: (a, x) => Math.abs(num(ev(a[0], x))),
    YEAR: (a, x) => deSerie(ev(a[0], x)).getUTCFullYear(), MONTH: (a, x) => deSerie(ev(a[0], x)).getUTCMonth() + 1
  };
  for (const f in agrega) { FN[f] = (a, x) => { if (a[0]?.t !== 'c') error(`${f} recibe una sola columna. Para multiplicar antes de resumir usa ${f}X.`); colOk(a[0].v); return agrega[f](tablaDe(tab(a[0].v), x).rows.map(r => r[a[0].v])); }; FN[f + 'X'] = (a, x) => { if (a.length < 2) error(`${f}X necesita una tabla y una expresión.`); const t = tabla(a[0], x); return agrega[f](t.rows.map(r => ev(a[1], conFila(x, r, t))).filter(v => v !== null)); }; }
  function ev(n, x) {
    switch (n.t) {
      case 'n': return n.v;
      case 'm': { if (n.v in x.M) return ev(leer(x.M[n.v]), { ...contexto(x), V: {} }); if (x.V['@' + n.v] !== undefined) return x.V['@' + n.v]; error(`No existe la medida [${n.v}]. Si es una columna, escribe también su tabla.`); }
      case 'c': { colOk(n.v); for (const q of [...x.R].reverse()) if (n.v in q.r) { if (q.base && q.base !== n.T) error(`${n.v} está en otra tabla. Usa RELATED.`); return q.r[n.v]; } error(`${n.v} no tiene un solo valor aquí: no hay contexto de fila. Usa una función como SUM.`); }
      case 'i': if (x.V[n.v] !== undefined) return x.V[n.v]; error(`No se reconoce «${n.v}». Los textos van entre comillas.`);
      case 'v': { const V = { ...x.V }; for (const [k, e] of n.vs) { let v; try { v = ev(e, { ...x, V }); } catch (q) { v = tabla(e, { ...x, V }); } V[k] = v; } return ev(n.r, { ...x, V }); }
      case 'in': { const v = ev(n.a, x); return n.b.t === 'l' ? n.b.a.some(q => ev(q, x) === v) : tabla(n.b, x).rows.some(r => Object.values(r)[0] === v); }
      case 'f': if (FN[n.f]) return FN[n.f](n.a, x); if (['FILTER', 'ALL', 'VALUES', 'DISTINCT', 'ALLSELECTED', 'DATESYTD', 'SAMEPERIODLASTYEAR', 'DATEADD', 'PREVIOUSMONTH', 'CALCULATETABLE', 'REMOVEFILTERS', 'RELATEDTABLE'].includes(n.f)) error(`${n.f} devuelve una tabla. Una medida debe devolver un valor.`); error(`No se reconoce la función ${n.f}.`);
      case 'b': {
        const a = ev(n.a, x); if (n.o === '&&') return !!a && !!ev(n.b, x); if (n.o === '||') return !!a || !!ev(n.b, x); const b = ev(n.b, x), t = typeof a === 'string' || typeof b === 'string';
        if (n.o === '&') return String(a ?? '') + String(b ?? '');
        if ('+-*/'.includes(n.o) && t) error('No se puede operar con textos.');
        if (t && a !== null && b !== null && typeof a !== typeof b) error('Se compara un texto con un número.');
        switch (n.o) { case '+': return a === null && b === null ? null : num(a) + num(b); case '-': return a === null && b === null ? null : num(a) - num(b); case '*': return a === null || b === null ? null : num(a) * num(b); case '/': return a === null ? null : num(a) / num(b); }
        const p = t ? a ?? '' : num(a), q = t ? b ?? '' : num(b); return { '=': p === q, '<>': p !== q, '<': p < q, '>': p > q, '<=': p <= q, '>=': p >= q }[n.o];
      }
      case 'l': error('Una lista entre llaves se usa con IN.');
    }
  }
  /* API. cond: {'Producto[Categoría]': ['Papel']} */
  const aF = c => Object.entries(c || {}).map(([k, v]) => ({ cols: [k], set: new Set([].concat(v).map(String)) }));
  const medida = (f, M = {}, visual = {}, seg = {}) => { const S = aF(seg); return ev(leer(f), { F: [...S, ...aF(visual)], S, R: [], M, V: {} }); };
  const columna = (f, t, M = {}) => { const n = leer(f), cols = todas(t); return exp[t].map(r => ev(n, { F: [], S: [], R: [{ r, cols, base: t }], M, V: {} })); };
  const valores = (k, seg) => unicas(tablaDe(tab(k), { F: aF(seg) }).rows, [k]).map(r => r[k]);
  raiz.DAX = { T, medida, columna, valores, leer, dia, deSerie, MES };
})(typeof window === 'undefined' ? module.exports : window);
