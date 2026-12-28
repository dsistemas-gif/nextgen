/* Intérprete didáctico de C para las actividades del libro Programación Estructurada.
   Cubre el subconjunto que usa el libro: tipos básicos, control de flujo, funciones, arreglos, apuntadores,
   estructuras, cadenas y archivos simulados en memoria. Los mensajes de error están en español. */
(function (global) {
  class ErrorC extends Error { constructor(m, l) { super(m); this.linea = l; } }
  class Salir { constructor(c) { this.c = c; } }
  const T = (k, name, sz, uns) => ({ k, name, sz, uns });
  const VOID = T('void', 'void', 1), CHAR = T('int', 'char', 1), UCHAR = T('int', 'unsigned char', 1, 1), SHORT = T('int', 'short', 2), INT = T('int', 'int', 4), UINT = T('int', 'unsigned int', 4, 1),
    LONG = T('int', 'long', 8), ULONG = T('int', 'unsigned long', 8, 1), BOOL = T('int', 'bool', 1, 1), FLOAT = T('flt', 'float', 4), DOUBLE = T('flt', 'double', 8), FILE = T('file', 'FILE', 216);
  const ptr = to => ({ k: 'ptr', to, sz: 8, name: (to.name || '') + ' *' }), arr = (of, len) => ({ k: 'arr', of, len, name: of.name + '[]' });
  const PCHAR = ptr(CHAR), PFILE = ptr(FILE), PVOID = ptr(VOID);
  const celdas = t => t.k === 'arr' ? t.len * celdas(t.of) : t.k === 'struct' ? t.n : 1;
  const alin = t => t.k === 'arr' ? alin(t.of) : t.k === 'struct' ? Math.max(1, ...t.f.map(c => alin(c.ty))) : t.sz;
  const tam = t => { if (t.k === 'arr') return t.len * tam(t.of); if (t.k !== 'struct') return t.sz; let o = 0; for (const c of t.f) { const a = alin(c.ty); o = Math.ceil(o / a) * a + tam(c.ty); } const a = alin(t); return Math.ceil(o / a) * a; };
  const num = t => t.k === 'int' || t.k === 'flt';
  const OPS = ['<<=', '>>=', '...', '->', '++', '--', '<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', ..."+-*/%=<>!&|^~?:;,.(){}[]"];
  const ESC = { n: 10, t: 9, r: 13, 0: 0, a: 7, b: 8, f: 12, v: 11, '\\': 92, "'": 39, '"': 34, '?': 63 };
  const TIPOS = new Set(['int', 'char', 'float', 'double', 'long', 'short', 'unsigned', 'signed', 'void', 'const', 'static', 'struct', 'bool', '_Bool', 'extern', 'register', 'enum', 'volatile']);
  const CLAVES = new Set([...TIPOS, 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'sizeof', 'typedef', 'goto']);
  const VISIBLES = { ';': 'un punto y coma (;)', ')': 'un paréntesis de cierre )', '(': 'un paréntesis (', '}': 'una llave de cierre }', '{': 'una llave {', ']': 'un corchete ]', ':': 'dos puntos (:)' };

  function lexico(src, inc) {
    const out = [], def = new Map(); let i = 0, l = 1; const n = src.length;
    const carac = q => { // un carácter dentro de comillas
      if (src[i] === '\\') { const c = src[i + 1]; if (c === 'x') { const m = /^[0-9a-f]+/i.exec(src.slice(i + 2)); i += 2 + m[0].length; return parseInt(m[0], 16); } if (!(c in ESC)) throw new ErrorC(`No existe la secuencia \\${c}.`, l); i += 2; return ESC[c]; }
      const c = src.codePointAt(i); i += c > 65535 ? 2 : 1; return c;
    };
    const poner = t => { if (t.t === 'id' && def.has(t.v)) for (const d of def.get(t.v)) out.push({ ...d, l: t.l }); else out.push(t); };
    while (i < n) {
      const c = src[i];
      if (c === '\n') { l++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (src.startsWith('//', i)) { while (i < n && src[i] !== '\n') i++; continue; }
      if (src.startsWith('/*', i)) { const f = src.indexOf('*/', i + 2); if (f < 0) throw new ErrorC('El comentario /* no se cierra con */.', l); l += src.slice(i, f).split('\n').length - 1; i = f + 2; continue; }
      if (c === '#') {
        let f = src.indexOf('\n', i); if (f < 0) f = n; const d = src.slice(i, f).replace(/\/\/.*$/, '').trim(); i = f; let m;
        if (m = /^#\s*include\s*[<"]([\w.\/]+)[>"]$/.exec(d)) { if (!CAB.has(m[1])) throw new ErrorC(`No existe el encabezado ${m[1]}. Revisa cómo se escribe.`, l); inc.add(m[1]); }
        else if (m = /^#\s*define\s+(\w+)(\(?)\s*(.*)$/.exec(d)) { if (m[2] && d[d.indexOf(m[1]) + m[1].length] === '(') throw new ErrorC('Este ejecutor no admite macros con parámetros. Escribe una función.', l); def.set(m[1], lexico(m[2] + m[3], inc).slice(0, -1)); }
        else if (/^#\s*include/.test(d)) throw new ErrorC('La línea #include lleva el nombre entre < y >, sin punto y coma.', l);
        else throw new ErrorC(`No se reconoce la directiva ${d}.`, l);
        continue;
      }
      if (/[A-Za-z_]/.test(c)) { const m = /^\w+/.exec(src.slice(i, i + 80))[0]; i += m.length; if (/[áéíóúñÁÉÍÓÚÑ]/.test(src[i] || '')) throw new ErrorC('Los nombres no llevan acentos ni ñ.', l); poner({ t: 'id', v: m, l }); continue; }
      if (/[0-9]/.test(c) || c === '.' && /[0-9]/.test(src[i + 1])) {
        const m = /^(0x[0-9a-f]+|(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)([a-z]*)/i.exec(src.slice(i, i + 80)); i += m[0].length; const s = m[4].toLowerCase();
        const hex = /^0x/i.test(m[1]), f = !hex && /[.e]/i.test(m[1]);
        if (s && !(f ? /^[fl]$/ : /^(u?l{0,2}|l{1,2}u)$/).test(s)) throw new ErrorC(`${m[0]} no es un número ni un nombre válido. Un nombre no empieza con dígito.`, l);
        const v = f || hex ? Number(m[1]) : /^0\d/.test(m[1]) ? parseInt(m[1], 8) : Number(m[1]);
        out.push({ t: 'num', v, ty: f ? (s === 'f' ? FLOAT : DOUBLE) : s.includes('l') || v > 2147483647 ? (s.includes('u') ? ULONG : LONG) : s.includes('u') ? UINT : INT, l }); continue;
      }
      if (c === '"') { const a = []; i++; while (src[i] !== '"') { if (i >= n || src[i] === '\n') throw new ErrorC('El texto no se cierra con comillas dobles.', l); a.push(carac()); } i++; const p = out.at(-1); if (p?.t === 'str') p.v = p.v.concat(a); else out.push({ t: 'str', v: a, l }); continue; }
      if (c === "'") { i++; if (src[i] === "'") throw new ErrorC('Falta el carácter entre comillas simples.', l); const v = carac(); if (src[i] !== "'") throw new ErrorC('Las comillas simples guardan un solo carácter. Para un texto usa comillas dobles.', l); i++; out.push({ t: 'num', v, ty: INT, chr: 1, l }); continue; }
      const o = OPS.find(x => src.startsWith(x, i));
      if (!o) throw new ErrorC(/[“”‘’]/.test(c) ? 'Usa comillas rectas ("), no comillas tipográficas.' : /[áéíóúñ¿¡]/i.test(c) ? `El carácter ${c} solo puede ir dentro de un texto o un comentario.` : `El carácter ${c} no se usa en C.`, l);
      i += o.length; out.push({ t: 'op', v: o, l });
    }
    out.push({ t: 'fin', v: 'el final del programa', l }); return out;
  }
  const CAB = new Set(['stdio.h', 'stdlib.h', 'string.h', 'math.h', 'ctype.h', 'stdbool.h', 'time.h', 'errno.h', 'limits.h', 'float.h', 'locale.h']);

  function ejecutar(src, { entrada = '', archivos = {}, pasos = 4e6 } = {}) {
    const inc = new Set(), avisos = [], disco = new Map(Object.entries(archivos)); let salida = '', L = 1, cuenta = 0, F = null, prof = 0, errno = 0, semilla = 1;
    const err = (m, l) => { throw new ErrorC(m, l ?? L); };
    const fin = () => ({ salida, avisos, archivos: Object.fromEntries(disco) });
    const std = { in: { s: entrada, p: 0, r: 1, std: 1, n: 'stdin' }, out: { w: 1, std: 1, n: 'stdout' }, err: { w: 1, std: 1, n: 'stderr' } };
    /* memoria: un bloque por objeto; un apuntador es {b, i} */
    const bloque = (n, nom, ro) => ({ d: new Array(n), n, nom, ro });
    const cadB = (a, nom) => { const b = bloque(a.length + 1, nom || 'texto', 1); a.forEach((c, i) => b.d[i] = c); b.d[a.length] = 0; return b; };
    const ref = p => { if (!p) err('Usas un apuntador NULL. Comprueba que no sea NULL antes de usarlo.'); if (!p.b) err('Usas un apuntador sin dirección válida.'); if (p.i < 0 || p.i >= p.b.n) err(`Te saliste de ${p.b.nom}: solo tiene ${p.b.n} ${p.b.n === 1 ? 'lugar' : 'lugares'}.`); return p; };
    const lee = p => { ref(p); const v = p.b.d[p.i]; if (v === undefined) err(`Usas ${p.b.nom}${p.b.n > 1 ? ' (posición ' + p.i + ')' : ''} sin haberle dado un valor.`); return v; };
    const pon = (p, v) => { ref(p); if (p.b.ro) err('Intentas cambiar un texto constante.'); p.b.d[p.i] = v; return v; };
    const cad = p => { let s = [], q = { b: ref(p).b, i: p.i }; for (; ; q.i++) { if (q.i >= q.b.n) err(`Al texto ${q.b.nom} le falta el '\\0' final.`); const c = lee(q); if (!c) break; s.push(c < 0 ? c + 256 : c); } return s; };
    const js = a => a.map(c => String.fromCodePoint(c)).join('');
    const guarda = (p, a) => { ref(p); if (p.i + a.length + 1 > p.b.n) err(`El texto no cabe en ${p.b.nom}: necesita ${a.length + 1} lugares con el '\\0' y hay ${p.b.n - p.i}.`); a.forEach((c, k) => pon({ b: p.b, i: p.i + k }, c)); pon({ b: p.b, i: p.i + a.length }, 0); return p; };
    const cods = s => [...s].map(c => c.codePointAt(0));
    const conv = (v, t) => {
      if (t.k === 'int') { if (typeof v !== 'number') return v ? 1 : 0; if (t === BOOL) return v ? 1 : 0; if (t === CHAR) return v > 255 ? v : (Math.trunc(v) << 24) >> 24; if (t === UCHAR) return Math.trunc(v) & 255; if (t.sz === 2) return (Math.trunc(v) << 16) >> 16; if (t.sz === 4) return t.uns ? Math.trunc(v) >>> 0 : Math.trunc(v) | 0; v = Math.trunc(v); return t.uns && v < 0 ? v + 18446744073709551616 : v; }
      if (t === FLOAT) return Math.fround(v); return v;
    };
    const paso = () => { if (++cuenta > pasos) err('El programa no termina. Parece un ciclo infinito: revisa que la condición llegue a ser falsa.'); };

    let tk, p = 0; try { tk = lexico(src, inc); } catch (e) { if (e instanceof ErrorC) return { ...fin(), error: { linea: e.linea, msg: e.message } }; throw e; }
    const ver = (v, k = 0) => { const t = tk[p + k]; return t && t.v === v && (t.t === 'op' || t.t === 'id'); };
    const come = v => ver(v) && (p++, true);
    const muestra = t => t.t === 'str' ? 'un texto' : t.t === 'fin' ? t.v : `«${t.chr ? "'" + String.fromCodePoint(t.v) + "'" : t.v}»`;
    const pide = v => { if (!come(v)) { const a = tk[Math.max(0, p - 1)]; err(`Falta ${VISIBLES[v] || v} ${v === ';' || v === ')' || v === ']' ? 'después de ' + muestra(a) : 'antes de ' + muestra(tk[p])}.`, a.l); } };
    const nombre = () => { const t = tk[p]; if (t.t !== 'id') err(`Se esperaba un nombre y hay ${muestra(t)}.`, t.l); if (CLAVES.has(t.v)) err(`${t.v} es una palabra reservada y no sirve como nombre.`, t.l); p++; return t.v; };

    const globales = [], funs = new Map(), structs = new Map(), tdefs = new Map([['size_t', ULONG], ['time_t', LONG], ['FILE', FILE]]);
    let amb = [new Map()], nslots = 0, enFun = null, enCiclo = 0, enSwitch = 0;
    const CTE = { NULL: [0, PVOID], EOF: [-1, INT], true: [1, INT, 'stdbool.h'], false: [0, INT, 'stdbool.h'], M_PI: [Math.PI, DOUBLE, 'math.h'], INT_MAX: [2147483647, INT, 'limits.h'], INT_MIN: [-2147483648, INT, 'limits.h'], RAND_MAX: [2147483647, INT, 'stdlib.h'], EXIT_SUCCESS: [0, INT, 'stdlib.h'], EXIT_FAILURE: [1, INT, 'stdlib.h'], SEEK_SET: [0, INT], SEEK_END: [2, INT], LC_ALL: [0, INT, 'locale.h'], DBL_MAX: [Number.MAX_VALUE, DOUBLE, 'float.h'], EDOM: [33, INT], ENOENT: [2, INT, 'errno.h'] };
    const busca = n => { for (let i = amb.length - 1; i >= 0; i--) if (amb[i].has(n)) return amb[i].get(n); };
    const declara = (n, ty, l, cte) => { const a = amb.at(-1); if (a.has(n)) err(`La variable ${n} ya se declaró en este bloque.`, l); const g = amb.length === 1, v = { ty, slot: g ? globales.length : nslots++, g, cte }; if (g) globales.push(null); a.set(n, v); return v; };

    /* tipos */
    const esTipo = (k = 0) => { const t = tk[p + k]; return t.t === 'id' && (TIPOS.has(t.v) || tdefs.has(t.v) && !busca(t.v)); };
    function espec() {
      const t0 = tk[p]; let con = false, est = false, w = []; let ty = null;
      for (; ;) {
        const t = tk[p]; if (t.t !== 'id') break;
        if (t.v === 'const' || t.v === 'volatile' || t.v === 'register' || t.v === 'extern') { con ||= t.v === 'const'; p++; } else if (t.v === 'static') { est = true; p++; }
        else if (t.v === 'struct') { p++; ty = estructura(); }
        else if (t.v === 'enum') { p++; if (tk[p].t === 'id') p++; if (come('{')) { let v = 0; while (!ver('}')) { const n = nombre(); if (come('=')) v = constante(); amb.at(-1).set(n, { ty: INT, val: v++ }); if (!come(',')) break; } pide('}'); } ty = INT; }
        else if (TIPOS.has(t.v)) { w.push(t.v); p++; }
        else if (!ty && !w.length && tdefs.has(t.v)) { if (t.v === 'FILE' && !inc.has('stdio.h')) err('Para usar FILE falta #include <stdio.h>.', t.l); ty = tdefs.get(t.v); p++; }
        else break;
      }
      if (!ty) {
        const h = x => w.includes(x); if ((h('bool')) && !inc.has('stdbool.h')) err('Para usar bool falta #include <stdbool.h>.', t0.l);
        if (!w.length) err(`Se esperaba un tipo de dato antes de ${muestra(tk[p])}.`, t0.l);
        ty = h('void') ? VOID : h('bool') || h('_Bool') ? BOOL : h('double') ? DOUBLE : h('float') ? FLOAT : h('char') ? (h('unsigned') ? UCHAR : CHAR) : h('short') ? SHORT : h('long') ? (h('unsigned') ? ULONG : LONG) : h('unsigned') ? UINT : INT;
      }
      return { ty, con, est };
    }
    function estructura() {
      const n = tk[p].t === 'id' ? tk[p++].v : null;
      if (come('{')) {
        const s = n && structs.get(n) && !structs.get(n).f ? structs.get(n) : { k: 'struct', name: 'struct ' + (n || '') }; s.f = null; if (n) structs.set(n, s); const f = []; let o = 0;
        while (!ver('}')) { const e = espec(); do { const d = declarador(e.ty); if (!d.n) err('Falta el nombre del campo.', tk[p].l); f.push({ n: d.n, ty: d.ty, off: o }); o += celdas(d.ty); } while (come(',')); pide(';'); }
        pide('}'); s.f = f; s.n = o; return s;
      }
      if (!structs.has(n)) structs.set(n, { k: 'struct', name: 'struct ' + n }); return structs.get(n);
    }
    function dims(ty, param) { // corchetes de derecha a izquierda
      if (!ver('[')) return ty; const l = tk[p].l; p++; let len = null;
      if (!ver(']')) { const e = expr(); len = e.cst; if (len === undefined) { if (!param) err('El tamaño del arreglo debe ser una constante, como 10 o un #define.', l); len = 1; } if (len <= 0) err('El tamaño del arreglo debe ser mayor que cero.', l); }
      pide(']'); return arr(dims(ty, param), len);
    }
    function declarador(ty, param) { let n = null; const l = tk[p].l; while (come('*')) { ty = ptr(ty); while (come('const')); } if (tk[p].t === 'id' && !(param && (ver(',') || ver(')')))) n = nombre(); else if (tk[p].t !== 'op') nombre(); ty = dims(ty, param); if (param && ty.k === 'arr') ty = ptr(ty.of); return { n, ty, l }; }
    const nomTipo = () => { let { ty } = espec(); while (come('*')) ty = ptr(ty); return dims(ty); };

    /* expresiones: cada nodo tiene ty, ev() y, si es modificable, lv() */
    const constante = () => { const l = tk[p].l, e = cond(); if (e.cst === undefined) err('Aquí se necesita un valor constante.', l); return e.cst; };
    const lit = (v, ty) => ({ ty, ev: () => v, cst: v });
    const dec = e => e.ty.k === 'arr' ? { ...e, ty: ptr(e.ty.of), arr: e.ty, lv: null } : e;
    const val = (e, l) => { e = dec(e); if (e.ty === VOID) err('Esta función no devuelve un valor, así que no se puede usar aquí.', l); return e; };
    const asigna = (de, a, l, que = 'asignar') => { // comprueba y convierte
      de = val(de, l); if (num(a) && num(de.ty)) { if (a === de.ty) return de.ev; const f = de.ev; return () => conv(f(), a); }
      if (a.k === 'ptr') { if (de.ty.k === 'ptr') { const x = a.to, y = de.ty.to; if (x !== y && x !== VOID && y !== VOID && x.name !== y.name) err(`No coinciden los tipos: se esperaba ${a.name} y hay ${de.ty.name}.`, l); return de.ev; } if (de.cst === 0) return de.ev; err(`Se esperaba una dirección (${a.name}) y hay un valor ${de.ty.name}. ¿Falta el &?`, l); }
      if (a === BOOL) return () => de.ev() ? 1 : 0;
      if (a.k === 'struct' && de.ty === a) return de.ev;
      if (a === CHAR && de.ty.k === 'ptr') err('Un char guarda un solo carácter entre comillas simples. Un texto necesita un arreglo de char.', l);
      if (de.ty.k === 'ptr') err(`No se puede ${que} una dirección o un arreglo a un ${a.name}.`, l); err(`No se puede ${que} un ${de.ty.name} a un ${a.name}.`, l);
    };
    function prim() {
      const t = tk[p++];
      if (t.t === 'num') return { ...lit(t.v, t.ty) };
      if (t.t === 'str') { const b = cadB(t.v), q = { b, i: 0 }; return { ty: arr(CHAR, t.v.length + 1), ev: () => q, lit: t.v }; }
      if (t.v === '(') { const e = expr(); pide(')'); return { ...e, par: 1 }; }
      if (t.t === 'id' && !CLAVES.has(t.v)) {
        if (ver('(')) return llamada(t);
        const v = busca(t.v);
        if (!v) { if (t.v === 'errno') { if (!inc.has('errno.h')) err('Para usar errno falta #include <errno.h>.', t.l); return { ty: INT, ev: () => errno, lv: () => ({ b: { n: 1, d: { set 0(x) { errno = x; }, get 0() { return errno; } } }, i: 0 }) }; }
          const s = { stdin: std.in, stdout: std.out, stderr: std.err }[t.v]; if (s) return { ty: PFILE, ev: () => s };
          const c = CTE[t.v]; if (c) { if (c[2] && !inc.has(c[2])) err(`Para usar ${t.v} falta #include <${c[2]}>.`, t.l); return lit(c[0], c[1]); } if (funs.has(t.v)) err(`Para llamar a la función ${t.v} faltan los paréntesis.`, t.l); err(`No existe la variable ${t.v}. Declárala antes de usarla o revisa cómo se escribe.`, t.l); }
        if (v.val !== undefined) return lit(v.val, INT);
        const s = v.slot, g = v.g, lv = g ? () => ({ b: globales[s], i: 0 }) : () => ({ b: F[s], i: 0 }), l = t.l;
        if (v.ty.k === 'arr' || v.ty.k === 'struct') return { ty: v.ty, ev: lv, lv, con: v.con, nom: t.v };
        return { ty: v.ty, lv, con: v.con, nom: t.v, cst: v.cte, ev: g ? () => lee({ b: globales[s], i: 0 }) : () => { const x = F[s].d[0]; return x === undefined ? err(`Usas la variable ${t.v} sin haberle dado un valor.`, l) : x; } };
      }
      p--; if (t.v === 'else') err('Hay un else sin su if. Revisa las llaves o un punto y coma de más.', t.l); err(`No se esperaba ${muestra(t)} aquí.`, t.l);
    }
    function llamada(t) {
      p++; const a = []; if (!ver(')')) do a.push(asig()); while (come(',')); const l = t.l; pide(')');
      const f = funs.get(t.v);
      if (f) {
        if (f.par.length !== a.length) err(`La función ${t.v} recibe ${f.par.length} ${f.par.length === 1 ? 'argumento' : 'argumentos'} y le diste ${a.length}.`, l);
        const ev = a.map((x, i) => asigna(x, f.par[i].ty, l, 'pasar')), m = ev.length;
        const n = { ty: f.ty, ev: () => { paso(); const v = new Array(m); for (let i = 0; i < m; i++) v[i] = ev[i](); if (!f.cuerpo) err(`La función ${t.v} tiene prototipo, pero falta su definición.`, l); const r = correr(f, v); L = l; return r; } }; return n;
      }
      const b = LIB[t.v]; if (!b) err(`La función ${t.v} no se ha declarado antes de este punto. Revisa el nombre o escribe su prototipo.`, l);
      if (!inc.has(b[0])) err(`Para usar ${t.v} falta #include <${b[0]}>.`, l);
      const [, ty, ps, fn] = b, vari = ps.at(-1) === '...', fijo = vari ? ps.length - 1 : ps.length;
      if (a.length < fijo || !vari && a.length > fijo) err(`La función ${t.v} necesita ${fijo} ${fijo === 1 ? 'argumento' : 'argumentos'}${vari ? ' o más' : ''} y le diste ${a.length}.`, l);
      const ev = a.map((x, i) => i < fijo ? asigna(x, ps[i], l, 'pasar') : val(x, l).ev), tys = a.map(x => dec(x).ty);
      return { ty, ev: () => { paso(); const v = new Array(ev.length); for (let i = 0; i < v.length; i++) v[i] = ev[i](); L = l; const r = fn(v, tys, fijo); return r; } };
    }
    function post() {
      let e = prim();
      for (; ;) {
        const l = tk[p].l;
        if (come('[')) {
          const a = e, d = val(e, l), i = val(expr(), l); pide(']'); if (d.ty.k !== 'ptr') err(`${e.nom || 'Esto'} no es un arreglo, así que no lleva corchetes.`, l); if (i.ty.k !== 'int') err('El índice de un arreglo debe ser entero.', l);
          const to = d.ty.to, n = celdas(to), largo = a.ty.k === 'arr' ? a.ty.len : 0, ea = d.ev, ei = i.ev;
          const lv = () => { const q = ea(), x = ei(); if (largo ? x < 0 || x >= largo : q && q.b && (q.i + x * n < 0 || q.i + x * n >= q.b.n)) err(`Te saliste del arreglo ${a.nom || q.b.nom}: usaste el índice ${x} y sus índices van de 0 a ${(largo || q.b.n / n) - 1}.`, l); if (!q) ref(q); return { b: q.b, i: q.i + x * n }; };
          e = { ty: to, lv, con: e.con, nom: e.nom, ev: to.k === 'arr' || to.k === 'struct' ? lv : () => { const q = lv(), v = q.b.d[q.i]; return v === undefined ? err(`Usas una posición de ${a.nom || q.b.nom} sin haberle dado un valor.`, l) : v; } };
        } else if (ver('.') || ver('->')) {
          const fl = tk[p++].v, c = tk[p++].v; let st = e.ty; const o = e; if (fl === '->') { if (st.k !== 'ptr') err('El operador -> se usa con apuntadores. Con una estructura usa el punto.', l); st = st.to; }
          if (st.k !== 'struct') err(st.k === 'ptr' ? 'Con un apuntador a estructura usa -> en lugar del punto.' : `${e.nom || 'Esto'} no es una estructura.`, l); const m = st.f.find(x => x.n === c); if (!m) err(`La estructura no tiene el campo ${c}.`, l);
          const lv = () => { const q = ref(o.ev()); return { b: q.b, i: q.i + m.off }; }; e = { ty: m.ty, lv, nom: c, con: e.con, ev: m.ty.k === 'arr' || m.ty.k === 'struct' ? lv : () => lee(lv()) };
        } else if (ver('++') || ver('--')) { const s = tk[p++].v === '++' ? 1 : -1; e = inc1(e, s, true, l); }
        else return e;
      }
    }
    const modif = (e, l) => { if (!e.lv || e.ty.k === 'arr') err(e.ty.k === 'arr' ? 'Un arreglo completo no se puede asignar con =. Copia sus elementos o usa strcpy con textos.' : 'A la izquierda de = debe ir una variable.', l); if (e.con) err(`${e.nom} es constante y no se puede modificar.`, l); };
    const inc1 = (e, s, des, l) => { modif(e, l); const n = e.ty.k === 'ptr' ? celdas(e.ty.to) : 0; return { ty: e.ty, ev: () => { const q = e.lv(), v = lee(q), w = n ? { b: v.b, i: v.i + s * n } : conv(v + s, e.ty); pon(q, w); return des ? v : w; } }; };
    function unario() {
      const t = tk[p], l = t.l;
      if (t.t === 'op') {
        if (come('-')) { const e = val(unario(), l), ty = e.ty.k === 'flt' ? e.ty : prom(e.ty); return { ty, ev: () => conv(-e.ev(), ty), cst: e.cst === undefined ? undefined : -e.cst }; }
        if (come('+')) return val(unario(), l);
        if (come('!')) { const e = val(unario(), l); return { ty: INT, ev: () => e.ev() ? 0 : 1 }; }
        if (come('~')) { const e = val(unario(), l); return { ty: prom(e.ty), ev: () => ~e.ev() }; }
        if (come('&')) { const e = unario(); if (!e.lv) err('El operador & necesita una variable.', l); return { ty: ptr(e.ty), ev: e.lv }; }
        if (come('*')) { const e = val(unario(), l); if (e.ty.k !== 'ptr') err('El operador * se usa con apuntadores.', l); const to = e.ty.to; return { ty: to, lv: e.ev, ev: to.k === 'arr' || to.k === 'struct' ? e.ev : () => lee(e.ev()) }; }
        if (come('++')) return inc1(unario(), 1, false, l); if (come('--')) return inc1(unario(), -1, false, l);
        if (ver('(') && esTipo(1)) { p++; const ty = nomTipo(); pide(')'); const e = val(unario(), l); if (ty === VOID) return { ty, ev: e.ev }; return { ty, ev: () => conv(e.ev(), ty), cst: e.cst === undefined ? undefined : conv(e.cst, ty) }; }
      }
      if (ver('sizeof')) { p++; let ty; if (ver('(') && esTipo(1)) { p++; ty = nomTipo(); pide(')'); } else ty = unario().ty; return lit(tam(ty), ULONG); }
      return post();
    }
    const prom = t => t.k === 'int' && t.sz < 4 ? INT : t;
    const comun = (a, b) => a === DOUBLE || b === DOUBLE ? DOUBLE : a === FLOAT || b === FLOAT ? FLOAT : (a = prom(a), b = prom(b), a.sz > b.sz ? a : b.sz > a.sz ? b : a.uns ? a : b);
    const NIV = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
    function oper(o, a, b, l) {
      a = val(a, l); b = val(b, l); const x = a.ev, y = b.ev;
      if (o === '&&') return { ty: INT, ev: () => x() && y() ? 1 : 0 }; if (o === '||') return { ty: INT, ev: () => x() || y() ? 1 : 0 };
      const cmp = ['==', '!=', '<', '>', '<=', '>='].includes(o);
      if (a.ty.k === 'ptr' || b.ty.k === 'ptr') {
        const ig = (u, v) => u && v ? (u.b ? u.b === v.b && u.i === v.i : u === v) : !u && !v;
        if (cmp && (a.ty.k === b.ty.k || a.cst === 0 || b.cst === 0)) { if ((a.arr?.of === CHAR || a.lit) && (b.arr?.of === CHAR || b.lit) || a.ty.to === CHAR && b.lit || b.ty.to === CHAR && a.lit) avisos.push({ l, m: `Con ${o} comparas direcciones, no textos. Para comparar textos usa strcmp.` }); if (o === '==') return { ty: INT, ev: () => ig(x(), y()) ? 1 : 0 }; if (o === '!=') return { ty: INT, ev: () => ig(x(), y()) ? 0 : 1 }; return { ty: INT, ev: () => { const i = x().i, j = y().i; return (o === '<' ? i < j : o === '>' ? i > j : o === '<=' ? i <= j : i >= j) ? 1 : 0; } }; }
        if (cmp) err('Comparas un texto o una dirección con un número. Para un carácter usa comillas simples.', l);
        if (o === '-' && a.ty.k === b.ty.k) { const n = celdas(a.ty.to); return { ty: LONG, ev: () => (x().i - y().i) / n }; }
        if (o === '+' && a.ty.k !== 'ptr') return oper(o, b, a, l); if ((o === '+' || o === '-') && b.ty.k === 'int') { const n = celdas(a.ty.to) * (o === '+' ? 1 : -1); return { ty: a.ty, ev: () => { const q = x(); if (!q) ref(q); return { b: q.b, i: q.i + y() * n }; } }; }
        err(o === '+' ? 'Los textos no se unen con +. Usa strcat.' : `El operador ${o} no se aplica a direcciones.`, l);
      }
      if (!num(a.ty) || !num(b.ty)) err(`El operador ${o} no se aplica a estructuras.`, l);
      const c = comun(a.ty, b.ty); let f, ty = cmp ? INT : c; const ent = c.k === 'int';
      if (o === '%' && !ent) err('El operador % solo funciona con enteros.', l);
      const cero = v => v === 0 ? err('División entre cero.', l) : v;
      const w = c === INT ? v => v | 0 : v => conv(v, c);
      switch (o) {
        case '+': f = () => w(x() + y()); break; case '-': f = () => w(x() - y()); break;
        case '*': f = c === INT ? () => Math.imul(x(), y()) : () => w(x() * y()); break;
        case '/': f = ent ? () => { const u = x(); return Math.trunc(u / cero(y())); } : () => w(x() / y()); break;
        case '%': f = () => { const u = x(); return u % cero(y()) + 0; }; break;
        case '<': f = () => x() < y() ? 1 : 0; break; case '>': f = () => x() > y() ? 1 : 0; break; case '<=': f = () => x() <= y() ? 1 : 0; break; case '>=': f = () => x() >= y() ? 1 : 0; break;
        case '==': f = () => x() === y() ? 1 : 0; break; case '!=': f = () => x() !== y() ? 1 : 0; break;
        case '&': f = () => x() & y(); break; case '|': f = () => x() | y(); break; case '^': f = () => x() ^ y(); break; case '<<': f = () => x() << y(); break; case '>>': f = () => x() >> y(); break;
      }
      const r = { ty, ev: f }; if (a.cst !== undefined && b.cst !== undefined && !((o === '/' || o === '%') && b.cst === 0)) r.cst = f(); return r;
    }
    function bin(n = 0) {
      if (n >= NIV.length) return unario(); let e = bin(n + 1), prev = null;
      while (tk[p].t === 'op' && NIV[n].includes(tk[p].v)) { const t = tk[p++]; const d = bin(n + 1); if (n === 6 && prev) avisos.push({ l: t.l, m: 'Una comparación encadenada como a < b < c no hace lo que parece. Une dos comparaciones con &&.' }); e = oper(t.v, e, d, t.l); prev = t; }
      return e;
    }
    function cond() {
      const c = bin(); if (!ver('?')) return c; const l = tk[p++].l, a = val(expr(), l); pide(':'); const b = val(cond(), l), cv = val(c, l).ev;
      const ty = num(a.ty) && num(b.ty) ? comun(a.ty, b.ty) : a.ty; return { ty, ev: () => cv() ? conv(a.ev(), ty) : conv(b.ev(), ty) };
    }
    function asig() {
      const e = cond(), t = tk[p];
      if (t.t !== 'op' || !/^([+\-*\/%&|^]|<<|>>)?=$/.test(t.v)) return e; p++; const d = asig(), l = t.l; modif(e, l);
      const w = e.ty;
      if (t.v === '=') { const f = asigna(d, w, l); if (w.k === 'struct') return { ty: w, ev: () => { const q = f(), r = e.lv(); for (let i = 0; i < w.n; i++) r.b.d[r.i + i] = q.b.d[q.i + i]; return r; } }; return { ty: w, asig: 1, ev: () => { const v = f(); pon(e.lv(), v); return v; } }; }
      let q; const izq = { ty: w, ev: () => lee(q) }, o = oper(t.v.slice(0, -1), izq, d, l), f = asigna(o, w, l); return { ty: w, ev: () => { const g = q, r = e.lv(); q = r; const v = f(); q = g; pon(r, v); return v; } };
    }
    function expr() { let e = asig(); while (come(',')) { const a = e, b = asig(); e = { ...b, lv: null, cst: undefined, ev: () => { a.ev(); return b.ev(); } }; } return e; }

    /* inicializadores: devuelve una función que llena el bloque */
    function inicial(ty, off, l) {
      if (ty.k === 'arr' && ty.of.sz === 1 && ty.of.k === 'int' && (tk[p].t === 'str' || ver('{') && tk[p + 1].t === 'str')) {
        const ll = come('{'), s = tk[p++].v; if (ll) pide('}'); ty.len ??= s.length + 1; if (s.length > ty.len) err(`El texto necesita ${s.length + 1} lugares con el '\\0' y el arreglo tiene ${ty.len}.`, l);
        return b => { for (let i = 0; i < ty.len; i++) b.d[off + i] = s[i] ?? 0; };
      }
      if (ty.k === 'arr' || ty.k === 'struct' && ver('{')) {
        if (!come('{')) err(ty.of?.sz === 1 ? 'Un arreglo de char se inicia con un texto entre comillas dobles.' : 'Los valores iniciales de un arreglo van entre llaves { }.', l);
        const fs = llena(ty, off, l, true); pide('}'); return b => fs.forEach(f => f(b));
      }
      const lv = tk[p].l, ll = come('{'), e = asig(); if (ll) pide('}'); const f = asigna(e, ty, lv);
      if (ty.k === 'struct') return b => { const q = f(); for (let i = 0; i < ty.n; i++) b.d[off + i] = q.b.d[q.i + i]; };
      return b => { b.d[off] = f(); };
    }
    function llena(ty, off, l, llaves) {
      const fs = []; let i = 0; const comp = x => x.k === 'arr' || x.k === 'struct';
      const total = ty.k === 'arr' ? ty.len ?? Infinity : ty.f.length;
      while (!ver('}') && i < total) {
        if (ver('.') && ty.k === 'struct') { p++; const n = nombre(); pide('='); i = ty.f.findIndex(c => c.n === n); if (i < 0) err(`La estructura no tiene el campo ${n}.`, l); }
        const h = ty.k === 'arr' ? ty.of : ty.f[i].ty, o = off + (ty.k === 'arr' ? i * celdas(h) : ty.f[i].off);
        if (comp(h) && !ver('{') && tk[p].t !== 'str') { fs.push(...llena(h, o, l, false)); i++; if (tk[p - 1].v === ',' && !ver('}')) continue; if (!ver(',')) break; if (!llaves && i >= total) break; p++; continue; }
        fs.push(inicial(h, o, l)); i++; if (!llaves && i >= total) break; if (!come(',')) break;
      }
      if (llaves && !ver('}') && i >= total) err(`Hay más valores que lugares: solo caben ${total}.`, l);
      if (ty.k === 'arr') ty.len ??= i; return fs;
    }
    function declaracion() {
      const { ty: base, con, est } = espec(), fs = []; if (come(';')) return () => 0;
      do {
        const d = declarador(base), l = d.l; if (!d.n) err('Falta el nombre de la variable.', l);
        if (ver('(')) err('Una función no se define dentro de otra. Revisa si falta una llave de cierre }.', l);
        if (d.ty === VOID) err('Una variable no puede ser de tipo void.', l); if (d.ty.k === 'struct' && !d.ty.f) err(`Falta definir ${d.ty.name}.`, l);
        let ini = null, cte; const v = declara(d.n, d.ty, l); v.con = con && d.ty.k !== 'ptr';
        if (come('=')) { const q = p; ini = inicial(d.ty, 0, l); if (con && d.ty.k === 'int') { const g = p; p = q; try { cte = cond().cst; } catch { } p = g; v.cte = cte; } }
        else if (d.ty.k === 'arr' && d.ty.len === null) err(`Falta el tamaño del arreglo ${d.n}.`, l);
        const n = celdas(d.ty), nom = d.n, s = v.slot, g = v.g, comp = d.ty.k === 'arr' || d.ty.k === 'struct';
        const crea = () => { L = l; const b = bloque(n, nom); if (g || est || ini && comp) b.d.fill(0); if (ini) ini(b); return b; };
        if (g) fs.push(() => { globales[s] = crea(); }); else if (est) { let b; fs.push(() => { F[s] = b ??= crea(); }); } else fs.push(() => { if (ini && !comp) F[s] = bloque(1, nom); F[s] = crea(); });
      } while (come(',')); pide(';');
      return fs.length === 1 ? () => (fs[0](), 0) : () => { fs.forEach(f => f()); return 0; };
    }
    const BRK = 1, CNT = 2, RET = 3; let rv;
    const condicion = () => { pide('('); const l = tk[p].l; if (ver(')')) err('Falta la condición entre los paréntesis.', l); const e = val(expr(), l); if (e.asig && !e.par) avisos.push({ l, m: 'Usaste = dentro de la condición. Para comparar se escribe ==.' }); pide(')'); return e.ev; };
    const vacia = (q) => { if (ver(';')) avisos.push({ l: tk[p].l, m: `Hay un punto y coma justo después de ${q}. El bloque que sigue no depende de él.` }); };
    function bloqueS() { amb.push(new Map()); const ss = []; while (!ver('}')) { if (tk[p].t === 'fin') err('Falta una llave de cierre }.', tk[p].l); ss.push(sent(true)); } p++; amb.pop(); const n = ss.length; return () => { for (let i = 0; i < n; i++) { const r = ss[i](); if (r) return r; } return 0; }; }
    function sent(dec) {
      const t = tk[p], l = t.l;
      if (come('{')) return bloqueS(); if (come(';')) return () => 0;
      if (t.t === 'id') {
        if (ver('typedef')) { tipodef(); return () => 0; }
        if (esTipo()) { if (!dec) err('Una declaración aquí necesita llaves { }.', l); return declaracion(); }
        switch (t.v) {
          case 'if': { p++; const c = condicion(); vacia('if'); const a = sent(); let b = null; if (come('else')) b = sent(); return () => { L = l; return c() ? a() : b ? b() : 0; }; }
          case 'while': { p++; const c = condicion(); vacia('while'); enCiclo++; const a = sent(); enCiclo--; return () => { for (; ;) { L = l; if (!c()) break; paso(); const r = a(); if (r === BRK) break; if (r === RET) return r; } return 0; }; }
          case 'do': { p++; enCiclo++; const a = sent(); enCiclo--; if (!come('while')) err('Al do le falta su while (condición);', tk[p].l); const c = condicion(); pide(';'); return () => { do { paso(); const r = a(); if (r === BRK) break; if (r === RET) return r; L = l; } while (c()); return 0; }; }
          case 'for': {
            p++; pide('('); amb.push(new Map()); let i = () => 0, c = null, f = null; if (!come(';')) { if (esTipo()) i = declaracion(); else { const e = expr(); i = e.ev; if (ver(',')) p++; pide(';'); } } if (!ver(';')) c = val(expr(), l).ev; pide(';'); if (!ver(')')) f = expr().ev; pide(')'); vacia('for'); enCiclo++; const a = sent(); enCiclo--; amb.pop();
            return () => { L = l; i(); for (; ;) { L = l; if (c && !c()) break; paso(); const r = a(); if (r === BRK) break; if (r === RET) return r; if (f) f(); } return 0; };
          }
          case 'switch': {
            p++; pide('('); const e = val(expr(), l); pide(')'); if (e.ty.k !== 'int') err('switch solo acepta enteros o caracteres.', l); pide('{'); amb.push(new Map()); enSwitch++; const ss = [], cs = new Map(); let def = -1;
            while (!come('}')) { if (tk[p].t === 'fin') err('Falta una llave de cierre } en switch.', tk[p].l); if (ver('case')) { const k = tk[p++].l, v = constante(); pide(':'); if (cs.has(v)) err('Ese case está repetido.', k); cs.set(v, ss.length); } else if (ver('default')) { p++; pide(':'); def = ss.length; } else ss.push(sent(true)); }
            enSwitch--; amb.pop(); return () => { L = l; let i = cs.get(e.ev()) ?? def; if (i < 0) return 0; for (; i < ss.length; i++) { const r = ss[i](); if (r === BRK) return 0; if (r) return r; } return 0; };
          }
          case 'break': p++; pide(';'); if (!enCiclo && !enSwitch) err('break solo se usa dentro de un ciclo o un switch.', l); return () => BRK;
          case 'continue': p++; pide(';'); if (!enCiclo) err('continue solo se usa dentro de un ciclo.', l); return () => CNT;
          case 'return': { p++; if (come(';')) { if (enFun.ty !== VOID) err(`${enFun.n} debe devolver un ${enFun.ty.name}.`, l); return () => { rv = undefined; return RET; }; } if (enFun.ty === VOID) err(`${enFun.n} es void y no devuelve un valor.`, l); const f = asigna(expr(), enFun.ty, l, 'devolver'); pide(';'); const st = enFun.ty.k === 'struct'; return () => { L = l; rv = f(); if (st) { const b = bloque(enFun0(rv), 'resultado'); for (let i = 0; i < b.n; i++) b.d[i] = rv.b.d[rv.i + i]; rv = { b, i: 0 }; } return RET; }; }
          case 'case': case 'default': err(`${t.v} solo se usa directamente dentro de switch.`, l);
        }
      }
      const e = expr(); pide(';'); const f = e.ev; return () => { L = l; f(); return 0; };
    }
    let anchoRet = 1; const enFun0 = q => anchoRet || q.b.n;
    function tipodef() { p++; const { ty } = espec(); do { const d = declarador(ty); tdefs.set(d.n, d.ty); } while (come(',')); pide(';'); }
    function correr(f, v) {
      if (++prof > 1500) err('La función se llama a sí misma sin fin. Revisa el caso base.'); const g = F; F = new Array(f.slots);
      f.par.forEach((q, i) => { const n = celdas(q.ty), b = bloque(n, q.n); if (q.ty.k === 'struct') for (let k = 0; k < n; k++) b.d[k] = v[i].b.d[v[i].i + k]; else b.d[0] = v[i]; F[i] = b; });
      rv = undefined; anchoRet = f.ty.k === 'struct' ? f.ty.n : 1; f.cuerpo(); F = g; prof--; const r = rv; rv = undefined; if (r === undefined && f.ty !== VOID && f.n !== 'main') err(`La función ${f.n} terminó sin return.`); return r;
    }

    /* formatos */
    function redondo(x, d) { const a = Math.abs(x); if ((a * 2 ** (d + 1)) % 1 === 0) { const y = a * 10 ** d; if (y % 1 === .5) { const m = Math.floor(y); return ((m % 2 ? m + 1 : m) / 10 ** d).toFixed(d); } } return a >= 1e21 ? BigInt(a).toString() + (d ? '.' + '0'.repeat(d) : '') : a.toFixed(d); }
    function formato(fmt, v, ty, k) {
      let o = ''; const s = js(cad(fmt)), ini = k; let i = 0;
      while (i < s.length) {
        if (s[i] !== '%') { o += s[i++]; continue; }
        const m = /^%([-+ 0#]*)(\*|\d+)?(?:\.(\*|\d*))?(hh?|ll?|z|L)?([a-zA-Z%])/.exec(s.slice(i)); if (!m) err('Hay un % incompleto en el formato. Para imprimir el signo escribe %%.'); i += m[0].length; if (m[5] === '%') { o += '%'; continue; }
        let an = m[2] === '*' ? v[k++] : +m[2] || 0, pr = m[3] === '*' ? v[k++] : m[3] === undefined ? -1 : +m[3]; const c = m[5], fl = m[1];
        if (k >= v.length) err(`El formato pide más valores de los que recibe: falta el dato para ${m[0]}.`); const x = v[k], t = ty[k++]; let r, sig = '';
        if ('di u xXoc'.includes(c)) { if (t.k === 'flt') err(`${m[0]} es para enteros y le diste un ${t.name}. Usa %f.`); if (t.k !== 'int') err(`${m[0]} necesita un número y recibió una dirección o un texto.`); }
        switch (c) {
          case 'd': case 'i': sig = x < 0 ? '-' : fl.includes('+') ? '+' : fl.includes(' ') ? ' ' : ''; r = Math.abs(x) >= 2 ** 53 ? BigInt(Math.abs(x)).toString() : String(Math.abs(x)); if (pr >= 0) r = r.padStart(pr, '0'); break;
          case 'u': r = String(x < 0 ? x + 4294967296 : x); break; case 'x': r = (x >>> 0).toString(16); break; case 'X': r = (x >>> 0).toString(16).toUpperCase(); break; case 'o': r = (x >>> 0).toString(8); break;
          case 'c': r = String.fromCodePoint(x < 0 ? x + 256 : x); break;
          case 's': if (t.k !== 'ptr' || t.to.sz !== 1 || t.to.k !== 'int') err(`%s necesita un texto y recibió un ${t.name}.`); { let a; if (pr >= 0) { a = []; for (let q = 0; q < pr; q++) { const z = lee({ b: x.b, i: x.i + q }); if (!z) break; a.push(z); } } else a = cad(x); r = js(a); } break;
          case 'f': case 'F': case 'e': case 'E': case 'g': case 'G': {
            if (t.k !== 'flt') err(t.k === 'int' ? `${m[0]} es para decimales y le diste un entero. Usa %d.` : `${m[0]} necesita un número.`); sig = x < 0 || Object.is(x, -0) ? '-' : fl.includes('+') ? '+' : ''; const a = Math.abs(x);
            if (!isFinite(a)) r = isNaN(a) ? 'nan' : 'inf'; else { const ex = (y, d) => y.toExponential(d).replace(/e([+-])(\d)$/, 'e$10$2'); if (c === 'f' || c === 'F') r = redondo(a, pr < 0 ? 6 : pr); else if (c === 'e' || c === 'E') r = ex(a, pr < 0 ? 6 : pr); else { const P = pr < 0 ? 6 : pr || 1, X = a ? +a.toExponential(P - 1).split('e')[1] : 0; r = X < -4 || X >= P ? ex(a, P - 1).replace(/\.?0+e/, 'e') : a.toFixed(P - 1 - X); if (r.includes('.') && !r.includes('e')) r = r.replace(/\.?0+$/, ''); } } break;
          }
          case 'p': r = x ? '0x7ffe' + (1000 + (x.i || 0) * 4).toString(16) : '(nil)'; break;
          default: err(`No existe el formato ${m[0]}.`);
        }
        const an2 = Math.abs(an); if (fl.includes('-') || an < 0) r = (sig + r).padEnd(an2); else if (fl.includes('0') && !'cs'.includes(c) && !(pr >= 0 && 'di'.includes(c))) r = sig + r.padStart(an2 - sig.length, '0'); else r = (sig + r).padStart(an2); o += r;
      }
      if (k < v.length) avisos.push({ l: L, m: 'Diste más valores que formatos con %.' }); return o;
    }
    const abierto = (f, q) => { if (!f) err('Usas un archivo que no se abrió. Comprueba si fopen devolvió NULL.'); if (f.cerrado) err('El archivo ya se cerró con fclose.'); if (q && !f[q]) err(q === 'w' ? 'El archivo se abrió para leer, no para escribir.' : 'El archivo se abrió para escribir, no para leer.'); return f; };
    const escribe = (f, s) => { abierto(f, 'w'); if (f.std) { salida += s; if (salida.length > 60000) err('El programa imprime demasiado. Parece un ciclo infinito.'); } else { f.s += s; disco.set(f.n, f.s); } return s.length; };
    const sigue = f => { if (f.p >= f.s.length) { f.eof = 1; return -1; } return f.s.codePointAt(f.p); }, avanza = f => { const c = sigue(f); if (c >= 0) f.p += c > 65535 ? 2 : 1; return c; };
    function analiza(f, fmt, v, ty, k) {
      const s = js(cad(fmt)); let i = 0, n = 0; const blanco = () => { while (/\s/.test(f.s[f.p] || '')) f.p++; if (f.p >= f.s.length) f.eof = 1; };
      while (i < s.length) {
        if (/\s/.test(s[i])) { blanco(); i++; continue; }
        if (s[i] !== '%') { if (f.p >= f.s.length) { f.eof = 1; return n || -1; } if (f.s[f.p] !== s[i]) return n; f.p++; i++; continue; }
        const m = /^%(\*?)(\d*)(hh?|ll?|L)?([a-zA-Z%]|\[\^?\]?[^\]]*\])/.exec(s.slice(i)); if (!m) err('Formato incorrecto en scanf.'); i += m[0].length; const c = m[4], w = +m[2] || Infinity;
        if (c === '%') { blanco(); if (f.s[f.p] !== '%') return n; f.p++; continue; }
        let d, t; if (!m[1]) { if (k >= v.length) err(`A scanf le falta la variable para ${m[0]}.`); d = v[k]; t = ty[k++]; if (t.k !== 'ptr') err('Falta & antes de la variable en scanf.'); t = t.to;
          if (t.k === 'ptr' || t.k === 'arr') err('Un arreglo de texto se lee sin & en scanf.'); const ok = c === 'd' || c === 'i' || c === 'u' ? t.k === 'int' && t.sz === (m[3]?.[0] === 'l' ? 8 : m[3] === 'h' ? 2 : 4) : 'feg'.includes(c) ? t === (m[3] === 'l' ? DOUBLE : FLOAT) : t.k === 'int' && t.sz === 1; if (!ok) err(`${m[0]} no corresponde a una variable ${t.name}. Usa ${t === DOUBLE ? '%lf' : t === FLOAT ? '%f' : t === CHAR ? '%c o %s' : t.sz === 8 ? '%ld' : '%d'}.`); }
        if (c !== 'c' && c[0] !== '[') blanco(); if (f.p >= f.s.length) { f.eof = 1; return n || -1; }
        const resto = f.s.slice(f.p, f.p + Math.min(w, 5000)); let g;
        if (c === 'c') { const x = avanza(f); if (d) { pon(d, x); n++; } continue; }
        if ('diu'.includes(c)) g = /^[+-]?\d+/.exec(resto); else if ('feg'.includes(c)) g = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(resto); else if (c === 's') g = /^\S+/.exec(resto); else if (c[0] === '[') { const inv = c[1] === '^', cj = c.slice(inv ? 2 : 1, -1).replace(/(.)-(.)/g, (_, a, b) => { let r = ''; for (let q = a.charCodeAt(0); q <= b.charCodeAt(0); q++) r += String.fromCharCode(q); return r; }); let q = 0; while (q < resto.length && cj.includes(resto[q]) !== inv) q++; g = q ? [resto.slice(0, q)] : null; } else err(`No existe el formato ${m[0]}.`);
        if (!g) return n; f.p += g[0].length; if (f.p >= f.s.length && c !== '[') f.eof = f.p >= f.s.length ? 1 : f.eof; if (!d) continue; if (c === 's' || c[0] === '[') guarda(d, cods(g[0])); else pon(d, conv(Number(g[0]), t)); n++;
      }
      return n;
    }
    const fgets = ([d, n, f]) => { abierto(f, 'r'); const a = []; while (a.length < n - 1) { const c = avanza(f); if (c < 0) break; a.push(c); if (c === 10) break; } if (!a.length) return 0; return guarda(d, a); };
    const cmp = (a, b) => { const i = a.findIndex((c, k) => c !== b[k]); return i < 0 ? (b.length > a.length ? -1 : 0) : Math.sign(a[i] - (b[i] ?? 0)); };
    const mas = (q, i) => ({ b: q.b, i: q.i + i }), STR = 'string.h', IO = 'stdio.h', LIBH = 'stdlib.h', CT = 'ctype.h', MA = 'math.h', D1 = [DOUBLE]; const ERRS = { 0: 'Success', 2: 'No such file or directory', 13: 'Permission denied' };
    const ct = f => [CT, INT, [INT], ([c]) => f(c) ? 1 : 0], ma = f => [MA, DOUBLE, D1, ([x]) => f(x)]; let tok = null;
    const LIB = {
      printf: [IO, INT, [PCHAR, '...'], (v, t) => escribe(std.out, formato(v[0], v, t, 1))], puts: [IO, INT, [PCHAR], ([s]) => escribe(std.out, js(cad(s)) + '\n')], putchar: [IO, INT, [INT], ([c]) => (escribe(std.out, String.fromCodePoint(c)), c)],
      scanf: [IO, INT, [PCHAR, '...'], (v, t) => analiza(std.in, v[0], v, t, 1)], getchar: [IO, INT, [], () => avanza(std.in)], fgets: [IO, PCHAR, [PCHAR, INT, PFILE], fgets],
      fprintf: [IO, INT, [PFILE, PCHAR, '...'], (v, t) => escribe(v[0], formato(v[1], v, t, 2))], fscanf: [IO, INT, [PFILE, PCHAR, '...'], (v, t) => analiza(abierto(v[0], 'r'), v[1], v, t, 2)], sscanf: [IO, INT, [PCHAR, PCHAR, '...'], (v, t) => analiza({ s: js(cad(v[0])), p: 0 }, v[1], v, t, 2)],
      sprintf: [IO, INT, [PCHAR, PCHAR, '...'], (v, t) => { const s = cods(formato(v[1], v, t, 2)); guarda(v[0], s); return s.length; }], snprintf: [IO, INT, [PCHAR, ULONG, PCHAR, '...'], (v, t) => { const s = cods(formato(v[2], v, t, 3)); if (v[1] > 0) guarda(v[0], s.slice(0, v[1] - 1)); return s.length; }],
      fopen: [IO, PFILE, [PCHAR, PCHAR], ([n, m]) => { n = js(cad(n)); m = js(cad(m)); if (!/^[rwa]\+?b?\+?$/.test(m)) err(`"${m}" no es un modo de apertura. Usa "r", "w" o "a".`); const f = { n, r: m[0] === 'r' || m.includes('+'), w: m[0] !== 'r' || m.includes('+'), p: 0 }; if (m[0] === 'r' && !disco.has(n)) { errno = 2; return 0; } f.s = m[0] === 'w' ? '' : disco.get(n) || ''; disco.set(n, f.s); return f; }],
      fclose: [IO, INT, [PFILE], ([f]) => { abierto(f); f.cerrado = 1; return 0; }], fputs: [IO, INT, [PCHAR, PFILE], ([s, f]) => escribe(f, js(cad(s)))], fputc: [IO, INT, [INT, PFILE], ([c, f]) => (escribe(f, String.fromCodePoint(c)), c)], fgetc: [IO, INT, [PFILE], ([f]) => avanza(abierto(f, 'r'))],
      feof: [IO, INT, [PFILE], ([f]) => abierto(f).eof ? 1 : 0], ferror: [IO, INT, [PFILE], ([f]) => (abierto(f), 0)], rewind: [IO, VOID, [PFILE], ([f]) => { abierto(f).p = 0; f.eof = 0; }], fflush: [IO, INT, [PFILE], () => 0], remove: [IO, INT, [PCHAR], ([n]) => disco.delete(js(cad(n))) ? 0 : (errno = 2, -1)], rename: [IO, INT, [PCHAR, PCHAR], ([a, b]) => { a = js(cad(a)); if (!disco.has(a)) { errno = 2; return -1; } disco.set(js(cad(b)), disco.get(a)); disco.delete(a); return 0; }],
      perror: [IO, VOID, [PCHAR], ([s]) => { escribe(std.err, js(cad(s)) + ': ' + (ERRS[errno] || 'Error') + '\n'); }], strerror: [STR, PCHAR, [INT], ([e]) => ({ b: cadB(cods(ERRS[e] || 'Error')), i: 0 })],
      strlen: [STR, ULONG, [PCHAR], ([s]) => cad(s).length], strcpy: [STR, PCHAR, [PCHAR, PCHAR], ([d, s]) => guarda(d, cad(s))], strcat: [STR, PCHAR, [PCHAR, PCHAR], ([d, s]) => { const a = cad(s); guarda(mas(d, cad(d).length), a); return d; }], strncat: [STR, PCHAR, [PCHAR, PCHAR, ULONG], ([d, s, n]) => { const a = cad(s).slice(0, n); guarda(mas(d, cad(d).length), a); return d; }],
      strncpy: [STR, PCHAR, [PCHAR, PCHAR, ULONG], ([d, s, n]) => { const a = cad(s); for (let i = 0; i < n; i++) pon(mas(d, i), a[i] ?? 0); return d; }], strcmp: [STR, INT, [PCHAR, PCHAR], ([a, b]) => cmp(cad(a), cad(b))], strncmp: [STR, INT, [PCHAR, PCHAR, ULONG], ([a, b, n]) => cmp(cad(a).slice(0, n), cad(b).slice(0, n))],
      strchr: [STR, PCHAR, [PCHAR, INT], ([s, c]) => { const a = cad(s); a.push(0); const i = a.indexOf(c); return i < 0 ? 0 : mas(s, i); }], strrchr: [STR, PCHAR, [PCHAR, INT], ([s, c]) => { const i = cad(s).lastIndexOf(c); return i < 0 ? 0 : mas(s, i); }], strstr: [STR, PCHAR, [PCHAR, PCHAR], ([a, b]) => { const x = cad(a), y = cad(b); for (let i = 0; i <= x.length - y.length; i++) if (y.every((c, k) => x[i + k] === c)) return mas(a, i); return 0; }],
      strcspn: [STR, ULONG, [PCHAR, PCHAR], ([a, b]) => { const x = cad(a), y = cad(b), i = x.findIndex(c => y.includes(c)); return i < 0 ? x.length : i; }], strtok: [STR, PCHAR, [PCHAR, PCHAR], ([s, d]) => { if (s) tok = { ...s }; if (!tok) return 0; const y = cad(d); while (lee(tok) && y.includes(lee(tok))) tok.i++; if (!lee(tok)) { tok = null; return 0; } const r = { ...tok }; while (lee(tok) && !y.includes(lee(tok))) tok.i++; if (lee(tok)) { pon(tok, 0); tok.i++; } else tok = null; return r; }], memset: [STR, PVOID, [PVOID, INT, ULONG], ([d]) => { for (let i = d.i; i < d.b.n; i++) d.b.d[i] = 0; return d; }],
      toupper: [CT, INT, [INT], ([c]) => c >= 97 && c <= 122 ? c - 32 : c], tolower: [CT, INT, [INT], ([c]) => c >= 65 && c <= 90 ? c + 32 : c], isalpha: ct(c => c >= 65 && c <= 90 || c >= 97 && c <= 122), isdigit: ct(c => c >= 48 && c <= 57), isalnum: ct(c => c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122), isspace: ct(c => c === 32 || c >= 9 && c <= 13), isupper: ct(c => c >= 65 && c <= 90), islower: ct(c => c >= 97 && c <= 122), ispunct: ct(c => c > 32 && c < 127 && !/[a-z0-9]/i.test(String.fromCharCode(c))),
      sqrt: ma(Math.sqrt), fabs: ma(Math.abs), ceil: ma(Math.ceil), floor: ma(Math.floor), round: ma(x => Math.sign(x) * Math.floor(Math.abs(x) + .5)), sin: ma(Math.sin), cos: ma(Math.cos), tan: ma(Math.tan), log: ma(Math.log), log10: ma(Math.log10), exp: ma(Math.exp), pow: [MA, DOUBLE, [DOUBLE, DOUBLE], ([a, b]) => Math.pow(a, b)], fmod: [MA, DOUBLE, [DOUBLE, DOUBLE], ([a, b]) => a % b],
      abs: [LIBH, INT, [INT], ([x]) => Math.abs(x)], atoi: [LIBH, INT, [PCHAR], ([s]) => parseInt(js(cad(s)), 10) || 0], atof: [LIBH, DOUBLE, [PCHAR], ([s]) => parseFloat(js(cad(s))) || 0], rand: [LIBH, INT, [], () => (semilla = (semilla * 1103515245 + 12345) % 2147483648)], srand: [LIBH, VOID, [UINT], ([s]) => { semilla = s; }], exit: [LIBH, VOID, [INT], ([c]) => { throw new Salir(c); }], system: [LIBH, INT, [PCHAR], () => 0],
      time: ['time.h', LONG, [PVOID], () => Math.floor(Date.now() / 1000)], setlocale: ['locale.h', PCHAR, [INT, PCHAR], () => 0]
    };

    try {
      const inis = [];
      while (tk[p].t !== 'fin') {
        const t = tk[p]; if (come(';')) continue; if (ver('typedef')) { tipodef(); continue; }
        if (!esTipo()) err(ver('}') ? 'Hay una llave de cierre } de más.' : t.t === 'id' && ver('(', 1) ? `Falta el tipo que devuelve ${t.v}, como int o void.` : `Fuera de las funciones solo van declaraciones. No se esperaba ${muestra(t)}.`, t.l);
        const q = p, { ty } = espec(); if (come(';')) continue; const d = declarador(ty);
        if (!come('(')) { p = q; inis.push(declaracion()); continue; }
        const par = []; if (ver('void') && ver(')', 1)) p++; if (!ver(')')) do { const e = espec(), x = declarador(e.ty, true); par.push({ n: x.n, ty: x.ty, l: x.l }); } while (come(',')); pide(')');
        let f = funs.get(d.n); if (f && f.par.length !== par.length) err(`El prototipo de ${d.n} y su definición no tienen los mismos parámetros.`, d.l); if (f?.cuerpo && ver('{')) err(`La función ${d.n} está definida dos veces.`, d.l); if (LIB[d.n] && inc.has(LIB[d.n][0])) err(`${d.n} ya existe en la biblioteca. Elige otro nombre.`, d.l);
        if (!f) { f = { n: d.n, ty: d.ty, par }; funs.set(d.n, f); } if (come(';')) continue; f.par = par;
        if (!ver('{')) pide('{'); p++; enFun = f; nslots = 0; amb.push(new Map()); par.forEach(x => { if (!x.n) err('Falta el nombre de un parámetro.', x.l); declara(x.n, x.ty, x.l); });
        const cu = []; while (!ver('}')) { if (tk[p].t === 'fin') err(`Falta la llave de cierre } de ${d.n}.`, tk[p].l); cu.push(sent(true)); } p++; amb.pop(); f.slots = nslots; f.cuerpo = () => { for (let i = 0; i < cu.length; i++) if (cu[i]()) return; };
      }
      const m = funs.get('main'); if (!m?.cuerpo) err('Falta la función main, donde empieza el programa.', 1);
      inis.forEach(f => f()); const c = correr(m, m.par.map(() => 0)); return { ...fin(), codigo: c ?? 0 };
    } catch (e) {
      if (e instanceof Salir) return { ...fin(), codigo: e.c };
      if (e instanceof ErrorC) return { ...fin(), error: { linea: e.linea, msg: e.message } };
      if (e instanceof RangeError) return { ...fin(), error: { linea: L, msg: 'El programa usa demasiada memoria o recursión.' } };
      throw e;
    }
  }
  global.C = { ejecutar };
})(typeof window === 'undefined' ? globalThis : window);
