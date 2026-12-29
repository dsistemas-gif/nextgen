/* Simulador de Visual Basic del libro Introducción a la Programación.
   Traduce un subconjunto de VB.NET (Option Strict On) a JavaScript y lo ejecuta contra un formulario dibujado en la página. */
(() => {
  class Falla extends Error { constructor(m, n) { super(m); this.n = n; } }
  class Ex extends Error { constructor(tipo, m) { super(m); this.tipo = tipo; } }
  class Alto extends Error { }
  const low = s => s.toLowerCase();
  const NUM = ['Integer', 'Long', 'Decimal', 'Double'], num = t => NUM.includes(t), ent = t => t === 'Integer' || t === 'Long';

  /* ---------- Valores ---------- */
  const D = x => { if (!isFinite(x)) throw new Ex('OverflowException', 'El valor es demasiado grande para Decimal.'); return +x.toFixed(10); };
  const I = x => { if (Math.abs(x) > 2147483647.5) throw new Ex('OverflowException', 'La operación aritmética ha provocado un desbordamiento.'); return x; };
  const fija = (x, n) => { const f = 10 ** n; return Math.sign(x) * Math.round(+(Math.abs(x) * f).toPrecision(15)) / f; };
  const banca = (x, n = 0) => { const f = 10 ** n, y = +(x * f).toPrecision(15), p = Math.floor(y), d = y - p; return (d < .5 || d === .5 && p % 2 === 0 ? p : p + 1) / f; };
  const cero = t => num(t) ? 0 : t === 'Boolean' ? false : t === 'Char' ? '\0' : null;
  const str = v => v === null || v === undefined ? '' : v === true ? 'True' : v === false ? 'False' : v instanceof Ctl ? v.k + ', ' + v.p.text : String(v);
  const miles = (x, n) => fija(x, n).toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
  const formato = (v, f) => {
    if (typeof v !== 'number') return str(v);
    const m = /^([a-z])(\d*)$/i.exec(f), L = m && m[1].toUpperCase(), n = m && m[2] !== '' ? +m[2] : 2, s = v < 0 ? '-' : '';
    if (L === 'C') return s + '$' + miles(Math.abs(v), n);
    if (L === 'N') return miles(v, n);
    if (L === 'F') return fija(v, n).toFixed(n);
    if (L === 'P') return miles(v * 100, n) + '%';
    if (L === 'D') return s + String(Math.abs(v)).padStart(+m[2] || 0, '0');
    const c = /^(\$?)(#,##)?(0+)(?:\.(0+))?(%?)$/.exec(f);
    if (!c) throw new Ex('FormatException', 'El simulador no reconoce el formato ' + f + '.');
    const d = c[4]?.length || 0, y = Math.abs(v) * (c[5] ? 100 : 1); let [a, b] = fija(y, d).toFixed(d).split('.');
    a = a.padStart(c[3].length, '0'); if (c[2]) a = a.replace(/\B(?=(\d{3})+$)/g, ','); return s + c[1] + a + (b ? '.' + b : '') + c[5];
  };
  const leer = (s, t) => {
    s = str(s).trim(); if (t === 'Decimal' || t === 'Double') s = s.replace(/(\d),(?=\d)/g, '$1');
    if (t === 'Boolean') return /^(true|false)$/i.test(s) ? low(s) === 'true' : null;
    if (!(ent(t) ? /^[+-]?\d+$/ : /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i).test(s) || t === 'Decimal' && /e/i.test(s)) return null;
    const x = +s; return t === 'Integer' && Math.abs(x) > 2147483647 ? null : x;
  };
  const cambia = (v, t) => {
    if (t === 'String') return str(v);
    if (t === 'Object') return v;
    if (v === null) return cero(t);
    if (typeof v === 'boolean' && num(t)) return v ? -1 : 0;
    if (typeof v === 'string') { const x = leer(v, ent(t) ? 'Double' : t); if (x === null) throw new Ex('InvalidCastException', `La conversión de la cadena "${v}" en el tipo '${t}' no es válida.`); v = x; }
    if (t === 'Boolean') return !!v;
    return t === 'Integer' ? I(banca(v)) : t === 'Long' ? banca(v) : t === 'Decimal' ? D(v) : v;
  };
  const igual = (a, b) => a === b || (a === null && b === '') || (a === '' && b === null);
  const fuera = () => { throw new Ex('ArgumentOutOfRangeException', 'El índice estaba fuera del intervalo de la colección.'); };
  const en = (a, i) => i >= 0 && i < a.length ? a[i] : Array.isArray(a) && a.fijo ? (() => { throw new Ex('IndexOutOfRangeException', 'Índice fuera de los límites de la matriz.'); })() : fuera();
  const partes = (s, sep) => { const l = Array.isArray(sep) ? sep : [sep]; let r = [s]; l.forEach(c => { r = r.flatMap(x => x.split(c)); }); r.fijo = 1; return r; };
  const div = (a, b, t) => { if (b === 0 && t !== 'Double') throw new Ex('DivideByZeroException', 'Intento de dividir por cero.'); return t === 'Decimal' ? D(a / b) : a / b; };

  /* ---------- Controles ---------- */
  const COMUN = { text: 'String', name: 'String', enabled: 'Boolean', visible: 'Boolean', backcolor: 'Color', forecolor: 'Color', tag: 'Object' };
  const LISTA = { items: 'Items', selectedindex: 'Integer', selecteditem: 'Object' };
  const PROPS = { Label: {}, Button: {}, TextBox: { maxlength: 'Integer', readonly: 'Boolean' }, CheckBox: { checked: 'Boolean' }, RadioButton: { checked: 'Boolean' }, ComboBox: LISTA, ListBox: LISTA, NumericUpDown: { value: 'Decimal', minimum: 'Decimal', maximum: 'Decimal' }, ProgressBar: { value: 'Integer', maximum: 'Integer' }, Form: { keypreview: 'Boolean' } };
  const RATON = ['click', 'enter', 'leave', 'mouseenter', 'mouseleave', 'textchanged'];
  const EVEN = { Label: [], Button: [], TextBox: ['keypress', 'keydown', 'validating'], CheckBox: ['checkedchanged'], RadioButton: ['checkedchanged'], ComboBox: ['selectedindexchanged'], ListBox: ['selectedindexchanged', 'doubleclick'], NumericUpDown: ['valuechanged'], ProgressBar: [], Form: ['load', 'formclosing', 'keydown'] };
  const ARGS = { eventargs: {}, keypresseventargs: { keychar: 'Char', handled: 'Boolean' }, keyeventargs: { keycode: 'Keys', handled: 'Boolean', suppresskeypress: 'Boolean', control: 'Boolean', shift: 'Boolean', alt: 'Boolean' }, formclosingeventargs: { cancel: 'Boolean' }, canceleventargs: { cancel: 'Boolean' }, mouseeventargs: { x: 'Integer', y: 'Integer' } };
  class Ctl {
    constructor(app, k, name, text = '', ex = {}) {
      this.app = app; this.k = k; this.p = { text, name, enabled: true, visible: true, backcolor: null, forecolor: null, tag: null };
      if (k === 'ComboBox' || k === 'ListBox') Object.assign(this.p, { items: Object.assign([...(ex.items || [])], { de: this }), selectedindex: -1 });
      if (k === 'NumericUpDown') Object.assign(this.p, { value: ex.value ?? 0, minimum: ex.minimum ?? 0, maximum: ex.maximum ?? 100 });
      if (k === 'ProgressBar') Object.assign(this.p, { value: 0, maximum: 100 });
      if (k === 'CheckBox' || k === 'RadioButton') this.p.checked = !!ex.checked;
      if (k === 'TextBox') Object.assign(this.p, { maxlength: 32767, readonly: !!ex.readonly });
      if (ex.p) Object.assign(this.p, ex.p);
    }
    get(n) { const P = this.p; if (n === 'selecteditem') return P.items[P.selectedindex] ?? null; if (n === 'text' && this.k === 'ComboBox') return str(P.items[P.selectedindex]); return P[n]; }
    async put(n, v) {
      const P = this.p, antes = P[n];
      if (n === 'text' && v === null) v = '';
      if (n === 'selecteditem') return this.put('selectedindex', P.items.indexOf(v));
      if (n === 'selectedindex' && (v < -1 || v >= P.items.length)) fuera();
      if (n === 'value' && (v < (P.minimum ?? 0) || v > P.maximum)) throw new Ex('ArgumentOutOfRangeException', `El valor ${v} no está entre Minimum y Maximum.`);
      P[n] = v; if (antes === v) return; this.app.pinta?.(this);
      if (n === 'checked' && v && this.k === 'RadioButton') for (const c of Object.values(this.app.c)) if (c !== this && c.k === 'RadioButton' && c.p.checked) await c.put('checked', false);
      const ev = { text: 'textchanged', selectedindex: 'selectedindexchanged', checked: 'checkedchanged', value: 'valuechanged' }[n];
      if (ev && this.k !== 'ProgressBar') await this.app.dispara(this, ev);
    }
  }
  const pinta = l => { l.de?.app.pinta?.(l.de); };

  /* ---------- Miembros: nombre: [tipo de retorno, función, espera] ---------- */
  const CTL = { focus: ['Boolean', c => { c.app.foco = c.p.name; c.app.enfoca?.(c); return true; }], select: ['', c => { c.app.foco = c.p.name; c.app.enfoca?.(c); }], clear: ['', c => c.p.items ? (c.p.items.length = 0, pinta(c.p.items)) : c.put('text', ''), 1], selectall: ['', () => { }], performclick: ['', c => c.app.dispara(c, 'click'), 1], close: ['', c => c.app.cierra(), 1], show: ['', () => { }], hide: ['', c => c.put('visible', false), 1] };
  const LIN = { count: ['Integer', l => l.length], clear: ['', l => { l.length = 0; if (l.de) { l.de.p.selectedindex = -1; pinta(l); } }], contains: ['Boolean', (l, x) => l.includes(x)], removeat: ['', (l, i) => { en(l, i); l.splice(i, 1); if (l.de) { l.de.p.selectedindex = -1; pinta(l); } }], indexof: ['Integer', (l, x) => l.indexOf(x)], insert: ['', (l, i, x) => { if (i < 0 || i > l.length) fuera(); l.splice(i, 0, x); pinta(l); }] };
  const mate = { sum: ['E', l => D(l.reduce((a, x) => a + x, 0))], max: ['E', l => l.length ? Math.max(...l) : vacia()], min: ['E', l => l.length ? Math.min(...l) : vacia()], average: ['M', l => l.length ? D(l.reduce((a, x) => a + x, 0) / l.length) : vacia()] };
  const vacia = () => { throw new Ex('InvalidOperationException', 'La secuencia no contiene elementos.'); };
  const NUME = { tostring: ['String', (x, f) => f ? formato(x, f) : str(x)] };
  const T = {
    String: { length: ['Integer', s => nn(s).length], toupper: ['String', s => nn(s).toUpperCase()], tolower: ['String', s => nn(s).toLowerCase()], trim: ['String', s => nn(s).trim()], contains: ['Boolean', (s, x) => nn(s).includes(x)], startswith: ['Boolean', (s, x) => nn(s).startsWith(x)], endswith: ['Boolean', (s, x) => nn(s).endsWith(x)], indexof: ['Integer', (s, x) => nn(s).indexOf(x)], replace: ['String', (s, a, b) => nn(s).split(a).join(b)], substring: ['String', (s, i, n) => { if (i < 0 || i > nn(s).length || i + (n ?? 0) > s.length) throw new Ex('ArgumentOutOfRangeException', 'El índice y la longitud deben hacer referencia a una ubicación dentro de la cadena.'); return s.substr(i, n); }], split: ['Arr|String', (s, c) => partes(nn(s), c)], padleft: ['String', (s, n, c = ' ') => nn(s).padStart(n, c)], padright: ['String', (s, n, c = ' ') => nn(s).padEnd(n, c)], tostring: ['String', s => nn(s)], equals: ['Boolean', (a, b) => a === b] },
    Integer: NUME, Long: NUME, Decimal: NUME, Double: NUME, Boolean: { tostring: ['String', str] }, Char: { tostring: ['String', str] }, Object: { tostring: ['String', x => str(nn(x))] }, Keys: { tostring: ['String', str] },
    Items: { ...LIN, add: ['', (l, x) => { l.push(x); pinta(l); }], remove: ['', (l, x) => { const i = l.indexOf(x); if (i >= 0) T.Items.removeat[1](l, i); }] },
    List: { ...LIN, ...mate, add: ['', (l, x) => { l.push(x); }], remove: ['Boolean', (l, x) => { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); return i >= 0; }], sort: ['', l => { l.sort((a, b) => typeof a === 'number' ? a - b : a.localeCompare(b, 'es')); }], reverse: ['', l => { l.reverse(); }], toarray: ['Arr|E', l => Object.assign([...l], { fijo: 1 })] },
    Arr: { length: ['Integer', a => a.length], count: ['Integer', a => a.length], ...mate, contains: LIN.contains },
    Dic: { count: ['Integer', d => d.size], containskey: ['Boolean', (d, k) => d.has(k)], add: ['', (d, k, v) => { if (d.has(k)) throw new Ex('ArgumentException', 'Ya se agregó un elemento con la misma clave: ' + k); d.set(k, v); }], remove: ['Boolean', (d, k) => d.delete(k)], clear: ['', d => d.clear()], keys: ['List|E', d => [...d.keys()]], values: ['List|V', d => [...d.values()]] },
    Par: { key: ['E', p => p[0]], value: ['V', p => p[1]] },
    Exception: { message: ['String', e => e.message], tostring: ['String', e => e.tipo + ': ' + e.message] }
  };
  const nn = s => { if (s === null || s === undefined) throw new Ex('NullReferenceException', 'Referencia a objeto no establecida como instancia de un objeto.'); return s; };
  /* ---------- Miembros compartidos ---------- */
  const parse = t => [t, s => { const x = leer(s, t); if (x === null) throw new Ex('FormatException', `La cadena de entrada '${str(s)}' no tiene un formato correcto.`); return x; }];
  const mt = f => ['A', f];
  const S = {
    math: { round: mt((x, n, m) => m === undefined && typeof n !== 'string' ? banca(x, n) : fija(x, typeof n === 'string' ? 0 : n)), abs: mt(Math.abs), max: mt(Math.max), min: mt(Math.min), ceiling: mt(Math.ceil), floor: mt(Math.floor), truncate: mt(Math.trunc), sqrt: ['Double', Math.sqrt], pow: ['Double', Math.pow], pi: ['Double', () => Math.PI] },
    string: { isnullorwhitespace: ['Boolean', s => !str(s).trim()], isnullorempty: ['Boolean', s => !str(s)], join: ['String', (s, l) => l.map(str).join(s)], empty: ['String', () => ''], concat: ['String', (...a) => a.map(str).join('')] },
    char: { isdigit: ['Boolean', c => /^\d$/.test(c)], isletter: ['Boolean', c => /^\p{L}$/u.test(c)], iscontrol: ['Boolean', c => c < ' '], iswhitespace: ['Boolean', c => /^\s$/.test(c)], isletterordigit: ['Boolean', c => /^[\p{L}\d]$/u.test(c)] },
    integer: { parse: parse('Integer'), maxvalue: ['Integer', () => 2147483647] }, long: { parse: parse('Long') }, decimal: { parse: parse('Decimal') }, double: { parse: parse('Double') }, boolean: { parse: parse('Boolean') },
    messagebox: { show: ['DialogResult', (app, ...a) => app.mensaje(...a), 1, 'app'] },
    console: { writeline: ['', (app, x = '') => { app.consola.push(str(x)); }, 0, 'app'] },
    environment: { newline: ['String', () => '\n'] },
    file: { exists: ['Boolean', (app, r) => r in app.archivos, 0, 'app'], readalllines: ['Arr|String', (app, r) => partes(abre(app, r).replace(/\n$/, ''), '\n'), 0, 'app'], readalltext: ['String', (app, r) => abre(app, r), 0, 'app'], writealltext: ['', (app, r, t) => { app.archivos[r] = t; }, 0, 'app'], appendalltext: ['', (app, r, t) => { app.archivos[r] = (app.archivos[r] || '') + t; }, 0, 'app'], writealllines: ['', (app, r, l) => { app.archivos[r] = l.map(x => x + '\n').join(''); }, 0, 'app'] }
  };
  const abre = (app, r) => { if (!(r in app.archivos)) throw new Ex('FileNotFoundException', `No se pudo encontrar el archivo '${r}'.`); return app.archivos[r]; };
  const ENUM = { messageboxbuttons: ['OK', 'OKCancel', 'YesNo', 'YesNoCancel', 'RetryCancel'], messageboxicon: ['None', 'Information', 'Warning', 'Error', 'Question'], messageboxdefaultbutton: ['Button1', 'Button2', 'Button3'], dialogresult: ['None', 'OK', 'Cancel', 'Yes', 'No', 'Retry'], midpointrounding: ['AwayFromZero', 'ToEven'], color: ['Red', 'Green', 'Blue', 'White', 'Black', 'Gray', 'LightGray', 'Yellow', 'LightGreen', 'MistyRose', 'Orange', 'DarkRed', 'DarkGreen'], keys: ['Enter', 'Escape', 'F1', 'F2', 'F5', 'Delete', 'Space', 'Back', 'Tab', 'Up', 'Down', 'Left', 'Right', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'] };
  const ENT = { dialogresult: 'DialogResult', color: 'Color', keys: 'Keys', midpointrounding: 'Midpoint', messageboxbuttons: 'Buttons', messageboxicon: 'Icon', messageboxdefaultbutton: 'Default' };
  const EXC = ['Exception', 'FormatException', 'InvalidCastException', 'OverflowException', 'DivideByZeroException', 'ArgumentException', 'ArgumentOutOfRangeException', 'IndexOutOfRangeException', 'InvalidOperationException', 'FileNotFoundException', 'IOException', 'NullReferenceException'];
  const PADRE = { ArgumentOutOfRangeException: 'ArgumentException', FileNotFoundException: 'IOException', OverflowException: 'ArithmeticException', DivideByZeroException: 'ArithmeticException' };
  const atrapa = (e, t) => { if (e instanceof Alto) throw e; if (!(e instanceof Ex)) e = new Ex('NullReferenceException', 'Referencia a objeto no establecida como instancia de un objeto.'); return t === 'Exception' || e.tipo === t || PADRE[e.tipo] === t ? e : null; };

  /* ---------- Análisis ---------- */
  const TK = /\s*(?:(\$?"(?:[^"]|"")*"c?)|(\d+(?:\.\d+)?(?:E[+-]?\d+)?[DRLFI]?(?![\w]))|(\[?[A-Za-zÁÉÍÓÚÑáéíóúñ_][\wÁÉÍÓÚÑáéíóúñ]*\]?)|(<>|<=|>=|\+=|-=|\*=|\/=|\\=|&=|:=|[-+*\/\\^&=<>(){},.!?:]))/iy;
  const fichas = (s, n) => {
    const r = []; TK.lastIndex = 0;
    while (TK.lastIndex < s.length) {
      const i = TK.lastIndex; if (/^\s*$/.test(s.slice(i))) break;
      const h = /^\s*\$"/.exec(s.slice(i));
      if (h) { let j = i + h[0].length, d = 0; for (; j < s.length; j++) { if (d) { if (s[j] === '"') { j = s.indexOf('"', j + 1); if (j < 0) break; } else if (s[j] === '}') d = 0; } else if (s[j] === '{') { if (s[j + 1] === '{') j++; else d = 1; } else if (s[j] === '"') { if (s[j + 1] === '"') j++; else break; } } if (j < 0 || j >= s.length) throw new Falla('Falta cerrar las comillas o una llave } del texto interpolado.', n); r.push({ k: 'i', v: s.slice(i, j + 1).trim() }); TK.lastIndex = j + 1; continue; }
      const m = TK.exec(s); if (!m) throw new Falla(/["“”]/.test(s.slice(i)) ? 'Hay unas comillas sin cerrar o comillas curvas. Usa comillas rectas.' : `No se reconoce «${s.slice(i).trim()[0]}».`, n);
      r.push(m[1] ? { k: m[1][0] === '$' ? 'i' : /c$/i.test(m[1]) ? 'c' : 's', v: m[1] } : m[2] ? { k: 'n', v: m[2] } : m[3] ? { k: 'w', v: m[3].replace(/[[\]]/g, ''), l: low(m[3]) } : { k: 'o', v: m[4] });
    } return r;
  };
  const renglones = src => {
    const out = []; let ac = '', n0 = 0;
    const L = src.replace(/\r/g, '').split('\n');
    L.forEach((l, i) => {
      let q = false, c = ''; for (const ch of l) { if (ch === '"') q = !q; if ((ch === "'" || ch === '‘') && !q) break; c += ch; }
      if (/^\s*rem\b/i.test(c)) c = ''; c = c.trimEnd(); if (!c.trim() && !ac) return;
      if (!ac) n0 = i + 1; ac += (ac ? ' ' : '') + c.trim();
      if (/\s_$/.test(ac)) { ac = ac.slice(0, -1).trimEnd(); return; }
      const sig = (L.slice(i + 1).find(x => x.trim()) || '').trim();
      if (/(,|\(|\{|&|\+|\bAndAlso|\bOrElse|\bAnd|\bOr|[^<>:=]=)$/i.test(ac) || /^\.\w/.test(sig)) return;
      out.push({ n: n0, t: fichas(ac, n0) }); ac = '';
    });
    if (ac) out.push({ n: n0, t: fichas(ac, n0) }); return out;
  };
  const TIPOS = { integer: 'Integer', long: 'Long', decimal: 'Decimal', double: 'Double', string: 'String', boolean: 'Boolean', object: 'Object', char: 'Char', dialogresult: 'DialogResult', color: 'Color', button: 'ctl:Button', textbox: 'ctl:TextBox', label: 'ctl:Label', checkbox: 'ctl:CheckBox', radiobutton: 'ctl:RadioButton', listbox: 'ctl:ListBox', combobox: 'ctl:ComboBox', numericupdown: 'ctl:NumericUpDown' };
  const CONV = { cint: 'Integer', clng: 'Long', cdec: 'Decimal', cdbl: 'Double', cstr: 'String', cbool: 'Boolean' };
  const PREC = { xor: 1, or: 2, orelse: 2, and: 3, andalso: 3, '=': 5, '<>': 5, '<': 5, '>': 5, '<=': 5, '>=': 5, is: 5, isnot: 5, '&': 6, '+': 7, '-': 7, mod: 8, '\\': 9, '*': 10, '/': 10, '^': 12 };
  const visible = t => t.startsWith('ctl:') ? t.slice(4) : t.startsWith('ev:') ? 'EventArgs' : t.replace(/^List\|(.*)/, 'List(Of $1)').replace(/^Arr\|(.*)/, '$1()').replace(/^Dic\|(.*)\|(.*)/, 'Dictionary(Of $1, $2)');

  function compilar(src, controles) {
    const R = renglones(src); let p = 0, toks, k, n, uid = 0; const campos = [], estat = [], fun = {}, maneja = [], amb = [new Map()]; let F = null, lazos = [];
    const err = m => { throw new Falla(m, n); };
    const ver = v => toks[k] && (toks[k].k === 'o' ? toks[k].v === v : toks[k].k === 'w' && toks[k].l === v);
    const come = v => ver(v) ? (k++, true) : false;
    const pide = (v, m) => come(v) || err(m || `Falta «${v}».`);
    const nombre = m => toks[k]?.k === 'w' ? toks[k++] : err(m || 'Se esperaba un nombre.');
    const busca = l => { for (let i = amb.length - 1; i >= 0; i--) if (amb[i].has(l)) return amb[i].get(l); };
    const declara = (w, t, x = {}) => { if (amb.at(-1).has(w.l)) err(`La variable ${w.v} ya está declarada en este bloque.`); if (CONV[w.l] || TIPOS[w.l]) err(`${w.v} es una palabra reservada.`); const v = { js: 'v' + uid++ + '_' + w.l.normalize('NFD').replace(/\W/g, ''), t, n: w.v, ...x }; amb.at(-1).set(w.l, v); return v; };
    const tipo = () => {
      const w = nombre('Falta el tipo de dato después de As.'); let t;
      if (w.l === 'list') { pide('('); pide('of'); t = 'List|' + tipo(); pide(')'); return t; }
      if (w.l === 'dictionary') { pide('('); pide('of'); const a = tipo(); pide(','); t = `Dic|${a}|${tipo()}`; pide(')'); return t; }
      if (w.l === 'keyvaluepair') { pide('('); pide('of'); const a = tipo(); pide(','); t = `Par|${a}|${tipo()}`; pide(')'); return t; }
      t = TIPOS[w.l] || (ARGS[w.l] && 'ev:' + w.l) || (EXC.some(e => low(e) === w.l) && 'Exception'); if (!t) err(`No existe el tipo ${w.v}. Revisa cómo se escribe.`);
      if (ver('(') && toks[k + 1]?.v === ')') { k += 2; t = 'Arr|' + t; } return t;
    };
    /* Conversión implícita con Option Strict On */
    const a = (e, t) => {
      if (e.t === t || t === 'Object' || !e.t) { if (!e.t) err('Ese método no devuelve un valor.'); return e.js; }
      if (e.t === 'Nothing') return JSON.stringify(cero(t));
      if (e.t === 'Vacio') return t.startsWith('Arr|') ? `R.arr([])` : err('Las llaves solo inician matrices o listas.');
      if (num(t) && num(e.t) && NUM.indexOf(e.t) < NUM.indexOf(t)) return e.js;
      if (t === 'String' && e.t === 'Char') return e.js;
      if (t.startsWith('ctl:') || t.startsWith('ev:')) return e.js;
      const f = { Integer: 'CInt o Integer.TryParse', Decimal: e.t === 'Double' ? 'la letra D en el literal, como 0.16D, o CDec' : 'CDec o Decimal.TryParse', String: 'ToString() o CStr', Double: 'CDbl', Long: 'CLng', Boolean: 'una comparación' }[t];
      err(`Option Strict no permite convertir ${visible(e.t)} en ${visible(t)} sin avisar.${f ? ' Usa ' + f + '.' : ''}`);
    };
    const bin = (o, x, y) => {
      const X = x.t, Y = y.t, obj = X === 'Object' || Y === 'Object'; if (!X || !Y) err('Ese método no devuelve un valor.');
      if (o === '&') { [x, y].forEach(z => { if (/^(List|Arr|Dic|ctl|ev|Items)/.test(z.t)) err(`No se puede unir ${visible(z.t)} a un texto.`); }); return { js: `(R.str(${x.js})+R.str(${y.js}))`, t: 'String' }; }
      if (o === 'is' || o === 'isnot') return { js: `(${x.js}${o === 'is' ? '===' : '!=='}${y.js})`, t: 'Boolean' };
      if (['andalso', 'orelse', 'and', 'or', 'xor'].includes(o)) { const A = a(x, 'Boolean'), B = a(y, 'Boolean'); return { js: { andalso: `(${A}&&${B})`, orelse: `(${A}||${B})`, and: `!!(${A}&${B})`, or: `!!(${A}|${B})`, xor: `(${A}!==${B})` }[o], t: 'Boolean' }; }
      if (PREC[o] === 5) {
        const tx = t => t === 'String' || t === 'Char';
        if (!obj && X !== 'Nothing' && Y !== 'Nothing' && !(X === Y || num(X) && num(Y) || tx(X) && tx(Y))) err(`No puedes comparar ${visible(X)} con ${visible(Y)}. Convierte primero uno de los dos.`);
        const N = z => z.t === 'Nothing' ? JSON.stringify(cero(z === x ? Y : X)) : z.js;
        return { js: o === '=' ? `R.igual(${N(x)},${N(y)})` : o === '<>' ? `!R.igual(${N(x)},${N(y)})` : `(${N(x)}${o}${N(y)})`, t: 'Boolean' };
      }
      if (o === '+' && [X, Y].every(t => t === 'String' || t === 'Char')) return { js: `(R.str(${x.js})+R.str(${y.js}))`, t: 'String' };
      if (!num(X) || !num(Y)) err(o === '+' ? 'Option Strict no permite sumar texto con números. Para unir texto usa &.' : `El operador ${o} necesita números y recibió ${visible(num(X) ? Y : X)}.`);
      let t = NUM[Math.max(NUM.indexOf(X), NUM.indexOf(Y))];
      if (o === '^') return { js: `Math.pow(${x.js},${y.js})`, t: 'Double' };
      if (o === '/') { if (ent(t)) t = 'Double'; return { js: `R.div(${x.js},${y.js},'${t}')`, t }; }
      if (o === '\\') { if (!ent(t)) err('El operador \\ necesita números enteros. Usa CInt o la división con /.'); return { js: `Math.trunc(R.div(${x.js},${y.js},'Integer'))`, t }; }
      if (o === 'mod') return { js: t === 'Decimal' ? `R.D(R.mod(${x.js},${y.js}))` : `R.mod(${x.js},${y.js},'${t}')`, t };
      const j = `${x.js}${o}${y.js}`; return { js: t === 'Integer' ? `R.I(${j})` : t === 'Decimal' ? `R.D(${j})` : `(${j})`, t };
    };
    const args = () => { const l = []; pide('('); if (come(')')) return l; do { l.push(expr()); } while (come(',')); pide(')', 'Falta cerrar un paréntesis.'); return l; };
    const ref = e => { if (!e.pon) err('Ese argumento debe ser una variable, porque el método la modifica.'); return `{get v(){return ${e.js}},set v(x){${e.pon('x')}}}`; };
    const llama = (f, l) => {
      const P = f.par; if (l.length > P.length) err(`${f.n} recibe ${P.length} ${P.length === 1 ? 'argumento' : 'argumentos'} y le diste ${l.length}.`);
      return { js: `(await ${f.js}(${P.map((q, i) => { if (!l[i]) return q.def ?? err(`Falta el argumento ${q.n} al llamar a ${f.n}.`); if (q.ref) { if (l[i].t !== q.t) err(`${q.n} es ByRef y necesita una variable ${visible(q.t)}.`); return ref(l[i]); } return a(l[i], q.t); }).join(',')}))`, t: f.t, sub: 1 };
    };
    const miembro = o => {
      const w = nombre('Falta el nombre después del punto.'), [g, E, V] = o.t.split('|'), m = w.l;
      const mal = () => err(`${o.n || visible(o.t)} no tiene ${w.v}. Revisa cómo se escribe.`);
      if (g.startsWith('ctl:')) {
        const K = g.slice(4), pt = COMUN[m] || PROPS[K][m];
        if (pt) return { js: `${o.js}.get('${m}')`, t: pt, n: w.v, prop: v => `await ${o.js}.put('${m}',${v})`, pon: v => `${o.js}.put('${m}',${v})`, solo: m === 'items' };
        if (!CTL[m] || (m === 'close') !== (K === 'Form') && m === 'close') mal();
        const l = ver('(') ? args() : []; return { js: `${CTL[m][2] ? 'await ' : ''}R.CTL.${m}[1](${[o.js, ...l.map(x => x.js)].join(',')})`, t: CTL[m][0], sub: 1 };
      }
      if (g.startsWith('ev:')) { const t = ARGS[g.slice(3)][m]; if (!t) mal(); return { js: `${o.js}.${m}`, t, pon: v => `${o.js}.${m}=${v}` }; }
      const d = T[g]?.[m]; if (!d) mal();
      const l = ver('(') && !['Items'].includes(d[0]) && !(m === 'length' || m === 'count' && g !== 'List') ? args() : []; const add = g === 'List' && (m === 'add' || m === 'contains') ? [E] : g === 'Dic' && m === 'add' ? [E, V] : [];
      const t = d[0].replace(/\bE\b/, E).replace(/\bV\b/, V).replace(/^M$/, E === 'Decimal' ? E : 'Double');
      return { js: `R.T.${g}.${m}[1](${[o.js, ...l.map((x, i) => add[i] ? a(x, add[i]) : x.js)].join(',')})`, t, sub: 1 };
    };
    const indice = o => {
      const [g, E, V] = o.t.split('|'), l = args(); if (l.length !== 1) err('Se esperaba un solo índice entre paréntesis.');
      if (g === 'Dic') { const c = a(l[0], E); return { js: `R.dic(${o.js},${c})`, t: V, pon: v => `${o.js}.set(${c},${v})` }; }
      const i = a(l[0], 'Integer');
      if (g === 'String') return { js: `R.en(${o.js},${i})`, t: 'Char' };
      if (!['List', 'Arr', 'Items'].includes(g)) err(`${o.n || visible(o.t)} no es una lista ni una función, así que no lleva paréntesis.`);
      return { js: `R.en(${o.js},${i})`, t: g === 'Items' ? 'Object' : E, pon: v => `R.fijar(${o.js},${i},${v})` };
    };
    const interp = s => {
      let out = [], lit = ''; s = s.slice(2, -1);
      for (let i = 0; i < s.length; i++) {
        if ('{}"'.includes(s[i]) && s[i + 1] === s[i]) { lit += s[i++]; continue; }
        if (s[i] !== '{') { lit += s[i]; continue; }
        let d = 0, q = false, f = -1, al = -1, j = i + 1; for (; j < s.length; j++) { const c = s[j]; if (c === '"') q = !q; else if (!q) { if (c === '(') d++; else if (c === ')') d--; else if (c === '}' && !d) break; else if (c === ':' && !d && f < 0) f = j; else if (c === ',' && !d && al < 0 && f < 0) al = j; } }
        if (j >= s.length) err('Falta cerrar una llave } en el texto interpolado.');
        const g = [toks, k]; const cx = s.slice(i + 1, al > 0 ? al : f > 0 ? f : j); if (!cx.trim()) err('Hay unas llaves vacías en el texto interpolado.'); toks = fichas(cx, n); k = 0; const e = expr(); if (k < toks.length) err('No se entiende la expresión dentro de las llaves.');[toks, k] = g; if (!e.t) err('Ese método no devuelve un valor.');
        let js = f > 0 ? `R.formato(${e.js},${JSON.stringify(s.slice(f + 1, j))})` : `R.str(${e.js})`; if (al > 0) js = `R.ancho(${js},${+s.slice(al + 1, f > 0 ? f : j)})`;
        out.push(JSON.stringify(lit), js); lit = ''; i = j;
      } out.push(JSON.stringify(lit)); return { js: `(${out.join('+')})`, t: 'String' };
    };
    const llaves = t => { const l = []; if (!come('}')) { do l.push(expr()); while (come(',')); pide('}', 'Falta cerrar una llave }.'); } if (!l.length && !t) return { js: '[]', t: 'Vacio' }; t ||= l.some(x => x.t === 'Decimal') ? 'Decimal' : l.some(x => x.t === 'Double') ? 'Double' : l[0].t; return { js: `[${l.map(x => a(x, t)).join(',')}]`, t: 'Arr|' + t }; };
    const primaria = () => {
      const x = toks[k++]; if (!x) err('La instrucción está incompleta.'); let e;
      if (x.k === 's') e = { js: JSON.stringify(x.v.slice(1, -1).replace(/""/g, '"')), t: 'String' };
      else if (x.k === 'c') e = { js: JSON.stringify(x.v.slice(1, -2).replace(/""/g, '"')), t: 'Char' };
      else if (x.k === 'i') e = interp(x.v);
      else if (x.k === 'n') { const s = /[a-z]$/i.exec(x.v)?.[0].toUpperCase(), v = parseFloat(x.v), t = s === 'D' ? 'Decimal' : s === 'R' || s === 'F' || /[.e]/i.test(x.v) ? 'Double' : s === 'L' || v > 2147483647 ? 'Long' : 'Integer'; e = { js: String(v), t }; }
      else if (x.k === 'o') {
        if (x.v === '(') { const i = expr(); pide(')', 'Falta cerrar un paréntesis.'); e = { js: `(${i.js})`, t: i.t }; }
        else if (x.v === '{') { e = llaves(); if (e.t !== 'Vacio') e.js = `R.arr(${e.js})`; }
        else err(`No se esperaba «${x.v}» aquí.`);
      } else {
        const l = x.l, v = busca(l);
        if (v) e = { js: v.js, t: v.t, n: v.n, pon: v.cte ? null : z => `${v.js}=${z}`, cte: v.cte };
        else if (l === 'true' || l === 'false') e = { js: l, t: 'Boolean' };
        else if (l === 'nothing') e = { js: 'null', t: 'Nothing' };
        else if (l === 'me' || l === 'mybase') { if (controles) { if (ver('.') && toks[k + 1]?.l && busca(toks[k + 1].l)) { k++; return cola(primaria()); } e = { js: 'C.me', t: 'ctl:Form', n: 'El formulario' }; } else err('Me solo existe dentro de un formulario.'); }
        else if (CONV[l]) { const g = args(); if (g.length !== 1) err(`${x.v} recibe un valor.`); if (/^(List|Arr|ctl|Items)/.test(g[0].t)) err(`${x.v} no puede convertir ${visible(g[0].t)}.`); e = { js: `R.cambia(${g[0].js},'${CONV[l]}')`, t: CONV[l] }; }
        else if (l === 'directcast' || l === 'ctype') { pide('('); const o = expr(); pide(','); const t = tipo(); pide(')'); e = { js: num(t) || t === 'String' ? `R.cambia(${o.js},'${t}')` : o.js, t }; }
        else if (l === 'if') { const g = args(); if (g.length !== 3) err('If como función necesita condición, valor si es verdad y valor si no.'); const t = g[1].t === g[2].t ? g[1].t : num(g[1].t) && num(g[2].t) ? NUM[Math.max(NUM.indexOf(g[1].t), NUM.indexOf(g[2].t))] : g[1].t === 'Nothing' ? g[2].t : g[1].t; e = { js: `(${a(g[0], 'Boolean')}?${a(g[1], t)}:${a(g[2], t)})`, t }; }
        else if (l === 'new') e = nuevo();
        else if (l === 'vbcrlf' || l === 'vblf' || l === 'vbnewline') e = { js: '"\\n"', t: 'String' };
        else if (l === 'controlchars' && ver('.')) { k++; const w = nombre(); const c = { back: '\b', cr: '\r', tab: '\t', newline: '\n' }[w.l]; if (!c) err('ControlChars no tiene ' + w.v + '.'); e = { js: JSON.stringify(c), t: 'Char' }; }
        else if (l === 'len') { const g = args(); e = { js: `R.str(${g[0].js}).length`, t: 'Integer' }; }
        else if (l === 'msgbox') { const g = args(); e = { js: `(await app.mensaje(${g.map(q => q.js).join(',')}))`, t: 'DialogResult', sub: 1 }; }
        else if ((l === 'io' || l === 'system') && ver('.')) { k++; return primaria(); }
        else if (S[l] && ver('.')) {
          k++; const w = nombre(), tp = TIPOS[l];
          if (w.l === 'tryparse' && tp) { const g = args(); if (g.length !== 2) err('TryParse recibe el texto y la variable donde guarda el resultado.'); if (g[1].t !== tp) err(`La variable de ${x.v}.TryParse debe ser ${tp}, no ${visible(g[1].t)}.`); e = { js: `R.intenta(${a(g[0], 'String')},'${tp}',${ref(g[1])})`, t: 'Boolean', sub: 1 }; }
          else { const d = S[l][w.l]; if (!d) err(`${x.v} no tiene ${w.v}. Revisa cómo se escribe.`); const g = ver('(') ? args() : []; if (l === 'string' || l === 'integer' || l === 'decimal' || l === 'double') if (g[0] && d[1].length && w.l !== 'join') a(g[0], 'String'); if (l === 'char') g[0] ? a(g[0], 'Char') : err('Falta el carácter entre paréntesis.'); if (l === 'math') g.slice(0, 1).forEach(q => num(q.t) || err('Math necesita un número y recibió ' + visible(q.t) + '.')); if (l === 'messagebox' && !g.length) err('Falta el mensaje entre paréntesis.'); if (l === 'messagebox') a(g[0], 'String'); const t = d[0] === 'A' ? (['max', 'min', 'abs'].includes(w.l) ? NUM[Math.max(...g.map(q => NUM.indexOf(q.t)))] : g[0].t === 'Decimal' ? 'Decimal' : 'Double') : d[0]; e = { js: `(${d[2] ? 'await ' : ''}R.S.${l}.${w.l}[1](${[...(d[3] ? ['app'] : []), ...g.map(q => q.js)].join(',')}))`, t, sub: 1 }; }
        }
        else if (ENUM[l] && ver('.')) { k++; const w = nombre(), v2 = ENUM[l].find(q => low(q) === w.l); if (!v2) err(`${x.v} no tiene ${w.v}.`); e = { js: `'${v2}'`, t: ENT[l] }; }
        else if (fun[l]) { e = llama(fun[l], ver('(') ? args() : []); }
        else err(`No existe el nombre ${x.v}. Revisa si está declarado y bien escrito.`);
      } return cola(e);
    };
    const cola = e => { for (; ;) { if (come('.')) { if (!e.t) err('Ese método no devuelve un valor.'); e = miembro(e); } else if (ver('(') && e.t) e = indice(e); else return e; } };
    const nuevo = () => {
      const w = toks[k]; if (w?.l && EXC.some(q => low(q) === w.l)) { k++; const g = ver('(') ? args() : []; return { js: `new R.Ex('${EXC.find(q => low(q) === w.l)}',${g.length ? g[0].js : '""'})`, t: 'Exception' }; }
      const t = tipo(); if (ver('(')) args(); if (t.startsWith('List|')) { if (come('from')) { pide('{'); return { js: llaves(t.slice(5)).js, t }; } return { js: '[]', t }; } if (t.startsWith('Dic|')) { const [, K, W] = t.split('|'), ps = []; if (come('from')) { pide('{'); do { pide('{', 'Cada elemento lleva su clave y su valor entre llaves.'); const x = a(expr(), K); pide(','); ps.push(`[${x},${a(expr(), W)}]`); pide('}'); } while (come(',')); pide('}'); } return { js: `new Map([${ps.join(',')}])`, t }; } if (t.startsWith('Arr|') && come('{')) return { js: `R.arr(${llaves(t.slice(4)).js})`, t }; err(`El simulador no crea objetos ${visible(t)} con New.`);
    };
    const unaria = min => {
      if (come('not')) return { js: `!${a(expr(4), 'Boolean')}`, t: 'Boolean' };
      if (come('-')) { const e = expr(11); if (!num(e.t)) err('El signo menos necesita un número.'); return { js: `(-${e.js})`, t: e.t }; }
      if (come('+')) return expr(11); return primaria();
    };
    const expr = (min = 0) => { let x = unaria(); for (; ;) { const q = toks[k], o = q && (q.k === 'o' ? q.v : q.k === 'w' ? q.l : ''); if (!q || !(PREC[o] > min) || !Object.hasOwn(PREC, o)) return x; k++; x = bin(o, x, expr(PREC[o])); } };
    const fin = () => { if (k < toks.length) err(`Sobra «${toks[k].v}» o falta un operador antes.`); };
    const otra = () => { if (p >= R.length) return false; toks = R[p].t; n = R[p].n; k = 0; return true; };
    const frase = (...w) => w.every((x, i) => toks[k + i]?.l === x);
    const bloque = (cierres, abre) => {
      amb.push(new Map()); let js = ''; const n0 = n;
      for (; ;) { if (!otra()) { n = n0; err(`Falta «${abre}» para cerrar este bloque.`); } if (cierres.some(c => frase(...c.split(' ')))) break; if (frase('end') && toks.length > 1 && ['if', 'sub', 'function', 'select', 'while', 'try', 'class'].includes(toks[1].l) || frase('next') || frase('loop')) err(`Antes de «${toks.map(t => t.v).join(' ')}» falta «${abre}».`); if (frase('private') || frase('public') || frase('sub') || frase('function')) err(`Antes de este procedimiento falta «${abre}».`); p++; js += instr(); }
      amb.pop(); return js;
    };
    const dim = (campo, est) => {
      let js = ''; const cte = est === 'const';
      do {
        const ns = [nombre('Falta el nombre de la variable.')]; let arr = null; if (ver('(')) { if (toks[k + 1]?.v === ')') { k += 2; arr = ''; } else { k++; arr = a(expr(), 'Integer'); pide(')'); } }
        while (come(',')) ns.push(nombre()); let t, ini;
        if (come('as')) { if (come('new')) { ini = nuevo(); t = ini.t; } else t = tipo(); } if (arr !== null) t = 'Arr|' + (t || 'Object');
        if (!ini && come('=')) { if (ver('{') && t && /^(Arr|List)\|/.test(t)) { k++; ini = { js: `R.arr(${llaves(t.split('|')[1]).js})`, t }; } else ini = expr(); }
        if (!t) { if (!ini) err(`Falta el tipo de ${ns[0].v}: escribe As y el tipo.`); if (!ini.t || ini.t === 'Nothing') err('Ese valor no permite deducir el tipo.'); t = ini.t; } if (cte && !ini) err('Una constante necesita su valor.');
        const val = ini ? a(ini, t) : arr ? `R.arr(Array(${arr}+1).fill(${JSON.stringify(cero(t.slice(4)))}))` : JSON.stringify(cero(t));
        for (const w of ns) { const v = declara(w, t, { cte }); if (est === 'static') { estat.push(`let ${v.js}=${val};`); } else js += `let ${v.js}=${val};`; }
      } while (come(',')); fin(); return js;
    };
    const simple = () => {
      if (frase('exit') || frase('continue')) { const ex = toks[k++].l === 'exit', w = nombre('Falta decir de qué salir: For, Do, While o Sub.'); fin(); if (ex && (w.l === 'sub' || w.l === 'function')) return 'return R.nada;'; const L = lazos.findLast(z => z[0] === w.l); if (!L) err(`No hay un ${w.v} que lo contenga.`); return `${ex ? 'break' : 'continue'} ${L[1]};`; }
      if (come('return')) { if (k >= toks.length) { if (F?.t) err('La función debe devolver un valor.'); return 'return;'; } const e = expr(); fin(); if (!F?.t) err('Un Sub no devuelve valores. Usa Function.'); return `return ${a(e, F.t)};`; }
      if (come('throw')) { const e = expr(); fin(); return `throw ${a(e, 'Exception')};`; }
      come('call'); if (toks[k]?.k !== 'w') err(`No se entiende la instrucción que empieza con «${toks[k]?.v}».`); const e = primaria(), o = toks[k];
      if (!o) { if (!e.sub) err('Esa línea no hace nada. ¿Falta asignar un valor?'); return e.js + ';'; }
      const ops = { '=': '', '+=': '+', '-=': '-', '*=': '*', '/=': '/', '\\=': '\\', '&=': '&' }; if (o.k !== 'o' || !(o.v in ops)) err(`No se esperaba «${o.v}» aquí.`); k++;
      if (e.cte) err(`${e.n} es una constante y no puede cambiar.`); if (!e.pon || e.solo) err('No se puede asignar un valor a esa expresión.');
      let v = expr(); fin(); if (ops[o.v]) v = bin(ops[o.v], e, v); return (e.prop || e.pon)(a(v, e.t)) + ';';
    };
    const instr = () => {
      const paso = `R.paso(app,${n});`; let m;
      if (frase('dim')) { k++; return paso + dim(); } if (frase('const')) { k++; return paso + dim(0, 'const'); } if (frase('static')) { k++; return paso + dim(0, 'static'); }
      if (come('if')) {
        const c = a(expr(), 'Boolean'); pide('then', 'Falta Then al final de la condición.');
        if (k < toks.length) { const i = toks.findIndex((t, j) => j > k && t.l === 'else'), T0 = toks; let r; toks = i > 0 ? T0.slice(0, i) : T0; r = `${paso}if(${c}){${simple()}}`; if (i > 0) { toks = T0; k = i + 1; r += `else{${simple()}}`; } return r; }
        let r = `${paso}if(${c}){${bloque(['elseif', 'else', 'end if'], 'End If')}}`;
        for (; ;) { p++; if (come('elseif')) { const d = a(expr(), 'Boolean'); pide('then', 'Falta Then al final de ElseIf.'); r += `else if(${d}){${bloque(['elseif', 'else', 'end if'], 'End If')}}`; } else if (come('else')) { if (ver('if')) err('Escribe ElseIf junto.'); r += `else{${bloque(['end if'], 'End If')}}`; } else return r; }
      }
      if (come('select')) {
        come('case'); const s = expr(), z = 's' + uid++; fin(); let r = `${paso}{const ${z}=${s.js};`, prim = true; const n0 = n;
        for (; ;) {
          if (!otra()) { n = n0; err('Falta «End Select».'); } p++; if (frase('end', 'select')) return r + '}'; if (!come('case')) err('Dentro de Select debe ir un Case.');
          if (come('else')) { fin(); r += prim ? '{' : 'else{'; } else { const cs = []; const S0 = { js: z, t: s.t }; do { if (come('is')) { const o = toks[k++]; if (PREC[o?.v] !== 5) err('Después de Is va una comparación, como >= 10.'); cs.push(bin(o.v, S0, expr(5)).js); } else { const x = expr(5); if (come('to')) cs.push(`(${bin('>=', S0, x).js}&&${bin('<=', S0, expr(5)).js})`); else cs.push(bin('=', S0, x).js); } } while (come(',')); fin(); r += `${prim ? '' : 'else '}if(${cs.join('||')}){`; }
          prim = false; r += bloque(['case', 'end select'], 'End Select') + '}';
        }
      }
      if (come('for')) {
        const L = 'L' + uid++; amb.push(new Map()); let r;
        if (come('each')) { const w = nombre(); let t = come('as') ? tipo() : null; pide('in', 'Falta In y el nombre de la colección.'); const c = expr(), [g, E, V] = c.t.split('|'); fin(); const et = g === 'List' || g === 'Arr' ? E : g === 'Items' ? 'Object' : g === 'String' ? 'Char' : g === 'Dic' ? `Par|${E}|${V}` : err(`${visible(c.t)} no se puede recorrer con For Each.`); const v = declara(w, t || et); if (t && t !== et && g !== 'Items') a({ js: '', t: et }, t); r = `${L}:for(let ${v.js} of [...${c.js}]){${paso}`; }
        else { const w = nombre(); let v, dec = ''; if (come('as')) { v = declara(w, tipo()); dec = 'let '; } else if (!(v = busca(w.l))) { v = declara(w, 'Integer'); dec = 'let '; } pide('=', 'Falta = y el valor inicial.'); const i = a(expr(), v.t); pide('to', 'Falta To y el valor final.'); const f = a(expr(), v.t), h = 'h' + uid++, q = 'q' + uid++; let s = '1'; if (come('step')) s = a(expr(), v.t); fin(); r = `const ${h}=${f},${q}=${s};${L}:for(${dec}${v.js}=${i};${q}>=0?${v.js}<=${h}:${v.js}>=${h};${v.js}=+(${v.js}+${q}).toFixed(10)){${paso}`; }
        lazos.push(['for', L]); r += bloque(['next'], 'Next'); lazos.pop(); amb.pop(); p++; return `{${r}}}`;
      }
      if (come('while')) { const L = 'L' + uid++, c = a(expr(), 'Boolean'); fin(); lazos.push(['while', L]); const b = bloque(['end while'], 'End While'); lazos.pop(); p++; return `${L}:while(${c}){${paso}${b}}`; }
      if (come('do')) { const L = 'L' + uid++, cond = () => come('while') ? a(expr(), 'Boolean') : come('until') ? `!(${a(expr(), 'Boolean')})` : null; const c = cond(); fin(); lazos.push(['do', L]); const b = bloque(['loop'], 'Loop'); lazos.pop(); p++; k = 1; const d = cond(); fin(); return `${L}:do{${c ? `if(!(${c}))break;` : ''}${paso}${b}}while(${d ?? 'true'});`; }
      if (come('try')) {
        let r = `try{${bloque(['catch', 'finally', 'end try'], 'End Try')}}`, cs = '', f = '', hay = false; const e = 'x' + uid++;
        for (; ;) { p++; if (come('catch')) { hay = true; amb.push(new Map()); let t = 'Exception', dec = ''; const q = 'y' + uid++; if (toks[k]) { const w = nombre(); pide('as'); const tn = nombre(); t = EXC.find(z => low(z) === tn.l) || err(`No existe la excepción ${tn.v}.`); const v = declara(w, 'Exception'); dec = `let ${v.js}=${q};`; } cs += `${cs ? 'else ' : ''}{const ${q}=R.atrapa(${e},'${t}');if(${q}){${dec}${bloque(['catch', 'finally', 'end try'], 'End Try')}break c;}}`.replace(/^else /, ''); amb.pop(); } else if (come('finally')) f = `finally{${bloque(['end try'], 'End Try')}}`; else break; }
        if (!hay && !f) err('Try necesita un Catch o un Finally.'); return r + (hay ? `catch(${e}){c:{${cs}throw ${e};}}` : '') + f;
      }
      return paso + simple();
    };
    /* Encabezados primero, para poder llamar a procedimientos escritos más abajo */
    if (controles) for (const [id, c] of Object.entries(controles)) amb[0].set(low(id), { js: `C[${JSON.stringify(low(id))}]`, t: 'ctl:' + c, n: id, cte: true });
    const mod = () => { while (['private', 'public', 'friend', 'protected', 'shared', 'async', 'overrides', 'readonly'].includes(toks[k]?.l)) k++; };
    const heads = [];
    for (p = 0; otra(); p++) {
      mod(); const esF = ver('function'); if (!esF && !ver('sub') || frase('end')) continue; k++; const w = nombre('Falta el nombre del procedimiento.'), par = [];
      if (come('(') && !come(')')) { do { const q = {}; for (; ;) { if (come('byval')); else if (come('byref')) q.ref = true; else if (come('optional')) q.op = true; else break; } q.w = nombre(); q.n = q.w.v; pide('as', `Falta As y el tipo del parámetro ${q.n}.`); q.t = tipo(); if (come('=')) q.def = a(expr(), q.t); par.push(q); } while (come(',')); pide(')', 'Falta cerrar el paréntesis de los parámetros.'); }
      let t = ''; if (esF) { pide('as', 'Una función necesita As y el tipo que devuelve.'); t = tipo(); }
      if (fun[w.l]) err(`Ya existe un procedimiento llamado ${w.v}.`); const f = fun[w.l] = { js: 'f_' + uid++, n: w.v, par, t, esF };
      if (come('handles')) { do { const o = nombre(); pide('.'); const ev = nombre().l, id = o.l === 'mybase' ? 'me' : o.l, K = id === 'me' ? 'Form' : amb[0].get(id)?.t.slice(4); if (!K || !controles) err(`Handles menciona ${o.v}, pero ese control no existe en el formulario.`); if (![...RATON, ...EVEN[K]].includes(ev)) err(`${K} no tiene ese evento en el simulador.`); if (par.length !== 2 || !par[1].t.startsWith('ev:')) err('Un manejador recibe sender As Object y e As EventArgs.'); maneja.push([id, ev, f.js]); } while (come(',')); }
      fin(); heads[p] = f;
    }
    let cuerpo = '';
    for (p = 0; otra();) {
      const f = heads[p]; mod();
      if (f) {
        p++; F = f; amb.push(new Map()); lazos = []; const ps = f.par.map(q => { const v = declara(q.w, q.t); const j = v.js; if (q.ref) v.js += '.v'; return j; });
        const b = bloque([f.esF ? 'end function' : 'end sub'], f.esF ? 'End Function' : 'End Sub'); p++; amb.pop(); F = null; cuerpo += `async function ${f.js}(${ps.join(',')}){${b}${f.t ? `return ${JSON.stringify(cero(f.t))};` : ''}}\n`;
      } else if (['imports', 'option', 'module', 'class', 'inherits', 'partial'].includes(toks[k]?.l) || frase('end', 'class') || frase('end', 'module')) p++;
      else { const kk = k; if (ver('dim')) k++; if (ver('const')) { k++; campos.push(dim(1, 'const')); } else if (k !== kk || kk > 0) campos.push(dim(1)); else err(`«${toks[k].v}» debe ir dentro de un Sub o una Function.`); p++; }
    }
    if (!controles && !fun.main) { n = 1; err('Falta «Sub Main()», donde empieza el programa.'); }
    const js = `"use strict";return (async()=>{${campos.join('')}${estat.join('')}\n${cuerpo}\nreturn{maneja:[${maneja.map(([i, e, f]) => `['${i}','${e}',${f}]`).join(',')}],fun:{${Object.entries(fun).map(([l, f]) => `${JSON.stringify(l)}:${f.js}`).join(',')}}};})()`;
    return { js, fun, maneja };
  }
  const NADA = undefined;
  const R = { str, D, I, div, formato, cambia, igual, en, T, S, CTL, Ex, atrapa, nada: NADA, mod: (x, y, t) => { if (y === 0 && t !== 'Double') throw new Ex('DivideByZeroException', 'Intento de dividir por cero.'); return x % y; }, arr: l => Object.assign(l, { fijo: 1 }), fijar: (l, i, v) => { en(l, i); l[i] = v; pinta(l); }, dic: (d, c) => { if (!d.has(c)) throw new Ex('KeyNotFoundException', `La clave '${c}' no está en el diccionario.`); return d.get(c); }, ancho: (s, w) => w < 0 ? s.padEnd(-w) : s.padStart(w), intenta: (s, t, r) => { const x = leer(s, t); r.v = x === null ? cero(t) : x; return x !== null; }, paso: (app, n) => { app.linea = n; if (++app.pasos > 20000) throw new Alto('El programa repite demasiadas veces. Revisa qué hace terminar el ciclo.'); } };

  class App {
    constructor(C) { this.C = C; this.c = {}; this.ev = {}; this.mensajes = []; this.consola = []; this.archivos = { ...(C.archivos || {}) }; this.pasos = 0; this.responde = null; this.cerrada = false; if (C.form) { this.c.me = new Ctl(this, 'Form', 'Form1', C.form.titulo); C.form.filas.flat().forEach(([k, id, tx, ex]) => { this.c[low(id)] = new Ctl(this, k, id, tx, ex); }); } }
    static tipos(C) { return C.form ? Object.fromEntries(C.form.filas.flat().map(([k, id]) => [id, k])) : null; }
    async arranca(prog) { const r = await new Function('R', 'app', 'C', prog.js)(R, this, this.c); this.fun = r.fun; r.maneja.forEach(([i, e, f]) => (this.ev[i + '.' + e] ||= []).push(f)); if (this.C.form) await this.dispara(this.c.me, 'load'); else await this.fun.main(); }
    async dispara(c, e, a = {}) { for (const f of this.ev[(c.k === 'Form' ? 'me' : low(c.p.name)) + '.' + e] || []) await f(c, a); return a; }
    async mensaje(texto, titulo = '', botones = 'OK', icono = 'None', omision = 'Button1') { this.mensajes.push({ texto: str(texto), titulo: str(titulo), botones, icono, omision }); const r = this.ventana ? await this.ventana(this.mensajes.at(-1)) : this.responde || { OK: 'OK', OKCancel: 'OK', YesNo: 'Yes', YesNoCancel: 'Yes', RetryCancel: 'Retry' }[botones]; return r; }
    async cierra() { const a = await this.dispara(this.c.me, 'formclosing', { cancel: false }); if (!a.cancel) { this.cerrada = true; this.pinta?.(this.c.me); } return this.cerrada; }
    /* Interfaz para las pruebas */
    g(id) { return this.c[low(id)]; }
    t(id) { return this.g(id).get('text'); }
    v(id, p) { return this.g(id).get(low(p)); }
    items(id) { return this.g(id).p.items.map(str); }
    async set(o) { for (const [id, v] of Object.entries(o)) { const c = this.g(id); await c.put(typeof v === 'boolean' ? 'checked' : c.p.items ? 'selectedindex' : c.k === 'NumericUpDown' ? 'value' : 'text', v); } return this; }
    async click(...ids) { for (const id of ids) { const c = this.g(id); if (c.p.enabled && c.p.visible) { this.pasos = 0; await this.dispara(c, 'click'); } } return this; }
    async tecla(id, ch) { const a = await this.dispara(this.g(id), 'keypress', { keychar: ch, handled: false }); if (!a.handled && ch >= ' ') await this.g(id).put('text', this.t(id) + ch); return !a.handled; }
    async llama(f, ...x) { if (!this.fun[low(f)]) throw Error('falta ' + f); this.pasos = 0; return this.fun[low(f)](...x); }
  }
  const explica = (e, app) => e instanceof Falla ? `Línea ${e.n}. ${e.message}` : e instanceof Ex ? `Línea ${app?.linea}. Excepción no controlada, ${e.tipo}: ${e.message}` : e instanceof Alto ? `Línea ${app?.linea}. ${e.message}` : e instanceof TypeError ? `Línea ${app?.linea}. Se usó un objeto que vale Nothing.` : `El simulador no pudo continuar: ${e.message}`;

  /* ---------- Formulario en pantalla ---------- */
  const { esc, respuesta, subir } = INSUCO;
  const color = { LightGray: 'lightgray', LightGreen: 'lightgreen', MistyRose: 'mistyrose', DarkRed: 'darkred', DarkGreen: 'darkgreen' };
  function dibuja(zona, app, vivo) {
    const E = {}, f = app.C.form;
    if (!f) { zona.innerHTML = `<div class="ventana consola"><div class="vt"><span>Consola</span></div><pre>${esc(app.consola.join('\n')) || ' '}</pre></div>`; return; }
    zona.innerHTML = `<div class="ventana"><div class="vt"><span></span><button aria-label="Cerrar la ventana">✕</button></div><div class="vc">${f.filas.map(r => `<div class="vf">${r.map(([k, id]) => { const h = `data-c="${low(id)}" aria-label="${esc(id)}"`; return k === 'Label' ? `<span ${h}></span>` : k === 'Button' ? `<button ${h}></button>` : k === 'TextBox' ? `<input ${h} autocomplete="off" autocapitalize="off">` : k === 'NumericUpDown' ? `<input type="number" ${h}>` : k === 'ComboBox' ? `<select ${h}></select>` : k === 'ListBox' ? `<select size="5" ${h}></select>` : k === 'ProgressBar' ? `<progress ${h}></progress>` : `<label data-c="${low(id)}"><input type="${k === 'CheckBox' ? 'checkbox' : 'radio'}"> <span></span></label>`; }).join('')}</div>`).join('')}</div></div>`;
    const V = zona.firstElementChild, falla = e => { V.insertAdjacentHTML('beforeend', `<p class="vx" role="alert">${esc(explica(e, app))}</p>`); };
    const hacer = async g => { if (!vivo || V.querySelector('.vd') || app.cerrada) return; V.querySelector('.vx')?.remove(); app.pasos = 0; try { await g(); } catch (e) { falla(e); } };
    zona.querySelectorAll('[data-c]').forEach(e => { E[e.dataset.c] = e; });
    app.pinta = c => {
      const P = c.p; if (c.k === 'Form') { V.querySelector('.vt span').textContent = P.text; V.style.background = P.backcolor ? color[P.backcolor] || P.backcolor : ''; V.classList.toggle('cerrada', app.cerrada); return; }
      const e = E[low(P.name)], i = e.tagName === 'LABEL' ? e.firstElementChild : e; if (!e) return;
      e.style.visibility = P.visible ? '' : 'hidden'; i.disabled = !P.enabled; e.style.background = P.backcolor ? color[P.backcolor] || P.backcolor : ''; e.style.color = P.forecolor ? color[P.forecolor] || P.forecolor : '';
      if (P.items) { e.innerHTML = (c.k === 'ComboBox' ? '<option value="-1"></option>' : '') + P.items.map((x, j) => `<option value="${j}">${esc(str(x))}</option>`).join(''); e.value = P.selectedindex; }
      else if (c.k === 'TextBox') { if (e.value !== P.text) e.value = P.text; e.readOnly = P.readonly; e.maxLength = P.maxlength; } else if (c.k === 'NumericUpDown') { e.min = P.minimum; e.max = P.maximum; if (+e.value !== P.value) e.value = P.value; } else if (c.k === 'ProgressBar') { e.max = P.maximum; e.value = P.value; }
      else if (i !== e) { i.checked = P.checked; e.lastElementChild.textContent = P.text; } else e.textContent = P.text;
    };
    app.enfoca = c => { if (vivo && app.listo) E[low(c.p.name)]?.focus(); };
    app.ventana = m => new Promise(ok => {
      const B = { OK: ['OK'], OKCancel: ['OK', 'Cancel'], YesNo: ['Yes', 'No'], YesNoCancel: ['Yes', 'No', 'Cancel'], RetryCancel: ['Retry', 'Cancel'] }[m.botones] || ['OK'], N = { OK: 'Aceptar', Cancel: 'Cancelar', Yes: 'Sí', No: 'No', Retry: 'Reintentar' };
      const d = INSUCO.nodo(`<div class="vd" role="dialog" aria-label="${esc(m.titulo || 'Mensaje')}"><div><b>${esc(m.titulo || ' ')}</b><p>${({ Information: 'ⓘ ', Warning: '⚠ ', Error: '⛔ ', Question: '❔ ' })[m.icono] || ''}${esc(m.texto)}</p><p class="vb">${B.map(b => `<button data-r="${b}">${N[b]}</button>`).join('')}</p></div></div>`); V.append(d);
      d.querySelectorAll('button').forEach(b => b.onclick = () => { d.remove(); ok(b.dataset.r); }); if (app.listo) d.querySelectorAll('button')[+m.omision.slice(-1) - 1 || 0]?.focus();
    });
    Object.values(app.c).forEach(c => {
      app.pinta(c); if (c.k === 'Form') return; const e = E[low(c.p.name)]; if (!vivo) { const x = e.matches('label') ? e.firstElementChild : e; if ('disabled' in x) x.disabled = true; return; }
      if (c.k === 'Button' || c.k === 'Label') e.onclick = () => hacer(() => app.dispara(c, 'click'));
      if (c.k === 'TextBox') { e.oninput = () => hacer(() => c.put('text', e.value)); e.onkeydown = v => { if (v.isComposing) return; const K = ENUM.keys.find(q => low(q) === low(v.key === ' ' ? 'space' : v.key === 'Backspace' ? 'back' : v.key.replace('Arrow', ''))) || v.key, ks = app.ev[low(c.p.name) + '.keypress']; if (app.ev[low(c.p.name) + '.keydown']) hacer(() => app.dispara(c, 'keydown', { keycode: K, control: v.ctrlKey, shift: v.shiftKey, alt: v.altKey })); if (ks && v.key.length === 1 && !v.ctrlKey && !v.metaKey) { v.preventDefault(); hacer(() => app.tecla(c.p.name, v.key)); } }; e.onblur = () => app.ev[low(c.p.name) + '.leave'] && hacer(() => app.dispara(c, 'leave')); }
      if (c.k === 'NumericUpDown') e.onchange = () => hacer(() => c.put('value', Math.min(c.p.maximum, Math.max(c.p.minimum, +e.value || 0))));
      if (c.p.items) e.onchange = () => hacer(() => c.put('selectedindex', +e.value)); if (e.tagName === 'LABEL') e.firstElementChild.onchange = v => hacer(() => c.put('checked', v.target.checked));
    });
    V.querySelector('.vt button').onclick = () => hacer(() => app.cierra());
  }

  /* Dinámica: programar. retos: {t, guia, form:{titulo, filas:[[[clase, nombre, texto, extra], ...], ...]}, archivos?, ini, sol, pruebas:[[nombre, async app => bool]], pista, e} */
  const programa = (retos, { valor = 20 } = {}) => {
    const probar = async (C, src) => {
      let prog; try { prog = compilar(src, App.tipos(C)); } catch (e) { return { error: explica(e) }; }
      const r = []; for (const [n, f] of C.pruebas) { const app = new App(C); let ok = false, x = ''; try { await app.arranca(prog); app.pasos = 0; ok = !!await f(app, src); } catch (e) { x = /^falta /.test(e.message) ? 'Falta el procedimiento ' + e.message.slice(6) + '.' : explica(e, app); } r.push([n, ok, x]); }
      return { prog, r };
    };
    return Object.assign((zona, api) => {
      let i = 0; const $ = s => zona.querySelector(s);
      const uno = () => {
        if (i >= retos.length) return api.terminar(); const C = retos[i]; let ayuda = false, listo = false; api.parcial(i / retos.length);
        zona.innerHTML = `<div class="reto"><small>Programa ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${C.archivos ? Object.entries(C.archivos).map(([a, t]) => `<details style="margin-bottom:16px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Ver el archivo ${esc(a)}</summary><code class="consulta">${esc(t)}</code></details>`).join('') : ''}<div class="lab editor vbe"><div><label class="campo">Tu código<span class="num-l"><i aria-hidden="true"></i><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" rows="${Math.min(22, Math.max(9, C.sol.split('\n').length + 2))}"></textarea></span></label><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div></div><div><p class="campo" style="margin-bottom:5px">${C.form ? 'Tu formulario' : 'Salida'}</p><div class="marco"></div><p class="nota nv">Presiona Ejecutar para usarlo.</p></div></div><ul class="pruebas" aria-live="polite">${C.pruebas.map(p => `<li>${esc(p[0])}</li>`).join('')}</ul><div class="pie"></div>`;
        subir(zona); const ta = $('textarea'), g = $('.num-l i'); ta.value = C.ini;
        const numera = () => { g.textContent = ta.value.split('\n').map((_, j) => j + 1).join('\n'); g.style.transform = `translateY(${-ta.scrollTop}px)`; }; ta.oninput = numera; ta.onscroll = numera; numera();
        dibuja($('.marco'), new App(C), false);
        const ejecutar = async () => {
          const src = ta.value, q = await probar(C, src); let ok = false, msg = q.error;
          if (q.r) {
            $('.pruebas').innerHTML = q.r.map(([n, v]) => `<li class="${v ? 'ok' : ''}">${esc(n)}</li>`).join(''); ok = q.r.every(x => x[1]); const m = q.r.find(x => !x[1]); msg = m && (m[2] || 'Falta cumplir: ' + m[0][0].toLowerCase() + m[0].slice(1) + '.');
            const app = new App(C); dibuja($('.marco'), app, true); try { const w = app.ventana; app.ventana = null; await app.arranca(q.prog); app.ventana = w; } catch (e) { if (ok) throw e; } app.listo = true; if (!C.form) dibuja($('.marco'), app, true); $('.nv').textContent = C.form ? 'Tu programa está en marcha. Pruébalo.' : 'Esto escribió tu programa.';
          } else $('.pruebas').innerHTML = C.pruebas.map(p => `<li>${esc(p[0])}</li>`).join('');
          if (ok) { $('.pie').innerHTML = respuesta(true, 'Funciona', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente programa' : 'Terminar nivel'}</button>`; if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); } $('.pie .btn').onclick = () => { i++; uno(); }; }
          else if (!listo) $('.pie').innerHTML = respuesta(false, q.error ? 'No compila' : 'Todavía no', msg); $('.pie').scrollIntoView({ block: 'nearest' }); return ok;
        };
        zona.ejecutar = ejecutar; $('.correr').onclick = ejecutar; $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); }; $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = C.sol; numera(); ejecutar(); };
        ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); ejecutar(); } };
      }; uno();
    }, { datos: retos, max: retos.length * valor, tipo: 'programa' });
  };
  window.VB = { compilar, App, programa, explica };
})();
