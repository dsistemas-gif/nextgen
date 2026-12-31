/* Dinámicas para las actividades de los libros. Se apoya en motor.js y, para ejecutar SQL, en sql.js (SQLite). */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;
  const RUTA = document.currentScript.src.replace(/dinamicas\.js.*$/, '');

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
      if (!listo) return { vista: '<p class="nota">Elige una opción de cada grupo y aquí verás el resultado.</p>', ok: false, msg: 'Falta elegir.' };
      const r = c.ver(sel), mal = r.filas.find(f => f[2] === false);
      return { vista: (r.html || '') + tabla(r.filas.map(f => f.slice(0, 3))), ok: !mal, msg: mal ? mal[3] || 'Revisa: ' + mal[0].toLowerCase() + '.' : '' };
    }
  })));
  /* Tabla de datos para las vistas. marca(i, fila) devuelve true en las filas que se resaltan */
  const rejilla = (cols, filas, marca = () => false) => `<div class="hoja-xl"><table style="min-width:0"><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map((f, i) => `<tr${marca(i, f) ? ' style="background:var(--rosa)"' : ''}>${f.map(v => `<td>${v === null ? '<i style="color:var(--gris)">nulo</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* Escenas para la dinámica encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! )(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v, 'span', 'ln-c')).join('');

  /* Base escolar del libro de bases de datos. Solo la usa la dinámica sql */
  const ESCUELA = `
CREATE TABLE carrera (id_carrera INT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE);
CREATE TABLE alumno (id_alumno INT PRIMARY KEY, nombre VARCHAR(80) NOT NULL, correo VARCHAR(120) UNIQUE, id_carrera INT REFERENCES carrera(id_carrera), tetramestre INT NOT NULL DEFAULT 1 CHECK (tetramestre BETWEEN 1 AND 9));
CREATE TABLE materia (id_materia CHAR(3) PRIMARY KEY, nombre VARCHAR(60) NOT NULL, creditos INT NOT NULL);
CREATE TABLE inscripcion (id_alumno INT NOT NULL REFERENCES alumno(id_alumno), id_materia CHAR(3) NOT NULL REFERENCES materia(id_materia), periodo CHAR(6) NOT NULL, calificacion DECIMAL(3,1) CHECK (calificacion BETWEEN 0 AND 10), PRIMARY KEY (id_alumno, id_materia, periodo));
INSERT INTO carrera VALUES (1,'Sistemas'),(2,'Administración'),(3,'Psicología'),(4,'Arquitectura');
INSERT INTO alumno VALUES (1,'Ana Ruiz','ana@correo.example',1,5),(2,'Luis Soto','luis@correo.example',1,5),(3,'Marta Gil','marta@correo.example',2,3),(4,'Iván Cruz','ivan@correo.example',3,5),(5,'Sofía Lara','sofia@correo.example',2,5),(6,'Diego Peña',NULL,NULL,1);
INSERT INTO materia VALUES ('BD1','Bases de datos',5),('PR1','Programación',6),('ES1','Estadística',5),('ET1','Ética',4);
INSERT INTO inscripcion VALUES (1,'BD1','2026-3',9.5),(1,'PR1','2026-3',8.0),(2,'BD1','2026-3',7.0),(2,'ES1','2026-3',5.5),(3,'ES1','2026-3',9.0),(4,'BD1','2026-3',6.0),(4,'ET1','2026-3',10.0),(5,'BD1','2026-3',NULL),(5,'ES1','2026-3',8.5);`;

  let motorSQL;
  const cargarSQL = () => motorSQL ??= new Promise((bien, mal) => {
    const s = document.createElement('script'); s.src = RUTA + 'sql-wasm.js';
    s.onload = () => initSqlJs({ locateFile: f => RUTA + f }).then(bien, mal); s.onerror = mal; document.head.append(s);
  }).catch(e => { motorSQL = null; throw e; });
  const traducir = m => [
    [/no such table: (\S+)/, 'No existe la tabla $1. Revisa cómo se escribe.'], [/no such column: (\S+)/, 'No existe la columna $1. Si es un texto, va entre comillas simples.'],
    [/near "(.+?)": syntax error/, 'Hay un error de escritura cerca de $1.'], [/incomplete input/, 'La instrucción está incompleta.'], [/unrecognized token: "(.+?)"?$/, 'No se reconoce $1. Revisa que las comillas cierren.'],
    [/UNIQUE constraint failed: (.+)/, 'Valor repetido en $1, que debe ser único.'], [/NOT NULL constraint failed: (.+)/, 'Falta un valor obligatorio en $1.'], [/CHECK constraint failed.*/, 'Un valor no cumple la regla CHECK de la tabla.'],
    [/FOREIGN KEY constraint failed/, 'La clave foránea lo impide: hay o faltan registros relacionados.'], [/table (\S+) already exists/, 'La tabla $1 ya existe.'], [/ambiguous column name: (\S+)/, 'La columna $1 está en varias tablas. Escribe el alias, por ejemplo a.$1.'],
    [/misuse of aggregate.*/, 'Las funciones como COUNT o AVG no van en WHERE. Usa HAVING.'], [/table (\S+) has (\d+) columns but (\d+) values were supplied/, 'La tabla $1 tiene $2 columnas y diste $3 valores.'], [/duplicate column name: (\S+)/, 'La columna $1 está repetida.']
  ].reduce((t, [r, x]) => r.test(m) && t === m ? m.replace(r, x) : t, m);

  /* Dinámica: escribir SQL y ejecutarlo de verdad.
     retos: {t, guia, sol, pista, e, ini?, base?, orden?, ver?, pruebas?:[[nombre, sql, debeFallar]], usa?:[[regex, mensaje]]}
     Sin ver ni pruebas se compara el resultado de la última consulta. Con ver se compara el estado final de la base. */
  const sql = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const abrir = (S, base) => { const db = new S.Database(); db.run('PRAGMA foreign_keys = ON;' + (base ?? ESCUELA)); return db; };
    const correr = (db, t) => { const antes = db.exec('SELECT total_changes()')[0].values[0][0]; const r = db.exec(t.replace(/START\s+TRANSACTION/gi, 'BEGIN')); return { r: r.at(-1), n: db.exec('SELECT total_changes()')[0].values[0][0] - antes }; };
    const plano = (r, orden) => { const f = (r?.values || []).map(v => JSON.stringify(v.map(x => typeof x === 'number' ? Math.round(x * 100) / 100 : x))); return (orden ? f : f.sort()).join('\n'); };
    const uno = S => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false; api.parcial(i / retos.length);
      const esquema = abrir(S, C.base), tablas = (esquema.exec("SELECT name FROM sqlite_master WHERE type='table'")[0]?.values || []).map(([n]) => [n, esquema.exec(`SELECT * FROM ${n}`)[0] || { columns: esquema.exec(`PRAGMA table_info(${n})`)[0].values.map(c => c[1]), values: [] }]); esquema.close();
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${tablas.length ? `<details style="margin-bottom:16px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Ver las tablas y sus datos</summary>${tablas.map(([n, t]) => `<p class="etq mono">${esc(n)}</p>${rejilla(t.columns, t.values)}`).join('')}</details>` : ''}<div class="editor"><label class="campo">Tu consulta SQL<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.max(5, C.sol.split('\n').length + 2)}"></textarea></label></div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="salida" aria-live="polite"></div><div class="pie"></div>`;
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
          $('.pie').innerHTML = respuesta(true, 'Consulta correcta', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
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

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  /* ===== Dinámicas de Matemáticas ===== */
  const N = v => String(Math.round(v * 1000) / 1000).replace('-', '−');
  const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const elige = l => l[azar(0, l.length - 1)];
  const ROJO = '#e30613', TINTA = '#2b2b2e', GRIS = '#8b8d92';

  /* Plano cartesiano. v: [x0, x1, y0, y1]. Cada pieza recibe el plano y devuelve SVG */
  const plano = (v, piezas, { igual = true, paso = 1, alto = 300, num = true } = {}) => {
    const [x0, x1, y0, y1] = v, W = 400, H = igual ? W * (y1 - y0) / (x1 - x0) : alto;
    const p = { v, X: x => +((x - x0) / (x1 - x0) * W).toFixed(2), Y: y => +(H - (y - y0) / (y1 - y0) * H).toFixed(2), W, H };
    const px = Array.isArray(paso) ? paso[0] : paso, py = Array.isArray(paso) ? paso[1] : paso; let g = '';
    for (let k = Math.ceil(x0 / px) * px; k <= x1 + 1e-9; k += px) { g += `<path d="M${p.X(k)} 0V${H}" stroke="#e6e7ea"/>`; if (num && Math.abs(k) > 1e-9 && k > x0 && k < x1) g += `<text x="${p.X(k)}" y="${Math.min(H - 4, Math.max(12, p.Y(0) + 13))}" font-size="11" fill="#5f6166" text-anchor="middle">${N(k)}</text>`; }
    for (let k = Math.ceil(y0 / py) * py; k <= y1 + 1e-9; k += py) { g += `<path d="M0 ${p.Y(k)}H${W}" stroke="#e6e7ea"/>`; if (num && Math.abs(k) > 1e-9 && k > y0 && k < y1) g += `<text x="${Math.max(16, p.X(0) - 4)}" y="${p.Y(k) + 4}" font-size="11" fill="#5f6166" text-anchor="end">${N(k)}</text>`; }
    if (y0 <= 0 && y1 >= 0) g += `<path d="M0 ${p.Y(0)}H${W}" stroke="${GRIS}" stroke-width="1.5"/>`;
    if (x0 <= 0 && x1 >= 0) g += `<path d="M${p.X(0)} 0V${H}" stroke="${GRIS}" stroke-width="1.5"/>`;
    return `<svg class="plano" viewBox="0 0 ${W} ${+H.toFixed(1)}" role="img" aria-label="Plano cartesiano">${g}${piezas.map(f => f ? f(p) : '').join('')}</svg>`;
  };
  const curva = (f, c = ROJO, { w = 3, guion = '' } = {}) => p => { let d = '', b = true; for (let i = 0; i <= 200; i++) { const x = p.v[0] + (p.v[1] - p.v[0]) * i / 200, y = f(x); if (!isFinite(y) || Math.abs(y) > 1e4) { b = true; continue; } d += (b ? 'M' : 'L') + p.X(x) + ' ' + p.Y(y); b = false; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${guion}"/>`; };
  const tramo = (a, b, c = ROJO, { w = 3, guion = '' } = {}) => p => `<path d="M${p.X(a[0])} ${p.Y(a[1])}L${p.X(b[0])} ${p.Y(b[1])}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${guion}" stroke-linecap="round"/>`;
  const punto = (q, c = ROJO, { r = 6, hueco = false } = {}) => p => `<circle cx="${p.X(q[0])}" cy="${p.Y(q[1])}" r="${r}" fill="${hueco ? '#fff' : c}" stroke="${c}" stroke-width="2.5"/>`;
  const vector = (b, c = ROJO, a = [0, 0], w = 3.5) => p => { const x = p.X(b[0]), y = p.Y(b[1]), u = x - p.X(a[0]), v = y - p.Y(a[1]), d = Math.hypot(u, v); if (d < 2) return punto(a, c, { r: 4 })(p); const s = u / d, t = v / d, k = Math.min(13, d); return `<path d="M${p.X(a[0])} ${p.Y(a[1])}L${x - s * k * .8} ${y - t * k * .8}" stroke="${c}" stroke-width="${w}"/><path d="M${x} ${y}L${x - s * k - t * 6} ${y - t * k + s * 6}L${x - s * k + t * 6} ${y - t * k - s * 6}Z" fill="${c}"/>`; };
  const zona = (P, c = '#f6b9be', b = ROJO, { guion = '', op = .6 } = {}) => p => `<path d="M${P.map(q => p.X(q[0]) + ' ' + p.Y(q[1])).join('L')}Z" fill="${c}" fill-opacity="${op}" stroke="${b}" stroke-width="2" stroke-dasharray="${guion}"/>`;
  const texto = (q, t, c = TINTA, dx = 8, dy = -8) => p => `<text x="${p.X(q[0]) + dx}" y="${p.Y(q[1]) + dy}" font-size="14" font-weight="600" fill="${c}">${esc(t)}</text>`;

  /* Un nivel con varias dinámicas seguidas */
  const seguido = (...partes) => Object.assign((zona, api) => {
    let k = 0; const va = () => k >= partes.length ? api.terminar() : partes[k++](zona, { sumar: api.sumar, parcial: f => api.parcial((k - 1 + f) / partes.length), terminar: va }); va();
  }, { tipo: 'seguido', datos: partes, max: partes.reduce((a, p) => a + p.max, 0) });

  /* Explorar con controles. casos: {t, nota?, c:[[id, etiqueta, min, max, paso, inicio]], ver(v) -> html, meta(v) -> '' si se logró o un mensaje, sol:{}, e} */
  const explorar = (casos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0; const $ = s => zona.querySelector(s);
    const uno = () => {
      if (i >= casos.length) return api.terminar();
      const C = casos[i], v = Object.fromEntries(C.c.map(c => [c[0], c[5]])); let intentos = 0, listo = false; api.parcial(i / casos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${casos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<div class="lab"><div class="vista"></div><div>${C.c.map(([id, n, a, b, s]) => `<div class="ctrl"><span><label for="c-${id}">${esc(n)}</label><output data-o="${id}"></output></span><div><button type="button" data-m="${id}" aria-label="Menos">−</button><input type="range" id="c-${id}" data-r="${id}" min="${a}" max="${b}" step="${s}"><button type="button" data-p="${id}" aria-label="Más">+</button></div></div>`).join('')}<div class="out" role="status"></div><div class="fila"><button class="btn probar">Comprobar</button><button class="btn sec sol" hidden>Ver una solución</button></div></div></div>`;
      subir(zona);
      const pintar = () => { $('.vista').innerHTML = C.ver(v); C.c.forEach(([id]) => { $(`[data-o="${id}"]`).textContent = N(v[id]); $(`[data-r="${id}"]`).value = v[id]; }); };
      const poner = (id, x) => { if (listo) return; const [, , a, b, s] = C.c.find(c => c[0] === id); v[id] = Math.min(b, Math.max(a, Math.round((x - a) / s) * s + a)); v[id] = Math.round(v[id] * 1e6) / 1e6; $('.out').innerHTML = ''; pintar(); };
      zona.querySelectorAll('[data-r]').forEach(e => e.oninput = () => poner(e.dataset.r, +e.value));
      zona.querySelectorAll('[data-m]').forEach(e => e.onclick = () => poner(e.dataset.m, v[e.dataset.m] - C.c.find(c => c[0] === e.dataset.m)[4]));
      zona.querySelectorAll('[data-p]').forEach(e => e.onclick = () => poner(e.dataset.p, v[e.dataset.p] + C.c.find(c => c[0] === e.dataset.p)[4]));
      const acabar = pts => { listo = true; if (pts) api.sumar(pts); zona.querySelectorAll('.ctrl button,.ctrl input').forEach(b => b.disabled = true); $('.sol').hidden = true; const b = $('.probar'); b.textContent = i + 1 < casos.length ? 'Siguiente reto' : 'Terminar'; b.onclick = () => { i++; uno(); }; b.scrollIntoView({ block: 'nearest' }); };
      $('.probar').onclick = () => { const m = C.meta(v); intentos++; $('.out').innerHTML = respuesta(!m, m ? 'Todavía no' : 'Lo lograste', m || C.e); if (!m) acabar(intentos === 1 ? valor : Math.ceil(valor / 2)); else if (intentos >= 2) $('.sol').hidden = false; };
      $('.sol').onclick = () => { Object.assign(v, C.sol); pintar(); $('.out').innerHTML = respuesta(true, 'Una solución', C.e); acabar(0); };
      pintar();
    };
    uno();
  }, { tipo: 'explorar', datos: casos, max: casos.length * valor });

  /* Escribir resultados. retos: {t, nota?, html?, c:[[etiqueta, valor], ...], col?, libre?, pista, e} o una función que genera uno al azar.
     Acepta enteros, decimales y fracciones. col acomoda las casillas como matriz; libre acepta cualquier orden */
  const numero = t => { t = t.trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(',', '.'); const m = /^([+-]?\d*\.?\d+)(?:\/([+-]?\d*\.?\d+))?$/.exec(t); return m ? m[1] / (m[2] ?? 1) : NaN; };
  const capturar = (retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0; const $ = s => zona.querySelector(s), $$ = s => [...zona.querySelectorAll(s)];
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = typeof retos[i] === 'function' ? retos[i]() : retos[i]; capturar.actual = C; let intentos = 0, ayuda = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Ejercicio ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}${C.html || ''}<form autocomplete="off"><div class="caps ${C.col ? 'mat' : ''}" ${C.col ? `style="grid-template-columns:repeat(${C.col},auto)"` : ''}>${C.c.map(([n]) => `<label><span>${esc(n)}</span><input inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></label>`).join('')}</div><div class="fila"><button class="btn">Comprobar</button><button type="button" class="btn sec pista">Pista</button><button type="button" class="btn sec sol" hidden>Ver el resultado</button></div></form><div class="pie"></div>`;
      subir(zona);
      const I = $$('.caps input');
      const cerrar = (pts, titulo) => { if (pts) api.sumar(pts); I.forEach(e => e.disabled = true); $('.fila').remove(); $('.pie').innerHTML = respuesta(true, titulo, C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente' : 'Terminar'}</button>`; const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
      $('form').onsubmit = ev => {
        ev.preventDefault(); const x = I.map(e => numero(e.value)), mal = x.findIndex(isNaN);
        if (mal >= 0) { $('.pie').innerHTML = respuesta(false, 'Falta un número', 'Llena todas las casillas. Puedes escribir enteros, decimales como 0.5 o fracciones como 3/4.'); I[mal].focus(); return; }
        const cerca = (a, b) => Math.abs(a - b) <= Math.max(Math.abs(b) * .006, Number.isInteger(b) ? 1e-6 : .0051); let ok;
        if (C.libre) { const r = C.c.map(c => c[1]); ok = x.map(a => { const k = r.findIndex(b => cerca(a, b)); if (k < 0) return false; r.splice(k, 1); return true; }); } else ok = x.map((a, k) => cerca(a, C.c[k][1]));
        I.forEach((e, k) => { e.classList.toggle('ok', ok[k]); e.classList.toggle('no', !ok[k]); }); intentos++;
        if (ok.every(Boolean)) return cerrar(intentos === 1 ? ayuda ? Math.ceil(valor * .7) : valor : Math.ceil(valor / 2), 'Correcto');
        const n = ok.filter(o => !o).length; $('.pie').innerHTML = respuesta(false, 'Todavía no', I.length > 1 ? `Revisa ${n === 1 ? 'la casilla marcada' : 'las casillas marcadas'}. ${C.pista}` : C.pista); if (intentos >= 2) $('.sol').hidden = false; $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.pista').onclick = () => { ayuda = true; $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { I.forEach((e, k) => { e.value = N(C.c[k][1]); e.className = ''; }); cerrar(0, 'Resultado'); };
    };
    uno();
  }, { tipo: 'capturar', datos: retos, max: retos.length * valor });

  /* Operaciones de fila con fracciones exactas. casos: {t, nota?, m:[[...]], meta:'escalonada'|'reducida', sol:[['a',i,j,'k'] Fi + k·Fj, ['m',i,'k'], ['s',i,j]], pista, e} con filas desde 1 */
  const mcd = (a, b) => b ? mcd(b, a % b) : Math.abs(a) || 1;
  const Q = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = mcd(n, d); return { n: n / g, d: d / g }; };
  const QT = q => (q.d === 1 ? String(q.n) : `${q.n}/${q.d}`).replace('-', '−');
  const leerQ = t => { t = String(t).trim().replace(/[−–]/g, '-'); let m = /^([+-]?\d{1,5})(?:\/([+-]?\d{1,5}))?$/.exec(t); if (m && +(m[2] ?? 1)) return Q(+m[1], +(m[2] ?? 1)); m = /^([+-]?\d{0,4})\.(\d{1,3})$/.exec(t); return m ? Q(Math.round(+t * 1000), 1000) : null; };
  const suma = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d), por = (a, b) => Q(a.n * b.n, a.d * b.d);
  const operar = (m, [t, i, j, k]) => { m = m.map(f => [...f]); i--; if (t === 's') { j--; [m[i], m[j]] = [m[j], m[i]]; } else if (t === 'm') { const q = leerQ(j); m[i] = m[i].map(x => por(x, q)); } else { j--; const q = leerQ(k); m[i] = m[i].map((x, c) => suma(x, por(q, m[j][c]))); } return m; };
  const pivotes = m => m.map(f => f.findIndex(x => x.n !== 0));
  const cumple = (m, meta) => { const p = pivotes(m); let u = -1, cero = false; for (const k of p) { if (k < 0) { cero = true; continue; } if (cero || k <= u) return false; u = k; } return meta === 'escalonada' || p.every((k, i) => k < 0 || m[i][k].n === m[i][k].d && m.every((f, r) => r === i || f[k].n === 0)); };
  const gauss = (casos, { valor = 20 } = {}) => Object.assign((zona, api) => {
    let i = 0; const $ = s => zona.querySelector(s);
    const uno = () => {
      if (i >= casos.length) return api.terminar();
      const C = casos[i], ini = C.m.map(f => f.map(x => Q(x))); let H = [ini], T = [], ayuda = false, listo = false; api.parcial(i / casos.length); const F = C.m.map((_, k) => `<option value="${k + 1}">F${k + 1}</option>`).join('');
      zona.innerHTML = `<div class="reto"><small>Matriz ${i + 1} de ${casos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.nota || '')}</p><div class="lab"><div><div class="gauss" aria-live="polite"></div><p class="hist"></p></div><div>
<form class="opf" data-t="a"><select aria-label="Fila que cambia" name="i">${F}</select><b>+</b><input aria-label="Número que multiplica" name="k" placeholder="k"><b>·</b><select aria-label="Fila que se suma" name="j">${F}</select><button class="btn sec">Aplicar</button></form>
<form class="opf" data-t="m"><input aria-label="Número que multiplica" name="k" placeholder="k"><b>·</b><select aria-label="Fila" name="i">${F}</select><button class="btn sec">Aplicar</button></form>
<form class="opf" data-t="s"><select aria-label="Primera fila" name="i">${F}</select><b>↔</b><select aria-label="Segunda fila" name="j">${F}</select><button class="btn sec">Aplicar</button></form>
<div class="fila"><button class="btn sec des">Deshacer</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div></div></div><div class="pie"></div>`;
      subir(zona); $('[data-t=a] [name=i]').value = 2; $('[data-t=s] [name=j]').value = 2;
      const pintar = () => { const m = H.at(-1), p = pivotes(m); $('.gauss').innerHTML = `<table>${m.map((f, r) => `<tr><td>F${r + 1}</td>${f.map((x, c) => `<td class="${c === f.length - 1 ? 'bar' : ''} ${c === p[r] && c < f.length - 1 ? 'piv' : ''}">${QT(x)}</td>`).join('')}</tr>`).join('')}</table>`; $('.hist').innerHTML = T.length ? 'Pasos: ' + T.map(esc).join(', ') : 'Aún no hay pasos.'; $('.des').disabled = listo || !T.length; };
      const fin = pts => { listo = true; if (pts) api.sumar(pts); zona.querySelectorAll('.opf button,.opf input,.opf select,.fila button').forEach(b => b.disabled = true); $('.pie').innerHTML = respuesta(true, C.meta === 'reducida' ? 'Forma reducida lograda' : 'Escalera lograda', C.e) + `<button class="btn">${i + 1 < casos.length ? 'Siguiente matriz' : 'Terminar'}</button>`; const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); };
      const nombre = ([t, a, b, k]) => { if (t === 's') return `F${a} ↔ F${b}`; const q = leerQ(t === 'm' ? b : k), s = QT(q); return t === 'm' ? `${s}·F${a}` : `F${a} ${q.n < 0 ? '−' : '+'} ${s.replace('−', '')}·F${b}`; };
      const paso = op => { H.push(operar(H.at(-1), op)); T.push(nombre(op)); pintar(); };
      zona.querySelectorAll('.opf').forEach(f => f.onsubmit = ev => {
        ev.preventDefault(); if (listo) return; const t = f.dataset.t, a = +f.elements.i.value, b = f.elements.j ? +f.elements.j.value : 0, k = f.elements.k?.value; let er = '';
        if (t !== 's' && !leerQ(k)) er = 'Escribe un número, por ejemplo −2 o 1/3.'; else if (t === 'm' && leerQ(k).n === 0) er = 'Multiplicar una fila por cero borra una ecuación. No está permitido.'; else if (t !== 'm' && a === b) er = 'Elige dos filas distintas.';
        if (er) { $('.pie').innerHTML = respuesta(false, 'Operación no válida', er); return; }
        $('.pie').innerHTML = ''; paso(t === 's' ? ['s', a, b] : t === 'm' ? ['m', a, k] : ['a', a, b, k]); if (cumple(H.at(-1), C.meta)) fin(ayuda ? Math.ceil(valor * .7) : valor);
      });
      $('.des').onclick = () => { H.pop(); T.pop(); pintar(); };
      $('.pista').onclick = () => { ayuda = true; $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { H = [ini]; T = []; C.sol.forEach(paso); fin(0); };
      pintar();
    };
    uno();
  }, { tipo: 'gauss', datos: casos, max: casos.length * valor });

  /* ===== Circuitos ===== */
  /* Esquema en SVG. Coordenadas en cuadros de 40 px. Piezas:
     ['R'|'V'|'I'|'D'|'S'|'M', x1,y1,x2,y2, etiqueta, lado, color]  V: + en el punto 1. I y D: de 1 a 2. M: etiqueta es la letra. S: etiqueta y lado; color true = cerrado
     ['W', [x,y], ...]  ['N', x,y, etiqueta, lado]  ['O', x,y, etiqueta, lado]  ['G', x,y]  ['F', x1,y1,x2,y2, etiqueta, lado]  ['T', x,y, texto, color]  ['Z', x,y,rx,ry] zona punteada */
  const esq = (ancho, alto, P, z = 15) => {
    const u = 40, W = ancho * u, H = alto * u, n = v => +v.toFixed(1); let base = '', top = '';
    const tx = (x, y, s, c = TINTA, a = 'middle') => { let baja = false, o = ''; String(s).split(/_\{([^}]*)\}|_(\w+)/).forEach((p, k) => { if (!p) return; if (k % 3) { o += `<tspan dy="4" font-size="${z * .72}">${esc(p)}</tspan>`; baja = true; } else { o += baja ? `<tspan dy="-4">${esc(p)}</tspan>` : esc(p); baja = false; } }); return `<text x="${n(x)}" y="${n(y + z * .35)}" font-size="${z}" font-weight="700" fill="${c}" text-anchor="${a}">${o}</text>`; };
    const et = (x, y, hor, lado, s, d, c) => { if (s === undefined || s === '') return; lado = lado || (hor ? 'ar' : 'de'); top += lado === 'ar' ? tx(x, y - d - z * .55, s, c) : lado === 'ab' ? tx(x, y + d + z * .6, s, c) : tx(x + (lado === 'de' ? 1 : -1) * (d + 4), y, s, c, lado === 'de' ? 'start' : 'end'); };
    const ln = (a, b, c = TINTA, w = 2.4) => `<path d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    const fl = (a, b, c = ROJO, w = 3) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), s = (b[0] - a[0]) / d, t = (b[1] - a[1]) / d; return ln(a, [b[0] - s * 7, b[1] - t * 7], c, w) + `<path d="M${n(b[0])} ${n(b[1])}L${n(b[0] - s * 11 - t * 6)} ${n(b[1] - t * 11 + s * 6)}L${n(b[0] - s * 11 + t * 6)} ${n(b[1] - t * 11 - s * 6)}Z" fill="${c}"/>`; };
    for (const p of P) {
      if (!p) continue; const k = p[0], a = [p[1] * u, p[2] * u];
      if (k === 'W') { for (let i = 2; i < p.length; i++) base += ln([p[i - 1][0] * u, p[i - 1][1] * u], [p[i][0] * u, p[i][1] * u]); continue; }
      if (k === 'N') { top += `<circle cx="${a[0]}" cy="${a[1]}" r="5.5" fill="${ROJO}"/>`; et(a[0], a[1], true, p[4] || 'ar', p[3], 8, ROJO); continue; }
      if (k === 'O') { top += `<circle cx="${a[0]}" cy="${a[1]}" r="5" fill="#fff" stroke="${TINTA}" stroke-width="2.4"/>`; et(a[0], a[1], true, p[4] || 'de', p[3], 8, ROJO); continue; }
      if (k === 'G') { base += ln(a, [a[0], a[1] + 10]) + [13, 8.5, 4].map((h, i) => ln([a[0] - h, a[1] + 10 + i * 5], [a[0] + h, a[1] + 10 + i * 5])).join(''); continue; }
      if (k === 'T') { top += tx(a[0], a[1], p[3], p[4] || TINTA); continue; }
      if (k === 'Z') { base = `<ellipse cx="${a[0]}" cy="${a[1]}" rx="${p[3] * u}" ry="${p[4] * u}" fill="#fdecee" stroke="${ROJO}" stroke-width="2" stroke-dasharray="7 5"/>` + base; continue; }
      const b = [p[3] * u, p[4] * u], D = Math.hypot(b[0] - a[0], b[1] - a[1]), s = (b[0] - a[0]) / D, t = (b[1] - a[1]) / D, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hor = Math.abs(s) > .5, Q = (g, h) => [m[0] + s * g - t * h, m[1] + t * g + s * h];
      if (k === 'F') { top += fl(a, b); et(m[0], m[1], hor, p[6], p[5], 7, ROJO); continue; }
      const h = { R: 22, V: 17, I: 17, M: 16, D: 10, S: 14 }[k], c = p[7] && k !== 'S' ? p[7] : TINTA; base += ln(a, Q(-h, 0)) + ln(Q(h, 0), b); let d = 12;
      if (k === 'R') { let r = `M${Q(-h, 0).map(n).join(' ')}`; for (let i = 0; i < 6; i++) r += `L${Q(-h + h / 6 + h / 3 * i, i % 2 ? 8 : -8).map(n).join(' ')}`; base += `<path d="${r}L${Q(h, 0).map(n).join(' ')}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round"/>`; }
      else if (k === 'D') { base += `<path d="M${Q(-h, -11).map(n).join(' ')}L${Q(-h, 11).map(n).join(' ')}L${Q(h, 0).map(n).join(' ')}Z" fill="${p[7] || GRIS}"/>` + ln(Q(h, -11), Q(h, 11)); }
      else if (k === 'S') { base += ln(Q(-h, 0), p[7] ? Q(h, 0) : Q(h * .8, -12)) + [Q(-h, 0), Q(h, 0)].map(q => `<circle cx="${n(q[0])}" cy="${n(q[1])}" r="3.2" fill="${TINTA}"/>`).join(''); }
      else {
        base += `<circle cx="${m[0]}" cy="${m[1]}" r="${h}" fill="${k === 'M' ? '#fdecee' : '#fff'}" stroke="${k === 'M' ? ROJO : c}" stroke-width="2.4"/>`; d = h + 3;
        if (k === 'V') { const q = Q(-h * .48, 0), r = Q(h * .5, 0); base += tx(q[0], q[1], '+', ROJO) + tx(r[0], r[1], '−'); } else if (k === 'I') base += fl(Q(-10, 0), Q(11, 0)); else base += tx(m[0], m[1], p[5], ROJO);
      }
      if (k !== 'M') et(m[0], m[1], hor, p[6], p[5], d, c === TINTA ? TINTA : c);
    }
    return `<svg class="plano" viewBox="0 0 ${W} ${H}" role="img" aria-label="Esquema del circuito" style="max-width:520px">${base}${top}</svg>`;
  };
  /* Resuelve un circuito por nodos. comps: [tipo, a, b, valor] con R, V (a es +) e I (de a hacia b por dentro). El nodo 0 es tierra. Devuelve {v:{nodo}, i:[corriente de a hacia b por dentro de cada elemento]} */
  const nodal = comps => {
    const nom = [...new Set(comps.flatMap(c => [c[1], c[2]]))].filter(x => x !== 0 && x !== '0'), fv = comps.filter(c => c[0] === 'V'), n = nom.length, m = n + fv.length, ix = x => nom.indexOf(x), A = Array.from({ length: m }, () => Array(m + 1).fill(0));
    comps.forEach(([t, a, b, val]) => { const i = ix(a), j = ix(b); if (t === 'R') { const g = 1 / val; if (i >= 0) A[i][i] += g; if (j >= 0) A[j][j] += g; if (i >= 0 && j >= 0) { A[i][j] -= g; A[j][i] -= g; } } else if (t === 'I') { if (i >= 0) A[i][m] -= val; if (j >= 0) A[j][m] += val; } });
    fv.forEach(([, a, b, val], k) => { const r = n + k, i = ix(a), j = ix(b); if (i >= 0) { A[r][i] = 1; A[i][r] = 1; } if (j >= 0) { A[r][j] = -1; A[j][r] = -1; } A[r][m] = val; });
    for (let c = 0; c < m; c++) { let p = c; for (let r = c; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; if (Math.abs(A[p][c]) < 1e-12) return null; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < m; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let q = c; q <= m; q++) A[r][q] -= f * A[c][q]; } }
    const x = A.map((f, r) => f[m] / f[r]), v = { 0: 0 }; nom.forEach((q, i) => { v[q] = Math.abs(x[i]) < 1e-9 ? 0 : x[i]; });
    return { v, i: comps.map(([t, a, b, val]) => t === 'R' ? (v[a] - v[b]) / val : t === 'I' ? val : x[n + fv.findIndex(c => c[1] === a && c[2] === b)]) };
  };

  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, rejilla, barra: M.barra, esc, N, azar, elige, plano, curva, tramo, punto, vector, zona, texto, seguido, explorar, capturar, gauss, esq, nodal };
})();
