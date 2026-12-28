/* Dinámicas para las actividades de los libros. Se apoya en motor.js y, para ejecutar C, en c.js. */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;

  /* Atajos para escribir actividades. grupos: 'Nombre|descripción'. fichas: [texto, grupo, explicación] */
  const clasificar = (grupos, fichas) => M.clasificar(grupos.map(g => { const [n, d = ''] = g.split('|'); return { n, d }; }), fichas.map(([t, g, e]) => ({ t, g, e })));
  /* preguntas: [pregunta, correcta, otra, otra, otra, explicación] */
  const cuestionario = lista => M.cuestionario(lista.map(p => ({ q: Array.isArray(p[0]) ? p[0][0] : p[0], caso: Array.isArray(p[0]) ? p[0][1] : '', o: p.slice(1, -1), e: p.at(-1) })));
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

  /* Dinámica: escribir un programa en C y ejecutarlo en el navegador con c.js.
     retos: {t, guia, sol, pista, e, ini?, in?:[entradas], inc?:'math.h', main?, usa?:[[regex, mensaje]], arch?:{nombre: texto}, ver?:'archivo que se compara'}
     Si sol no trae main ni se da main, se completa el programa. Con main, la persona escribe solo las funciones y main queda oculto. */
  const cc = String.raw;
  const TODO = ['stdio', 'stdlib', 'string', 'math', 'ctype', 'stdbool'].map(x => `#include <${x}.h>`).join('\n') + '\n';
  const completo = (R, s) => R.main || /\bmain\s*\(/.test(s) ? s : ['stdio.h', ...(R.inc || '').split(' ').filter(Boolean)].map(x => `#include <${x}>`).join('\n') + '\n\nint main(void)\n{\n' + s.replace(/^\n+|\s+$/g, '').split('\n').map(l => l ? '    ' + l : l).join('\n') + '\n    return 0;\n}\n';
  const correrC = (R, s, entrada) => { const r = C.ejecutar(R.main ? TODO + s + '\n' + R.main : s, { entrada, archivos: { ...R.arch }, pasos: 1.5e6 }); if (R.main) { const n = s.split('\n').length; for (const x of [r.error, ...r.avisos]) if (x) { const k = 'linea' in x ? 'linea' : 'l'; x[k] = x[k] - 6 > n ? 0 : x[k] - 6; } } return r; };
  const liso = t => t.replace(/\s+/g, ' ').trim();
  const programa = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const R = retos[i], sol = completo(R, R.sol), ini = completo(R, R.ini ?? ''), casos = R.in || ['']; let ayuda = false, listo = false; api.parcial(i / retos.length);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(R.t)}</strong></div><p class="guia">${esc(R.guia)}</p>${R.arch ? Object.entries(R.arch).map(([n, t]) => `<p class="etq mono">${esc(n)}</p><pre class="cod">${esc(t)}</pre>`).join('') : ''}<div class="editor"><label class="campo">${R.main ? 'Escribe solo la función' : 'Tu programa en C'}<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" rows="${Math.max(7, sol.split('\n').length + 1)}"></textarea></label></div><div class="teclas" aria-label="Teclas rápidas">${['{', '}', '(', ')', ';', '"', '%', '&', '<', '>', '=', '[', ']', '\\n'].map(k => `<button type="button" data-t="${esc(k)}">${esc(k)}</button>`).join('')}</div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div><div class="salida" aria-live="polite"></div><div class="pie"></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s), ta = $('textarea'); ta.value = ini;
      const revisar = texto => {
        let html = '', msg = '', ok = true, visto = null; const marcas = [];
        for (const en of casos) {
          const a = correrC(R, texto, en), b = correrC(R, sol, en), donde = x => x ? `Línea ${x}. ` : '';
          if (b.error) throw Error('solución con error: ' + b.error.msg);
          let bien = !a.error && liso(a.salida) === liso(b.salida), m = '';
          if (a.error) m = donde(a.error.linea) + a.error.msg; else if (!bien) m = a.avisos.length ? donde(a.avisos[0].l) + a.avisos[0].m : !a.salida.trim() ? 'El programa terminó sin mostrar nada.' : 'La salida no es la esperada. Compara las dos pantallas.';
          else if (R.ver && liso(a.archivos[R.ver] ?? '') !== liso(b.archivos[R.ver])) { bien = false; m = a.archivos[R.ver] === undefined ? `No se creó el archivo ${R.ver}.` : `El contenido de ${R.ver} no es el esperado.`; }
          marcas.push([en, bien]); if (!bien && ok) { ok = false; msg = m; visto = [en, a, b]; } visto ??= [en, a, b];
          if (a.error && /ciclo infinito|Falta|no se ha declarado|No existe/.test(a.error.msg)) break;
        }
        const [en, a, b] = visto; if (!ok) visto = null;
        html = `${en ? `<p class="etq">Entrada: <b class="mono">${esc(en.replace(/\n/g, ' ↵ '))}</b></p>` : ''}<p class="etq">Tu pantalla</p><pre class="cod osc">${esc(a.salida.slice(0, 1500)) || '(vacía)'}</pre>${!ok && !a.error ? `<p class="etq">Pantalla esperada</p><pre class="cod osc">${esc(b.salida)}</pre>` : ''}${R.ver && a.archivos[R.ver] !== undefined ? `<p class="etq mono">${esc(R.ver)}</p><pre class="cod">${esc(a.archivos[R.ver]) || '(vacío)'}</pre>` : ''}`;
        if (casos.length > 1 && !a.error) html += `<ul class="pruebas">${marcas.map(([x, v]) => `<li class="${v ? 'ok' : ''}">Prueba con ${esc(x.replace(/\n/g, ' '))}</li>`).join('')}</ul>`;
        const falta = ok && (R.usa || []).find(([r]) => !r.test(texto.replace(/\/\/.*|\/\*[^]*?\*\//g, ''))); if (falta) { ok = false; msg = falta[1]; }
        return { html, ok, msg };
      };
      const probar = () => {
        const r = revisar(ta.value); $('.salida').innerHTML = r.html;
        if (r.ok) {
          $('.pie').innerHTML = respuesta(true, 'Programa correcto', R.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          if (!listo) { listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor); }
          const b = $('.pie .btn'); b.onclick = () => { i++; uno(); }; b.focus({ preventScroll: true });
        } else if (!listo) $('.pie').innerHTML = respuesta(false, 'Todavía no', r.msg);
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', R.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = sol; probar(); };
      zona.querySelectorAll('.teclas button').forEach(b => { b.onpointerdown = ev => ev.preventDefault(); b.onclick = () => { ta.setRangeText(b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); }; });
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
    };
    uno();
  }, { tipo: 'programa', datos: retos, max: retos.length * valor });

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, programa, cc, rejilla, barra: M.barra, esc };
})();
