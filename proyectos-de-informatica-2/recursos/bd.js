/* Dinámicas del libro Proyectos de Informática II. Se apoya en motor.js y, para ejecutar SQL, en sql.js (SQLite). */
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
      if (!listo) return { vista: (c.previo || '') + '<p class="nota">Elige una opción de cada grupo y aquí verás el resultado.</p>', ok: false, msg: 'Falta elegir.' };
      const r = c.ver(sel), mal = r.filas.find(f => f[2] === false);
      return { vista: (c.previo || '') + (r.html || '') + tabla(r.filas.map(f => f.slice(0, 3))), ok: !mal, msg: mal ? mal[3] || 'Revisa: ' + mal[0].toLowerCase() + '.' : '' };
    }
  })));
  /* Tabla de datos para las vistas. marca(i, fila) devuelve true en las filas que se resaltan */
  const rejilla = (cols, filas, marca = () => false) => `<div class="hoja-xl"><table style="min-width:0"><tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${filas.map((f, i) => `<tr${marca(i, f) ? ' style="background:var(--rosa)"' : ''}>${f.map(v => `<td>${v === null ? '<i style="color:var(--gris)">nulo</i>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;

  /* Escenas para la dinámica encontrar. En ficha y lineas, 'a:texto' marca la falla a */
  const zonaH = (v, et, clase = '') => { const m = /^([a-z]):(?! \S)(.*)$/s.exec(v); return `<${et} class="${clase}" data-h="${m ? m[1] : ''}">${esc(m ? m[2] : v)}</${et}>`; };
  const ficha = ([cab, ...filas]) => `<table><tr>${cab.map(c => /^[a-z]:(?! )/.test(c) ? zonaH(c, 'th') : `<th>${esc(c)}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => zonaH(v, 'td')).join('')}</tr>`).join('')}</table>`;
  const lineas = l => l.map(v => zonaH(v.replace(/^([a-z]:)?( {2,})/, (x, a = '', b) => a + '\u00a0'.repeat(b.length)), 'span', 'ln-c')).join('');

  /* Base de Rueda Libre, la misma del libro */
  const RUEDA = `
CREATE TABLE estacion (
  id_estacion INT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE,
  zona VARCHAR(20) NOT NULL,
  capacidad INT NOT NULL CHECK (capacidad > 0)
);
CREATE TABLE usuario (
  id_usuario INT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL,
  correo VARCHAR(120) UNIQUE,
  plan VARCHAR(12) NOT NULL CHECK (plan IN ('Anual', 'Mensual', 'Por viaje'))
);
CREATE TABLE bicicleta (
  id_bici INT PRIMARY KEY,
  modelo VARCHAR(20) NOT NULL,
  estado VARCHAR(12) NOT NULL CHECK (estado IN ('disponible', 'en viaje', 'taller')),
  id_estacion INT REFERENCES estacion(id_estacion)
);
CREATE TABLE viaje (
  id_viaje INT PRIMARY KEY,
  id_usuario INT NOT NULL REFERENCES usuario(id_usuario),
  id_bici INT NOT NULL REFERENCES bicicleta(id_bici),
  id_origen INT NOT NULL REFERENCES estacion(id_estacion),
  id_destino INT REFERENCES estacion(id_estacion),
  inicio TIMESTAMP NOT NULL,
  fin TIMESTAMP,
  costo DECIMAL(8,2) CHECK (costo >= 0),
  CHECK (fin IS NULL OR fin > inicio)
);
CREATE TABLE reporte (
  id_reporte INT PRIMARY KEY,
  id_bici INT NOT NULL REFERENCES bicicleta(id_bici),
  fecha DATE NOT NULL,
  falla VARCHAR(40) NOT NULL,
  resuelto BOOLEAN NOT NULL DEFAULT FALSE
);
INSERT INTO estacion VALUES (1,'Parque Norte','Norte',20),(2,'Universidad','Norte',30),(3,'Mercado Viejo','Centro',15),(4,'Plaza Central','Centro',40),(5,'Estadio','Sur',25);
INSERT INTO usuario VALUES (1,'Dana Ríos','dana@rueda.example','Anual'),(2,'Omar Peña','omar@rueda.example','Mensual'),(3,'Lucía Vera','lucia@rueda.example','Anual'),(4,'Teo Mena',NULL,'Por viaje'),(5,'Nora Paz','nora@rueda.example','Mensual');
INSERT INTO bicicleta VALUES (201,'Urbana','disponible',4),(202,'Urbana','disponible',3),(203,'Eléctrica','disponible',5),(204,'Urbana','en viaje',NULL),(205,'Eléctrica','taller',NULL),(206,'Eléctrica','disponible',2);
INSERT INTO viaje VALUES
 (5001,1,201,1,3,'2026-10-05 07:10','2026-10-05 07:32',12.00),
 (5002,2,203,2,4,'2026-10-05 08:05','2026-10-05 08:50',35.00),
 (5003,1,202,3,1,'2026-10-05 18:20','2026-10-05 18:45',12.00),
 (5004,4,206,4,2,'2026-10-06 09:00','2026-10-06 09:18',28.00),
 (5005,3,201,3,4,'2026-10-06 13:15','2026-10-06 13:50',18.00),
 (5006,5,203,4,5,'2026-10-07 07:40','2026-10-07 08:40',42.00),
 (5007,2,202,1,3,'2026-10-07 19:05','2026-10-07 19:20',12.00),
 (5008,3,204,5,NULL,'2026-10-08 08:00',NULL,NULL);
INSERT INTO reporte VALUES (1,203,'2026-10-02','Llanta',TRUE),(2,205,'2026-10-04','Frenos',FALSE),(3,201,'2026-09-28','Cadena',TRUE),(4,205,'2026-10-09','Batería',FALSE);`;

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
    const abrir = (S, base) => { const db = new S.Database(); for (const [n, f] of Object.entries(MYSQL)) db.create_function(n, f); db.run('PRAGMA foreign_keys = ON;' + (base ?? RUEDA)); return db; };
    const correr = (db, t) => { const antes = db.exec('SELECT total_changes()')[0].values[0][0]; const r = db.exec(t.replace(/START\s+TRANSACTION/gi, 'BEGIN').replace(/\s+FOR\s+UPDATE(\s+SKIP\s+LOCKED)?\b/gi, '')); return { r: r.at(-1), n: db.exec('SELECT total_changes()')[0].values[0][0] - antes }; };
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

  /* Dinámica carrera: dos cajas ejecutan sus pasos y el estudiante decide a quién le toca.
     retos: {t, guia, nivel:'RC|RR|SER', base:{clave:valor}, A:[pasos], B:[pasos], nom?:{A,B}, meta(estado)->true o mensaje, sol:'ABAB', pista, e}
     paso: {op:'lee', x, v, fu?, t?} | {op:'esc', x, f(vars, actual), t} | {op:'commit'} | {op:'rollback'} */
  const NIV = { RC: 'READ COMMITTED', RR: 'REPEATABLE READ', SER: 'SERIALIZABLE' };
  const maquina = C => {
    const S = { data: { ...C.base }, lock: {}, muerto: false, log: [], orden: 0, tx: {} };
    for (const q of 'AB') S.tx[q] = { i: 0, vars: {}, buf: {}, snap: null, fin: '', espera: null, lecturas: [] };
    const nom = q => C.nom?.[q] || (q === 'A' ? 'Sesión 1' : 'Sesión 2'), otro = q => q === 'A' ? 'B' : 'A';
    const di = (q, m, clase = '') => S.log.push([q ? nom(q) : 'Servidor', m, clase]);
    const pedir = (q, x) => { const l = S.lock[x] ||= { X: null }; if (l.X === otro(q)) return false; l.X = q; return true; };
    const soltar = q => { for (const l of Object.values(S.lock)) if (l.X === q) l.X = null; };
    const cerrar = (q, fin) => { const T = S.tx[q]; if (fin === 'confirmada') { Object.assign(S.data, T.buf); T.cambio = Object.keys(T.buf); } T.buf = {}; T.fin = fin; T.espera = null; T.puesto = ++S.orden; soltar(q); const o = otro(q); if (S.tx[o].espera) { S.tx[o].espera = null; di(null, `Se liberó el bloqueo: ${nom(o)} continúa.`); paso(o); } };
    const serial = (q, m) => { S.serial = true; di(null, `${m} ${nom(q)} es revertida (error 40001) y debe reintentar.`, 'mal'); cerrar(q, 'revertida'); };
    /* Conflicto de lectura y escritura cruzadas con una transacción simultánea ya confirmada */
    const cruce = q => { const T = S.tx[q], O = S.tx[otro(q)]; return C.nivel === 'SER' && O.fin === 'confirmada' && T.ini < O.puesto && O.cambio.some(x => T.leidos.has(x)) && Object.keys(T.buf).some(x => O.leidos.has(x)); };
    const paso = q => {
      const T = S.tx[q], O = S.tx[otro(q)], P = C[q][T.i]; if (T.fin || T.espera || !P) return;
      T.ini ??= ++S.orden; T.leidos ||= new Set(); O.leidos ||= new Set();
      if (P.op === 'commit') { if (cruce(q)) return serial(q, 'Lecturas y escrituras cruzadas.'); T.i++; di(q, 'COMMIT'); return cerrar(q, 'confirmada'); }
      if (P.op === 'rollback') { T.i++; di(q, 'ROLLBACK: sus cambios desaparecen'); return cerrar(q, 'revertida'); }
      const foto = C.nivel !== 'RC'; if (foto && !T.snap) T.snap = { ...S.data };
      if (P.op === 'esc' && P.si && P.si.length < 2 && !P.si(T.vars)) { T.i++; di(q, 'No escribe: su comprobación se lo impide'); return; }
      if (P.op === 'esc' || P.fu) {
        if (!pedir(q, P.x)) {
          T.espera = P.x; T.espero = true; di(q, `espera el bloqueo de ${P.x}`, 'mal');
          if (O.espera) { S.muerto = true; di(null, `Interbloqueo. ${nom(q)} es revertida (error 40P01).`, 'mal'); cerrar(q, 'revertida'); }
          return;
        }
        if (foto && O.fin === 'confirmada' && T.ini < O.puesto && O.cambio.includes(P.x)) return serial(q, 'Otra transacción ya cambió esa fila.');
      }
      T.i++;
      const actual = P.x in T.buf ? T.buf[P.x] : foto && !P.fu && P.op === 'lee' ? T.snap[P.x] : S.data[P.x];
      if (P.op === 'lee') { T.vars[P.v] = actual; T.lecturas.push(actual); T.leidos.add(P.x); di(q, `lee ${P.x} = ${actual}`); }
      else if (P.si && P.si.length > 1 && !P.si(T.vars, actual)) { T.cero = true; di(q, 'UPDATE: 0 filas. La condición ya no se cumple'); }
      else { const v = P.f(T.vars, actual); T.buf[P.x] = v; di(q, `escribe ${P.x} = ${v} (sin confirmar)`); if (cruce(q)) serial(q, 'Lecturas y escrituras cruzadas.'); }
    };
    return { S, paso, nom };
  };
  const textoPaso = P => P.t || (P.op === 'commit' ? 'COMMIT' : P.op === 'rollback' ? 'ROLLBACK' : P.op === 'lee' ? `Lee ${P.x}${P.fu ? ' FOR UPDATE' : ''}` : `Escribe ${P.x}`);
  const carrera = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let m = maquina(C), ayuda = false, listo = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><p class="etq">Nivel: ${NIV[C.nivel]}</p><div class="pista-c"></div><div class="fila" style="margin:14px 0"><button class="btn sec otra">Volver a empezar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="pie" aria-live="polite"></div>`;
      const $ = s => zona.querySelector(s);
      const pinta = () => {
        const { S, nom } = m, col = q => { const T = S.tx[q]; return `<div style="flex:1;min-width:0;border:2px solid ${T.espera ? 'var(--rojo)' : 'var(--linea)'};border-radius:12px;padding:10px"><p class="etq" style="margin:0 0 6px">${esc(nom(q))}</p>${C[q].map((P, k) => `<p class="mono" style="margin:3px 0;padding:5px 7px;border-radius:6px;font-size:13px;overflow-wrap:anywhere;${k < T.i ? 'color:var(--gris);background:var(--suave)' : k === T.i && !T.fin ? 'background:var(--rosa);font-weight:700' : ''}">${k < T.i ? '✓ ' : ''}${esc(textoPaso(P))}</p>`).join('')}<button class="btn" data-q="${q}" style="width:100%;margin-top:8px;padding-left:6px;padding-right:6px" ${T.fin || T.espera ? 'disabled' : ''}>${T.fin ? T.fin === 'confirmada' ? 'Confirmada' : 'Revertida' : T.espera ? 'En espera' : 'Avanza'}</button></div>`; };
        const claves = Object.keys(C.base), pend = x => ['A', 'B'].filter(q => x in S.tx[q].buf).map(q => S.tx[q].buf[x]);
        $('.pista-c').innerHTML = `<div style="display:flex;gap:10px;align-items:stretch">${col('A')}${col('B')}</div><div style="height:12px"></div>${rejilla(['Dato', 'Confirmado', 'Pendiente', 'Bloqueo'], claves.map(x => [x, S.data[x], pend(x).join(', ') || '-', S.lock[x]?.X ? nom(S.lock[x].X) : '-']))}<ol class="nota" style="margin:10px 0 0;padding-left:22px">${S.log.map(([q, t, c]) => `<li${c ? ' style="color:var(--rojo2);font-weight:700"' : ''}>${esc(q)}: ${esc(t)}</li>`).join('')}</ol>`;
        zona.querySelectorAll('[data-q]').forEach(b => b.onclick = () => mover(b.dataset.q));
      };
      const mover = q => { m.paso(q); pinta(); $(`[data-q="${q}"]:not(:disabled)`)?.focus({ preventScroll: true }); if (m.S.tx.A.fin && m.S.tx.B.fin) fin(); };
      const fin = () => {
        const r = C.meta({ d: m.S.data, A: m.S.tx.A, B: m.S.tx.B, muerto: m.S.muerto, serial: m.S.serial });
        if (r === true) {
          $('.pie').innerHTML = respuesta(true, 'Lo lograste', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else $('.pie').innerHTML = respuesta(false, 'Todavía no', r + ' Vuelve a empezar y prueba otro orden.');
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      const otra = () => { m = maquina(C); if (!listo) $('.pie').innerHTML = ''; pinta(); };
      $('.otra').onclick = otra;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; otra(); for (const q of C.sol) m.paso(q); pinta(); fin(); };
      pinta(); subir(zona);
    };
    uno();
  }, { tipo: 'carrera', datos: retos, max: retos.length * valor });

  /* Mini intérprete de Redis: solo los comandos que usa el libro. No se conecta a ningún servidor. */
  const redis = (texto, db = {}) => {
    const sal = [], ttl = db.__ttl ||= {}; const E = m => { throw Error(m); };
    const lineasR = texto.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    const T = (k, t) => { if (k in db && db[k].t !== t) E(`WRONGTYPE: la clave ${k} guarda otro tipo de dato.`); return db[k]; };
    const entero = v => /^-?\d+$/.test(v) ? +v : E(`${v} no es un número entero.`);
    for (const l of lineasR) {
      const a = [...l.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map(m => m[1] ?? m[2] ?? m[3]), c = a.shift().toUpperCase(), n = a.length, pide = (min, forma, max = Infinity) => { if (n < min || n > max) E(`Forma correcta: ${forma}`); }; let r;
      const suma = (k, d) => { const x = T(k, 's'); const v = entero(x ? x.v : '0') + d; db[k] = { t: 's', v: String(v) }; return `(integer) ${v}`; };
      if (c === 'SET') { pide(2, 'SET clave valor [EX segundos]', 5); let nx = false, ex = null; for (let j = 2; j < n; j++) { const o = a[j].toUpperCase(); if (o === 'EX') ex = entero(a[++j] ?? ''); else if (o === 'NX') nx = true; else E(`No reconozco la opción ${a[j]}. Si el valor lleva espacios, escríbelo entre comillas.`); } if (nx && a[0] in db) r = '(nil)'; else { db[a[0]] = { t: 's', v: a[1] }; delete ttl[a[0]]; if (ex !== null) ttl[a[0]] = ex; r = 'OK'; } }
      else if (c === 'GET') { pide(1, 'GET clave', 1); r = T(a[0], 's') ? `"${db[a[0]].v}"` : '(nil)'; }
      else if (c === 'INCR') { pide(1, 'INCR clave', 1); r = suma(a[0], 1); } else if (c === 'DECR') { pide(1, 'DECR clave', 1); r = suma(a[0], -1); }
      else if (c === 'INCRBY') { pide(2, 'INCRBY clave cantidad', 2); r = suma(a[0], entero(a[1])); } else if (c === 'DECRBY') { pide(2, 'DECRBY clave cantidad', 2); r = suma(a[0], -entero(a[1])); }
      else if (c === 'DEL') { pide(1, 'DEL clave'); let q = 0; for (const k of a) if (k in db && k !== '__ttl') { delete db[k]; delete ttl[k]; q++; } r = `(integer) ${q}`; }
      else if (c === 'EXISTS') { pide(1, 'EXISTS clave', 1); r = `(integer) ${a[0] in db ? 1 : 0}`; }
      else if (c === 'EXPIRE') { pide(2, 'EXPIRE clave segundos', 2); if (a[0] in db) { ttl[a[0]] = entero(a[1]); r = '(integer) 1'; } else r = '(integer) 0'; }
      else if (c === 'TTL') { pide(1, 'TTL clave', 1); r = `(integer) ${!(a[0] in db) ? -2 : ttl[a[0]] ?? -1}`; }
      else if (c === 'HSET') { pide(3, 'HSET clave campo valor [campo valor ...]'); if (n % 2 === 0) E('En HSET cada campo lleva su valor.'); const h = (T(a[0], 'h') || (db[a[0]] = { t: 'h', v: {} })).v; let q = 0; for (let j = 1; j < n; j += 2) { if (!(a[j] in h)) q++; h[a[j]] = a[j + 1]; } r = `(integer) ${q}`; }
      else if (c === 'HGET') { pide(2, 'HGET clave campo', 2); const v = T(a[0], 'h')?.v[a[1]]; r = v === undefined ? '(nil)' : `"${v}"`; }
      else if (c === 'HGETALL') { pide(1, 'HGETALL clave', 1); const h = T(a[0], 'h')?.v; r = h ? Object.entries(h).map(([k, v]) => `${k}: "${v}"`).join('\n') : '(empty array)'; }
      else if (c === 'HINCRBY') { pide(3, 'HINCRBY clave campo cantidad', 3); const h = (T(a[0], 'h') || (db[a[0]] = { t: 'h', v: {} })).v; h[a[1]] = String(entero(h[a[1]] ?? '0') + entero(a[2])); r = `(integer) ${h[a[1]]}`; }
      else if (c === 'HDEL') { pide(2, 'HDEL clave campo', 2); const h = T(a[0], 'h')?.v; r = `(integer) ${h && a[1] in h ? (delete h[a[1]], 1) : 0}`; }
      else if (c === 'SADD') { pide(2, 'SADD clave valor'); const s = (T(a[0], 'c') || (db[a[0]] = { t: 'c', v: {} })).v; let q = 0; for (const x of a.slice(1)) if (!(x in s)) { s[x] = 1; q++; } r = `(integer) ${q}`; }
      else if (c === 'SMEMBERS') { pide(1, 'SMEMBERS clave', 1); r = Object.keys(T(a[0], 'c')?.v || {}).join('\n') || '(empty array)'; }
      else if (c === 'ZADD') { pide(3, 'ZADD clave puntos miembro', 3); const z = (T(a[0], 'z') || (db[a[0]] = { t: 'z', v: {} })).v; r = `(integer) ${a[2] in z ? 0 : 1}`; z[a[2]] = entero(a[1]); }
      else if (c === 'ZINCRBY') { pide(3, 'ZINCRBY clave puntos miembro', 3); const z = (T(a[0], 'z') || (db[a[0]] = { t: 'z', v: {} })).v; z[a[2]] = (z[a[2]] || 0) + entero(a[1]); r = `"${z[a[2]]}"`; }
      else if (c === 'ZREVRANGE') { pide(3, 'ZREVRANGE clave inicio fin [WITHSCORES]', 4); const z = Object.entries(T(a[0], 'z')?.v || {}).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? 1 : -1)); const f = entero(a[2]); r = z.slice(entero(a[1]), f < 0 ? z.length + f + 1 : f + 1).map(([k, v]) => a[3] ? `${k}: ${v}` : k).join('\n') || '(empty array)'; }
      else E(`Esta consola de práctica no conoce ${c}. Revisa cómo se escribe.`);
      sal.push([l, r]);
    }
    return { sal, db };
  };
  /* Mini MongoDB: db.coleccion.find(filtro, campos).sort().limit() y updateOne, sobre documentos en memoria. Lee JSON relajado, sin ejecutar código. */
  const leerJSON = t => { let s = '', k = 0; while (k < t.length) { const c = t[k]; if (c === '"' || c === "'") { let j = k + 1; while (j < t.length && t[j] !== c) j++; if (j >= t.length) throw Error('Hay unas comillas sin cerrar.'); s += JSON.stringify(t.slice(k + 1, j)); k = j + 1; } else if (/[A-Za-z_$]/.test(c)) { const w = /^[\w$]+/.exec(t.slice(k))[0]; s += /^(true|false|null)$/.test(w) ? w : JSON.stringify(w); if (!/^(true|false|null)$/.test(w) && !/^\s*:/.test(t.slice(k + w.length))) throw Error(`${w} es un texto y necesita comillas.`); k += w.length; } else { s += c; k++; } } try { return JSON.parse('[' + s.replace(/,(\s*[}\]])/g, '$1') + ']'); } catch { throw Error('El filtro está mal escrito. Revisa llaves, comas y dos puntos.'); } };
  const via = (d, r) => { let v = d; for (const p of r.split('.')) { if (Array.isArray(v) && !/^\d+$/.test(p)) v = v.map(x => x?.[p]).flat(); else v = v?.[p]; } return v; };
  const cumple = (d, f) => Object.entries(f).every(([k, c]) => {
    if (k === '$or') return c.some(x => cumple(d, x)); if (k === '$and') return c.every(x => cumple(d, x)); if (k[0] === '$') throw Error(`No conozco el operador ${k} en esa posición.`);
    const v = via(d, k), l = Array.isArray(v) ? v : [v];
    if (c === null || typeof c !== 'object') return l.some(x => x === c);
    return Object.entries(c).every(([o, y]) => o === '$gt' ? l.some(x => x > y) : o === '$gte' ? l.some(x => x >= y) : o === '$lt' ? l.some(x => x < y) : o === '$lte' ? l.some(x => x <= y) : o === '$ne' ? !l.includes(y) : o === '$in' ? l.some(x => y.includes(x)) : o === '$exists' ? (v !== undefined) === y : (() => { throw Error(o[0] === '$' ? `Esta consola de práctica no conoce ${o}.` : 'Para un campo interno usa la ruta entre comillas, por ejemplo "resenas.promedio".'); })());
  });
  const exprM = (e, d) => { if (typeof e === 'string' && e[0] === '$') return via(d, e.slice(1)); return e; };
  const ordenaM = (docs, v) => [...docs].sort((a, b) => { for (const [k, o] of Object.entries(v)) { const x = via(a, k), y = via(b, k); if (x !== y) return (x > y ? 1 : -1) * o; } return 0; });
  const camposM = (docs, x) => { const si = Object.entries(x).filter(([k, v]) => v && k !== '_id').map(([k]) => k), quita = Object.keys(x).filter(k => !x[k]); return docs.map(d => { const r = {}; for (const k of Object.keys(d)) if (si.length ? si.includes(k) || k === '_id' && !quita.includes('_id') : !quita.includes(k)) r[k] = d[k]; for (const [k, v] of Object.entries(x)) if (typeof v === 'string') r[k] = exprM(v, d); return r; }); };
  const etapas = {
    $match: (d, f) => d.filter(x => cumple(x, f)), $sort: ordenaM, $limit: (d, n) => d.slice(0, n), $project: camposM, $count: (d, n) => [{ [n]: d.length }],
    $unwind: (d, c) => { const k = (c.path || c).slice(1); return d.flatMap(x => { const v = via(x, k); return Array.isArray(v) ? v.map(y => ({ ...x, [k]: y })) : v === undefined ? [] : [x]; }); },
    $lookup: (d, c, datos) => { if (!datos[c.from]) throw Error(`No existe la colección ${c.from}.`); return d.map(x => ({ ...x, [c.as]: datos[c.from].filter(y => via(y, c.foreignField) === via(x, c.localField)) })); },
    $group: (d, g) => {
      if (!('_id' in g)) throw Error('$group necesita _id: es el campo por el que agrupas.'); const m = new Map();
      for (const x of d) { const k = exprM(g._id, x) ?? null, j = JSON.stringify(k); (m.get(j) || m.set(j, { k, l: [] }).get(j)).l.push(x); }
      return [...m.values()].map(({ k, l }) => { const r = { _id: k }; for (const [c, e] of Object.entries(g)) if (c !== '_id') { const [o, a] = Object.entries(e)[0], v = l.map(x => exprM(a, x)).filter(z => typeof z === 'number'), t = v.reduce((p, q) => p + q, 0); r[c] = o === '$sum' ? t : o === '$avg' ? v.length ? t / v.length : null : o === '$max' ? Math.max(...v) : o === '$min' ? Math.min(...v) : (() => { throw Error(`Esta consola no conoce ${o} dentro de $group.`); })(); } return r; });
    }
  };
  const mongo = (texto, datos) => {
    const t = texto.trim().replace(/;$/, ''), m = /^db\.(\w+)\.(\w+)\(/.exec(t); if (!m) throw Error('Escribe la forma db.coleccion.find({ filtro }).');
    if (!['find', 'aggregate', 'countDocuments', 'insertOne', 'updateOne', 'updateMany', 'deleteOne', 'deleteMany'].includes(m[2])) throw Error(`Esta consola de práctica no conoce ${m[2]}.`);
    const col = m[2] === 'insertOne' ? datos[m[1]] ||= [] : datos[m[1]]; if (!col) throw Error(`No existe la colección ${m[1]}.`);
    const trozo = p => { let n = 0, q = null; for (let j = p; j < t.length; j++) { const c = t[j]; if (q) { if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '(') n++; else if (c === ')' && --n === 0) return [t.slice(p + 1, j), j + 1]; } throw Error('Falta cerrar un paréntesis.'); };
    let [arg, p] = trozo(m[0].length - 1); const [f = {}, x] = leerJSON(arg);
    if (m[2] === 'countDocuments') return { docs: [{ total: col.filter(d => cumple(d, f)).length }], datos };
    if (m[2] === 'insertOne') { if (f._id === undefined) throw Error('En esta consola escribe también un _id.'); if (col.some(d => d._id === f._id)) throw Error('E11000: ya existe un documento con ese _id.'); col.push(f); return { docs: [{ insertedId: f._id }], datos }; }
    if (m[2].startsWith('delete')) { let n = 0; datos[m[1]] = col.filter(d => !(cumple(d, f) && (m[2] === 'deleteMany' || !n) && ++n)); return { docs: [{ deletedCount: n }], datos }; }
    if (m[2] === 'aggregate') { if (!Array.isArray(f)) throw Error('aggregate recibe una lista de etapas entre corchetes.'); let d = col; for (const e of f) { const [k, v] = Object.entries(e)[0]; if (!etapas[k]) throw Error(`Esta consola no conoce la etapa ${k}.`); d = etapas[k](d, v, datos); } return { docs: d, datos }; }
    if (m[2].startsWith('update')) { if (!x) throw Error(m[2] + ' necesita dos partes: el filtro y el cambio.'); const l = col.filter(d => cumple(d, f)).slice(0, m[2] === 'updateOne' ? 1 : Infinity); for (const [o, c] of Object.entries(x)) { if (!['$set', '$inc', '$push', '$unset'].includes(o)) throw Error('El cambio debe usar un operador como $set, $inc o $push.'); for (const d of l) for (const [k, v] of Object.entries(c)) { const r = k.split('.'), u = r.pop(); let b = d; for (const q of r) b = b[q] ??= {}; if (o === '$set') b[u] = v; else if (o === '$inc') b[u] = (b[u] || 0) + v; else if (o === '$unset') delete b[u]; else (b[u] ??= []).push(v); } } return { docs: [{ matchedCount: l.length, modifiedCount: l.length }], datos }; }
    let docs = col.filter(d => cumple(d, f));
    while (p < t.length) { const s = /^\s*\.(sort|limit)\(/.exec(t.slice(p)); if (!s) throw Error('Después de find solo se usan sort y limit.'); const [a, q] = trozo(p + s[0].length - 1), [v] = leerJSON(a); p = q; docs = s[1] === 'limit' ? docs.slice(0, v) : ordenaM(docs, v); }
    if (x) docs = camposM(docs, x);
    return { docs, datos };
  };
  /* retos: {motor:'redis'|'mongo', t, guia, previo, sol, pista, e, ini?, salida?, orden?, usa?} . previo: comandos de Redis o {coleccion:[documentos]} */
  const consola = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const firma = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x);
    const corre = (C, t) => C.motor === 'redis' ? redis(t, redis(C.previo || '').db) : mongo(t, JSON.parse(JSON.stringify(C.previo)));
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false; api.parcial(i / retos.length);
      const antes = C.motor === 'redis' ? C.previo ? `<p class="etq">Ya se ejecutó</p><pre class="mono" style="background:var(--suave);padding:10px;border-radius:8px;white-space:pre-wrap;font-size:14px;margin:0 0 14px">${esc(C.previo)}</pre>` : '' : Object.entries(C.previo).map(([n, d]) => `<details open style="margin-bottom:14px"><summary style="cursor:pointer;font-weight:700;padding:6px 0">Colección ${esc(n)}</summary><pre class="mono" style="background:var(--suave);padding:10px;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;margin:0">${d.map(x => esc(JSON.stringify(x))).join('\n')}</pre></details>`).join('');
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${antes}<div class="editor"><label class="campo">${C.motor === 'redis' ? 'Comandos de Redis, uno por renglón' : 'Instrucción de MongoDB'}<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.max(4, C.sol.split('\n').length + 2)}"></textarea></label></div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="salida" aria-live="polite"></div><div class="pie"></div>`;
      subir(zona); const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = C.ini || '';
      const probar = () => {
        let ok = false, msg = '', html = '';
        try {
          if (!ta.value.trim()) throw Error('Escribe un comando antes de ejecutar.');
          const a = corre(C, ta.value), b = corre(C, C.sol);
          if (C.motor === 'redis') { html = a.sal.map(([c, r]) => `<p class="mono" style="margin:0 0 8px;white-space:pre-wrap;font-size:14px"><b>&gt; ${esc(c)}</b>\n${esc(r)}</p>`).join(''); const iguales = firma(a.db) === firma(b.db); ok = iguales && (!C.salida || a.sal.at(-1)[1] === b.sal.at(-1)[1]); msg = iguales ? 'Los datos quedaron bien. Falta mostrar el resultado que se pide.' : 'Lo que quedó guardado no es lo que se pide. Revisa claves, valores y vencimiento.'; }
          else { html = a.docs.map(d => `<p class="mono" style="margin:0 0 6px;overflow-wrap:anywhere;font-size:13px">${esc(JSON.stringify(d))}</p>`).join('') + `<p class="nota">${a.docs.length} ${a.docs.length === 1 ? 'documento' : 'documentos'}</p>`; const o = r => C.orden ? firma(r.docs) : firma(r.docs.map(firma).sort()); ok = o(a) === o(b) && firma(a.datos) === firma(b.datos); msg = a.docs.length !== b.docs.length ? `Se esperan ${b.docs.length} documentos y obtuviste ${a.docs.length}.` : 'La cantidad coincide, pero no los documentos, los campos o el orden.'; }
          const f = (C.usa || []).find(([r]) => !r.test(ta.value)); if (ok && f) { ok = false; msg = f[1]; }
        } catch (e) { msg = e.message; }
        $('.salida').innerHTML = html;
        if (ok) { $('.pie').innerHTML = respuesta(true, 'Correcto', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`; if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); } const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true }); }
        else if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', msg);
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar; $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = C.sol; probar(); };
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
    };
    uno();
  }, { tipo: 'consola', datos: retos, max: retos.length * valor });

  /* cuentas: [título, vista html, pregunta, respuesta, pista, explicación, tolerancia?] */
  const calcular = lista => M.calcular(lista.map(([t, vista, pide, r, pista, e, tol = 0.01]) => ({ t, vista, pide, r, pista, e, tol })));
  const svg = (w, h, c) => `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-bottom:12px" font-family="inherit" role="img" aria-label="Diagrama">${c}</svg>`;
  const consulta = t => `<code class="consulta">${esc(t)}</code>`;

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.BD = { RUEDA, calcular, svg, consulta, actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, carrera, consola, rejilla, tabla, barra: M.barra, esc };
})();
