/* Dinámicas del libro Sistemas Operativos. Se apoya en motor.js */
(() => {
  const { esc, respuesta, subir, tabla } = INSUCO;
  const $ = (s, r = document) => r.querySelector(s);
  const U = { 1: 'Unidad I. Introducción', 2: 'Unidad II. Procesos', 3: 'Unidad III. Memoria y almacenamiento', 4: 'Unidad IV. Entrada, salida y archivos', 5: 'Unidad V. Archivos y sistemas modernos' };
  const TEMAS = {
    '1.1': ['Detrás de la llamada', 'Introducción a los Sistemas Operativos'], '1.2': ['Viaje por cinco generaciones', 'Evolución de los Sistemas Operativos'], '1.3': ['Arquitecto del núcleo', 'Estructura de los Sistemas Operativos'], '1.4': ['Mesa de ayuda', 'Funciones de los Sistemas Operativos'], '1.5': ['Consultoría de sistemas', 'Tipos de Sistemas Operativos'], '1.6': ['Consola sin miedo', 'Entornos de los Sistemas Operativos'],
    '2.1': ['Vida de un proceso', 'Concepto de Proceso'], '2.2': ['Controlador de turnos', 'Planificación de Procesos'], '2.3': ['Duelo de planificadores', 'Algoritmos de Planificación de la CPU'], '2.4': ['Un solo micrófono', 'Sincronización de Procesos'], '2.5': ['Correo entre procesos', 'Comunicación entre Procesos'], '2.6': ['Rompe el ciclo', 'Interbloqueos'],
    '3.1': ['Inquilinos de la memoria', 'Administración de la Memoria Principal'], '3.2': ['La gran ilusión', 'Memoria Virtual'], '3.3': ['Traductor de direcciones', 'Paginación'], '3.4': ['Planos de memoria', 'Segmentación'], '3.5': ['¿Quién se va?', 'Técnicas de Sustitución de Páginas'], '3.6': ['Guardianes del disco', 'Almacenamiento secundario'],
    '4.1': ['Zoológico de dispositivos', 'Dispositivos de E/S'], '4.2': ['El conector correcto', 'Interfaces de E/S'], '4.3': ['Timbre, vigilante o mensajero', 'Técnicas de E/S'], '4.4': ['Taller de drivers', 'Administración de Dispositivos de E/S'], '4.5': ['Explorador de rutas', 'Sistemas de archivos'],
    '5.1': ['Elige tu formato', 'Sistemas de Archivos'], '5.2': ['Detective de bloques', 'Estructuras de los sistemas de archivos'], '5.3': ['Guardián del sistema', 'Seguridad en los Sistemas Operativos'], '5.4': ['Centro de datos en miniatura', 'Virtualización'], '5.5': ['Equipo sin jefe', 'Sistemas operativos distribuidos'], '5.6': ['Misión a tiempo', 'Sistemas operativos de tiempo real']
  };
  const actividad = (id, c) => INSUCO.iniciar({
    id, unidad: U[id[0]], titulo: TEMAS[id][0], tema: TEMAS[id][1], intro: c.intro, logro: c.logro,
    niveles: c.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })).concat({ nombre: 'Reto final', insignia: c.insignia, resumen: 'Seis preguntas del subtema.', guia: 'Lee con calma. Cada respuesta incluye su explicación.', montar: INSUCO.cuestionario(c.quiz.map(q => ({ q: q[0], o: q.slice(1, -1), e: q.at(-1) }))) })
  });

  /* Atajos para escribir contenido */
  const clasifica = (grupos, fichas, o) => INSUCO.clasificar(grupos.map(g => { const [n, d] = g.split('|'); return { n, d }; }), fichas.map(f => { const [t, g, e] = f.split('|'); return { t, g: +g, e }; }), o);
  const ordena = (...s) => INSUCO.ordenar(s.map(([t, inicio, fin, pista, ...p]) => ({ t, inicio, fin, pista, pasos: p.map(x => { const [n, e] = x.split('|'); return { n, e }; }) })));
  const calcula = (...r) => INSUCO.calcular(r.map(([t, filas, pide, res, pista, e, tol]) => ({ t, vista: typeof filas === 'string' ? filas : tabla(filas), pide, r: res, pista, e, tol })));
  const busca = (...s) => INSUCO.encontrar(s.map(([t, bien, html, fallas]) => ({ t, bien, html: html.replace(/\{\{(\w*)\|([\s\S]+?)\}\}/g, (_, h, x) => `<span data-h="${h}">${x}</span>`), fallas: Object.fromEntries(Object.entries(fallas).map(([k, [n, e]]) => [k, { n, e }])) })));
  /* Decisiones con una respuesta correcta por renglón. filas: [id, pregunta, opciones, correcta(s), ayuda] */
  const decide = (...casos) => INSUCO.simulador(casos.map(([t, nota, filas, e]) => ({
    t, nota, e, grupos: filas.map(([id, n, ops]) => ({ id, n, fila: 1, ops: ops.map(o => { const [k, d] = o.split('|'); return { k, n: k, d }; }) })), sol: Object.fromEntries(filas.map(f => [f[0], [f[3]].flat()[0]])),
    evaluar(s) { const m = filas.find(f => ![f[3]].flat().includes(s[f[0]])); return { ok: !m, msg: m ? `${m[1]}: ${m[4]}` : '', vista: '<h3 style="margin-bottom:8px">Tu propuesta</h3>' + tabla(filas.map(f => [esc(f[1]), s[f[0]] ? esc(s[f[0]]) : 'Sin elegir'])) }; }
  })));

  /* Dinámica guiada: cada paso pide una decisión y la vista avanza. pasos: [{vista, pide, ops:[texto], r, e, pista}] */
  const guiado = (casos, { valor = 5 } = {}) => {
    let actual;
    return Object.assign((zona, api) => {
      let c = 0;
      const total = casos.reduce((a, x) => a + x.pasos.length, 0); let hechos = 0;
      const caso = () => {
        if (c >= casos.length) return api.terminar();
        const C = casos[c]; let i = 0;
        const paso = aviso => {
          const p = C.pasos[i]; actual = p; let falla = false; api.parcial(hechos / total);
          zona.innerHTML = `<div class="reto"><small>Caso ${c + 1} de ${casos.length}. ${p ? `Decisión ${i + 1} de ${C.pasos.length}` : 'Terminado'}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<div class="lab"><div class="panel vista-so">${p ? p.vista : C.fin || C.pasos.at(-1).vista}</div><div>${aviso || ''}${p ? `<p class="etq">${esc(p.pide)}</p><div class="ops ${p.ops.some(o => String(o).length > 24) ? 'lista' : 'chicas'}">${p.ops.map(o => `<button class="op" data-k="${esc(o)}"><b>${esc(o)}</b></button>`).join('')}</div>` : `<button class="btn">${c + 1 < casos.length ? 'Siguiente caso' : 'Terminar nivel'}</button>`}</div></div>`;
          if (!i) subir(zona);
          if (!p) { const b = $('.btn', zona); b.onclick = () => { c++; caso(); }; b.focus({ preventScroll: true }); return; }
          zona.querySelectorAll('.op').forEach(b => b.onclick = () => {
            if (b.dataset.k === String(p.r)) { if (!falla) api.sumar(valor); i++; hechos++; paso(respuesta(true, 'Correcto: ' + p.r, p.e)); }
            else { falla = true; b.disabled = true; b.classList.add('no'); $('.resp', zona)?.remove(); $('.etq', zona).insertAdjacentHTML('beforebegin', respuesta(false, 'Todavía no', p.pista || C.pista)); }
          });
        };
        paso();
      };
      caso();
    }, { max: casos.reduce((a, x) => a + x.pasos.length, 0) * valor, prueba: z => { for (const C of casos) { for (const p of C.pasos) { if (!p.ops.map(String).includes(String(p.r)) || new Set(p.ops.map(String)).size < p.ops.length) throw Error('opciones de ' + C.t + ': ' + p.pide); const b = [...z.querySelectorAll('.op')].find(b => b.dataset.k === String(p.r)); b.click(); } $('.btn', z).click(); } } });
  };

  /* Piezas visuales */
  const rejilla = (cab, filas) => `<div class="desb"><table class="rej"><tr>${cab.map(x => `<th>${x}</th>`).join('')}</tr>${filas.map(f => `<tr${f.cl ? ` class="${f.cl}"` : ''}>${(f.c || f).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const COL = ['#e30613', '#2b2b2e', '#77797f', '#b5040f', '#4d4f54'];
  const gantt = (tr, nombres) => tr.length ? `<div class="gantt" aria-label="Línea de tiempo">${tr.map(([n, a, b]) => `<span style="flex:${b - a};background:${n === '–' ? '#d9dadd' : COL[nombres.indexOf(n) % 5]}"><b>${n}</b><i>${a}</i></span>`).join('')}<em>${tr.at(-1)[2]}</em></div>` : '<p class="nota">La CPU todavía no ejecuta nada.</p>';
  const celdas = (l, activa = -1, hechas = 0) => `<div class="celdas">${l.map((x, i) => `<span class="${i === activa ? 'ya' : i < hechas ? 'fue' : ''}">${x}</span>`).join('')}</div>`;

  /* Planificador: calcula la secuencia y convierte cada elección en una pregunta */
  function planificar(alg, procs, { q = 0, t, nota, hasta = 1e9 } = {}) {
    const nombres = procs.map(p => p.n), pasos = [], tr = [];
    let P;
    if (alg === 'EDF') { P = []; procs.forEach(p => { for (let a = 0, k = 1; a < hasta; a += p.T, k++) P.push({ n: p.n, ll: a, r: p.C, f: p.C, d: a + p.T }); }); } else P = procs.map(p => ({ n: p.n, ll: p.ll, r: p.r, f: p.r }));
    let ahora = 0, cola = [], ult = null; const entra = (a, b) => P.filter(p => p.ll > a && p.ll <= b).sort((x, y) => x.ll - y.ll).forEach(p => cola.push(p)); entra(-1, 0);
    const regla = { FCFS: p => p.ll, SJF: p => p.r, SRTF: p => p.f, EDF: p => p.d };
    const pista = { FCFS: 'Busca al que llegó primero.', SJF: 'Busca la ráfaga más corta entre los que ya llegaron.', SRTF: 'Compara el tiempo que le falta a cada uno, no su ráfaga original.', EDF: 'Compara los plazos. Gana el más próximo.' }[alg];
    while (P.some(p => p.f > 0) && ahora < hasta) {
      const listos = P.filter(p => p.ll <= ahora && p.f > 0);
      if (!listos.length) { const s = Math.min(hasta, ...P.filter(p => p.f > 0).map(p => p.ll)); tr.push(['–', ahora, s]); entra(ahora, s); ahora = s; continue; }
      let s;
      if (alg === 'RR') { cola = cola.filter(p => p.f > 0); s = cola.shift(); }
      else { const m = Math.min(...listos.map(regla[alg])), g = listos.filter(p => regla[alg](p) === m); if (g.length > 1) throw Error(`empate en ${alg} t=${ahora}`); s = g[0]; }
      const colaTxt = [s, ...cola].map(p => p.n).join(', ');
      if (listos.length > 1) pasos.push({
        vista: `<p class="total">t = ${ahora}</p>` + gantt(tr, nombres) + rejilla(alg === 'EDF' ? ['Tarea', 'Le falta', 'Plazo'] : ['Proceso', 'Llegó', 'Ráfaga', 'Le falta'], P.filter(p => alg === 'EDF' ? p.ll <= ahora && p.f > 0 : true).map(p => ({ cl: p.ll <= ahora && p.f > 0 ? 'viva' : 'fuera', c: alg === 'EDF' ? [p.n, p.f, p.d] : [p.n, p.ll, p.r, p.ll > ahora ? 'No ha llegado' : p.f || 'Terminó'] }))),
        pide: '¿Quién recibe la CPU ahora?', ops: listos.map(p => p.n).sort(), r: s.n, pista: pista || `La cola en este momento es: ${colaTxt}.`,
        e: { FCFS: `Llegó antes que los demás, en ${s.ll}.`, SJF: `Su ráfaga de ${s.r} es la menor.`, SRTF: `Le faltan ${s.f}, menos que a cualquier otro.`, EDF: `Su plazo, ${s.d}, es el más cercano.`, RR: `Estaba al frente de la cola. Usa hasta ${q}.` }[alg]
      });
      let fin = ahora + (alg === 'RR' ? Math.min(q, s.f) : s.f);
      if (alg === 'SRTF' || alg === 'EDF') { const sig = P.filter(p => p.ll > ahora && p.f > 0).map(p => p.ll); fin = Math.min(fin, ...sig); }
      fin = Math.min(fin, hasta); s.f -= fin - ahora;
      if (tr.length && tr.at(-1)[0] === s.n && ult === s) tr.at(-1)[2] = fin; else tr.push([s.n, ahora, fin]);
      ult = s; entra(ahora, fin); if (alg === 'RR' && s.f > 0) cola.push(s); s.fin = fin; ahora = fin;
      if (alg === 'EDF' && fin > s.d) throw Error('plazo perdido');
    }
    const esp = P.map(p => p.fin - p.ll - p.r), prom = esp.reduce((a, b) => a + b, 0) / P.length;
    pasos.forEach(p => { const x = p.vista; p.vista = x.replace(/<span style="flex/g, '<span style="flex'); });
    return { t, nota, pasos, esp, prom, tr, fin: '<h3>Resultado</h3>' + gantt(tr, nombres) + (alg === 'EDF' ? '<p>Todas las tareas cumplieron sus plazos.</p>' : rejilla(['Proceso', 'Espera'], P.map((p, i) => [p.n, esp[i]])) + `<p><b>Espera promedio: ${+prom.toFixed(2)}</b></p>`) };
  }

  /* Sustitución de páginas */
  function paginas(alg, ref, marcos, t, nota) {
    let m = [], fallos = 0; const pasos = [], info = {};
    ref.forEach((p, i) => {
      if (m.includes(p)) { info[p].uso = i; return; }
      fallos++;
      if (m.length >= marcos) {
        const sig = x => { const k = ref.indexOf(x, i); return k < 0 ? Infinity : k; };
        const val = { FIFO: x => info[x].ll, LRU: x => info[x].uso, OPT: x => -sig(x) }[alg], s = [...m].sort((a, b) => val(a) - val(b)), v = s[0];
        if (val(s[0]) === val(s[1])) throw Error('empate ' + alg + ' en ' + i);
        pasos.push({
          vista: `<p class="etq">Referencias</p>${celdas(ref, i, i)}<p class="etq">Marcos</p><div class="marcos">${m.map(x => `<span>${x}</span>`).join('')}</div>${rejilla(['Página', 'Entró en', 'Último uso'], m.map(x => [x, info[x].ll + 1, info[x].uso + 1]))}<p class="nota">Los números de la tabla indican la posición en la lista de referencias. Fallos hasta ahora: ${fallos}.</p>`,
          pide: `La página ${p} no está en memoria. ¿Cuál sale?`, ops: m.map(String), r: String(v), pista: { FIFO: 'FIFO expulsa a la que entró hace más tiempo, aunque se use mucho.', LRU: 'LRU expulsa a la que lleva más tiempo sin usarse.', OPT: 'Mira hacia adelante: sale la que tardará más en volver a usarse, o la que no vuelve.' }[alg],
          e: { FIFO: 'Era la más antigua en memoria.', LRU: 'Era la que llevaba más tiempo sin uso.', OPT: sig(v) === Infinity ? 'No vuelve a aparecer.' : 'Es la que más tardará en aparecer.' }[alg]
        }); m[m.indexOf(v)] = p;
      } else m.push(p);
      info[p] = { ll: i, uso: i };
    });
    return { t, nota, pasos, fallos, fin: `<h3>Resultado</h3><p class="total">${fallos} fallos</p>${celdas(ref, -1, ref.length)}<p>${alg} con ${marcos} marcos.</p>` };
  }

  /* Brazo del disco */
  function disco(alg, pos, cola, t, nota, max = 199) {
    const pend = [...cola], ruta = [pos], pasos = []; let sube = true, mov = 0; const x = c => 20 + c / max * 560;
    const vista = () => `<svg viewBox="0 0 600 190" class="disco" role="img" aria-label="Recorrido del brazo"><path d="M20 30H580" stroke="#8b8d92" stroke-width="4"/>${cola.map(c => `<circle cx="${x(c)}" cy="30" r="8" fill="${pend.includes(c) ? '#fff' : '#77797f'}" stroke="#2b2b2e" stroke-width="3"/>`).join('')}<polyline points="${ruta.map((c, i) => x(c) + ',' + (50 + i * 15)).join(' ')}" fill="none" stroke="#e30613" stroke-width="3.5"/>${ruta.map((c, i) => `<circle cx="${x(c)}" cy="${50 + i * 15}" r="5" fill="#e30613"/>`).join('')}</svg><p>Brazo en el cilindro <b>${pos}</b>. Recorrido: <b>${mov}</b> cilindros.</p><p class="nota">Pendientes: ${[...pend].sort((a, b) => a - b).join(', ') || 'ninguno'}. Disco de 0 a ${max}.</p>`;
    while (pend.length) {
      let s, via = 0;
      if (alg === 'FCFS') s = pend[0];
      else if (alg === 'SSTF') { const o = [...pend].sort((a, b) => Math.abs(a - pos) - Math.abs(b - pos)); if (o[1] !== undefined && Math.abs(o[0] - pos) === Math.abs(o[1] - pos)) throw Error('empate disco'); s = o[0]; }
      else { const ar = pend.filter(c => c >= pos).sort((a, b) => a - b); if (alg === 'C-LOOK') s = ar.length ? ar[0] : Math.min(...pend); else { const ab = pend.filter(c => c < pos).sort((a, b) => b - a); if (sube && !ar.length) { sube = false; via = max - pos; ruta.push(max); mov += via; pos = max; } s = sube ? ar[0] : (ab.length ? ab[0] : Math.max(...pend)); } }
      if (pend.length > 1) pasos.push({ vista: vista(), pide: '¿Qué cilindro se atiende ahora?', ops: [...pend].sort((a, b) => a - b).map(String), r: String(s), e: via ? `El brazo llegó al extremo (${max}) y cambió de sentido.` : `Se mueve ${Math.abs(s - pos)} cilindros.`, pista: { FCFS: 'Respeta el orden de llegada de la cola.', SSTF: 'Calcula la distancia desde el brazo a cada pendiente.', SCAN: 'Sigue en el mismo sentido mientras haya peticiones. Después regresa.', 'C-LOOK': 'Avanza hacia arriba. Al acabar, salta al pendiente más bajo.' }[alg] });
      mov += Math.abs(s - pos); pos = s; ruta.push(s); pend.splice(pend.indexOf(s), 1);
    }
    return { t, nota, pasos, mov, fin: vista() + `<p class="total">${mov} cilindros</p>` };
  }

  /* Huecos de memoria */
  function huecos(alg, libres, llegan, t, nota) {
    const h = libres.map((k, i) => ({ n: 'Hueco ' + String.fromCharCode(65 + i), k })), pasos = [], pos = [];
    const vista = p => `<div class="mem">${h.map((x, i) => `<div style="flex:${libres[i]}"><b>${x.n}</b>${pos.filter(z => z[1] === i).map(z => `<span class="pr" style="flex:${z[2]}">${z[0]}: ${z[2]}</span>`).join('')}${x.k ? `<span class="li" style="flex:${x.k}">Libre: ${x.k} MB</span>` : ''}</div>`).join('')}</div>`;
    for (const [n, k] of llegan) {
      const caben = h.filter(x => x.k >= k); const s = !caben.length ? null : alg === 'primer' ? caben[0] : [...caben].sort((a, b) => alg === 'mejor' ? a.k - b.k : b.k - a.k)[0];
      pasos.push({ vista: vista(), pide: `Llega ${n} y necesita ${k} MB. ¿Dónde va?`, ops: [...h.map(x => x.n), 'No cabe'], r: s ? s.n : 'No cabe', e: s ? `Sobran ${s.k - k} MB en ese hueco.` : `Hay ${h.reduce((a, x) => a + x.k, 0)} MB libres en total, pero ningún hueco alcanza por sí solo.`, pista: { primer: 'Recorre los huecos de arriba abajo y toma el primero donde quepa.', mejor: 'Entre los huecos donde cabe, elige el más pequeño.', peor: 'Elige el hueco más grande.' }[alg] });
      if (s) { s.k -= k; pos.push([n, h.indexOf(s), k]); }
    }
    return { t, nota, pasos, fin: vista() };
  }

  /* Banquero: [nombre, máximo, tiene] */
  function banquero(libres, procs, t, nota) {
    let r = [...procs]; const pasos = [], orden = [];
    const vista = () => `<p class="total">${libres} libres</p>${rejilla(['Proceso', 'Máximo', 'Tiene', 'Le falta'], procs.map(p => ({ cl: r.includes(p) ? 'viva' : 'fuera', c: [p[0], p[1], r.includes(p) ? p[2] : 'Terminó', r.includes(p) ? p[1] - p[2] : 0] })))}<p class="nota">Secuencia: ${orden.join(', ') || 'todavía vacía'}</p>`;
    while (r.length) {
      const ok = r.filter(p => p[1] - p[2] <= libres), ops = [...r.map(p => p[0]), 'Ninguno'];
      if (ok.length > 1 && r.length > 1 && ok.length < 9 && ok.length !== 1) throw Error('varias salidas en ' + t + ': ' + ok);
      if (!ok.length) { pasos.push({ vista: vista(), pide: '¿Quién puede terminar con lo que hay libre?', ops, r: 'Ninguno', e: 'Nadie alcanza su máximo: el estado es inseguro.', pista: 'Compara lo que falta con lo que está libre.' }); break; }
      const s = ok[0]; pasos.push({ vista: vista(), pide: '¿Quién puede terminar con lo que hay libre?', ops, r: s[0], e: `Le faltan ${s[1] - s[2]}. Al terminar devuelve todo: quedan ${libres} + ${s[2]} = ${libres + s[2]} libres.`, pista: 'Compara lo que le falta a cada uno con lo que está libre.' });
      libres += s[2]; orden.push(s[0]); r = r.filter(p => p !== s);
    }
    return { t, nota, pasos, fin: vista() + (r.length ? '<p><b>Estado inseguro.</b> No significa que ya haya interbloqueo, sino que podría ocurrir.</p>' : `<p><b>Estado seguro:</b> ${orden.join(', ')}.</p>`) };
  }

  /* Terminal simulada. misiones: [{t, pista, sol:[órdenes], ok(sh), e}] */
  const D = (h = {}, m = '755', u = 'alumno', g = 'alumno') => ({ d: 1, h, m, u, g }), A = (c = '', m = '644', u = 'alumno', g = 'alumno') => ({ c, m, u, g });
  function consola(raiz, cwd) {
    const sh = { raiz, cwd, hist: [], salida: '', error: false, ultima: '' };
    const abs = p => { const r = []; (p.startsWith('/') ? p : p === '~' || p.startsWith('~/') ? '/home/alumno' + p.slice(1) : sh.cwd + '/' + p).split('/').forEach(x => { if (x === '..') r.pop(); else if (x && x !== '.') r.push(x); }); return r; };
    const nodo = p => abs(p).reduce((n, k) => n && n.d ? n.h[k] : undefined, raiz);
    const padre = p => { const a = abs(p), n = a.pop(); return [a.reduce((x, k) => x && x.d ? x.h[k] : undefined, raiz), n]; };
    const bits = (m, d) => (d ? 'd' : '-') + [...m.slice(-3)].map(x => (x & 4 ? 'r' : '-') + (x & 2 ? 'w' : '-') + (x & 1 ? 'x' : '-')).join('');
    const falta = p => { throw Error(`${p}: no existe el archivo o el directorio`); };
    const leer = (a, ent) => a.length ? a.map(p => { const n = nodo(p); if (!n) falta(p); if (n.d) throw Error(`${p}: es un directorio`); return n.c; }).join('') : ent;
    const lineas = s => s.replace(/\n$/, '').split('\n').filter((x, i, l) => l.length > 1 || x !== '');
    const J = l => l.length ? l.join('\n') + '\n' : '';
    const copia = n => JSON.parse(JSON.stringify(n));
    const arbol = (n, p) => Object.keys(n.h).sort().flatMap((k, i, l) => { const u = i === l.length - 1, x = n.h[k]; return [p + (u ? '└── ' : '├── ') + k + (x.d ? '/' : ''), ...(x.d ? arbol(x, p + (u ? '    ' : '│   ')) : [])]; });
    const destino = (a, n) => { const t = nodo(a); if (t && t.d) return [t, n]; const [p, k] = padre(a); if (!p) falta(a); return [p, k]; };
    const C = {
      pwd: () => '/' + abs(sh.cwd).join('/') + '\n', whoami: () => 'alumno\n', clear: () => { sh.hist = []; return ''; },
      date: () => new Date().toLocaleString('es-MX') + '\n',
      ls: (a, o) => { const p = a[0] || '.', n = nodo(p); if (!n) falta(p); const l = n.d ? Object.keys(n.h).filter(k => o.includes('a') || k[0] !== '.').sort().map(k => [k, n.h[k]]) : [[p, n]]; return J(o.includes('l') ? l.map(([k, x]) => `${bits(x.m, x.d)} ${x.u.padEnd(7)} ${x.g.padEnd(7)} ${String(x.d ? 4096 : x.c.length).padStart(5)} ${k}`) : l.map(([k, x]) => k + (x.d ? '/' : ''))); },
      cd: a => { const p = a[0] || '~', n = nodo(p); if (!n) falta(p); if (!n.d) throw Error(p + ': no es un directorio'); sh.cwd = '/' + abs(p).join('/'); return ''; },
      mkdir: (a, o) => { if (!a.length) throw Error('mkdir: falta el nombre'); a.forEach(p => { if (o.includes('p')) { let n = raiz; for (const k of abs(p)) n = n.h[k] ??= D(); } else { const [q, k] = padre(p); if (!q) falta(p); if (q.h[k]) throw Error(p + ': ya existe'); q.h[k] = D(); } }); return ''; },
      touch: a => { a.forEach(p => { const [q, k] = padre(p); if (!q) falta(p); q.h[k] ??= A(); }); return ''; },
      cat: (a, o, e) => leer(a, e), echo: a => a.join(' ') + '\n',
      grep: (a, o, e) => { const [x, ...f] = a; if (x === undefined) throw Error('grep: falta el texto que buscas'); return J(lineas(leer(f, e)).filter(l => (o.includes('i') ? l.toLowerCase().includes(x.toLowerCase()) : l.includes(x)) !== o.includes('v'))); },
      wc: (a, o, e) => { const t = leer(a, e), l = lineas(t).length; return (o.includes('l') ? l : `${l} ${t.split(/\s+/).filter(Boolean).length} ${t.length}`) + '\n'; },
      sort: (a, o, e) => { const l = lineas(leer(a, e)).sort(o.includes('n') ? (x, y) => parseFloat(x) - parseFloat(y) : undefined); return J(o.includes('r') ? l.reverse() : l); },
      uniq: (a, o, e) => { const r = []; lineas(leer(a, e)).forEach(l => r.length && r.at(-1)[0] === l ? r.at(-1)[1]++ : r.push([l, 1])); return J(r.map(([l, n]) => o.includes('c') ? String(n).padStart(4) + ' ' + l : l)); },
      head: (a, o, e) => J(lineas(leer(a.filter(x => isNaN(x)), e)).slice(0, +(o.match(/\d+/) || a.find(x => !isNaN(x)) || 10))), tail: (a, o, e) => J(lineas(leer(a.filter(x => isNaN(x)), e)).slice(-(o.match(/\d+/) || a.find(x => !isNaN(x)) || 10))),
      cp: (a, o) => { const d = a.pop(); if (!a.length) throw Error('cp: faltan origen y destino'); a.forEach(p => { const n = nodo(p); if (!n) falta(p); if (n.d && !/r|R/.test(o)) throw Error(`${p}: es un directorio, usa -r`); const [t, k] = destino(d, abs(p).at(-1)); t.h[k] = copia(n); }); return ''; },
      mv: a => { const d = a.pop(); if (!a.length) throw Error('mv: faltan origen y destino'); a.forEach(p => { const n = nodo(p); if (!n) falta(p); const [t, k] = destino(d, abs(p).at(-1)), [q, j] = padre(p); if (t.h[k] === n) return; delete q.h[j]; t.h[k] = n; }); return ''; },
      rm: (a, o) => { if (!a.length) throw Error('rm: falta el nombre'); a.forEach(p => { const n = nodo(p); if (!n) falta(p); if (n.d && !o.includes('r')) throw Error(`${p}: es un directorio`); const [q, k] = padre(p); delete q.h[k]; }); return ''; },
      rmdir: a => { a.forEach(p => { const n = nodo(p); if (!n) falta(p); if (!n.d || Object.keys(n.h).length) throw Error(`${p}: el directorio no está vacío`); const [q, k] = padre(p); delete q.h[k]; }); return ''; },
      tree: a => { const n = nodo(a[0] || '.'); if (!n) falta(a[0]); return J([a[0] || '.', ...arbol(n, '')]); },
      chmod: a => { const [m, ...f] = a; if (!/^([0-7]{3,4}|[ugoa]*[+-][rwx]+)$/.test(m || '') || !f.length) throw Error('chmod: escribe, por ejemplo, chmod 640 archivo'); f.forEach(p => { const n = nodo(p); if (!n) falta(p); if (/\d/.test(m)) n.m = m.slice(-3); else { const [, q, s, b] = m.match(/^([ugoa]*)([+-])(\w+)/), v = (b.includes('r') ? 4 : 0) | (b.includes('w') ? 2 : 0) | (b.includes('x') ? 1 : 0); n.m = [...n.m].map((x, i) => !q || q.includes('a') || q.includes('ugo'[i]) ? (s === '+' ? x | v : x & ~v) : x).join(''); } }); return ''; },
      chown: a => { const [w, ...f] = a; if (!f.length) throw Error('chown: escribe dueño:grupo y archivo'); const [u, g] = w.split(':'); f.forEach(p => { const n = nodo(p); if (!n) falta(p); if (u) n.u = u; if (g) n.g = g; }); return ''; },
      ayuda: () => 'pwd ls cd mkdir touch cat echo grep wc sort uniq head tail cp mv rm rmdir tree chmod chown whoami clear\nUsa | para unir órdenes y > o >> para guardar.\n'
    }; C.help = C.ayuda;
    const partes = s => { const r = []; let m; const re = /"([^"]*)"|'([^']*)'|(>>|>|\|)|([^\s"'|>]+)/g; while ((m = re.exec(s))) r.push(m[3] ? { op: m[3] } : { x: m[1] ?? m[2] ?? m[4], q: m[4] === undefined }); return r; };
    const comodin = p => { if (p.q || !/[*?]/.test(p.x)) return [p.x]; const i = p.x.lastIndexOf('/'), dir = p.x.slice(0, i + 1), n = nodo(dir || '.'), re = new RegExp('^' + p.x.slice(i + 1).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$'); const r = n?.d ? Object.keys(n.h).filter(k => re.test(k) && k[0] !== '.').sort().map(k => dir + k) : []; return r.length ? r : [p.x]; };
    sh.nodo = nodo; sh.correr = linea => {
      const pr = `alumno@insuco:${sh.cwd.replace(/^\/home\/alumno/, '~')}$ `; sh.ultima = linea.trim(); sh.error = false; let sal = '';
      try {
        const t = partes(linea); let ent = '', i = 0;
        while (i < t.length) {
          const arg = []; let red = null; while (i < t.length && t[i].op !== '|') { if (t[i].op) { red = [t[i].op, t[i + 1]?.x]; if (!red[1]) throw Error('Falta el nombre del archivo después de ' + red[0]); i += 2; } else arg.push(t[i++]); } i++;
          let c = arg.shift()?.x; if (c === 'sudo') c = arg.shift()?.x; if (!c) throw Error('Falta una orden'); if (!Object.hasOwn(C, c)) throw Error(`${c}: orden no encontrada. Escribe ayuda para ver la lista.`);
          const a = arg.flatMap(comodin), op = c === 'echo' || c === 'chmod' ? '' : a.filter(x => /^-./.test(x)).join(''), res = C[c](c === 'echo' || c === 'chmod' ? a : a.filter(x => !/^-./.test(x)), op, ent) ?? '';
          if (red) { const [q, k] = padre(red[1]); if (!q) falta(red[1]); if (q.h[k]?.d) throw Error(red[1] + ': es un directorio'); if (red[0] === '>>' && q.h[k]) q.h[k].c += res; else q.h[k] = Object.assign(q.h[k] || A(), { c: res }); ent = ''; } else ent = res;
        } sal = ent;
      } catch (e) { sal = e.message + '\n'; sh.error = true; }
      sh.salida = sal; if (sh.ultima !== 'clear') sh.hist.push([pr + linea, sal]); return sal;
    }; return sh;
  }
  const terminal = (crear, inicio, misiones, { valor = 10 } = {}) => Object.assign((zona, api) => {
    const sh = consola(crear(), inicio); let i = 0, ayuda = 0;
    zona.innerHTML = `<div class="reto"></div><div class="lab ter"><div><div class="term" tabindex="0" aria-live="polite"></div><form class="orden"><label for="cmd" class="pr"></label><input id="cmd" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Orden"><button class="btn">Ejecutar</button></form><p class="nota">Es una simulación: nada de lo que escribas afecta a tu equipo. Escribe <b>ayuda</b> para ver las órdenes.</p></div><div><div class="out"></div><div class="fila"><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver la orden</button></div></div></div>`;
    const inp = $('#cmd', zona), term = $('.term', zona);
    const pintar = () => { term.innerHTML = sh.hist.map(([a, b]) => `<b>${esc(a)}</b>\n${esc(b)}`).join('') || 'Terminal lista.'; term.scrollTop = 1e6; $('.pr', zona).textContent = sh.cwd.replace(/^\/home\/alumno/, '~') + ' $'; };
    const mision = () => { ayuda = 0; api.parcial(i / misiones.length); const M = misiones[i]; $('.reto', zona).innerHTML = `<small>Misión ${i + 1} de ${misiones.length}</small><strong>${esc(M.t)}</strong>`; };
    const correr = l => { sh.correr(l); pintar(); inp.value = ''; const M = misiones[i]; if (M && M.ok(sh)) { if (ayuda < 2) api.sumar(ayuda ? Math.ceil(valor * .7) : valor); $('.out', zona).innerHTML = respuesta(true, 'Misión cumplida', M.e); i++; if (i < misiones.length) mision(); else { { const o = zona.querySelector('.orden'); o.hidden = true; $('button', o).className = 'btn sec'; } $('.fila', zona).innerHTML = '<button class="btn">Terminar nivel</button>'; const b = $('.fila .btn', zona); b.onclick = () => api.terminar(); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); } } else if (sh.error) $('.out', zona).innerHTML = respuesta(false, 'La consola respondió', sh.salida.trim()); };
    $('form', zona).onsubmit = e => { e.preventDefault(); if (inp.value.trim()) correr(inp.value); };
    $('.pista', zona).onclick = () => { ayuda ||= 1; $('.out', zona).innerHTML = respuesta(true, 'Pista', misiones[i].pista); };
    $('.sol', zona).onclick = () => { ayuda = 2; $('.out', zona).innerHTML = respuesta(true, 'Escribe', misiones[i].sol.join('   y después   ')); };
    mision(); pintar();
  }, { max: misiones.length * valor, prueba: z => { for (const M of misiones) { if (z.querySelector('.orden').hidden) throw Error('misión anticipada ' + M.t); const t = $('.reto strong', z).textContent; if (t !== M.t) throw Error('misión adelantada: ' + M.t); for (const s of M.sol) { $('#cmd', z).value = s; $('form', z).requestSubmit(); } } if (!z.querySelector('.orden').hidden) throw Error('terminal sin acabar: ' + $('.reto strong', z).textContent); $('.fila .btn', z).click(); } });

  window.SO = { TEMAS, U, actividad, clasifica, ordena, calcula, busca, decide, guiado, rejilla, gantt, celdas, planificar, paginas, disco, huecos, banquero, terminal, D, A, tabla: INSUCO.tabla, barra: INSUCO.barra, simulador: INSUCO.simulador };
})();
