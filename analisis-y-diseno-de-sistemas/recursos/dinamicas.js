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

  /* Base de Café Lumbre, el caso de este libro. Solo la usa la dinámica sql */
  const ESCUELA = `
CREATE TABLE campana (id_campana INT PRIMARY KEY, nombre VARCHAR(60) NOT NULL UNIQUE, canal VARCHAR(20) NOT NULL, presupuesto REAL NOT NULL CHECK (presupuesto >= 0), inicio DATE NOT NULL);
CREATE TABLE contacto (id_contacto INT PRIMARY KEY, nombre VARCHAR(80) NOT NULL, correo VARCHAR(120) NOT NULL UNIQUE, acepta INT NOT NULL DEFAULT 0 CHECK (acepta IN (0,1)), alta DATE NOT NULL, id_campana INT REFERENCES campana(id_campana));
CREATE TABLE producto (id_producto INT PRIMARY KEY, nombre VARCHAR(60) NOT NULL, precio REAL NOT NULL);
CREATE TABLE pedido (id_pedido INT PRIMARY KEY, id_contacto INT NOT NULL REFERENCES contacto(id_contacto), id_campana INT REFERENCES campana(id_campana), fecha DATE NOT NULL, total REAL NOT NULL);
CREATE TABLE detalle (id_pedido INT NOT NULL REFERENCES pedido(id_pedido), id_producto INT NOT NULL REFERENCES producto(id_producto), cantidad INT NOT NULL CHECK (cantidad > 0), precio REAL NOT NULL, PRIMARY KEY (id_pedido, id_producto));
INSERT INTO campana VALUES (1,'Bienvenida','correo',100,'2026-09-01'),(2,'Café de otoño','instagram',400,'2026-09-15'),(3,'Buscador','google',300,'2026-09-01'),(4,'Vuelve pronto','correo',60,'2026-10-10'),(5,'Video corto','tiktok',200,'2026-10-15');
INSERT INTO contacto VALUES (1,'Ana Ruiz','ana@correo.example',1,'2026-09-03',3),(2,'Luis Soto','luis@correo.example',1,'2026-09-05',3),(3,'Marta Gil','marta@correo.example',0,'2026-09-18',2),(4,'Iván Cruz','ivan@correo.example',1,'2026-09-20',2),(5,'Sofía Lara','sofia@correo.example',1,'2026-09-22',2),(6,'Diego Peña','diego@correo.example',0,'2026-10-02',NULL),(7,'Elena Paz','elena@correo.example',1,'2026-10-16',5);
INSERT INTO producto VALUES (1,'Café de Chiapas 500 g',180),(2,'Café de Veracruz 500 g',160),(3,'Prensa francesa',450),(4,'Taza',120);
INSERT INTO pedido VALUES (101,1,3,'2026-09-04',360),(102,2,3,'2026-09-06',610),(103,1,1,'2026-09-10',300),(104,4,2,'2026-09-21',450),(105,5,2,'2026-09-25',320),(106,1,4,'2026-10-12',540),(107,6,NULL,'2026-10-03',120),(108,5,NULL,'2026-10-20',180);
INSERT INTO detalle VALUES (101,1,2,180),(102,2,1,160),(102,3,1,450),(103,1,1,180),(103,4,1,120),(104,3,1,450),(105,2,2,160),(106,1,3,180),(107,4,1,120),(108,1,1,180);`;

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
  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, rejilla, barra: M.barra, esc };
})();
