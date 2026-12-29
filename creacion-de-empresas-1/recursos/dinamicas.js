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


  /* Decisiones con consecuencias. casos: [título, situación, [[pregunta, [[opción, consecuencia], ...], índice correcto], ...], explicación]
     La vista muestra la consecuencia de cada elección sin decir cuál es la correcta. */
  const decidir = casos => M.simulador(casos.map(([t, nota, gs, e]) => ({
    t, nota, e, sol: Object.fromEntries(gs.map((g, i) => ['g' + i, 'o' + g[2]])),
    grupos: gs.map(([n, ops], i) => ({ id: 'g' + i, n, ops: ops.map((o, k) => ({ k: 'o' + k, n: o[0], k2: (k * 7 + i * 3 + t.length) % 11 })).sort((a, b) => a.k2 - b.k2) })),
    evaluar(sel) {
      const el = gs.map(([n, ops], i) => [n, sel['g' + i] === null ? null : ops[+sel['g' + i].slice(1)]]), mal = gs.findIndex((g, i) => sel['g' + i] !== 'o' + g[2]);
      const vista = el.some(x => x[1]) ? '<p class="etq">Lo que ocurriría</p>' + el.filter(x => x[1]).map(([n, o]) => `<p><b>${esc(o[0])}.</b> ${esc(o[1])}</p>`).join('') : '<p class="nota">Elige una opción de cada grupo y aquí verás su consecuencia.</p>';
      return { vista, ok: mal < 0, msg: mal < 0 ? '' : el[mal][1] ? `Revisa «${gs[mal][0]}». Lee otra vez la consecuencia.` : 'Falta elegir.' };
    }
  })));

  /* Dirigir un negocio por rondas. cfg: {precios, prods, pubs:[[costo, efecto, nombre]], apoyos:[[costo, capacidad, nombre]], cap, cprod, cventa, fijos, caja, rondas:[{n, noticia, base, e}]}
     Demanda = base × (45 / precio)^e × efecto de la publicidad. Lo que no se vende se pierde. */
  const negocio = cfg => {
    const V = 10, $n = x => Math.round(x).toLocaleString('es-MX').replace(/,/g, ' ');
    const G = [['precio', 'Precio por bolsa', cfg.precios.map(p => [String(p), p + ' pesos', ''])], ['prod', 'Bolsas que producirás', cfg.prods.map(p => [String(p), $n(p), ''])], ['pub', 'Publicidad', cfg.pubs.map((p, i) => [String(i), p[2], $n(p[0]) + ' pesos'])], ...(cfg.apoyos ? [['apoyo', 'Personal de apoyo', cfg.apoyos.map((p, i) => [String(i), p[2], $n(p[0]) + ' pesos, capacidad de ' + $n(p[1])])]] : [])];
    const jugar = (R, s) => {
      const p = +s.precio, pub = cfg.pubs[+s.pub], ap = cfg.apoyos ? cfg.apoyos[+s.apoyo] : [0, Infinity], prod = Math.min(+s.prod, ap[1]);
      const dem = Math.round(R.base * Math.pow(45 / p, R.e) * pub[1]), v = Math.min(dem, prod);
      return { p, prod, dem, v, sobra: prod - v, falta: dem - v, u: v * (p - cfg.cventa) - prod * cfg.cprod - cfg.fijos - pub[0] - ap[0] };
    };
    const combos = G.reduce((a, g) => a.flatMap(c => g[2].map(o => ({ ...c, [g[0]]: o[0] }))), [{}]);
    const mejor = i => combos.reduce((m, c) => { const u = jugar(cfg.rondas[i], c).u; return !m || u > m.u ? { u, c } : m; }, null);
    const f = (zona, api) => {
      let i = 0, caja = cfg.caja; const hist = [];
      const ronda = () => {
        if (i >= cfg.rondas.length) return api.terminar();
        const R = cfg.rondas[i], sel = {}; api.parcial(i / cfg.rondas.length);
        zona.innerHTML = `<div class="reto"><small>Ronda ${i + 1} de ${cfg.rondas.length}: ${esc(R.n)}</small><strong>${esc(R.noticia)}</strong></div><p class="guia">Demanda estimada a 45 pesos y sin publicidad: ${$n(R.base)} bolsas. Costo por bolsa producida: ${cfg.cprod} pesos. Comisión por bolsa vendida: ${cfg.cventa}. Costos fijos: ${$n(cfg.fijos)}. Lo que no vendas se pierde.</p><div class="lab"><div>${G.map(g => `<div class="grupo"><h3>${g[1]}</h3><div class="ops chicas">${g[2].map(o => `<button class="op" data-g="${g[0]}" data-v="${o[0]}"><b>${esc(o[1])}</b>${o[2] ? `<small>${esc(o[2])}</small>` : ''}</button>`).join('')}</div></div>`).join('')}</div><div class="panel fijo"><p class="etq">Dinero en caja: ${$n(caja)} pesos</p>${hist.length ? hist.map((h, k) => M.barra('Ronda ' + (k + 1), Math.abs(h), Math.max(...hist.map(Math.abs)), $n(h) + ' pesos', h < 0)).join('') : '<p class="nota">Aquí aparecerá la utilidad de cada ronda.</p>'}<div class="out" role="status"></div><button class="btn cerrar" disabled>Cerrar la ronda</button></div></div>`;
        subir(zona);
        const q = x => zona.querySelector(x);
        zona.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
          sel[b.dataset.g] = b.dataset.v;
          zona.querySelectorAll('[data-g]').forEach(x => { const s = sel[x.dataset.g] === x.dataset.v; x.classList.toggle('sel', s); x.setAttribute('aria-pressed', s); });
          q('.cerrar').disabled = G.some(g => !(g[0] in sel));
        });
        q('.cerrar').onclick = () => {
          const r = jugar(R, sel), m = mejor(i), k = r.u / m.u, pts = k >= .9 ? V : k >= .6 ? 7 : r.u > 0 ? 4 : 0;
          caja += r.u; hist.push(r.u); if (pts) api.sumar(pts);
          zona.querySelectorAll('[data-g]').forEach(b => b.disabled = true);
          const b = m.c, plan = [b.precio + ' pesos', $n(+b.prod) + ' bolsas', cfg.pubs[+b.pub][2].toLowerCase(), ...(cfg.apoyos ? [cfg.apoyos[+b.apoyo][2].toLowerCase()] : [])].join(', ');
          q('.out').innerHTML = tabla([['Clientes querían', $n(r.dem) + ' bolsas'], ['Vendiste', $n(r.v) + ' bolsas'], ['Sobraron', $n(r.sobra), r.sobra < r.prod * .1], ['Ventas perdidas', $n(r.falta), r.falta < r.dem * .1], ['Utilidad', $n(r.u) + ' pesos', r.u > 0], ['Caja', $n(caja) + ' pesos', caja > 0]]) + respuesta(pts >= 7, pts === V ? 'Gran decisión' : pts >= 7 ? 'Buena decisión' : r.u > 0 ? 'Ganaste, pero había más' : 'Ronda con pérdida', `La mejor combinación dejaba ${$n(m.u)} pesos: ${plan}.`);
          const c = q('.cerrar'); c.textContent = i + 1 < cfg.rondas.length ? 'Siguiente ronda' : 'Terminar nivel'; c.onclick = () => { i++; ronda(); }; c.scrollIntoView({ block: 'nearest' });
        };
      };
      ronda();
    };
    return Object.assign(f, { tipo: 'negocio', datos: cfg.rondas, max: cfg.rondas.length * V, mejor });
  };

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.DIN = { decidir, negocio, actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, rejilla, barra: M.barra, esc };
})();
