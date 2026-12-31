/* Dinámicas del libro Programación II. Se apoya en motor.js y, para ejecutar SQL, en sql.js (SQLite). */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;
  const RUTA = document.currentScript.src.replace(/pr\.js.*$/, '');

  /* Atajos para escribir actividades. grupos: 'Nombre|descripción'. fichas: [texto, grupo, explicación] */
  const clasificar = (grupos, fichas) => M.clasificar(grupos.map(g => { const [n, d = ''] = g.split('|'); return { n, d }; }), fichas.map(([t, g, e]) => ({ t, g, e })));
  /* preguntas: [pregunta, correcta, otra, otra, otra, explicación] */
  const cuestionario = lista => M.cuestionario(lista.map(p => ({ q: p[0], o: p.slice(1, -1), e: p.at(-1) })));
  /* series: [título, inicio, fin, pista, [[paso, explicación], ...]] */
  const ordenar = series => M.ordenar(series.map(([t, inicio, fin, pista, pasos]) => ({ t, inicio, fin, pista, pasos: pasos.map(([n, e]) => ({ n, e })) })));
  /* casos: {t, nota, g:[[id, título, [[clave, nombre, detalle]], multi]], ver(sel) -> {filas:[[dato, valor, bien, mensaje]], html}, e, sol} */
  const simular = casos => M.simulador(casos.map(c => ({
    t: c.t, nota: c.nota, e: c.e, sol: c.sol,
    grupos: c.g.map(([id, n, ops, multi]) => ({ id, n, multi: !!multi, opcional: multi === 'opcional', ops: ops.map(([k, nombre, d]) => ({ k, n: nombre, d })) })),
    evaluar(sel) {
      const listo = c.g.every(([id, , , m]) => m ? m === 'opcional' || sel[id].length : sel[id] !== null);
      if (!listo) return { vista: (c.previo || '') + '<p class="nota">Elige una opción de cada grupo y aquí verás el resultado.</p>', ok: false, msg: 'Falta elegir.' };
      const r = c.ver(sel), mal = r.filas.find(f => f[2] === false);
      return { vista: (c.previo || '') + (r.html || '') + tabla(r.filas.map(f => f.slice(0, 3))), ok: !mal, msg: mal ? mal[3] || 'Revisa: ' + mal[0].toLowerCase() + '.' : '' };
    }
  })));
  /* Casos con dos decisiones. dos([[título, opciones, pista], [título, opciones, pista]], [[caso, a, b, explicación, vista previa?], ...]) */
  const dos = ([[ta, oa, pa], [tb, ob, pb]], casos) => simular(casos.map(([t, a, b, e, previo]) => ({ t, e, previo, sol: { a, b }, g: [['a', ta, oa], ['b', tb, ob]], ver: s => ({ filas: [[ta, s.a === a ? 'Correcto' : 'Revisa', s.a === a, pa], [tb, s.b === b ? 'Correcto' : 'Revisa', s.b === b, pb]] }) })));
  /* Tabla de datos para las vistas. marca(i, fila) devuelve true en las filas que se resaltan */
  const rejilla = (cols, filas, marca = () => false) => `<div class="hoja-xl"><table style="min-width:0"><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map((f, i) => `<tr${marca(i, f) ? ' style="background:var(--rosa)"' : ''}>${f.map(v => `<td>${v === null ? '<i style="color:var(--gris)">nulo</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* Escenas para la dinámica encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! \S)(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => /^[a-z]:(?! )/.test(c) ? zonaH(c, 'th') : `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v.replace(/^([a-z]:)?( {2,})/, (x, a = '', b) => a + '\u00a0'.repeat(b.length)), 'span', 'ln-c')).join('');

  /* Base de la agencia Colibrí, la misma del libro, adaptada a SQLite */
  const COLIBRI = `
CREATE TABLE campana (id_campana INTEGER PRIMARY KEY, nombre VARCHAR(80) NOT NULL UNIQUE, canal VARCHAR(10) NOT NULL CHECK (canal IN ('correo','redes','buscador')), presupuesto DECIMAL(10,2) NOT NULL CHECK (presupuesto >= 0), activa BOOLEAN NOT NULL DEFAULT 1);
CREATE TABLE prospecto (id_prospecto INTEGER PRIMARY KEY, nombre VARCHAR(80) NOT NULL, correo VARCHAR(120) NOT NULL, id_campana INT NOT NULL, creado DATE NOT NULL DEFAULT '2026-12-01', UNIQUE (correo, id_campana), FOREIGN KEY (id_campana) REFERENCES campana(id_campana));
CREATE TABLE etiqueta (id_etiqueta INTEGER PRIMARY KEY, nombre VARCHAR(40) NOT NULL UNIQUE);
CREATE TABLE prospecto_etiqueta (id_prospecto INT NOT NULL, id_etiqueta INT NOT NULL, PRIMARY KEY (id_prospecto, id_etiqueta), FOREIGN KEY (id_prospecto) REFERENCES prospecto(id_prospecto) ON DELETE CASCADE, FOREIGN KEY (id_etiqueta) REFERENCES etiqueta(id_etiqueta));
INSERT INTO campana VALUES (1,'Regreso a clases','correo',8000,0),(2,'Feria del café','redes',12000,1),(3,'Buen Fin','buscador',25000,1),(4,'Posada','redes',6000,1);
INSERT INTO prospecto VALUES (1,'Ana Ruiz','ana@correo.example',1,'2026-08-10'),(2,'Luis Soto','luis@correo.example',1,'2026-08-12'),(3,'Marta Gil','marta@correo.example',2,'2026-10-02'),(4,'Ana Ruiz','ana@correo.example',2,'2026-10-03'),(5,'Iván Cruz','ivan@correo.example',2,'2026-10-05'),(6,'Sofía Lara','sofia@correo.example',3,'2026-11-13'),(7,'Luis Soto','luis@correo.example',3,'2026-11-14'),(8,'Nora Paz','nora@correo.example',3,'2026-11-14');
INSERT INTO etiqueta VALUES (1,'cliente'),(2,'estudiante'),(3,'mayoreo');
INSERT INTO prospecto_etiqueta VALUES (1,2),(3,1),(3,3),(6,1),(8,3);`;

  let motorSQL;
  const cargarSQL = () => motorSQL ??= new Promise((bien, mal) => {
    const s = document.createElement('script'); s.src = RUTA + 'sql-wasm-inline.js';
    s.onload = () => initSqlJs().then(bien, mal); s.onerror = mal; document.head.append(s);
  }).catch(e => { motorSQL = null; throw e; });
  const traducir = m => [
    [/no such table: (\S+)/, 'No existe la tabla $1. Revisa cómo se escribe.'], [/no such column: (\S+)/, 'No existe la columna $1. Si es un texto, va entre comillas simples.'],
    [/near "(.+?)": syntax error/, 'Hay un error de escritura cerca de $1.'], [/incomplete input/, 'La instrucción está incompleta.'], [/unrecognized token: "(.+?)"?$/, 'No se reconoce $1. Revisa que las comillas cierren.'],
    [/UNIQUE constraint failed: (.+)/, 'Valor repetido en $1, que debe ser único.'], [/NOT NULL constraint failed: (.+)/, 'Falta un valor obligatorio en $1.'], [/CHECK constraint failed.*/, 'Un valor no cumple la regla CHECK de la tabla.'],
    [/FOREIGN KEY constraint failed/, 'La clave foránea lo impide: hay o faltan registros relacionados.'], [/table (\S+) already exists/, 'La tabla $1 ya existe.'], [/ambiguous column name: (\S+)/, 'La columna $1 está en varias tablas. Escribe el alias, por ejemplo a.$1.'],
    [/misuse of aggregate.*/, 'Las funciones como COUNT o AVG no van en WHERE. Usa HAVING.'], [/table (\S+) has (\d+) columns but (\d+) values were supplied/, 'La tabla $1 tiene $2 columnas y diste $3 valores.'], [/duplicate column name: (\S+)/, 'La columna $1 está repetida.'],
    [/cannot start a transaction within a transaction/, 'Ya hay una transacción abierta. Ciérrala antes de iniciar otra.'], [/cannot (commit|rollback) - no transaction is active/, 'No hay una transacción abierta. Empieza con BEGIN.'], [/no such savepoint: (\S+)/, 'No existe el punto de guardado $1.'], [/index (\S+) already exists/, 'El índice $1 ya existe.'], [/trigger (\S+) already exists/, 'El disparador $1 ya existe.'], [/no such column: (.+)/, 'No existe la columna $1.']
  ].reduce((t, [r, x]) => r.test(m) && t === m ? m.replace(r, x) : t, m);

  /* Dinámica: escribir SQL y ejecutarlo de verdad.
     retos: {t, guia, sol, pista, e, ini?, base?, orden?, ver?, pruebas?:[[nombre, sql, debeFallar]], usa?:[[regex, mensaje]]}
     Sin ver ni pruebas se compara el resultado de la última consulta. Con ver se compara el estado final de la base. */
  const MYSQL = { YEAR: d => d === null ? null : +String(d).slice(0, 4), MONTH: d => d === null ? null : +String(d).slice(5, 7), FLOOR: n => n === null ? null : Math.floor(n), CONCAT: (a, b) => a === null || b === null ? null : `${a}${b}` };
  const sql = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const abrir = (S, base) => { const db = new S.Database(); for (const [n, f] of Object.entries(MYSQL)) db.create_function(n, f); db.run('PRAGMA foreign_keys = ON;' + (base ?? COLIBRI)); return db; };
    const correr = (db, t) => { const antes = db.exec('SELECT total_changes()')[0].values[0][0]; const r = db.exec(t.replace(/START\s+TRANSACTION/gi, 'BEGIN').replace(/\s+FOR\s+UPDATE\b/gi, '')); return { r: r.at(-1), n: db.exec('SELECT total_changes()')[0].values[0][0] - antes }; };
    const plano = (r, orden) => { const f = (r?.values || []).map(v => JSON.stringify(v.map(x => typeof x === 'number' ? Math.round(x * 100) / 100 : x))); return (orden ? f : f.sort()).join('\n'); };
    const uno = S => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false; api.parcial(i / retos.length);
      const esquema = abrir(S, C.base), tablas = (esquema.exec("SELECT name FROM sqlite_master WHERE type='table'")[0]?.values || []).map(([n]) => [n, esquema.exec(`SELECT * FROM ${n} LIMIT 30`)[0] || { columns: esquema.exec(`PRAGMA table_info(${n})`)[0].values.map(c => c[1]), values: [] }]); esquema.close();
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${tablas.length ? `<details style="margin-bottom:16px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Ver las tablas y sus datos</summary>${tablas.map(([n, t]) => `<p class="etq mono">${esc(n)}</p>${rejilla(t.columns, t.values)}`).join('')}</details>` : ''}<div class="editor"><label class="campo">Tu código SQL<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.max(5, C.sol.split('\n').length + 2)}"></textarea></label></div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="salida" aria-live="polite"></div><div class="pie"></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = C.ini || '';
      const revisar = texto => {
        const mio = abrir(S, C.base), ref = abrir(S, C.base); let a, html = '', ok = false, msg = '';
        try {
          if (!texto.trim()) return { html, ok, msg: 'Escribe una instrucción antes de ejecutar.' };
          try { a = correr(mio, texto); } catch (e) { return { html, ok, msg: traducir(e.message) }; }
          if (a.r) html = rejilla(a.r.columns, a.r.values.slice(0, 40)) + `<p class="nota">${a.r.values.length} ${a.r.values.length === 1 ? 'fila' : 'filas'}</p>`;
          else if (/^\s*select/i.test(texto)) html = '<p class="nota">0 filas</p>'; else html = `<p class="nota">Filas afectadas: ${a.n}</p>`;
          const b = correr(ref, C.sol), falta = (C.usa || []).find(([r]) => !r.test(texto));
          if (C.pruebas) {
            const res = C.pruebas.map(([n, q, falla]) => { let mal = false; try { mio.exec(q); } catch { mal = true; } return [n, mal === !!falla]; });
            html += `<ul class="pruebas">${res.map(([n, v]) => `<li class="${v ? 'ok' : ''}">${esc(n)}</li>`).join('')}</ul>`;
            ok = res.every(r => r[1]); msg = 'Todavía no pasa: ' + (res.find(r => !r[1])?.[0] || '').toLowerCase() + '.';
          } else if (C.ver) {
            const x = plano(mio.exec(C.ver).at(-1)), y = plano(ref.exec(C.ver).at(-1)); ok = x === y;
            html += rejilla(...(r => r ? [r.columns, r.values] : [['resultado'], [['sin filas']]])(mio.exec(C.ver).at(-1)));
            msg = a.n !== b.n ? `Cambiaste ${a.n} ${a.n === 1 ? 'fila' : 'filas'} y se esperaba cambiar ${b.n}. Revisa la condición.` : 'La cantidad de filas es correcta, pero los valores no son los pedidos.';
          } else {
            const x = a.r, y = b.r; ok = plano(x, C.orden) === plano(y, C.orden);
            msg = !x ? 'La consulta no devolvió filas.' : x.columns.length !== y.columns.length ? `Se piden ${y.columns.length} columnas y muestras ${x.columns.length}.` : x.values.length !== y.values.length ? `Se esperan ${y.values.length} filas y obtuviste ${x.values.length}.` : plano(x) === plano(y) ? 'Los datos son correctos. Falta el orden que se pide.' : 'El número de filas coincide, pero los valores o el orden de las columnas no.';
          }
          if (ok && falta) { ok = false; msg = falta[1]; }
          return { html, ok, msg };
        } finally { mio.close(); ref.close(); }
      };
      const probar = () => {
        let r; try { r = revisar(ta.value); } catch (e) { r = { html: '', ok: false, msg: traducir(e.message) }; }
        $('.salida').innerHTML = r.html;
        if (r.ok) {
          $('.pie').innerHTML = respuesta(true, 'Correcto', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(S); }; b.focus({ preventScroll: true });
        } else if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', r.msg);
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = C.sol; probar(); };
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
    };
    const inicio = () => {
      zona.innerHTML = '<p class="guia">Preparando la base de datos…</p>';
      cargarSQL().then(uno, () => { zona.innerHTML = respuesta(false, 'No se pudo cargar la base de datos', 'Revisa tu conexión a internet y vuelve a intentarlo.') + '<button class="btn">Reintentar</button>'; zona.querySelector('.btn').onclick = inicio; });
    };
    inicio();
  }, { tipo: 'sql', datos: retos, max: retos.length * valor });

  /* Botones y pie comunes de los retos con editor */
  const editor = (titulo, filas) => `<div class="editor"><label class="campo">${titulo}<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${filas}"></textarea></label></div>`;
  const botones = correr => `<div class="fila" style="margin-bottom:16px"><button class="btn correr">${correr}</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="salida" aria-live="polite"></div><div class="pie"></div>`;
  const bloque = t => `<pre class="mono" style="background:var(--suave);padding:10px;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;margin:0 0 14px">${esc(t)}</pre>`;

  /* Código que corre dentro del trabajador (Web Worker): un Express reducido con las mismas reglas de rutas,
     middleware y errores que usa el libro. No abre puertos ni sale a la red. */
  const OBRERO = () => {
    const log = [], ver = v => typeof v === 'string' ? v : v instanceof Error ? `${v.name}: ${v.message}` : JSON.stringify(v);
    console.log = console.error = console.warn = (...a) => { if (log.length < 60) log.push(a.map(ver).join(' ')); };
    let ultima = null;
    const patron = (p, fin) => { const n = [], r = p === '/' && !fin ? '^' : '^' + p.replace(/\/$/, '').replace(/[.+*?^$()|[\]]/g, '\\$&').replace(/:(\w+)/g, (x, k) => { n.push(k); return '([^/]+)'; }) + (fin ? '/?$' : '(?=/|$)'); return { r: new RegExp(r, 'i'), n }; };
    const Router = () => {
      const capas = [];
      const R = (req, res, fuera, e0) => R.maneja(req, res, fuera, e0);
      R.esRuta = true;
      R.maneja = (req, res, fuera) => {
        const url = req.url, base = req.baseUrl || '', deFuera = req.params; let i = 0;
        const sig = err => {
          req.url = url; req.baseUrl = base; req.params = deFuera;
          while (i < capas.length) {
            const c = capas[i++], m = c.pat.r.exec(req.url.split('?')[0] || '/');
            if (!m || (c.met && c.met !== req.method && !(c.met === 'GET' && req.method === 'HEAD'))) continue;
            const pars = {}; c.pat.n.forEach((k, j) => { pars[k] = decodeURIComponent(m[j + 1]); });
            let k = 0;
            const otro = e => {
              if (e === 'route') return sig();
              while (k < c.fns.length) {
                const f = c.fns[k++], deError = !f.esRuta && f.length === 4; if (!!e !== deError) continue;
                req.params = { ...deFuera, ...pars };
                if (!c.met) { req.baseUrl = base + m[0]; req.url = url.slice(m[0].length) || '/'; if (req.url[0] !== '/') req.url = '/' + req.url; }
                try { const r = e ? f(e, req, res, otro) : f(req, res, otro); if (r && r.then) r.then(null, x => otro(x || Error('rechazo'))); } catch (x) { otro(x); }
                return;
              }
              sig(e);
            };
            return otro(err);
          }
          fuera(err);
        };
        sig();
      };
      const pon = (met, p, fns) => { fns = fns.flat(); if (!fns.length || fns.some(f => typeof f !== 'function')) throw TypeError('Una ruta necesita una función que la atienda.'); capas.push({ met, pat: patron(p, !!met), fns }); return R; };
      R.use = (p, ...f) => typeof p === 'string' ? pon(null, p, f) : pon(null, '/', [p, ...f]);
      for (const m of ['get', 'post', 'put', 'patch', 'delete']) R[m] = (p, ...f) => pon(m.toUpperCase(), p, f);
      return R;
    };
    const express = () => { const a = Router(); a.disable = a.set = () => a; a.listen = (p, f) => { f && f(); return a; }; return ultima = a; };
    express.Router = Router;
    express.json = () => (req, res, next) => { if (req.crudo === undefined || !/json/.test(req.headers['content-type'] || '')) return next(); try { req.body = JSON.parse(req.crudo); } catch (e) { e.status = 400; return next(e); } next(); };
    const HTML = 'text/html; charset=utf-8';
    const pide = (met, url, { cuerpo, cab = {}, crudo } = {}) => new Promise(fin => {
      const h = {}; for (const k in cab) h[k.toLowerCase()] = String(cab[k]);
      if (cuerpo !== undefined) { crudo = JSON.stringify(cuerpo); h['content-type'] ??= 'application/json'; }
      const [ruta, q = ''] = url.split('?');
      const req = { method: met, url, originalUrl: url, path: ruta, headers: h, query: Object.fromEntries(new URLSearchParams(q)), params: {}, body: undefined, crudo, ip: '203.0.113.7', get: k => h[k.toLowerCase()] };
      let cerrada = false;
      const listo = r => { if (cerrada) return; cerrada = true; res.headersSent = true; clearTimeout(t); log.push(`${met} ${url} → ${r.estado}${r.cuerpo === undefined ? '' : ' ' + ver(r.cuerpo)}`); (res.oyentes || []).forEach(f => f()); fin(r); };
      const t = setTimeout(() => listo({ estado: 'sin respuesta', cab: {} }), 500);
      const c = {};
      const res = { statusCode: 200, headersSent: false, locals: {}, on: (e, f) => ((res.oyentes ??= []).push(f), res), status: n => { res.statusCode = n; return res; }, set: (k, v) => { c[k.toLowerCase()] = v; return res; }, get: k => c[k.toLowerCase()], location: v => res.set('Location', v), type: v => res.set('Content-Type', v),
        cookie: (n, v, o = {}) => res.set('Set-Cookie', `${n}=${v}` + (o.httpOnly ? '; HttpOnly' : '') + (o.secure ? '; Secure' : '') + (o.sameSite ? `; SameSite=${o.sameSite}` : '')),
        json: v => { c['content-type'] ??= 'application/json'; if (cerrada) throw Error('Ya se había enviado una respuesta (ERR_HTTP_HEADERS_SENT)'); listo({ estado: res.statusCode, cab: c, cuerpo: v === undefined ? undefined : JSON.parse(JSON.stringify(v)) }); return res; },
        send: v => { if (v && typeof v === 'object') return res.json(v); c['content-type'] ??= HTML; if (cerrada) throw Error('Ya se había enviado una respuesta (ERR_HTTP_HEADERS_SENT)'); listo({ estado: res.statusCode, cab: c, cuerpo: String(v ?? '') }); return res; },
        end: () => listo({ estado: res.statusCode, cab: c }), sendStatus: n => { res.statusCode = n; listo({ estado: n, cab: c }); return res; }, redirect: (n, u) => { if (u === undefined) { u = n; n = 302; } res.statusCode = n; res.location(u); listo({ estado: n, cab: c }); } };
      if (!ultima) return listo({ estado: 'no hay aplicación', cab: {} });
      ultima.maneja(req, res, e => { if (e) log.push('Error sin atender: ' + ver(e)); listo({ estado: e ? e.status || 500 : 404, cab: { 'content-type': HTML }, cuerpo: e ? 'Internal Server Error' : `Cannot ${met} ${ruta}` }); });
    });
    onmessage = async ({ data: { antes, texto, pruebas } }) => {
      const res = []; let error = '';
      const AF = (async () => { }).constructor;
      const caso = async (n, f) => { const d = log.length; try { res.push([n, !!await f(), log.slice(d).at(-1)]); } catch (e) { res.push([n, false, ver(e)]); } };
      try { new AF(texto); } catch (e) { return postMessage({ log, res, error: ver(e) }); }
      try { await new AF('express', 'pide', '__caso', `${antes}\n${texto}\n;${pruebas.map(([n, x]) => `await __caso(${JSON.stringify(n)}, async () => { let $, $2; return (${x}\n); });`).join('\n')}`)(express, pide, caso); } catch (e) { error = ver(e); }
      postMessage({ log, res, error });
    };
  };
  let direccion;
  const correrJS = (antes, texto, pruebas) => new Promise(fin => {
    direccion ??= URL.createObjectURL(new Blob([`(${OBRERO})()`], { type: 'text/javascript' }));
    const w = new Worker(direccion), t = setTimeout(() => { w.terminate(); fin({ log: [], res: [], error: 'Tu código no terminó en 5 segundos. Busca un ciclo que nunca acaba.' }); }, 5000);
    w.onmessage = e => { clearTimeout(t); w.terminate(); fin(e.data); }; w.onerror = e => { clearTimeout(t); w.terminate(); fin({ log: [], res: [], error: e.message || 'No se pudo ejecutar.' }); };
    w.postMessage({ antes, texto, pruebas });
  });
  const traducirJS = m => [[/^ReferenceError: (\S+) is not defined/, 'No existe $1. Revisa cómo se escribe.'], [/^TypeError: (.+) is not a function/, '$1 no es una función.'], [/^TypeError: Cannot read properties of (\w+) \(reading '(.+)'\)/, 'Intentas leer «$2» de un valor $1.'], [/^SyntaxError: Unexpected end of input/, 'Falta cerrar una llave o un paréntesis.'], [/^SyntaxError: (.+)/, 'Error de escritura: $1.'], [/^TypeError: Assignment to constant variable\./, 'Cambias una constante. Usa let.']].reduce((t, [r, x]) => t === m && r.test(m) ? m.replace(r, x) : t, m);

  /* Dinámica: escribir JavaScript de servidor y ejecutarlo aislado.
     retos: {t, guia, ini, sol, antes?, muestra?, pruebas:[[nombre, expresión]], usa?:[[regex, mensaje]], pista, e} */
  const nodo = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false, ocupado = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${C.muestra ? `<p class="etq">Ya está listo para ti</p>${bloque(C.muestra)}` : ''}${editor('Tu código JavaScript', Math.max(6, C.sol.split('\n').length + 2))}<ul class="pruebas" aria-live="polite">${C.pruebas.map(([n]) => `<li>${esc(n)}</li>`).join('')}</ul>${botones('Ejecutar')}`;
      subir(zona); const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = C.ini || '';
      const probar = async () => {
        if (ocupado) return; ocupado = true; $('.correr').textContent = 'Ejecutando…';
        const texto = ta.value, r = await correrJS(C.antes || '', texto, C.pruebas); ocupado = false; if (!$('.correr')) return; $('.correr').textContent = 'Ejecutar';
        const mapa = new Map(r.res.map(x => [x[0], x])), falta = (C.usa || []).find(([x]) => !x.test(texto));
        $('.pruebas').innerHTML = C.pruebas.map(([n]) => `<li class="${mapa.get(n)?.[1] ? 'ok' : ''}">${esc(n)}</li>`).join('');
        $('.salida').innerHTML = r.log.length ? `<p class="etq">Consola del servidor</p>${bloque(r.log.join('\n'))}` : '';
        const mal = C.pruebas.find(([n]) => !mapa.get(n)?.[1]), ok = !r.error && !mal && !falta;
        if (ok) {
          $('.pie').innerHTML = respuesta(true, 'Correcto', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else if (!listo) { const d = mal && mapa.get(mal[0])?.[2]; $('.pie').innerHTML = respuesta(false, 'Todavía no', r.error ? traducirJS(r.error) : mal ? `No pasa: ${mal[0]}.${d ? ' Se obtuvo: ' + traducirJS(d) : ''}` : falta[1]); }
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = C.sol; probar(); };
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
    };
    uno();
  }, { tipo: 'nodo', datos: retos, max: retos.length * valor });

  /* API de Colibrí simulada en memoria: responde como la del libro. */
  const LLAVES = { '': 'Sin sesión', lector: 'Lucía, lectora', editor: 'Emilio, editor', admin: 'Alma, administradora' };
  const nuevaAPI = () => {
    const C = [[1, 'Regreso a clases', 'correo', 8000, false], [2, 'Feria del café', 'redes', 12000, true], [3, 'Buen Fin', 'buscador', 25000, true], [4, 'Posada', 'redes', 6000, true]].map(([id, nombre, canal, presupuesto, activa]) => ({ id, nombre, canal, presupuesto, activa }));
    const P = [[1, 'Ana Ruiz', 'ana', 1], [2, 'Luis Soto', 'luis', 1], [3, 'Marta Gil', 'marta', 2], [4, 'Ana Ruiz', 'ana', 2], [5, 'Iván Cruz', 'ivan', 2], [6, 'Sofía Lara', 'sofia', 3], [7, 'Luis Soto', 'luis', 3], [8, 'Nora Paz', 'nora', 3]].map(([id, nombre, c, k]) => ({ id, nombre, correo: c + '@correo.example', id_campana: k }));
    const E = (estado, cuerpo, cab = {}) => ({ estado, cuerpo, cab }), F = (n, m, x) => E(n, { error: m, ...x });
    const CAN = ['correo', 'redes', 'buscador'];
    const valida = (b, todo) => { const m = []; const si = k => todo || k in b; for (const k in b) if (!['nombre', 'canal', 'presupuesto', 'activa'].includes(k)) m.push({ campo: k, mensaje: 'no se reconoce' }); if (si('nombre') && (typeof b.nombre !== 'string' || b.nombre.trim().length < 3)) m.push({ campo: 'nombre', mensaje: 'texto de 3 letras o más' }); if (si('canal') && !CAN.includes(b.canal)) m.push({ campo: 'canal', mensaje: 'correo, redes o buscador' }); if (si('presupuesto') && (typeof b.presupuesto !== 'number' || b.presupuesto < 0)) m.push({ campo: 'presupuesto', mensaje: 'número mayor o igual a 0' }); if ('activa' in b && typeof b.activa !== 'boolean') m.push({ campo: 'activa', mensaje: 'true o false' }); return m; };
    const pedir = ({ m, r, c = '', s = '', a = 'json' }) => {
      let u; try { u = new URL(r, 'https://api.colibri.example'); } catch { return F(400, 'La dirección no es válida'); }
      const p = u.pathname.replace(/\/$/, '').split('/').slice(1), q = u.searchParams; let b;
      if (p[0] !== 'api' || !['campanas', 'sesiones'].includes(p[1]) || p.length > 4 || (p[3] && p[3] !== 'prospectos')) return F(404, 'Ruta no encontrada');
      const hijos = p[3] === 'prospectos', lee = m === 'GET';
      if (p[1] === 'sesiones') return m === 'POST' ? F(422, 'En este simulador elige la sesión en el menú') : F(405, 'Método no permitido', {});
      if (p[2] !== undefined && !/^\d+$/.test(p[2])) return F(400, 'El id debe ser un número');
      if (hijos || !lee) if (!s) return F(401, 'Inicia sesión');
      if (!lee) { if (s === 'lector' || (m === 'DELETE' && s !== 'admin')) return F(403, 'Tu rol no lo permite'); }
      const permite = p[2] === undefined ? ['GET', 'POST'] : hijos ? ['GET', 'POST'] : ['GET', 'PUT', 'PATCH', 'DELETE'];
      if (!permite.includes(m)) return E(405, { error: 'Método no permitido' }, { Allow: permite.join(', ') });
      const x = p[2] === undefined ? null : C.find(z => z.id === +p[2]); if (p[2] !== undefined && !x) return F(404, 'La campaña no existe');
      if (['POST', 'PUT', 'PATCH'].includes(m)) { try { b = JSON.parse(c); if (!b || typeof b !== 'object' || Array.isArray(b)) throw 0; } catch { return F(400, 'El cuerpo no es un objeto JSON válido'); } }
      if (hijos) {
        if (lee) return E(200, P.filter(z => z.id_campana === x.id));
        const mal = []; if (typeof b.nombre !== 'string' || !b.nombre.trim()) mal.push({ campo: 'nombre', mensaje: 'obligatorio' }); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.correo || '')) mal.push({ campo: 'correo', mensaje: 'correo no válido' }); if (mal.length) return F(422, 'Datos no válidos', { campos: mal });
        if (P.some(z => z.id_campana === x.id && z.correo === b.correo)) return F(409, 'Ese correo ya está en la campaña');
        const n = { id: Math.max(...P.map(z => z.id)) + 1, nombre: b.nombre, correo: b.correo, id_campana: x.id }; P.push(n); return E(201, n, { Location: `/api/prospectos/${n.id}` });
      }
      if (lee && !x) {
        for (const k of q.keys()) if (!['canal', 'limite', 'despues', 'activa'].includes(k)) return F(400, `No conozco el parámetro ${k}`);
        if (q.has('canal') && !CAN.includes(q.get('canal'))) return F(422, 'Datos no válidos', { campos: [{ campo: 'canal', mensaje: 'correo, redes o buscador' }] });
        const l = C.filter(z => (!q.has('canal') || z.canal === q.get('canal')) && (!q.has('activa') || String(z.activa) === q.get('activa')) && z.id > +(q.get('despues') || 0)).slice(0, +(q.get('limite') || 20));
        return a === 'xml' ? F(406, 'Solo se ofrece application/json') : E(200, l);
      }
      if (lee) return a === 'xml' ? F(406, 'Solo se ofrece application/json') : E(200, x);
      if (m === 'DELETE') { if (P.some(z => z.id_campana === x.id)) return F(409, 'Tiene prospectos relacionados'); C.splice(C.indexOf(x), 1); return E(204); }
      const mal = valida(b, m !== 'PATCH'); if (m === 'PUT' && !('activa' in b)) mal.push({ campo: 'activa', mensaje: 'obligatorio en PUT' }); if (mal.length) return F(422, 'Datos no válidos', { campos: mal });
      if ('nombre' in b && C.some(z => z !== x && z.nombre === b.nombre)) return F(409, 'Ya existe una campaña con ese nombre');
      if (m === 'POST') { const n = { id: Math.max(4, ...C.map(z => z.id)) + 1, nombre: b.nombre, canal: b.canal, presupuesto: b.presupuesto, activa: b.activa ?? true }; C.push(n); return E(201, n, { Location: `/api/campanas/${n.id}` }); }
      Object.assign(x, b); return E(200, x);
    };
    return { C, P, pedir };
  };
  const RAZON = { 200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 406: 'Not Acceptable', 409: 'Conflict', 422: 'Unprocessable Content' };
  /* Dinámica: cliente HTTP contra la API simulada.
     retos: {t, guia, sol:[{m, r, s?, c?, a?}], ini?, meta(historial, api) -> true o mensaje, pista, e, acepta?} */
  const cliente = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i], A = C.ini || { m: 'GET', r: '/api/campanas' }; let S = nuevaAPI(), H = [], ayuda = false, listo = false; api.parcial(i / retos.length);
      const lista = (n, t, o) => `<label class="campo">${t}<select data-c="${n}" style="width:100%;padding:11px;border:2px solid var(--linea);border-radius:10px;font:inherit;background:#fff">${o.map(([v, x]) => `<option value="${v}">${esc(x)}</option>`).join('')}</select></label>`;
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><div class="lab"><div class="editor">${lista('m', 'Método', ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map(x => [x, x]))}<label class="campo">Ruta<input data-c="r" class="mono" spellcheck="false" autocapitalize="off" autocomplete="off"></label>${lista('s', 'Quién hace la petición', Object.entries(LLAVES))}${C.acepta ? lista('a', 'Accept', [['json', 'application/json'], ['xml', 'application/xml']]) : ''}<label class="campo cuerpo">Cuerpo en JSON<textarea data-c="c" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="6"></textarea></label></div><div>${botones('Enviar petición')}</div></div>`;
      subir(zona); const $ = s => zona.querySelector(s), K = [...zona.querySelectorAll('[data-c]')];
      const poner = v => K.forEach(k => { k.value = v[k.dataset.c] ?? (k.dataset.c === 'a' ? 'json' : ''); }), muestra = () => { $('.cuerpo').hidden = ['GET', 'DELETE'].includes($('[data-c=m]').value); };
      poner(A); muestra(); $('[data-c=m]').onchange = muestra;
      const pinta = () => { $('.salida').innerHTML = H.slice(-4).reverse().map(({ p, x }) => `<div style="border-left:5px solid ${x.estado < 400 ? 'var(--linea)' : 'var(--rojo)'};padding-left:10px;margin-bottom:12px"><p class="mono" style="margin:0 0 4px;overflow-wrap:anywhere;font-size:13px">${esc(p.m)} ${esc(p.r)}</p><p style="margin:0 0 4px"><b>${x.estado} ${RAZON[x.estado] || ''}</b></p>${Object.entries(x.cab).map(([k, v]) => `<p class="mono" style="margin:0 0 4px;font-size:13px">${esc(k)}: ${esc(v)}</p>`).join('')}${x.cuerpo === undefined ? '<p class="nota">Sin cuerpo</p>' : bloque(Array.isArray(x.cuerpo) ? '[\n' + x.cuerpo.map(y => '  ' + JSON.stringify(y)).join(',\n') + '\n]' : JSON.stringify(x.cuerpo, null, 1))}</div>`).join(''); };
      const enviar = () => {
        const p = Object.fromEntries(K.map(k => [k.dataset.c, k.value.trim()])); if (['GET', 'DELETE'].includes(p.m)) p.c = '';
        H.push({ p, x: S.pedir(p) }); H.at(-1).x.cuerpo &&= JSON.parse(JSON.stringify(H.at(-1).x.cuerpo)); pinta();
        const r = C.meta(H, S, H.at(-1).x, H.at(-1).p);
        if (r === true) {
          $('.pie').innerHTML = respuesta(true, 'Lo lograste', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', r || 'Lee el código de estado y ajusta tu petición.');
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = enviar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; S = nuevaAPI(); H = []; for (const p of C.sol) { poner(p); muestra(); enviar(); } };
    };
    uno();
  }, { tipo: 'cliente', datos: retos, max: retos.length * valor });

  /* cuentas: [título, vista html, pregunta, respuesta, pista, explicación, tolerancia?] */
  const calcular = lista => M.calcular(lista.map(([t, vista, pide, r, pista, e, tol = 0.01]) => ({ t, vista, pide, r, pista, e, tol })));
  const svg = (w, h, c) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-bottom:12px" font-family="inherit" role="img" aria-label="Diagrama">${c}</svg>`;
  const consulta = t => `<code class="consulta">${esc(t)}</code>`;

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.PR = { COLIBRI, calcular, svg, consulta, actividad, clasificar, cuestionario, ordenar, simular, dos, encontrar: M.encontrar, ficha, lineas, sql, nodo, cliente, rejilla, tabla, barra: M.barra, esc };
})();
