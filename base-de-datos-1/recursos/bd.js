/* Dinámicas del libro Bases de Datos I. Se apoya en motor.js y, para ejecutar SQL, en sql.js (SQLite). */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;
  const RUTA = document.currentScript.src.replace(/bd\.js.*$/, '');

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
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => /^[a-z]:(?! )/.test(c) ? zonaH(c, 'th') : `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v, 'span', 'ln-c')).join('');

  /* Base de la Librería El Faro, la misma del libro */
  const FARO = `
CREATE TABLE categoria (
  id_categoria INT PRIMARY KEY,
  nombre VARCHAR(40) NOT NULL UNIQUE
);
CREATE TABLE libro (
  id_libro INT PRIMARY KEY,
  titulo VARCHAR(120) NOT NULL,
  precio DECIMAL(8,2) NOT NULL CHECK (precio > 0),
  existencia INT NOT NULL DEFAULT 0 CHECK (existencia >= 0),
  id_categoria INT NOT NULL,
  FOREIGN KEY (id_categoria) REFERENCES categoria(id_categoria)
);
CREATE TABLE cliente (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(120) UNIQUE,
  ciudad VARCHAR(60) NOT NULL
);
CREATE TABLE venta (
  id_venta INT PRIMARY KEY,
  fecha DATE NOT NULL,
  id_cliente INT NOT NULL,
  FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
);
CREATE TABLE detalle_venta (
  id_venta INT NOT NULL,
  id_libro INT NOT NULL,
  cantidad INT NOT NULL CHECK (cantidad > 0),
  precio_unitario DECIMAL(8,2) NOT NULL,
  PRIMARY KEY (id_venta, id_libro),
  FOREIGN KEY (id_venta) REFERENCES venta(id_venta) ON DELETE CASCADE,
  FOREIGN KEY (id_libro) REFERENCES libro(id_libro)
);
INSERT INTO categoria VALUES (1,'Novela'),(2,'Ciencia'),(3,'Tecnología'),(4,'Poesía');
INSERT INTO libro VALUES
 (101,'Mareas de sal',220.00,12,1),(102,'Átomos en casa',310.00,5,2),
 (103,'SQL sin miedo',450.00,8,3),(104,'La última estación',180.00,0,1),
 (105,'Redes para todos',390.00,3,3),(106,'Cielo profundo',275.00,7,2);
INSERT INTO cliente VALUES
 (1,'Ana Ruiz','ana@faro.example','Monterrey'),(2,'Luis Soto','luis@faro.example','Saltillo'),
 (3,'Marta Gil','marta@faro.example','Monterrey'),(4,'Iván Cruz',NULL,'Puebla'),
 (5,'Sofía Lara','sofia@faro.example','Saltillo');
INSERT INTO venta VALUES (1001,'2026-10-03',1),(1002,'2026-10-05',2),(1003,'2026-10-05',1),(1004,'2026-10-12',3),(1005,'2026-10-20',5);
INSERT INTO detalle_venta VALUES (1001,101,1,220.00),(1001,103,1,450.00),(1002,102,2,310.00),(1003,105,1,390.00),(1004,103,1,450.00),(1004,106,2,275.00),(1004,101,1,220.00),(1005,104,3,180.00);`;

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
    [/misuse of aggregate.*/, 'Las funciones como COUNT o AVG no van en WHERE. Usa HAVING.'], [/table (\S+) has (\d+) columns but (\d+) values were supplied/, 'La tabla $1 tiene $2 columnas y diste $3 valores.'], [/duplicate column name: (\S+)/, 'La columna $1 está repetida.']
  ].reduce((t, [r, x]) => r.test(m) && t === m ? m.replace(r, x) : t, m);

  /* Dinámica: escribir SQL y ejecutarlo de verdad.
     retos: {t, guia, sol, pista, e, ini?, base?, orden?, ver?, pruebas?:[[nombre, sql, debeFallar]], usa?:[[regex, mensaje]]}
     Sin ver ni pruebas se compara el resultado de la última consulta. Con ver se compara el estado final de la base. */
  const sql = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const abrir = (S, base) => { const db = new S.Database(); db.run('PRAGMA foreign_keys = ON;' + (base ?? FARO)); return db; };
    const correr = (db, t) => { const antes = db.exec('SELECT total_changes()')[0].values[0][0]; const r = db.exec(t.replace(/START\s+TRANSACTION/gi, 'BEGIN')); return { r: r.at(-1), n: db.exec('SELECT total_changes()')[0].values[0][0] - antes }; };
    const plano = (r, orden) => { const f = (r?.values || []).map(v => JSON.stringify(v.map(x => typeof x === 'number' ? Math.round(x * 100) / 100 : x))); return (orden ? f : f.sort()).join('\n'); };
    const uno = S => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false; api.parcial(i / retos.length);
      const esquema = abrir(S, C.base), tablas = (esquema.exec("SELECT name FROM sqlite_master WHERE type='table'")[0]?.values || []).map(([n]) => [n, esquema.exec(`SELECT * FROM ${n}`)[0] || { columns: esquema.exec(`PRAGMA table_info(${n})`)[0].values.map(c => c[1]), values: [] }]); esquema.close();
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

  /* cuentas: [título, vista html, pregunta, respuesta, pista, explicación, tolerancia?] */
  const calcular = lista => M.calcular(lista.map(([t, vista, pide, r, pista, e, tol = 0.01]) => ({ t, vista, pide, r, pista, e, tol })));
  const svg = (w, h, c) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-bottom:12px" font-family="inherit" role="img" aria-label="Diagrama">${c}</svg>`;
  const consulta = t => `<code class="consulta">${esc(t)}</code>`;

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.BD = { FARO, calcular, svg, consulta, actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, rejilla, tabla, barra: M.barra, esc };
})();
