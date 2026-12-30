/* Motor de actividades INSUCO. Cada actividad define sus niveles y usa las dinámicas de este archivo. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const barajar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const guardar = (k, v) => { try { localStorage.setItem('im1-' + k, JSON.stringify(v)); } catch { } };
  const leer = k => { try { return JSON.parse(localStorage.getItem('im1-' + k)); } catch { return null; } };
  const nodo = html => { const d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; };
  const respuesta = (ok, titulo, texto) => `<div class="resp ${ok ? 'ok' : 'no'}" role="status"><b>${esc(titulo)}</b>${esc(texto)}</div>`;

  const subir = el => { if (el.getBoundingClientRect().top < 70) el.scrollIntoView({ block: 'start' }); };

  function iniciar(cfg) {
    cfg.niveles.forEach(n => { n.max ??= n.montar.max; });
    INSUCO.actual = cfg;
    const base = cfg.base || '../../recursos/';
    document.body.innerHTML = `<header class="barra"><div><img src="${base}logo.png" alt="Universidad INSUCO"><span class="tema"><b>${esc(cfg.id)} ${esc(cfg.tema)}</b>${esc(cfg.unidad)}</span></div><div class="avance" style="padding:0;max-width:none"><i></i></div></header><main></main>`;
    const main = $('main'), avance = $('.avance i');
    let puntos, res, alumno = leer('alumno') || { nombre: '', grupo: '' };
    const pintar = html => { main.innerHTML = html; scrollTo(0, 0); };
    const max = cfg.niveles.reduce((a, n) => a + n.max, 0);

    function inicio() {
      avance.style.width = 0;
      const mejor = leer('mejor-' + cfg.id);
      pintar(`<section class="portada"><div><div class="txt"><span>Actividad ${esc(cfg.id)}</span><h1>${esc(cfg.titulo)}</h1><p>${esc(cfg.intro)}</p></div><img src="${base}mascota.png" alt=""></div></section>
      <div class="dos"><section><h2 style="font-size:26px;margin-bottom:6px">Tu recorrido</h2><ol class="pasos">${cfg.niveles.map((n, i) => `<li><span>${i + 1}</span><div><b>${esc(n.nombre)}</b><small>${esc(n.resumen)} Hasta ${n.max} puntos.</small></div></li>`).join('')}</ol></section>
      <form class="panel"><h2 style="font-size:22px;margin-bottom:12px">Datos para tu constancia</h2><label class="campo">Nombre<input id="nombre" autocomplete="name" maxlength="60" value="${esc(alumno.nombre)}"></label><label class="campo">Grupo<input id="grupo" maxlength="20" value="${esc(alumno.grupo)}"></label><p class="nota">Los datos se quedan en este dispositivo. No se envían a ningún sitio.</p>${mejor ? `<p><b>Tu mejor resultado: ${mejor}%</b></p>` : ''}<button class="btn">Comenzar</button></form></div>`);
      $('form').onsubmit = e => { e.preventDefault(); alumno = { nombre: $('#nombre').value.trim(), grupo: $('#grupo').value.trim() }; guardar('alumno', alumno); puntos = 0; res = []; nivel(0); };
    }

    function nivel(i) {
      const n = cfg.niveles[i]; let propios = 0;
      avance.style.width = i / cfg.niveles.length * 100 + '%';
      pintar(`<div class="cab"><h2>Nivel ${i + 1}. ${esc(n.nombre)}</h2><span class="pts" aria-live="polite"></span></div><p class="guia">${esc(n.guia)}</p><div id="zona"></div>`);
      const marcador = () => { $('.pts').textContent = `${puntos} de ${max} puntos`; };
      marcador();
      n.montar($('#zona'), {
        sumar(p) { propios += p; puntos += p; marcador(); },
        parcial(f) { avance.style.width = (i + f) / cfg.niveles.length * 100 + '%'; },
        terminar() {
          res.push({ nombre: n.nombre, p: propios, max: n.max });
          const f = propios / n.max;
          $('#zona').innerHTML = `<div class="reto obj"><small>Nivel ${i + 1} terminado</small><strong>${propios} de ${n.max} puntos</strong></div><p class="guia">${f >= .9 ? '¡Excelente! Dominas esta parte.' : f >= .6 ? 'Buen trabajo. Repasa lo que fallaste para afianzarlo.' : 'Vas aprendiendo. Vuelve a leer la sección del libro y repite el nivel cuando quieras.'}</p><button class="btn">${i + 1 < cfg.niveles.length ? 'Ir al nivel ' + (i + 2) : 'Ver mi resultado'}</button>`;
          avance.style.width = (i + 1) / cfg.niveles.length * 100 + '%';
          const b = $('#zona .btn'); b.onclick = () => i + 1 < cfg.niveles.length ? nivel(i + 1) : final(); b.focus({ preventScroll: true }); scrollTo(0, 0);
        }
      });
    }

    function final() {
      const pc = Math.round(puntos / max * 100), previo = leer('mejor-' + cfg.id) || 0;
      if (pc > previo) guardar('mejor-' + cfg.id, pc);
      const rango = pc >= 90 ? 'Nivel especialista' : pc >= 70 ? 'Nivel técnico' : pc >= 50 ? 'Nivel aprendiz' : 'Nivel explorador';
      const ahora = new Date();
      let h = 7; for (const c of cfg.id + alumno.nombre + puntos + ahora.getTime()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      pintar(`<section class="nota-final"><span class="num">${pc}%</span><div><h2 style="font-size:32px">${rango}</h2><p>${esc(pc >= 70 ? cfg.logro : 'Repasa el tema ' + cfg.id + ' y vuelve a intentarlo. Las preguntas cambian de orden.')}</p></div></section>
      <h2 style="font-size:24px">Insignias</h2><div class="insig">${res.map((r, i) => { const si = r.p >= r.max * .8; return `<div class="${si ? 'si' : ''}"><b>${esc(cfg.niveles[i].insignia)}</b>${si ? 'Conseguida' : 'Obtén 80% en el nivel ' + (i + 1)}</div>`; }).join('')}</div>
      <h2 style="font-size:24px">Constancia de resultado</h2><table class="datos"><tr><td>Nombre</td><td>${esc(alumno.nombre || 'Sin nombre')}</td></tr><tr><td>Grupo</td><td>${esc(alumno.grupo || 'Sin grupo')}</td></tr><tr><td>Actividad</td><td>${esc(cfg.id + ' ' + cfg.titulo)}</td></tr>${res.map(r => `<tr><td>${esc(r.nombre)}</td><td>${r.p} de ${r.max}</td></tr>`).join('')}<tr><td>Puntuación</td><td>${puntos} de ${max}</td></tr><tr><td>Fecha</td><td>${ahora.toLocaleString('es-MX', { dateStyle: 'long', timeStyle: 'short' })}</td></tr><tr><td>Folio</td><td>${h.toString(36).toUpperCase()}</td></tr></table>
      <p class="nota">Toma una captura de esta pantalla para entregarla a tu docente.</p><button class="btn">Repetir la actividad</button>`);
      $('main .btn').onclick = inicio;
    }
    inicio();
  }

  /* Guarda en cada dinámica su tipo, sus datos y el puntaje máximo */
  const con = (tipo, datos, max, f) => Object.assign(f, { tipo, datos, max });

  /* Dinámica: una pregunta tras otra. preguntas: {q, caso?, o:[correcta, ...], e} */
  const cuestionario = (preguntas, { valor = 10, segundos = 0 } = {}) => con('cuestionario', preguntas, preguntas.length * valor, (zona, api) => {
    const lista = barajar(preguntas); let i = 0, reloj;
    let conTiempo = segundos > 0;
    const una = () => {
      clearInterval(reloj);
      if (i >= lista.length) return api.terminar();
      const p = lista[i]; api.parcial(i / lista.length);
      zona.innerHTML = `${conTiempo ? '<div class="reloj"><i style="width:100%"></i></div>' : ''}<div class="reto"><small>Pregunta ${i + 1} de ${lista.length}</small>${p.caso ? `<p>${esc(p.caso)}</p>` : ''}<strong>${esc(p.q)}</strong></div><div class="ops lista">${barajar(p.o.map((t, k) => ({ t, k }))).map(x => `<button class="op" data-k="${x.k}">${esc(x.t)}</button>`).join('')}</div><div class="pie">${segundos && conTiempo ? '<button class="btn sec">Jugar sin tiempo</button>' : ''}</div>`;
      subir(zona);
      const cerrar = k => {
        clearInterval(reloj);
        zona.querySelectorAll('.op').forEach(b => { b.disabled = true; if (b.dataset.k == 0) b.classList.add('ok'); else if (b.dataset.k == k) b.classList.add('no'); });
        const ok = k == 0; if (ok) api.sumar(valor);
        $('.pie', zona).innerHTML = respuesta(ok, ok ? 'Correcto' : k === null ? 'Se acabó el tiempo' : 'No es así', p.e) + `<button class="btn">${i + 1 < lista.length ? 'Siguiente' : 'Terminar nivel'}</button>`;
        const b = $('.pie .btn', zona); b.onclick = () => { i++; una(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
      };
      zona.querySelectorAll('.op').forEach(b => b.onclick = () => cerrar(b.dataset.k));
      if (conTiempo) {
        $('.pie .btn', zona).onclick = () => { conTiempo = false; una(); };
        const fin = Date.now() + segundos * 1000;
        reloj = setInterval(() => { const r = fin - Date.now(), el = $('.reloj i', zona); if (!el) return clearInterval(reloj); el.style.width = Math.max(0, r / segundos / 10) + '%'; if (r <= 0) cerrar(null); }, 200);
      }
    };
    una();
  });

  /* Dinámica: clasificar. grupos: [{n, d}], fichas: [{t, g, e}] */
  const clasificar = (grupos, fichas, { valor = 5 } = {}) => con('clasificar', fichas, fichas.length * valor, (zona, api) => {
    const lista = barajar(fichas); let i = 0;
    const una = () => {
      if (i >= lista.length) return api.terminar();
      const f = lista[i]; api.parcial(i / lista.length);
      zona.innerHTML = `<div class="reto obj"><small>Elemento ${i + 1} de ${lista.length}</small><strong>${esc(f.t)}</strong></div><div class="ops">${grupos.map((g, k) => `<button class="op" data-k="${k}"><b>${esc(g.n)}</b><small>${esc(g.d)}</small></button>`).join('')}</div><div class="pie"></div>`;
      subir(zona);
      zona.querySelectorAll('.op').forEach(b => b.onclick = () => {
        const ok = b.dataset.k == f.g; if (ok) api.sumar(valor);
        zona.querySelectorAll('.op').forEach(x => { x.disabled = true; if (x.dataset.k == f.g) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
        $('.pie', zona).innerHTML = respuesta(ok, ok ? 'Correcto' : 'Va en: ' + grupos[f.g].n, f.e) + `<button class="btn">${i + 1 < lista.length ? 'Siguiente' : 'Terminar nivel'}</button>`;
        const s = $('.pie .btn', zona); s.onclick = () => { i++; una(); }; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
      });
    };
    una();
  });

  /* Dinámica: ordenar una o varias secuencias. series: [{t, inicio, fin, pasos:[{n, e}]}] */
  const ordenar = (series, { valor = 5 } = {}) => con('ordenar', series, series.reduce((a, s) => a + s.pasos.length, 0) * valor, (zona, api) => {
    let s = 0;
    const serie = () => {
      if (s >= series.length) return api.terminar();
      const S = series[s], mezcla = barajar(S.pasos.map((p, k) => ({ ...p, k }))); let turno = 0, falla = false;
      const pintar = aviso => {
        api.parcial((s + turno / S.pasos.length) / series.length);
        const listo = turno >= S.pasos.length;
        zona.innerHTML = `<div class="reto"><small>Secuencia ${s + 1} de ${series.length}</small><strong>${esc(S.t)}</strong></div><div class="lab"><div><p class="nota">${esc(S.inicio)}</p><ol class="pila">${S.pasos.map((p, k) => `<li class="${k < turno ? 'puesta' : k == turno ? 'turno' : ''}">${k < turno ? esc(p.n) : k == turno ? 'Elige el siguiente' : 'Pendiente'}</li>`).join('')}</ol><p class="nota" style="margin-top:8px">${esc(S.fin)}</p></div><div>${aviso || ''}<div class="ops lista">${mezcla.filter(p => p.k >= turno).map(p => `<button class="op" data-k="${p.k}">${esc(p.n)}</button>`).join('')}</div>${listo ? `<button class="btn">${s + 1 < series.length ? 'Siguiente secuencia' : 'Terminar nivel'}</button>` : ''}</div></div>`;
        zona.querySelectorAll('.op').forEach(b => b.onclick = () => {
          if (b.dataset.k == turno) { if (!falla) api.sumar(valor); falla = false; const p = S.pasos[turno++]; pintar(respuesta(true, p.n, p.e)); }
          else { falla = true; b.disabled = true; b.classList.add('no'); const r = $('.resp', zona); r?.remove(); $('.ops', zona).before(nodo(respuesta(false, 'Todavía no', S.pista))); }
        });
        if (listo) { const b = $('.btn', zona); b.onclick = () => { s++; serie(); }; b.focus({ preventScroll: true }); }
      };
      pintar();
    };
    serie();
  });

  /* Dinámica: encontrar fallas. escenas: [{t, html, fallas:{id:{n, e}}, bien}]
     En el html, data-h="id" marca una falla y data-h="" una zona correcta. */
  const encontrar = (escenas, { valor = 5 } = {}) => con('encontrar', escenas, escenas.reduce((a, s) => a + Object.keys(s.fallas).length, 0) * valor, (zona, api) => {
    let i = 0;
    const una = () => {
      if (i >= escenas.length) return api.terminar();
      const S = escenas[i], total = Object.keys(S.fallas).length; let halladas = 0, tropiezo = false;
      api.parcial(i / escenas.length);
      zona.innerHTML = `<div class="reto"><small>Caso ${i + 1} de ${escenas.length}</small><strong>${esc(S.t)}</strong></div><div class="lab buscar"><div class="hoja">${S.html}</div><div><p class="total cuenta"></p><div class="hallazgos"></div><div class="pie"></div></div></div>`;
      subir(zona);
      const cuenta = () => { $('.cuenta', zona).textContent = `${halladas} de ${total} fallas`; };
      cuenta();
      zona.querySelectorAll('[data-h]').forEach(el => {
        el.tabIndex = 0; el.setAttribute('role', 'button');
        const pulsar = ev => {
          ev.stopPropagation();
          if (el.classList.contains('vista')) return;
          const f = S.fallas[el.dataset.h];
          el.classList.add('vista', f ? 'mal' : 'bien');
          if (f) {
            zona.querySelectorAll(`[data-h="${el.dataset.h}"]`).forEach(x => x.classList.add('vista', 'mal'));
            halladas++; api.sumar(tropiezo ? Math.floor(valor / 2) : valor); tropiezo = false; cuenta();
          } else tropiezo = true;
          $('.hallazgos', zona).insertAdjacentHTML('afterbegin', respuesta(!!f, f ? f.n : 'Esa parte está bien', f ? f.e : el.dataset.e || S.bien || 'Sigue buscando.'));
          if (halladas === total) {
            zona.querySelectorAll('[data-h]').forEach(x => x.classList.add('vista'));
            $('.pie', zona).innerHTML = `<button class="btn">${i + 1 < escenas.length ? 'Siguiente caso' : 'Terminar nivel'}</button>`;
            const b = $('.pie .btn', zona); b.onclick = () => { i++; una(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
          }
        };
        el.onclick = pulsar;
        el.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pulsar(ev); } };
      });
    };
    una();
  });

  /* Dinámica: simulador de decisiones.
     casos: [{t, nota?, grupos:[{id, n, multi?, max?, ops:[{k, n, d}]}], ini?, evaluar(sel) -> {vista, ok, msg}, e, sol}]
     sel[id] es una clave o, si multi, un arreglo de claves. La vista cambia con cada decisión. */
  const simulador = (casos, { valor = 15, boton = 'Comprobar' } = {}) => con('simulador', casos, casos.length * valor, (zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= casos.length) return api.terminar();
      const C = casos[i], sel = {}; let intentos = 0, listo = false;
      C.grupos.forEach(g => { sel[g.id] = C.ini?.[g.id] ?? (g.multi ? [] : null); if (g.multi) sel[g.id] = [...sel[g.id]]; });
      api.parcial(i / casos.length);
      zona.innerHTML = `<div class="reto"><small>Caso ${i + 1} de ${casos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<div class="lab"><div>${C.grupos.map(g => `<div class="grupo"><h3>${esc(g.n)}</h3><div class="ops ${g.fila ? 'chicas' : ''}">${g.ops.map(o => `<button class="op" data-g="${g.id}" data-v="${esc(o.k)}"><b>${esc(o.n)}</b>${o.d ? `<small>${esc(o.d)}</small>` : ''}</button>`).join('')}</div></div>`).join('')}</div><div class="panel fijo"><div class="vista-sim"></div><div class="out" role="status"></div><div class="fila"><button class="btn probar">${esc(boton)}</button><button class="btn sec sol" hidden>Ver una solución</button></div></div></div>`;
      subir(zona);
      const completo = () => C.grupos.every(g => g.multi ? g.opcional || sel[g.id].length : sel[g.id] !== null);
      const pintar = () => {
        zona.querySelectorAll('[data-g]').forEach(b => { const v = sel[b.dataset.g], s = Array.isArray(v) ? v.includes(b.dataset.v) : v === b.dataset.v; b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); });
        $('.vista-sim', zona).innerHTML = C.evaluar(sel).vista || '';
        $('.probar', zona).disabled = !listo && !completo();
      };
      zona.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
        if (listo) return;
        const g = C.grupos.find(x => x.id === b.dataset.g), v = b.dataset.v;
        if (g.multi) { const a = sel[g.id], p = a.indexOf(v); p >= 0 ? a.splice(p, 1) : (g.max && a.length >= g.max && a.shift(), a.push(v)); }
        else sel[g.id] = v;
        $('.out', zona).innerHTML = ''; pintar();
      });
      const acabar = puntos => {
        listo = true; if (puntos) api.sumar(puntos);
        zona.querySelectorAll('[data-g]').forEach(b => b.disabled = true); $('.sol', zona).hidden = true;
        const b = $('.probar', zona); b.disabled = false; b.textContent = i + 1 < casos.length ? 'Siguiente caso' : 'Terminar nivel';
        b.onclick = () => { i++; uno(); }; b.scrollIntoView({ block: 'nearest' });
      };
      $('.probar', zona).onclick = () => {
        const r = C.evaluar(sel); intentos++;
        $('.out', zona).innerHTML = respuesta(r.ok, r.ok ? 'Funciona' : 'Todavía no', r.ok ? C.e : r.msg);
        if (r.ok) acabar(intentos === 1 ? valor : Math.ceil(valor / 2)); else if (intentos >= 2) $('.sol', zona).hidden = false;
      };
      $('.sol', zona).onclick = () => { C.grupos.forEach(g => { sel[g.id] = g.multi ? [...(C.sol[g.id] || [])] : C.sol[g.id]; }); pintar(); $('.out', zona).innerHTML = respuesta(true, 'Una solución posible', C.e); acabar(0); };
      pintar();
    };
    uno();
  });

  /* Tablas y barras para la vista de los simuladores */
  const tabla = filas => `<table class="datos">${filas.map(f => `<tr${f[2] === undefined ? '' : ` class="${f[2] ? 'bien' : 'mal'}"`}><td>${f[0]}</td><td>${f[1]}</td></tr>`).join('')}</table>`;
  const barra = (nombre, valor, max, texto, mal) => `<div class="med ${mal ? 'mal' : ''}"><div><span>${nombre}</span><span>${texto}</span></div><span class="riel"><i style="width:${Math.max(0, Math.min(100, valor / max * 100))}%"></i></span></div>`;

  /* Dinámica: editor de código con vista previa.
     retos: [{t, guia, ini, sol, pagina(codigo) -> html, pruebas:[{n, f(doc, codigo)}], pista}] */
  const codigo = (retos, { valor = 20 } = {}) => con('codigo', retos, retos.length * valor, (zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let ayuda = false, listo = false, espera;
      api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p><div class="lab editor"><div><label class="campo">Tu código<textarea spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.min(18, Math.max(9, C.sol.split('\n').length + 2))}"></textarea></label><ul class="pruebas" aria-live="polite"></ul></div><div><p class="campo" style="margin-bottom:5px">Vista previa</p><iframe title="Vista previa" sandbox="allow-same-origin"></iframe><div class="out"></div><div class="fila"><button class="btn listo" disabled>${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div></div></div>`;
      subir(zona);
      const ta = $('textarea', zona), marco = $('iframe', zona); ta.value = C.ini;
      const revisar = () => {
        const doc = marco.contentDocument; if (!doc?.body) return;
        const r = C.pruebas.map(p => { try { return !!p.f(doc, ta.value, marco.contentWindow); } catch { return false; } });
        $('.pruebas', zona).innerHTML = C.pruebas.map((p, k) => `<li class="${r[k] ? 'ok' : ''}">${esc(p.n)}</li>`).join('');
        const bien = r.every(Boolean); $('.listo', zona).disabled = !bien && !listo;
        if (bien && !listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); $('.out', zona).innerHTML = respuesta(true, 'Reto cumplido', C.e); }
      };
      marco.onload = revisar;
      const ver = () => { marco.srcdoc = C.pagina ? C.pagina(ta.value) : ta.value; };
      ta.oninput = () => { clearTimeout(espera); espera = setTimeout(ver, 250); };
      ta.onkeydown = ev => { if (ev.key === 'Tab' && !ev.shiftKey && ta.selectionStart !== ta.selectionEnd) { ev.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionStart, 'end'); } };
      $('.pista', zona).onclick = () => { ayuda ||= true; $('.out', zona).innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol', zona).onclick = () => { ayuda = 'sol'; ta.value = C.sol; ver(); };
      $('.listo', zona).onclick = () => { i++; uno(); };
      ver();
    };
    uno();
  });

  /* Dinámica: calcular. retos: [{t, vista(html), pide, r, tol?, u?, pista, e}]. Dos intentos con puntos. */
  const calcular = (retos, { valor = 10 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i]; let intentos = 0; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Cálculo ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><div class="lab"><div class="panel">${C.vista}</div><form class="panel"><label class="campo">${esc(C.pide)}<input id="num" inputmode="decimal" autocomplete="off" placeholder="Escribe un número"></label><div class="out" role="status"></div><div class="fila"><button class="btn">Comprobar</button><button type="button" class="btn sec" hidden>Ver el procedimiento</button></div></form></div>`;
      subir(zona);
      const f = $('form', zona), out = $('.out', zona), ver = $('.sec', f), b = $('.btn:not(.sec)', f), n = $('#num', zona);
      const fin = (ok, p) => { if (p) api.sumar(p); n.disabled = true; ver.hidden = true; out.innerHTML = respuesta(ok, ok ? 'Correcto' : 'Procedimiento', C.e); b.textContent = i + 1 < retos.length ? 'Siguiente cálculo' : 'Terminar nivel'; f.onsubmit = e => { e.preventDefault(); i++; uno(); }; b.focus({ preventScroll: true }); };
      f.onsubmit = e => {
        e.preventDefault(); const x = parseFloat(n.value.replace(/[\s%$]/g, '').replace(',', '.'));
        if (isNaN(x)) { out.innerHTML = respuesta(false, 'Falta un número', 'Escribe solo la cantidad, por ejemplo 12.5.'); return; }
        intentos++;
        if (Math.abs(x - C.r) <= (C.tol ?? .05)) fin(true, intentos === 1 ? valor : Math.ceil(valor / 2));
        else { out.innerHTML = respuesta(false, 'Todavía no', C.pista); if (intentos > 1) ver.hidden = false; }
      };
      ver.onclick = () => fin(false, 0);
    };
    uno();
  }, { max: retos.length * valor, prueba: z => { for (const C of retos) { $('#num', z).value = C.r; const c = () => $('form .btn:not(.sec)', z).click(); c(); if ($('.out .no', z)) throw Error('cálculo ' + C.t); c(); } } });

  /* Dibuja una red. nodos: [[id, x, y, tipo, texto, {f, bajo}]], enlaces: [[a, b, texto, {c, d, g, dy}]] */
  const ICO = {
    pc: f => `<rect x="-17" y="-15" width="34" height="23" rx="3" fill="#fff" stroke="${f}" stroke-width="3"/><path d="M-23 15H23L18 8H-18z" fill="${f}"/>`,
    cel: f => `<rect x="-10" y="-17" width="20" height="34" rx="4" fill="#fff" stroke="${f}" stroke-width="3"/><path d="M-3 11h6" stroke="${f}" stroke-width="2.5"/>`,
    imp: f => `<rect x="-20" y="-6" width="40" height="19" rx="3" fill="${f}"/><rect x="-12" y="-16" width="24" height="10" fill="#fff" stroke="${f}" stroke-width="2.5"/>`,
    sw: f => `<rect x="-26" y="-11" width="52" height="22" rx="4" fill="${f}"/>${[-17, -6, 5, 16].map(x => `<rect x="${x - 3}" y="-4" width="7" height="8" fill="#fff"/>`).join('')}`,
    rt: f => `<circle r="18" fill="${f}"/><path d="M-9 -4H8M4 -8L9 -4L4 0M9 5H-8M-4 1L-9 5L-4 9" stroke="#fff" stroke-width="2.5" fill="none"/>`,
    srv: f => `<rect x="-14" y="-19" width="28" height="38" rx="3" fill="${f}"/><path d="M-8 -10h16M-8 -3h16" stroke="#fff" stroke-width="2.5"/><circle cx="6" cy="11" r="2.5" fill="#fff"/>`,
    ap: f => `<path d="M-14 11h28" stroke="${f}" stroke-width="6" stroke-linecap="round"/><path d="M-7 3a9 9 0 0 1 14 0M-13 -4a18 18 0 0 1 26 0M-19 -11a27 27 0 0 1 38 0" fill="none" stroke="#e30613" stroke-width="2.6"/>`,
    fw: f => `<rect x="-17" y="-18" width="34" height="36" fill="${f}"/><path d="M-17 -6h34M-17 6h34M0 -18v12M-9 -6v12M9 -6v12M0 6v12" stroke="#fff" stroke-width="2"/>`,
    nube: f => `<path d="M-24 14a13 13 0 0 1-1-25a17 17 0 0 1 30-9a15 15 0 0 1 25 7a13 13 0 0 1 2 27z" transform="translate(-3 0)" fill="#f4f4f5" stroke="${f}" stroke-width="2.5"/>`,
    sat: f => `<rect x="-7" y="-9" width="14" height="18" rx="2" fill="${f}"/><path d="M-26 -6h15v12h-15zM11 -6h15v12h-15z" fill="#fff" stroke="${f}" stroke-width="2.5"/>`,
    pe: f => `<circle cy="-9" r="8.5" fill="${f}"/><path d="M-16 17a16 16 0 0 1 32 0z" fill="${f}"/>`,
    punto: f => `<circle r="15" fill="${f}"/>`
  };
  const red = (w, h, nodos, enlaces = [], { extra = '', bajo = '', alt = 'Diagrama de red' } = {}) => {
    const N = Object.fromEntries(nodos.map(n => [n[0], n])), tx = (x, y, s, z, f, b, a = 'middle') => String(s).split('|').map((l, i) => `<text x="${x}" y="${y + i * (z + 2)}" font-size="${z}" fill="${f}" font-weight="${b}" text-anchor="${a}">${esc(l)}</text>`).join('');
    return `<svg class="red" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">${bajo}${enlaces.map(([a, b, t, o = {}]) => { const [, x1, y1] = N[a], [, x2, y2] = N[b]; return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${o.c || '#8b8d92'}" stroke-width="${o.g || 3}" ${o.d ? 'stroke-dasharray="6 5"' : ''}/>`; }).join('')}${enlaces.map(([a, b, t, o = {}]) => { if (!t) return ''; const [, x1, y1] = N[a], [, x2, y2] = N[b], x = (x1 + x2) / 2 + (o.dx || 0), y = (y1 + y2) / 2 + (o.dy || 0), an = String(t).length * 6.6 + 8; return `<rect x="${x - an / 2}" y="${y - 9}" width="${an}" height="17" rx="3" fill="#fff"/>${tx(x, y + 4, t, 12, o.c || '#2b2b2e', 700)}`; }).join('')}${nodos.map(([id, x, y, t, s, o = {}]) => `<g data-n="${esc(id)}" transform="translate(${x} ${y})"><circle class="z" r="27" fill="transparent"/>${ICO[t](o.f || (t === 'rt' ? '#e30613' : t === 'nube' ? '#5f6166' : '#2b2b2e'))}${t === 'punto' ? tx(0, 5, s, 14, '#fff', 700) : s ? tx(0, t === 'nube' ? 4 : 32, s, t === 'nube' ? 10.5 : 12.5, '#2b2b2e', 700) : ''}</g>`).join('')}${extra}</svg>`;
  };

  /* Diagrama de cajas. cajas: [[id, x, y, ancho, alto, texto, {f, c, s}]], enlaces: [[a, b, {c, g, d}]]. Con id vacío la caja no se puede tocar. */
  const cajas = (w, h, lista, enlaces = [], alt = 'Diagrama') => {
    const N = Object.fromEntries(lista.map(b => [b[0], b]));
    return `<svg class="red" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(alt)}">${enlaces.map(([a, b, o = {}]) => { const p = N[a], q = N[b], x1 = p[1] + p[3] / 2, y1 = p[2] + p[4] / 2, x2 = q[1] + q[3] / 2, y2 = q[2] + q[4] / 2; return `<path d="${o.recta || Math.abs(y1 - y2) < 5 ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`}" fill="none" stroke="${o.c || '#8b8d92'}" stroke-width="${o.g || 2.5}" ${o.d ? 'stroke-dasharray="6 5"' : ''}/>`; }).join('')}${lista.map(([id, x, y, a, b, t, o = {}]) => { const L = String(t).split('|'), z = o.z || 13; return `<g ${/^_/.test(id) ? '' : `data-n="${esc(id)}"`}><rect class="z" x="${x}" y="${y}" width="${a}" height="${b}" rx="7" fill="${o.f || '#fff'}" stroke="${o.s || '#c9cbd0'}" stroke-width="2"/>${L.map((l, i) => `<text x="${x + a / 2}" y="${y + b / 2 + z * .35 + (i - (L.length - 1) / 2) * (z + 3)}" font-size="${z}" font-weight="700" text-anchor="middle" fill="${o.c || '#2b2b2e'}">${esc(l)}</text>`).join('')}</g>`; }).join('')}</svg>`;
  };

  /* Dinámica: controles deslizantes. retos: [{t, nota?, controles:[{id, n, min, max, paso, u} | {id, n, ops:[[k, n]]}], ini, evaluar(v) -> {vista, ok, msg}, sol, e}] */
  const deslizar = (retos, { valor = 15 } = {}) => {
    const f = (zona, api) => {
      let i = 0;
      const uno = () => {
        if (i >= retos.length) return api.terminar();
        const C = retos[i], v = { ...C.ini }; let intentos = 0, listo = false; api.parcial(i / retos.length);
        zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div>${C.nota ? `<p class="guia">${esc(C.nota)}</p>` : ''}<div class="lab"><div class="panel">${C.controles.map(c => c.ops ? `<div class="grupo"><h3>${esc(c.n)}</h3><div class="ops chicas">${c.ops.map(([k, n]) => `<button class="op" data-c="${c.id}" data-v="${esc(k)}">${esc(n)}</button>`).join('')}</div></div>` : `<label class="desl"><span>${esc(c.n)}</span><output data-o="${c.id}"></output><input type="range" data-r="${c.id}" min="${c.min}" max="${c.max}" step="${c.paso || 1}" value="${v[c.id]}"></label>`).join('')}</div><div class="panel fijo"><div class="vista-sim"></div><div class="out" role="status"></div><div class="fila"><button class="btn probar">Comprobar</button><button class="btn sec sol" hidden>Ver una solución</button></div></div></div>`;
        subir(zona);
        const pintar = () => { C.controles.forEach(c => { if (c.ops) zona.querySelectorAll(`[data-c="${c.id}"]`).forEach(b => { const s = b.dataset.v === String(v[c.id]); b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); }); else { $(`[data-r="${c.id}"]`, zona).value = v[c.id]; $(`[data-o="${c.id}"]`, zona).textContent = c.f ? c.f(v[c.id]) : `${v[c.id].toLocaleString('es-MX')} ${c.u || ''}`; } }); $('.vista-sim', zona).innerHTML = C.evaluar(v).vista; };
        zona.querySelectorAll('[data-r]').forEach(r => r.oninput = () => { v[r.dataset.r] = +r.value; $('.out', zona).innerHTML = ''; pintar(); });
        zona.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { v[b.dataset.c] = b.dataset.v; $('.out', zona).innerHTML = ''; pintar(); });
        const acabar = p => { listo = true; if (p) api.sumar(p); zona.querySelectorAll('[data-r],[data-c]').forEach(b => b.disabled = true); $('.sol', zona).hidden = true; const b = $('.probar', zona); b.textContent = i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'; b.onclick = () => { i++; uno(); }; b.scrollIntoView({ block: 'nearest' }); };
        $('.probar', zona).onclick = () => { const r = C.evaluar(v); intentos++; $('.out', zona).innerHTML = respuesta(r.ok, r.ok ? 'Funciona' : 'Todavía no', r.ok ? C.e : r.msg); if (r.ok) acabar(intentos === 1 ? valor : Math.ceil(valor / 2)); else if (intentos > 1) $('.sol', zona).hidden = false; };
        $('.sol', zona).onclick = () => { Object.assign(v, C.sol); pintar(); $('.out', zona).innerHTML = respuesta(true, 'Una solución posible', C.e); acabar(0); };
        pintar();
      };
      uno();
    };
    return Object.assign(f, { max: retos.length * valor, prueba: z => { for (const C of retos) { if (C.evaluar(C.ini).ok) throw Error('ya resuelto: ' + C.t); for (const k in C.sol) { const r = $(`[data-r="${k}"]`, z); if (r) { r.value = C.sol[k]; r.oninput(); } else z.querySelector(`[data-c="${k}"][data-v="${C.sol[k]}"]`).click(); } $('.probar', z).click(); if ($('.out .no', z)) throw Error('solución inválida: ' + C.t + ' ' + $('.out', z).textContent); $('.probar', z).click(); } } });
  };

  /* Dinámica: tocar un diagrama. escenas: [{t, svg, preguntas:[{q, r: id o [ids], e}]}] */
  const mapa = (escenas, { valor = 5 } = {}) => {
    const lista = escenas.flatMap(s => s.preguntas.map(p => ({ ...p, s })));
    const f = (zona, api) => {
      let i = 0;
      const una = () => {
        if (i >= lista.length) return api.terminar();
        const p = lista[i], bien = [].concat(p.r); api.parcial(i / lista.length);
        zona.innerHTML = `<div class="reto obj"><small>${esc(p.s.t)}. Paso ${i + 1} de ${lista.length}</small><strong style="font-size:21px">${esc(p.q)}</strong></div><div class="lab mapa"><div class="panel">${p.svg || p.s.svg}</div><div class="pie"><p class="nota">Toca la parte correcta del diagrama.</p></div></div>`;
        subir(zona);
        const ns = [...zona.querySelectorAll('[data-n]')];
        ns.forEach(n => { n.setAttribute('tabindex', 0); n.setAttribute('role', 'button'); const pulsar = () => {
          if (n.dataset.listo) return; ns.forEach(x => { x.dataset.listo = 1; if (bien.includes(x.dataset.n)) x.classList.add('si'); });
          const ok = bien.includes(n.dataset.n); if (ok) api.sumar(valor); else n.classList.add('mal');
          $('.pie', zona).innerHTML = respuesta(ok, ok ? 'Correcto' : 'No es ahí', p.e) + `<button class="btn">${i + 1 < lista.length ? 'Siguiente' : 'Terminar nivel'}</button>`;
          const b = $('.pie .btn', zona); b.onclick = () => { i++; una(); }; b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
        }; n.onclick = pulsar; n.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pulsar(); } }; });
      };
      una();
    };
    return Object.assign(f, { max: lista.length * valor, prueba: z => { for (const p of lista) { z.querySelector(`[data-n="${[].concat(p.r)[0]}"]`).onclick(); if ($('.pie .no', z)) throw Error('mapa ' + p.q); $('.pie .btn', z).click(); } } });
  };

  /* Dinámica: colocar piezas en huecos. tableros: [{t, huecos:[{n, d, r, e}], piezas:[texto], repetir?, vista?(puestas)}], r es el índice de la pieza */
  const colocar = (tableros, { valor = 5 } = {}) => {
    const f = (zona, api) => {
      let t = 0;
      const uno = () => {
        if (t >= tableros.length) return api.terminar();
        const C = tableros[t], puestas = {}, orden = barajar(C.piezas.map((_, k) => k)); let act = 0, falla = false;
        const pintar = aviso => {
          const listo = Object.keys(puestas).length === C.huecos.length; api.parcial((t + Object.keys(puestas).length / C.huecos.length) / tableros.length);
          const usadas = Object.values(puestas);
          zona.innerHTML = `<div class="reto"><small>Tablero ${t + 1} de ${tableros.length}</small><strong>${esc(C.t)}</strong></div>${C.vista ? `<div class="vista-col">${C.vista(puestas)}</div>` : ''}<div class="lab"><div class="huecos">${C.huecos.map((h, k) => `<button class="hueco ${k in puestas ? 'puesta' : k === act ? 'turno' : ''}" data-h="${k}" ${k in puestas ? 'disabled' : ''}><span>${esc(h.n)}${h.d ? `<small>${esc(h.d)}</small>` : ''}</span><b>${k in puestas ? esc(C.piezas[puestas[k]]) : k === act ? 'Elige una pieza' : 'Vacío'}</b></button>`).join('')}</div><div class="fijo">${aviso || '<p class="nota">Toca un lugar y después la pieza que va ahí.</p>'}${listo ? `<button class="btn">${t + 1 < tableros.length ? 'Siguiente tablero' : 'Terminar nivel'}</button>` : `<div class="ops chicas">${orden.filter(k => C.repetir || !usadas.includes(k)).map(k => `<button class="op" data-p="${k}">${esc(C.piezas[k])}</button>`).join('')}</div>`}</div></div>`;
          zona.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { act = +b.dataset.h; falla = false; pintar(); });
          zona.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
            const h = C.huecos[act];
            if (+b.dataset.p === h.r) { api.sumar(falla ? Math.floor(valor / 2) : valor); falla = false; puestas[act] = h.r; const s = C.huecos.findIndex((_, k) => !(k in puestas)); act = s; pintar(respuesta(true, 'Bien colocado', h.e)); }
            else { falla = true; b.disabled = true; b.classList.add('no'); $('.resp', zona)?.remove(); $('.fijo', zona).prepend(nodo(respuesta(false, 'Ahí no va', h.p || C.pista || 'Lee otra vez qué hace ese lugar.'))); }
          });
          if (listo) { const b = $('.fijo .btn', zona); b.onclick = () => { t++; uno(); }; b.focus({ preventScroll: true }); }
        };
        pintar(); subir(zona);
      };
      uno();
    };
    return Object.assign(f, { max: tableros.reduce((a, c) => a + c.huecos.length, 0) * valor, prueba: z => { for (const C of tableros) { C.huecos.forEach(h => { z.querySelector(`[data-p="${h.r}"]`).click(); if ($('.resp.no', z)) throw Error('colocar ' + h.n); }); $('.fijo .btn', z).click(); } } });
  };

  /* Dinámica: rondas con un diagrama que cambia. partidas: [{t, pasos:[{q, vista, despues?, o:[correcta, ...], e, fijo?}]}] */
  const rondas = (partidas, { valor = 5 } = {}) => {
    const total = partidas.reduce((a, p) => a + p.pasos.length, 0);
    const f = (zona, api) => {
      let g = 0, k = 0, n = 0;
      const una = () => {
        if (g >= partidas.length) return api.terminar();
        const G = partidas[g], P = G.pasos[k]; api.parcial(n / total);
        const ops = P.o.map((t, j) => ({ t, j })), ord = P.fijo ? ops.sort((a, b) => String(a.t).localeCompare(String(b.t), 'es', { numeric: true })) : barajar(ops);
        zona.innerHTML = `<div class="reto"><small>${esc(G.t)}. Ronda ${k + 1} de ${G.pasos.length}</small><strong>${esc(P.q)}</strong></div><div class="lab mapa"><div class="panel vista-sim">${P.vista}</div><div class="pie"><div class="ops lista">${ord.map(x => `<button class="op" data-k="${x.j}">${esc(x.t)}</button>`).join('')}</div></div></div>`;
        subir(zona);
        zona.querySelectorAll('.op').forEach(b => b.onclick = () => {
          const ok = b.dataset.k == 0; if (ok) api.sumar(valor);
          if (P.despues) $('.vista-sim', zona).innerHTML = P.despues;
          zona.querySelectorAll('.op').forEach(x => { x.disabled = true; if (x.dataset.k == 0) x.classList.add('ok'); }); if (!ok) b.classList.add('no');
          $('.pie', zona).insertAdjacentHTML('beforeend', respuesta(ok, ok ? 'Correcto' : 'No es así', P.e) + `<button class="btn">${n + 1 < total ? 'Siguiente' : 'Terminar nivel'}</button>`);
          const s = $('.pie .btn', zona); s.onclick = () => { n++; k++; if (k >= G.pasos.length) { k = 0; g++; } una(); }; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' });
        });
      };
      una();
    };
    return Object.assign(f, { max: total * valor, prueba: z => { for (let i = 0; i < total; i++) { $('.op[data-k="0"]', z).click(); $('.pie .btn', z).click(); } } });
  };

  window.INSUCO = { red, cajas, deslizar, mapa, colocar, rondas, iniciar, cuestionario, clasificar, ordenar, encontrar, simulador, codigo, calcular, tabla, barra, respuesta, barajar, subir, esc, nodo };
})();
