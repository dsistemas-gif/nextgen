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

  /* Dinámica: encender y apagar bits. retos: {t, nota, sol:'0101', pesos?:[...], grupos?:[[nombre, cantidad]], lee(bits) -> texto, pista, e} */
  const bits = (retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i], n = C.sol.length; let b = Array(n).fill(0), tropiezo = 0, listo = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.nota || 'Toca cada interruptor para cambiarlo entre 0 y 1.')}</p><div class="tablero"></div><div class="fila" style="margin-bottom:16px"><button class="btn probar">Comprobar</button><button class="btn sec pista">Pista</button><button class="btn sec sol" hidden>Ver solución</button></div><div class="pie" role="status"></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s);
      let k = 0; const G = C.grupos || Array.from({ length: Math.ceil(n / 8) }, () => ['', 8]);
      $('.tablero').innerHTML = G.map(([nombre, m]) => `<div style="margin-bottom:14px">${nombre ? `<p class="etq" style="margin:0 0 4px;font-weight:700">${esc(nombre)}</p>` : ''}<div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;max-width:560px">${Array.from({ length: m }, () => { const j = k++; return `<div style="text-align:center"><small style="color:var(--gris);font-size:13px">${C.pesos ? esc(C.pesos[j]) : '&nbsp;'}</small><button class="op bit" data-j="${j}" aria-pressed="false" aria-label="Bit ${j + 1}" style="width:100%;padding:12px 0;text-align:center;font-size:22px;font-weight:700">0</button></div>`; }).join('')}</div></div>`).join('');
      const pintar = () => zona.querySelectorAll('.bit').forEach(x => { const v = b[x.dataset.j]; x.textContent = v; x.classList.toggle('sel', !!v); x.setAttribute('aria-pressed', !!v); });
      zona.querySelectorAll('.bit').forEach(x => x.onclick = () => { if (listo) return; b[x.dataset.j] ^= 1; $('.pie').innerHTML = ''; pintar(); });
      const acabar = p => { listo = true; if (p) api.sumar(p); $('.pie').innerHTML = respuesta(true, p ? 'Correcto' : 'Solución', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`; $('.probar').disabled = $('.pista').disabled = true; $('.sol').hidden = true; const s = $('.pie .btn'); s.onclick = () => { i++; uno(); }; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' }); };
      $('.probar').onclick = () => { const t = b.join(''); if (t === C.sol) return acabar(tropiezo ? Math.ceil(valor / 2) : valor); tropiezo++; if (tropiezo > 1) $('.sol').hidden = false; $('.pie').innerHTML = respuesta(false, 'Todavía no', C.lee(t)); };
      $('.pista').onclick = () => { tropiezo ||= 1; $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { b = [...C.sol].map(Number); pintar(); acabar(0); };
    };
    uno();
  }, { tipo: 'bits', datos: retos, max: retos.length * valor });

  /* Dinámica: anticipar cada paso de un proceso. casos: {t, nota, ini, pasos:[{q, ops:[...], k, e, vista}]}
     ini es la vista inicial y vista la que queda después de responder. k es la posición de la opción correcta. */
  const predecir = (casos, { valor = 5 } = {}) => Object.assign((zona, api) => {
    let c = 0, j = 0; const total = casos.reduce((a, x) => a + x.pasos.length, 0); let hechos = 0;
    const uno = () => {
      if (c >= casos.length) return api.terminar();
      const C = casos[c], S = C.pasos[j]; api.parcial(hechos / total);
      zona.innerHTML = `<div class="reto"><small>Caso ${c + 1} de ${casos.length}, paso ${j + 1} de ${C.pasos.length}</small><strong>${esc(S.q)}</strong></div><p class="guia">${esc(C.t + '. ' + (C.nota || ''))}</p><div class="vista-p">${j ? C.pasos[j - 1].vista || C.ini || '' : C.ini || ''}</div><div class="ops">${S.ops.map((o, k) => `<button class="op" data-k="${k}"><b>${esc(o)}</b></button>`).join('')}</div><div class="pie"></div>`;
      subir(zona);
      zona.querySelectorAll('.op').forEach(b => b.onclick = () => {
        const ok = b.dataset.k == S.k; if (ok) api.sumar(valor);
        zona.querySelectorAll('.op').forEach(x => { x.disabled = true; if (x.dataset.k == S.k) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
        if (S.vista) zona.querySelector('.vista-p').innerHTML = S.vista;
        const fin = j + 1 >= C.pasos.length;
        zona.querySelector('.pie').innerHTML = respuesta(ok, ok ? 'Correcto' : 'Era: ' + S.ops[S.k], S.e) + `<button class="btn">${!fin ? 'Siguiente paso' : c + 1 < casos.length ? 'Siguiente caso' : 'Terminar nivel'}</button>`;
        const s = zona.querySelector('.pie .btn'); s.onclick = () => { hechos++; if (fin) { c++; j = 0; } else j++; uno(); }; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
      });
    };
    uno();
  }, { tipo: 'predecir', datos: casos, max: casos.reduce((a, x) => a + x.pasos.length, 0) * valor });

  /* MINI, la computadora didáctica del libro. ensamblar(texto) -> {codigo, lineas} o lanza un mensaje; paso(m) ejecuta una instrucción */
  const OPS = ['ALTO', 'CARGA', 'GUARDA', 'SUMA', 'RESTA', 'Y', 'O', 'SALTA', 'SALTACERO'];
  const hex = n => n.toString(16).toUpperCase().padStart(2, '0');
  const ensamblar = texto => {
    const etq = {}, L = [];
    texto.split('\n').forEach((l, n) => {
      let s = l.replace(/;.*/, '').trim(), m;
      while ((m = /^([a-záéíóúñ_]\w*)\s*:\s*/i.exec(s))) { const e = m[1].toLowerCase(); if (e in etq) throw Error(`Línea ${n + 1}: la etiqueta ${e} está repetida.`); etq[e] = L.length * 2; s = s.slice(m[0].length); }
      if (s) L.push({ n: n + 1, s });
    });
    if (!L.length) throw Error('Escribe al menos una instrucción.');
    if (L.length > 20) throw Error('El programa ocupa más de 40 bytes e invade la zona de datos.');
    const num = (t, n) => { const v = +t; if (!/^-?\d+$/.test(t) || v < -128 || v > 255) throw Error(`Línea ${n}: ${t} no cabe en 8 bits.`); return v & 255; };
    const codigo = L.flatMap(({ n, s }) => {
      const [, o, r = ''] = /^(\S+)\s*(.*)$/.exec(s), op = OPS.indexOf(o.toUpperCase()), a = r.split(',').map(x => x.trim()).filter(Boolean);
      if (op < 0) throw Error(`Línea ${n}: MINI no conoce la instrucción ${o}.`);
      if (op === 0) { if (a.length) throw Error(`Línea ${n}: ALTO no lleva operandos.`); return [0, 0]; }
      if (op >= 7) { const d = (a[0] || '').toLowerCase(); if (a.length !== 1) throw Error(`Línea ${n}: ${OPS[op]} necesita una etiqueta o dirección.`); if (!(d in etq) && !/^\d+$/.test(d)) throw Error(`Línea ${n}: no existe la etiqueta ${a[0]}.`); return [op << 4, d in etq ? etq[d] : num(d, n)]; }
      if (a.length !== 2) throw Error(`Línea ${n}: faltan operandos o la coma. Ejemplo: ${OPS[op]} R0, [40].`);
      const R = /^R([0-3])$/i.exec(a[0]); if (!R) throw Error(`Línea ${n}: el primer operando debe ser R0, R1, R2 o R3.`);
      let m, modo, v;
      if ((m = /^#(-?\d+)$/.exec(a[1]))) { modo = 0; v = num(m[1], n); } else if ((m = /^\[\s*(\d+)\s*\]$/.exec(a[1]))) { modo = 1; v = num(m[1], n); } else if ((m = /^R([0-3])$/i.exec(a[1]))) { modo = 2; v = +m[1]; } else if ((m = /^\[\s*R([0-3])\s*\]$/i.exec(a[1]))) { modo = 3; v = +m[1]; }
      else throw Error(`Línea ${n}: no se entiende ${a[1]}. Usa #5, [40], R1 o [R1].`);
      if (op === 2 && !(modo & 1)) throw Error(`Línea ${n}: GUARDA necesita una dirección, como [40] o [R1].`);
      return [op << 4 | +R[1] << 2 | modo, v];
    });
    return { codigo, lineas: L };
  };
  const maquina = (codigo, mem = {}) => { const M8 = new Uint8Array(256); M8.set(codigo); for (const d in mem) M8[d] = mem[d]; return { M: M8, R: [0, 0, 0, 0], PC: 0, IR: null, Z: 0, N: 0, fin: false, pasos: 0 }; };
  const paso = m => {
    const a = m.M[m.PC], v = m.M[m.PC + 1 & 255], op = a >> 4, r = a >> 2 & 3, modo = a & 3; m.IR = [a, v]; m.PC = m.PC + 2 & 255; m.pasos++; m.toca = null;
    if (op === 0 || op > 8) { m.fin = true; return m; }
    if (op === 7) { m.PC = v; return m; } if (op === 8) { if (m.Z) m.PC = v; return m; }
    const dir = modo === 1 ? v : modo === 3 ? m.R[v] : null;
    if (op === 2) { m.M[dir] = m.R[r]; m.toca = dir; return m; }
    const x = modo === 0 ? v : modo === 2 ? m.R[v] : m.M[dir];
    if (op === 1) m.R[r] = x; else { m.R[r] = [, , , m.R[r] + x, m.R[r] - x, m.R[r] & x, m.R[r] | x][op] & 255; m.Z = +(m.R[r] === 0); m.N = m.R[r] >> 7; }
    return m;
  };
  /* Dinámica: programar a MINI. retos: {t, guia, ini, sol, mem, espera:{R0:18, 42:12}, otros?:[{mem, espera}], usa?:[[regex, mensaje]], pista, e} */
  const programa = (retos, { valor = 20 } = {}) => Object.assign((zona, api) => {
    let i = 0; const LIM = 600;
    const falla = (codigo, P) => { const m = maquina(codigo, P.mem); while (!m.fin && m.pasos < LIM) paso(m); if (!m.fin) return [m, 'El programa no llega a ALTO. Revisa la salida del ciclo.']; for (const k in P.espera) { const v = k[0] === 'R' ? m.R[k[1]] : m.M[k]; if (v !== P.espera[k]) return [m, `${k[0] === 'R' ? k : 'La dirección ' + k} vale ${v} y debe valer ${P.espera[k]}.`]; } return [m, '']; };
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = 0, listo = false, m = null, prog = null; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Programa ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><details style="margin-bottom:16px"><summary style="cursor:pointer;font-weight:700;padding:8px 0">Ver las instrucciones de MINI</summary>${tabla([['CARGA R0, x', 'R0 = x'], ['GUARDA R0, [40]', 'memoria 40 = R0'], ['SUMA R0, x', 'R0 = R0 + x'], ['RESTA R0, x', 'R0 = R0 − x'], ['SALTA etiqueta', 'continúa ahí'], ['SALTACERO etiqueta', 'solo si Z = 1'], ['ALTO', 'termina']])}<p class="nota">x puede ser #5, [40], R1 o [R1]. SUMA y RESTA cambian Z. Una etiqueta se escribe al inicio del renglón con dos puntos.</p></details><div class="lab"><div class="editor"><label class="campo">Tu programa<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" rows="${Math.max(7, C.sol.split('\n').length + 1)}"></textarea></label><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec paso">Paso a paso</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div></div><div class="panel estado" aria-live="polite"></div></div><div class="pie"></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = C.ini || '';
      const ver = () => {
        const x = m || maquina([], C.mem), D = [...new Set([...Object.keys(C.mem || {}), ...Object.keys(C.espera).filter(k => k[0] !== 'R')])].map(Number).sort((a, b) => a - b), ant = prog && !x.fin ? x.PC / 2 : -1;
        $('.estado').innerHTML = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px">${x.R.map((v, k) => `<div style="border:1.5px solid var(--linea);border-radius:8px;padding:6px;text-align:center"><small>R${k}</small><b style="display:block;font-size:20px">${v}</b></div>`).join('')}</div>${tabla([['PC', x.PC], ['IR', x.IR ? x.IR.map(hex).join(' ') : 'vacío'], ['Banderas', `Z = ${x.Z}, N = ${x.N}`], ...D.map(d => ['Dirección ' + d, x.M[d]]), ['Instrucciones ejecutadas', x.pasos]])}${prog ? `<div style="font:14px/1.7 Consolas,Menlo,monospace;overflow-x:auto">${prog.lineas.map((l, k) => `<div style="padding:0 6px;border-radius:4px;white-space:pre;${k === ant ? 'background:var(--rojo);color:#fff' : ''}">${String(k * 2).padStart(2)}  ${prog.codigo.slice(k * 2, k * 2 + 2).map(hex).join(' ')}  ${esc(l.s)}</div>`).join('')}</div>` : '<p class="nota">Aquí verás los registros y la memoria mientras el programa avanza.</p>'}`;
      };
      const armar = () => { try { prog = ensamblar(ta.value); return true; } catch (e) { prog = m = null; ver(); if (!listo) $('.pie').innerHTML = respuesta(false, 'No se puede ensamblar', e.message); return false; } };
      ta.oninput = () => { if (m) { m = prog = null; ver(); } };
      const correr = () => {
        if (!armar()) return;
        let r = null; for (const P of [C, ...(C.otros || [])]) { const [x, msg] = falla(prog.codigo, P); r ??= x; if (msg) { m = P === C ? x : r; ver(); if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', (P === C ? '' : `Con otros datos (${Object.entries(P.mem || {}).map(([d, v]) => `dirección ${d}: ${v}`).join(', ')}) falla. `) + msg); return; } }
        m = r; ver();
        const f = (C.usa || []).find(([re]) => !re.test(ta.value)); if (f) { if (!listo) $('.pie').innerHTML = respuesta(false, 'Casi', f[1]); return; }
        $('.pie').innerHTML = respuesta(true, 'Programa correcto', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente programa' : 'Terminar nivel'}</button>`;
        if (!listo) { listo = true; api.sumar(ayuda === 2 ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
        const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = correr;
      $('.paso').onclick = () => { if (!m || m.fin) { if (!armar()) return; m = maquina(prog.codigo, C.mem); if (!listo) $('.pie').innerHTML = ''; } else paso(m); ver(); };
      $('.pista').onclick = () => { ayuda ||= 1; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 2; ta.value = C.sol; correr(); };
      ver();
    };
    uno();
  }, { tipo: 'programa', datos: retos, max: retos.length * valor });

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, sql, bits, predecir, programa, rejilla, barra: M.barra, esc };
})();
