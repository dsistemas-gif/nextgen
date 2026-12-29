/* Herramientas de hoja de cálculo para las actividades de Informática IV: motor de fórmulas en español, tablas, gráficas y dinámicas. */
(() => {
  const { respuesta, esc, subir, simulador } = INSUCO;

  /* ---- Datos del negocio ficticio Papelería Nova ---- */
  const fecha = (a, m, d) => Math.round(Date.UTC(a, m - 1, d) / 864e5) + 25569;
  const deSerie = n => new Date((n - 25569) * 864e5);
  const ENC = ['Folio', 'Fecha', 'Sucursal', 'Categoría', 'Producto', 'Unidades', 'Precio', 'Importe'];
  const V = [[1, 5, 'Centro', 'Escritura', 'Bolígrafos', 12, 90], [1, 8, 'Norte', 'Papel', 'Resma carta', 20, 110], [1, 14, 'Sur', 'Oficina', 'Engrapadora', 6, 180], [1, 21, 'Centro', 'Papel', 'Resma carta', 15, 110], [2, 3, 'Norte', 'Escritura', 'Plumones', 10, 140], [2, 9, 'Sur', 'Papel', 'Cuaderno', 40, 45], [2, 17, 'Centro', 'Oficina', 'Engrapadora', 4, 180], [2, 25, 'Norte', 'Papel', 'Cuaderno', 30, 45], [3, 4, 'Sur', 'Escritura', 'Bolígrafos', 25, 90], [3, 11, 'Centro', 'Papel', 'Resma carta', 22, 110], [3, 19, 'Norte', 'Oficina', 'Archivero', 2, 1250], [3, 27, 'Sur', 'Escritura', 'Plumones', 8, 140]]
    .map(([m, d, s, c, p, u, pr], i) => ({ folio: 'V' + String(i + 1).padStart(2, '0'), fecha: fecha(2026, m, d), mes: ['Enero', 'Febrero', 'Marzo'][m - 1], suc: s, cat: c, prod: p, uni: u, precio: pr, imp: u * pr }));
  const HOJA = [ENC, ...V.map(v => [v.folio, v.fecha, v.suc, v.cat, v.prod, v.uni, v.precio, v.imp])];
  const miles = n => n.toLocaleString('es-MX', { maximumFractionDigits: 2 });
  const pesos = n => (n < 0 ? '-' : '') + '$' + Math.abs(n).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const dma = n => { const d = deSerie(n); return [d.getUTCDate(), d.getUTCMonth() + 1, d.getUTCFullYear()].map(x => String(x).padStart(2, '0')).join('/'); };

  /* ---- Fórmulas ---- */
  const falla = k => { throw { excel: k }; };
  const plano = a => a.flat(Infinity), esV = v => v === '' || v === undefined;
  const num = v => Array.isArray(v) ? falla('#¡VALOR!') : esV(v) ? 0 : typeof v === 'boolean' ? +v : typeof v === 'number' ? v : v.trim() !== '' && !isNaN(v) ? +v : falla('#¡VALOR!');
  const txt = v => Array.isArray(v) ? falla('#¡VALOR!') : v === true ? 'VERDADERO' : v === false ? 'FALSO' : String(v ?? '');
  const nums = a => plano(a).filter(v => typeof v === 'number');
  const min = v => typeof v === 'string' ? v.toLowerCase() : v;
  const igual = (a, b) => min(a) === min(b);
  const redondea = (x, d) => { const f = 10 ** d; return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; };
  const cumple = c => {
    const m = /^(<=|>=|<>|<|>|=)?(.*)$/.exec(txt(c)), n = m[2] !== '' && !isNaN(m[2]) ? +m[2] : m[2].toLowerCase(), op = m[1] || '=';
    const re = typeof n === 'string' && /[*?]/.test(n) ? RegExp('^' + n.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$') : null;
    return v => { const x = min(v); if (op === '=') return re ? typeof x === 'string' && re.test(x) : x === n; if (op === '<>') return x !== n; if (typeof x !== 'number') return false; return op === '<' ? x < n : op === '>' ? x > n : op === '<=' ? x <= n : x >= n; };
  };
  const conj = pares => { const f = []; for (let i = 0; i < pares.length; i += 2) f.push([plano([pares[i]]), cumple(pares[i + 1])]); return k => f.every(([r, c]) => c(r[k])); };
  const media = n => n.length ? n.reduce((a, b) => a + b, 0) / n.length : falla('#¡DIV/0!');
  const ultimo = (a, m) => new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
  const suma = a => nums(a).reduce((s, x) => s + x, 0);
  const FN = {
    SUMA: (...a) => suma(a), PROMEDIO: (...a) => media(nums(a)), MAX: (...a) => Math.max(...nums(a)), MIN: (...a) => Math.min(...nums(a)), CONTAR: (...a) => nums(a).length, CONTARA: (...a) => plano(a).filter(v => !esV(v)).length, 'CONTAR.BLANCO': r => plano([r]).filter(esV).length,
    MEDIANA: (...a) => { const n = nums(a).sort((x, y) => x - y), k = n.length >> 1; return n.length % 2 ? n[k] : (n[k - 1] + n[k]) / 2; }, 'K.ESIMO.MAYOR': (r, k) => nums([r]).sort((a, b) => b - a)[k - 1] ?? falla('#¡NUM!'),
    'CONTAR.SI': (r, c) => plano([r]).filter(cumple(c)).length, 'SUMAR.SI': (r, c, s) => { const f = cumple(c), S = plano([s ?? r]); return plano([r]).reduce((t, v, i) => t + (f(v) && typeof S[i] === 'number' ? S[i] : 0), 0); },
    'PROMEDIO.SI': (r, c, s) => { const f = cumple(c), S = plano([s ?? r]); return media(plano([r]).map((v, i) => f(v) ? S[i] : '').filter(v => typeof v === 'number')); },
    'SUMAR.SI.CONJUNTO': (s, ...p) => { const f = conj(p); return suma(plano([s]).filter((_, k) => f(k))); }, 'CONTAR.SI.CONJUNTO': (...p) => { const f = conj(p); return plano([p[0]]).filter((_, k) => f(k)).length; },
    SUBTOTALES: (n, ...r) => ({ 1: FN.PROMEDIO, 2: FN.CONTAR, 3: FN.CONTARA, 4: FN.MAX, 5: FN.MIN, 9: FN.SUMA }[num(n) % 100] || (() => falla('#¡VALOR!')))(...r),
    SUMAPRODUCTO: (...r) => plano([r[0]]).reduce((t, _, k) => t + r.reduce((p, x) => p * num(plano([x])[k]), 1), 0),
    REDONDEAR: (x, d) => redondea(num(x), num(d)), ENTERO: x => Math.floor(num(x)), ABS: x => Math.abs(num(x)), RAIZ: x => num(x) < 0 ? falla('#¡NUM!') : Math.sqrt(num(x)), POTENCIA: (a, b) => num(a) ** num(b), PRODUCTO: (...a) => nums(a).reduce((p, x) => p * x, 1),
    RESIDUO: (a, b) => num(b) === 0 ? falla('#¡DIV/0!') : num(a) - num(b) * Math.floor(num(a) / num(b)), 'REDONDEAR.MAS': (x, d) => Math.sign(num(x)) * Math.ceil(Math.abs(num(x)) * 10 ** num(d) - 1e-9) / 10 ** num(d), 'REDONDEAR.MENOS': (x, d) => Math.trunc(num(x) * 10 ** num(d) + 1e-9) / 10 ** num(d),
    PI: () => Math.PI, SENO: x => Math.sin(num(x)), COS: x => Math.cos(num(x)), TAN: x => Math.tan(num(x)), RADIANES: x => num(x) * Math.PI / 180, GRADOS: x => num(x) * 180 / Math.PI,
    Y: (...a) => plano(a).every(x => !!x), O: (...a) => plano(a).some(x => !!x), NO: x => !x, VERDADERO: () => true, FALSO: () => false,
    BUSCARV: (v, m, c, ap = true) => { let r = -1; if (ap) m.forEach((f, i) => { if (typeof f[0] === typeof v && min(f[0]) <= min(v)) r = i; }); else r = m.findIndex(f => igual(f[0], v)); return r < 0 ? falla('#N/D') : m[r][num(c) - 1] ?? falla('#¡REF!'); },
    BUSCARX: (v, b, d, no) => { const i = plano([b]).findIndex(x => igual(x, v)); return i < 0 ? no ?? falla('#N/D') : plano([d])[i]; },
    COINCIDIR: (v, r, t = 1) => { const p = plano([r]); let i = -1; if (t === 0) i = p.findIndex(x => igual(x, v)); else p.forEach((x, k) => { if (typeof x === typeof v && min(x) <= min(v)) i = k; }); return i < 0 ? falla('#N/D') : i + 1; },
    INDICE: (m, f, c) => { const v = m.length === 1 && c === undefined ? m[0][f - 1] : m[f - 1]?.[(c ?? 1) - 1]; return v ?? falla('#¡REF!'); },
    LARGO: t => txt(t).length, MAYUSC: t => txt(t).toUpperCase(), MINUSC: t => txt(t).toLowerCase(), NOMPROPIO: t => txt(t).toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()), ESPACIOS: t => txt(t).trim().replace(/ +/g, ' '),
    IZQUIERDA: (t, n = 1) => txt(t).slice(0, num(n)), DERECHA: (t, n = 1) => num(n) ? txt(t).slice(-num(n)) : '', EXTRAE: (t, i, n) => txt(t).substr(num(i) - 1, num(n)), CONCAT: (...a) => plano(a).map(txt).join(''), CONCATENAR: (...a) => a.map(txt).join(''),
    UNIRCADENAS: (s, om, ...a) => plano(a).map(txt).filter(x => !om || x !== '').join(txt(s)), SUSTITUIR: (t, a, b) => txt(t).split(txt(a)).join(txt(b)), ENCONTRAR: (b, t, i = 1) => txt(t).indexOf(txt(b), i - 1) + 1 || falla('#¡VALOR!'), HALLAR: (b, t, i = 1) => txt(t).toLowerCase().indexOf(txt(b).toLowerCase(), i - 1) + 1 || falla('#¡VALOR!'), VALOR: t => num(t),
    FECHA: (a, m, d) => fecha(num(a), num(m), num(d)), HOY: () => fecha(2026, 3, 31), 'AÑO': n => deSerie(num(n)).getUTCFullYear(), MES: n => deSerie(num(n)).getUTCMonth() + 1, DIA: n => deSerie(num(n)).getUTCDate(), DIASEM: (n, t = 1) => { const d = deSerie(num(n)).getUTCDay(); return num(t) === 2 ? d || 7 : d + 1; }, DIAS: (a, b) => num(a) - num(b),
    'FIN.MES': (n, m) => { const d = deSerie(num(n)); return fecha(d.getUTCFullYear(), d.getUTCMonth() + 2 + num(m), 0); }, 'FECHA.MES': (n, m) => { const d = deSerie(num(n)), a = d.getUTCFullYear(), k = d.getUTCMonth() + num(m); return fecha(a, k + 1, Math.min(d.getUTCDate(), ultimo(a, k))); },
    'DIAS.LAB': (a, b, f = []) => { const F = nums([f]); let n = 0; for (let x = num(a); x <= num(b); x++) { const d = deSerie(x).getUTCDay(); if (d && d < 6 && !F.includes(x)) n++; } return n; }, 'DIA.LAB': (a, k, f = []) => { const F = nums([f]); let x = num(a), n = num(k); while (n > 0) { x++; const d = deSerie(x).getUTCDay(); if (d && d < 6 && !F.includes(x)) n--; } return x; },
    SIFECHA: (a, b, u) => { const x = deSerie(num(a)), y = deSerie(num(b)); if (a > b) falla('#¡NUM!'); let m = (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + y.getUTCMonth() - x.getUTCMonth(); if (y.getUTCDate() < x.getUTCDate()) m--; u = txt(u).toUpperCase(); return u === 'D' ? b - a : u === 'M' ? m : u === 'Y' ? Math.floor(m / 12) : u === 'YM' ? m % 12 : falla('#¡NUM!'); },
    ESNUMERO: v => typeof v === 'number', ESTEXTO: v => typeof v === 'string' && v !== '', ESBLANCO: v => esV(v), ESLOGICO: v => typeof v === 'boolean', 'ES.PAR': v => Math.trunc(num(v)) % 2 === 0, 'ES.IMPAR': v => Math.trunc(num(v)) % 2 !== 0
  };
  /* Estas funciones deciden qué argumentos se calculan */
  const PEREZOSAS = {
    SI: a => { const p = a[0](); return p ? a[1]() : a[2] ? a[2]() : false; }, 'SI.CONJUNTO': a => { for (let i = 0; i < a.length; i += 2) if (a[i]()) return a[i + 1](); falla('#N/D'); },
    'SI.ERROR': a => { try { return a[0](); } catch (e) { if (e.excel) return a[1](); throw e; } }, ESERROR: a => { try { a[0](); return false; } catch (e) { if (e.excel) return true; throw e; } }, ESNOD: a => { try { a[0](); return false; } catch (e) { return e.excel === '#N/D'; } }
  };
  const ALIAS = { ANIO: 'AÑO', RESTO: 'RESIDUO', XLOOKUP: 'BUSCARX', SUM: 'SUMA' };
  const letra = c => String.fromCharCode(65 + c), col = s => s.charCodeAt(0) - 65;
  /* mueve: desplazamiento de copia [filas, columnas]; nombres: {IVA:'F1'} */
  function evaluar(texto, celda, mueve = [0, 0], nombres = {}) {
    if (texto[0] !== '=') falla('SIN=');
    const t = texto.slice(1).replace(/"[^"]*"|[^"]+/g, s => s[0] === '"' ? s : s.toUpperCase()).replace(/[“”]/g, '"');
    const tk = t.match(/"[^"]*"|\$?[A-Z]\$?\d+(?![\d(.A-ZÑ_])|[A-ZÁÉÍÓÚÑ_][A-ZÁÉÍÓÚÑ._\d]*|\d+\.?\d*|<=|>=|<>|[-+*\/^%()=<>,;:&]|\S/g) || []; let i = 0;
    const ver = x => tk[i] === x, come = x => ver(x) ? (i++, true) : falla('SINTAXIS');
    const comp = () => { let a = une(); while (['=', '<', '>', '<=', '>=', '<>'].includes(tk[i])) { const o = tk[i++], x = a, b = une(); a = () => { const p = min(x()), q = min(b()), v = p === '' && typeof q === 'number' ? 0 : p; return o === '=' ? v === q : o === '<>' ? v !== q : o === '<' ? v < q : o === '>' ? v > q : o === '<=' ? v <= q : v >= q; }; } return a; };
    const une = () => { let a = sum(); while (ver('&')) { i++; const x = a, b = sum(); a = () => txt(x()) + txt(b()); } return a; };
    const sum = () => { let a = prod(); while (ver('+') || ver('-')) { const o = tk[i++], x = a, b = prod(); a = () => o === '+' ? num(x()) + num(b()) : num(x()) - num(b()); } return a; };
    const prod = () => { let a = pot(); while (ver('*') || ver('/')) { const o = tk[i++], x = a, b = pot(); a = () => { const q = num(b()); return o === '*' ? num(x()) * q : q === 0 ? falla('#¡DIV/0!') : num(x()) / q; }; } return a; };
    const pot = () => { let a = uno(); while (ver('^')) { i++; const x = a, b = uno(); a = () => num(x()) ** num(b()); } return a; };
    const uno = () => { if (ver('-')) { i++; const a = uno(); return () => -num(a()); } if (ver('+')) { i++; return uno(); } let a = atomo(); while (ver('%')) { i++; const x = a; a = () => num(x()) / 100; } return a; };
    const ref = s => { const m = /^(\$?)([A-Z])(\$?)(\d+)$/.exec(s || ''); return m && [col(m[2]) + (m[1] ? 0 : mueve[1]), +m[4] + (m[3] ? 0 : mueve[0])]; };
    const rango = (r, q) => () => { const out = []; for (let f = Math.min(r[1], q[1]); f <= Math.max(r[1], q[1]); f++) { const l = []; for (let c = Math.min(r[0], q[0]); c <= Math.max(r[0], q[0]); c++) l.push(celda(c, f)); out.push(l); } return out; };
    const atomo = () => {
      const s = tk[i++]; if (s === undefined) falla('SINTAXIS');
      if (s === '(') { const a = comp(); come(')'); return a; }
      if (s[0] === '"') return s.length > 1 && s.at(-1) === '"' ? () => s.slice(1, -1) : falla('SINTAXIS');
      if (/^\d/.test(s)) return () => +s;
      const r = ref(s);
      if (r) { if (!ver(':')) return () => r[0] < 0 || r[1] < 1 ? falla('#¡REF!') : celda(...r); i++; const q = ref(tk[i++]) || falla('SINTAXIS'); return rango(r, q); }
      if (/^[A-ZÁÉÍÓÚÑ_]/.test(s)) {
        if (!ver('(')) {
          if (s === 'VERDADERO' || s === 'FALSO') return () => s === 'VERDADERO';
          const n = Object.keys(nombres).find(k => k.toUpperCase() === s); if (!n) return () => falla('#¿NOMBRE?');
          const [a, b] = nombres[n].split(':').map(x => { const m = /([A-Z])(\d+)/.exec(x); return [col(m[1]), +m[2]]; }); return b ? rango(a, b) : () => celda(...a);
        }
        const f = ALIAS[s] || s; i++; const a = []; if (!ver(')')) do a.push(comp()); while ((ver(',') || ver(';')) && ++i); come(')');
        if (PEREZOSAS[f]) return () => PEREZOSAS[f](a); if (!FN[f]) return () => falla('#¿NOMBRE?'); return () => FN[f](...a.map(x => x()));
      }
      falla('SINTAXIS');
    };
    const f = comp(); if (i < tk.length) falla('SINTAXIS'); const r = f(); return Array.isArray(r) ? r.length === 1 && r[0].length === 1 ? r[0][0] : falla('#¡VALOR!') : esV(r) ? 0 : r;
  }
  const calc = (f, filas, mueve, nombres) => evaluar(f, (c, r) => filas[r - 1]?.[c] ?? '', mueve, nombres);

  /* ---- Dibujo de la hoja. o: {est(f,c,v), html(f,c,v), meta:[ids], n0, sinCab, filas} (f y c empiezan en 0) ---- */
  const muestra = v => typeof v === 'number' ? v.toLocaleString('es-MX', { maximumFractionDigits: 4 }) : v === true ? 'VERDADERO' : v === false ? 'FALSO' : v ?? '';
  const tablaXL = (filas, o = {}) => {
    const cols = Math.max(...filas.map(f => f.length)), n0 = o.n0 || 1;
    return `<div class="hoja-xl ${cols > 5 ? 'ancha ' : ''}${o.sinCab ? '' : 'num '}${o.clase || ''}"><table>${o.sinCab ? '' : `<tr><th></th>${[...Array(cols)].map((_, c) => `<th>${letra(c + (o.c0 || 0))}</th>`).join('')}</tr>`}${filas.map((f, r) => o.oculta?.(r) ? '' : `<tr>${o.sinCab ? '' : `<th>${n0 + r}</th>`}${[...Array(cols)].map((_, c) => { const v = f[c] ?? '', id = letra(c + (o.c0 || 0)) + (n0 + r); return `<td class="${typeof v === 'number' ? 'n' : ''} ${r === 0 && !o.sinEnc ? 'cab-xl' : ''} ${o.meta?.includes(id) ? 'meta' : ''}" data-c="${id}" style="${o.est?.(r, c, v) || ''}">${o.html?.(r, c, v) ?? esc(muestra(v))}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
  };
  /* Ventas como tabla corta. campos: claves de V */
  const NOM = { folio: 'Folio', fecha: 'Fecha', mes: 'Mes', suc: 'Sucursal', cat: 'Categoría', prod: 'Producto', uni: 'Unidades', precio: 'Precio', imp: 'Importe' };
  const lista = (vs, campos = ['folio', 'suc', 'cat', 'prod', 'imp']) => [campos.map(c => NOM[c]), ...vs.map(v => campos.map(c => c === 'fecha' ? dma(v.fecha) : v[c]))];

  /* ---- Retos de fórmula. base: filas; retos: {t, c, sol, pista, e, copia:'E3'(última celda del llenado), base?, nombres?} ---- */
  const MSG = { 'SIN=': 'Toda fórmula empieza con el signo =.', SINTAXIS: 'Revisa paréntesis, comas y comillas.', '#¿NOMBRE?': 'Excel no reconoce un nombre. Revisa la función y pon los textos entre comillas.', '#¡VALOR!': 'Hay un texto donde se espera un número, o un rango sin función.', '#¡DIV/0!': 'Estás dividiendo entre cero o entre una celda vacía.', '#N/D': 'La búsqueda no encontró el valor.', '#¡REF!': 'La fórmula apunta a una celda que no existe.', '#¡NUM!': 'El número no es válido para esa función.' };
  const formulas = (base, retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const R = retos[i]; let intentos = 0, listo = false; api.parcial(i / retos.length);
      const datos = (R.base || base).map(f => [...f]), f0 = +R.c.slice(1), c0 = col(R.c), fin = R.copia || R.c, f1 = +fin.slice(1), c1 = col(fin), metas = [];
      for (let f = f0; f <= f1; f++) for (let c = c0; c <= c1; c++) { metas.push([c, f]); while (datos.length < f) datos.push([]); while (datos[f - 1].length <= c) datos[f - 1].push(''); datos[f - 1][c] = ''; }
      const ids = metas.map(([c, f]) => letra(c) + f), fec = R.fechas || [];
      zona.innerHTML = `<div class="reto"><small>Fórmula ${i + 1} de ${retos.length}</small><strong>${esc(R.t)}</strong></div>${tablaXL(datos, { meta: ids, html: (r, c, v) => typeof v === 'number' && r && fec.includes(letra(c)) ? dma(v) : null })}${R.copia ? `<p class="nota">Escribe la fórmula de ${R.c}. Después se rellenará hasta ${R.copia}, como al arrastrar el controlador de relleno.</p>` : ''}<form class="formula"><label class="campo">Fórmula en ${R.c}<input autocomplete="off" autocapitalize="off" spellcheck="false" value="="></label><button class="btn">Aceptar</button></form><div class="pie"></div>`;
      subir(zona);
      const inp = zona.querySelector('input'), pie = zona.querySelector('.pie');
      /* Se comprueba también con otros números para rechazar resultados escritos a mano */
      const otra = datos.map((f, r) => r ? f.map((v, c) => typeof v === 'number' && !fec.includes(letra(c)) && !R.fija ? v * 3 + r : v) : f);
      const todo = (f, d) => metas.map(([c, r]) => { try { return calc(f, d, [r - f0, c - c0], R.nombres); } catch (e) { return e.excel || 'error'; } });
      const eq = (a, b) => a.every((x, k) => typeof x === 'number' && typeof b[k] === 'number' ? Math.abs(x - b[k]) < 1e-6 : x === b[k]);
      zona.querySelector('form').onsubmit = ev => {
        ev.preventDefault(); if (listo) { i++; return uno(); }
        if (!zona.dataset.nc) intentos++; const f = inp.value.trim(), v = todo(f, datos), err = MSG[v[0]], bien = eq(v, todo(R.sol, datos)), firme = bien && eq(todo(f, otra), todo(R.sol, otra)) && (!R.usa || R.usa.test(f));
        if (!['SIN=', 'SINTAXIS'].includes(v[0])) ids.forEach((id, k) => { const td = zona.querySelector(`[data-c="${id}"]`); td.textContent = R.fecha && typeof v[k] === 'number' ? dma(v[k]) : muestra(v[k]); td.classList.toggle('n', typeof v[k] === 'number'); });
        if (firme) { listo = true; api.sumar(intentos === 1 ? valor : Math.ceil(valor * .6)); pie.innerHTML = respuesta(true, 'Correcto', R.e); zona.querySelector('form .btn').textContent = i + 1 < retos.length ? 'Siguiente fórmula' : 'Terminar nivel'; }
        else pie.innerHTML = respuesta(false, err && !bien ? 'Excel no puede calcularla' : bien ? 'El resultado coincide, pero la fórmula no sirve para otros datos' : R.copia && v[0] === todo(R.sol, datos)[0] ? 'La primera celda está bien, las demás no' : 'Ese no es el resultado', (err && !bien ? err : bien ? R.falta || 'Usa referencias a celdas en lugar de valores escritos.' : R.copia ? 'Revisa qué referencias deben moverse y cuáles deben quedar fijas con $.' : 'Compara tu fórmula con la pregunta.') + (intentos > 1 ? ' Pista: ' + R.pista : '') + (intentos > 3 ? ` Una solución es ${R.sol}` : ''));
      };
      if (matchMedia('(min-width:761px)').matches) { inp.focus({ preventScroll: true }); inp.setSelectionRange(1, 1); }
    };
    uno();
  }, { max: retos.length * valor, prueba(zona) { for (const R of retos) { const f = zona.querySelector('form'); zona.dataset.nc = 1; f.querySelector('input').value = '=1'; f.requestSubmit(); delete zona.dataset.nc; if (zona.querySelector('.resp.ok')) throw Error('acepta =1 en ' + R.t); f.querySelector('input').value = R.sol; f.requestSubmit(); if (!zona.querySelector('.resp.ok')) throw Error('fórmula ' + R.t + ' ' + zona.querySelector('.resp').textContent); f.requestSubmit(); } } });

  /* ---- Localizar en una imagen de la ventana. preg: [{t, k, e}]; el html marca zonas con data-k ---- */
  const localizar = (html, preg, { valor = 8 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= preg.length) return api.terminar();
      const P = preg[i]; let mal = false, listo = false; api.parcial(i / preg.length);
      zona.innerHTML = `<div class="reto"><small>${i + 1} de ${preg.length}</small><strong>${esc(P.t)}</strong></div><div class="mapa">${typeof html === 'function' ? html(i) : html}</div><div class="pie"></div>`; subir(zona);
      zona.querySelectorAll('[data-k]').forEach(el => {
        el.tabIndex = 0; el.setAttribute('role', 'button');
        const pulsa = ev => {
          ev.stopPropagation(); if (listo) return;
          if (el.dataset.k === P.k) { listo = true; el.classList.add('acierto'); if (!mal) api.sumar(valor); zona.querySelector('.pie').innerHTML = respuesta(true, 'Correcto', P.e) + `<button class="btn">${i + 1 < preg.length ? 'Siguiente' : 'Terminar nivel'}</button>`; const b = zona.querySelector('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
          else { mal = true; el.classList.add('error'); zona.querySelector('.pie').innerHTML = respuesta(false, 'Ahí no es', (el.dataset.n ? 'Tocaste: ' + el.dataset.n + '. ' : '') + 'Prueba en otra zona.'); }
        };
        el.onclick = pulsa; el.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pulsa(ev); } };
      });
    };
    uno();
  }, { max: preg.length * valor, prueba(zona) { for (const P of preg) { const el = zona.querySelector(`[data-k="${P.k}"]`); if (!el) throw Error('sin zona ' + P.k); el.dispatchEvent(new MouseEvent('click', { bubbles: true })); zona.querySelector('.pie .btn').click(); } } });

  /* ---- Simulador compacto. g: [[id, nombre, [[k, nombre, detalle]], multi?]]; m: mensajes por grupo o función(sel) -> '' si está bien ---- */
  const sim = (casos, op) => simulador(casos.map(C => ({
    t: C.t, nota: C.nota, e: C.e, sol: C.sol, ini: C.ini, grupos: C.g.map(([id, n, ops, multi]) => ({ id, n, multi: !!multi, opcional: multi === 'op', ops: ops.map(o => Array.isArray(o) ? { k: o[0], n: o[1], d: o[2] } : { k: o, n: o }) })),
    evaluar(s) {
      let msg = '';
      if (typeof C.m === 'function') msg = C.m(s);
      else for (const [id] of C.g) { const a = C.sol[id], b = s[id]; if (Array.isArray(a) ? a.length !== b.length || a.some(x => !b.includes(x)) : a !== b) { msg = C.m?.[id] || 'Revisa esa parte y vuelve a mirar la vista.'; break; } }
      return { vista: C.v?.(s) || '', ok: !msg, msg };
    }
  })), op);

  /* ---- Gráficas. tipo: columnas, barras, lineas, circular, area, dispersion, combinado, 3d. d: {cats, vals, vals2?, titulo, ejes, etiquetas, min, sel} ---- */
  const COL = ['#e30613', '#2b2b2e', '#8b8d92', '#f08a90', '#5f6166', '#c9cacd', '#9b0610', '#b9a9aa'];
  function grafico(tipo, d) {
    const W = 520, H = 300, n = d.cats.length, x0 = tipo === 'barras' ? 118 : d.ejes ? 88 : 72, y0 = d.ejes ? 238 : 250, y1 = d.titulo ? 48 : 22, x1 = d.vals2 ? 450 : 500, v = d.vals, mn = d.min ?? 0, techo = m => { const p = m * 1.02 / 4, k = 10 ** Math.floor(Math.log10(p)); return 4 * k * [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(q => q * k >= p); }, mx = d.max ?? (tipo === 'barras' ? Math.max(...v) * 1.05 : techo(Math.max(...v)));
    const t = (x, y, s, a = 'middle', z = 14, w = 400, f = '#2b2b2e') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${z}" font-weight="${w}" fill="${f}">${esc(s)}</text>`;
    let c = d.titulo ? t(W / 2, 28, d.titulo, 'middle', 18, 700) : '';
    const Y = q => y0 - (q - mn) / (mx - mn) * (y0 - y1), paso = (x1 - x0) / n, X = i => x0 + paso * (i + .5);
    if (tipo === 'circular' || tipo === '3d') {
      const tot = v.reduce((a, b) => a + b, 0), cy = 160, cx = 180, r = 105, k = tipo === '3d' ? .45 : 1, lp = Math.min(28, 215 / n), ly = i => 165 + (i - (n - 1) / 2) * lp; let a = d.giro ?? -Math.PI / 2;
      const arco = (dy, f) => { let b = d.giro ?? -Math.PI / 2; return v.map((q, i) => { const z = b + q / tot * 2 * Math.PI, g = z - b > Math.PI ? 1 : 0, s = `<path d="M${cx} ${cy + dy}L${cx + r * Math.cos(b)} ${cy + dy + r * k * Math.sin(b)}A${r} ${r * k} 0 ${g} 1 ${cx + r * Math.cos(z)} ${cy + dy + r * k * Math.sin(z)}Z" fill="${COL[i % 8]}" stroke="#fff" stroke-width="2" ${f}/>`; b = z; return s; }).join(''); };
      if (k < 1) for (let h = 34; h > 0; h -= 2) c += arco(h, 'style="filter:brightness(.72)" stroke-opacity="0"');
      c += arco(0, '');
      v.forEach((q, i) => { const z = a + q / tot * 2 * Math.PI, m = (a + z) / 2; if (d.etiquetas) c += t(cx + r * .62 * Math.cos(m), cy + 5 + r * k * .62 * Math.sin(m), Math.round(q / tot * 100) + '%', 'middle', 15, 700, '#fff'); a = z; c += `<rect x="330" y="${ly(i) - 13}" width="16" height="16" fill="${COL[i % 8]}"/>` + t(354, ly(i), d.cats[i], 'start', 15); });
    } else if (tipo === 'barras') {
      const h = (y0 + 14 - y1) / n; v.forEach((q, i) => { const w = (q - mn) / (mx - mn) * (x1 - x0); c += `<rect x="${x0}" y="${y1 + h * i + h * .18}" width="${Math.max(0, w)}" height="${h * .64}" fill="${d.sel === i ? COL[0] : d.sel === undefined ? COL[0] : COL[2]}"/>` + t(x0 - 8, y1 + h * (i + .5) + 5, d.cats[i], 'end') + (d.etiquetas ? t(x0 + w - 7, y1 + h * (i + .5) + 5, miles(q), 'end', 13, 700, '#fff') : ''); });
    } else {
      for (let k = 0; k <= 4; k++) { const q = mn + (mx - mn) * k / 4; c += `<path d="M${x0} ${Y(q)}H${x1}" stroke="#d9dadd"/>` + t(x0 - 7, Y(q) + 5, miles(Math.round(q)), 'end', 12, 400, '#5f6166'); }
      if (tipo === 'columnas' || tipo === 'combinado') v.forEach((q, i) => { c += `<rect x="${X(i) - paso * .3}" y="${Y(q)}" width="${paso * .6}" height="${Math.max(0, y0 - Y(q))}" fill="${COL[0]}"/>` + (d.etiquetas ? t(X(i), Y(q) - 6, miles(q), 'middle', 13, 700) : ''); });
      if (tipo === 'lineas' || tipo === 'area') { if (tipo === 'area') c += `<path d="M${X(0)} ${y0}L${v.map((q, i) => X(i) + ' ' + Y(q)).join('L')}L${X(n - 1)} ${y0}Z" fill="#f7b9bd"/>`; c += `<path d="M${v.map((q, i) => X(i) + ' ' + Y(q)).join('L')}" fill="none" stroke="${COL[0]}" stroke-width="4"/>` + v.map((q, i) => `<circle cx="${X(i)}" cy="${Y(q)}" r="5" fill="${COL[0]}"/>` + (d.etiquetas ? t(X(i), Y(q) - 11, miles(q), 'middle', 13, 700) : '')).join(''); }
      if (tipo === 'dispersion') { const a = d.x, m = Math.max(...a) * 1.1; v.forEach((q, i) => { c += `<circle cx="${x0 + a[i] / m * (x1 - x0)}" cy="${Y(q)}" r="7" fill="${COL[0]}" fill-opacity=".75"/>`; }); [0, .5, 1].forEach(k => { c += t(x0 + k * (x1 - x0), y0 + 19, Math.round(m * k), 'middle', 13); }); }
      else d.cats.forEach((s, i) => { c += t(X(i), y0 + 19, s, 'middle', n > 6 ? 11 : 14); });
      if (d.vals2) { const m2 = d.sec ? techo(Math.max(...d.vals2)) : mx, Y2 = q => y0 - q / m2 * (y0 - y1); c += `<path d="M${d.vals2.map((q, i) => X(i) + ' ' + Y2(q)).join('L')}" fill="none" stroke="${COL[1]}" stroke-width="4"/>`; if (d.sec) for (let k = 0; k <= 4; k++) c += t(x1 + 7, Y2(m2 * k / 4) + 5, Math.round(m2 * k / 4) + (d.u2 || ''), 'start', 12, 400, '#2b2b2e'); }
      if (d.ejes) c += t((x0 + x1) / 2, 282, d.ejes[0], 'middle', 14, 700) + `<text transform="translate(20 ${(y0 + y1) / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="700">${esc(d.ejes[1])}</text>`;
    }
    return `<svg class="graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc((d.titulo || 'Gráfica') + ': ' + d.cats.map((q, i) => q + ' ' + v[i]).join(', '))}">${c}</svg>`;
  }

  /* ---- Tabla dinámica: agrupa V por fila y columna ---- */
  const OPS = { suma: a => a.reduce((s, x) => s + x, 0), cuenta: a => a.length, promedio: a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : '' };
  const unicos = (k, vs = V) => [...new Set(vs.map(v => v[k]))];
  function dinamica({ fila, col: cc, valor = 'imp', op = 'suma', filtro, pct }) {
    const vs = filtro ? V.filter(filtro) : V, f = OPS[op], celda = (a, b) => { const x = vs.filter(v => (a == null || v[fila] === a) && (b == null || v[cc] === b)).map(v => v[valor]); return x.length ? f(x) : ''; }, tot = celda(null, null);
    const m = v => v === '' ? '' : pct ? (v / tot * 100).toFixed(1) + '%' : Math.round(v * 100) / 100, cs = cc ? unicos(cc, vs) : [], fs = fila ? unicos(fila, vs) : [];
    const nom = { suma: 'Suma de ', cuenta: 'Cuenta de ', promedio: 'Promedio de ' }[op] + NOM[valor];
    return [[fila ? NOM[fila] : '', ...(cc ? cs : [nom]), ...(cc ? ['Total general'] : [])], ...fs.map(a => [a, ...(cc ? cs.map(b => m(celda(a, b))) : []), m(celda(a, null))]), ['Total general', ...(cc ? cs.map(b => m(celda(null, b))) : []), m(tot)]];
  }

  /* ---- Taller: escribir un texto y ver el efecto al momento. retos: {t, nota?, pide, v(texto) -> {h, ok, msg}, sol, pista, e} ---- */
  const taller = (retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const R = retos[i]; let n = 0, listo = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(R.t)}</strong></div>${R.nota ? `<p class="guia">${esc(R.nota)}</p>` : ''}<div class="efecto"></div><form class="formula"><label class="campo">${esc(R.pide)}<input autocomplete="off" autocapitalize="off" spellcheck="false"></label><button class="btn">Comprobar</button></form><div class="pie" role="status"></div>`;
      subir(zona);
      const inp = zona.querySelector('input'), ef = zona.querySelector('.efecto'), pie = zona.querySelector('.pie'), ver = () => { ef.innerHTML = R.v(inp.value.trim()).h || ''; };
      inp.oninput = ver; ver();
      zona.querySelector('form').onsubmit = ev => {
        ev.preventDefault(); if (listo) { i++; return uno(); }
        const r = R.v(inp.value.trim()); n++;
        if (r.ok) { listo = true; inp.disabled = true; api.sumar(n === 1 ? valor : Math.ceil(valor * .6)); pie.innerHTML = respuesta(true, 'Correcto', R.e); const b = zona.querySelector('form .btn'); b.textContent = i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'; b.focus({ preventScroll: true }); }
        else pie.innerHTML = respuesta(false, 'Todavía no', (r.msg || 'Compara el resultado con la meta.') + (n > 1 ? ' Pista: ' + R.pista : '') + (n > 3 ? ' Una solución es ' + R.sol : ''));
      };
      if (matchMedia('(min-width:761px)').matches) inp.focus({ preventScroll: true });
    };
    uno();
  }, { max: retos.length * valor, prueba(zona) { for (const R of retos) { const f = () => zona.querySelector('form'), p = x => { const q = f().querySelector('input'); q.value = x; q.oninput(); f().requestSubmit(); }; if (R.v('zzz').ok || R.v('').ok) throw Error('acepta zzz en ' + R.t); p(R.sol); if (!zona.querySelector('.resp.ok')) throw Error('taller ' + R.t); f().requestSubmit(); } } });

  /* Aplica un código de formato personalizado de Excel a un valor */
  function formato(codigo, v) {
    const S = codigo.match(/(?:"[^"]*"|[^;"])*(?:;|$)/g).map(x => x.replace(/;$/, '')).slice(0, 4); if (S.length > 1 && S.at(-1) === '' && !codigo.endsWith(';')) S.pop();
    if (typeof v === 'string') return { t: S[3] === undefined ? v : S[3].replace(/"([^"]*)"/g, '$1').replace('@', v) };
    let c = v < 0 ? S[1] ?? '-' + S[0] : v === 0 ? S[2] ?? S[0] : S[0], color = ''; c = c.replace(/\[(rojo|azul|verde|negro)\]/i, (_, k) => { color = { rojo: '#b8040f', azul: '#1f4e9e', verde: '#1c7a43', negro: '#2b2b2e' }[k.toLowerCase()]; return ''; });
    if (/[^\x20-\x7EÀ-ſ°€]/.test(c)) return { t: '¿?' };
    const lit = c.replace(/"[^"]*"/g, '');
    if (/[dmay]/i.test(lit) && !/[0#]/.test(lit)) { const d = deSerie(v), D = d.getUTCDate(), M = d.getUTCMonth(), A = d.getUTCFullYear(), dos = n => String(n).padStart(2, '0'); return { t: c.replace(/"([^"]*)"|dddd|ddd|dd|d|mmmm|mmm|mm|m|a{4}|y{4}|a{2}|y{2}/gi, (x, q) => q !== undefined ? q : { dddd: DIA[d.getUTCDay()], ddd: DIA[d.getUTCDay()].slice(0, 3), dd: dos(D), d: D, mmmm: MES[M], mmm: MES[M].slice(0, 3), mm: dos(M + 1), m: M + 1, aaaa: A, yyyy: A, aa: dos(A % 100), yy: dos(A % 100) }[x.toLowerCase()]), color }; }
    let hecho = false; const r = c.replace(/"([^"]*)"|[0#][0#,.]*%?/g, (x, q) => {
      if (q !== undefined) return q; if (hecho) return ''; hecho = true;
      let n = Math.abs(v), p = x; if (p.endsWith('%')) { n *= 100; p = p.slice(0, -1); } const k = /,+$/.exec(p); if (k) { n /= 1000 ** k[0].length; p = p.slice(0, -k[0].length); }
      const [a, b = ''] = p.split('.'), mil = a.includes(','), min = (a.match(/0/g) || []).length; let [e, f = ''] = redondea(n, b.length).toFixed(b.length).split('.');
      const ob = b.lastIndexOf('0') + 1; while (f.length > ob && f.endsWith('0')) f = f.slice(0, -1); if (e === '0' && !min) e = ''; e = e.padStart(min, '0'); if (mil) e = e.replace(/\B(?=(\d{3})+$)/g, ','); return e + (f ? '.' + f : '') + (x.endsWith('%') ? '%' : '');
    });
    return { t: r, color };
  }

  /* ---- Formas breves para escribir actividades ---- */
  const quiz = (p, o) => INSUCO.cuestionario(p.map(([q, op, e, caso]) => ({ q, o: op, e, caso })), o);
  const clas = (g, f, o) => INSUCO.clasificar(g.map(([n, d]) => ({ n, d })), f.map(([t, k, e]) => ({ t, g: k, e })), o);
  const orden = (s, o) => INSUCO.ordenar(s.map(([t, inicio, fin, pista, pasos]) => ({ t, inicio, fin, pista, pasos: pasos.map(([n, e]) => ({ n, e })) })), o);
  const UNI = ['', 'Unidad I. Preparación y limpieza de datos (Power Query)', 'Unidad II. Análisis y modelamiento de datos (Power Pivot)', 'Unidad III. Visualización de datos y objetos visuales (Power BI)'];
  /* act: monta una actividad de dos niveles. c: {i intro, l logro, n insignia, r resumen, g guía, m dinámica, q cuatro preguntas} */
  const act = (id, tema, titulo, c) => INSUCO.iniciar({
    id, tema, titulo, unidad: UNI[id[0]], intro: c.i, logro: c.l, niveles: [
      { nombre: 'Práctica', insignia: c.n, resumen: c.r, guia: c.g, montar: c.m },
      { nombre: 'Comprueba', insignia: 'Dominio ' + id, resumen: 'Cuatro preguntas del subtema.', guia: 'Lee la explicación también cuando aciertes.', montar: quiz(c.q) }]
  });

  window.XL = { act, quiz, clas, orden, taller, formato, V, HOJA, ENC, fecha, dma, miles, pesos, MES, DIA, deSerie, evaluar, calc, tablaXL, lista, formulas, localizar, sim, grafico, dinamica, unicos, letra };
})();
