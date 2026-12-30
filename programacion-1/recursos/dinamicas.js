/* Dinámicas para las actividades de los libros. Se apoya en motor.js y trae un editor que ejecuta HTML, CSS y JavaScript. */
(() => {
  const M = INSUCO, { esc, respuesta, subir, tabla } = M;
  const RUTA = document.currentScript.src.replace(/dinamicas\.js.*$/, '');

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

  /* Dinámica: escribir HTML, CSS o JavaScript y ejecutarlo de verdad en un marco aislado.
     retos: {t, guia, len:'html'|'css'|'js', sol, pista, e, pruebas:[[nombre, funcion]], ini?, html?, css?, doc?, lib?:['bootstrap'|'vue'|'tailwind'], prep?, alto?, usa?:[[regex, mensaje]]}
     Las funciones de prueba corren dentro del marco. Ahí tienen $, $$, est, clic, escribir, tecla, pausa, salida y codigo. */
  const LIBS = { bootstrap: `<link rel="stylesheet" href="${RUTA}lib/bootstrap.min.css"><script src="${RUTA}lib/bootstrap.bundle.min.js"><\/script>`, vue: `<script src="${RUTA}lib/vue.global.prod.js"><\/script>`, tailwind: `<script src="${RUTA}lib/tailwind.js"><\/script>` };
  const BASE = 'body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#2b2b2e}button,input,select,textarea{font:inherit}';
  /* Agrega un contador a cada ciclo para detener los que no terminan */
  const vigilar = js => {
    let o = '', i = 0;
    const cadena = q => { let k = i + 1; while (k < js.length && js[k] !== q) k += js[k] === '\\' ? 2 : 1; const s = js.slice(i, k + 1); i = k + 1; return s; };
    while (i < js.length) {
      const c = js[i];
      if ('"\'`'.includes(c)) { o += cadena(c); continue; }
      if (js.startsWith('//', i)) { const k = js.indexOf('\n', i), f = k < 0 ? js.length : k; o += js.slice(i, f); i = f; continue; }
      if (js.startsWith('/*', i)) { const k = js.indexOf('*/', i), f = k < 0 ? js.length : k + 2; o += js.slice(i, f); i = f; continue; }
      const m = /^(for|while)\s*(?=\()|^do\s*(?=\{)/.exec(js.slice(i, i + 40));
      if (m && !/[\w$.]/.test(js[i - 1] || ' ')) {
        o += m[0]; i += m[0].length;
        if (m[1]) { let n = 0; do { const x = js[i]; if ('"\'`'.includes(x)) { o += cadena(x); continue; } if (x === '(') n++; if (x === ')') n--; o += x; i++; } while (n && i < js.length); const e = /^\s*/.exec(js.slice(i))[0]; o += e; i += e.length; }
        if (js[i] === '{') { o += '{__ciclo();'; i++; }
        continue;
      }
      o += c; i++;
    }
    return o;
  };
  const traduceJS = m => [
    [/(\S+) is not defined/, 'No existe $1. Revisa cómo se escribe y si lo declaraste antes.'], [/Assignment to constant variable/, 'Una constante no puede recibir otro valor. Usa let si va a cambiar.'],
    [/Cannot (?:read|set) properties of (null|undefined).*?'(.+?)'.*/, 'Se intentó usar $2 sobre $1. Quizá el selector no encontró nada.'], [/(\S+) is not a function/, '$1 no es una función. Revisa el nombre del método.'],
    [/Identifier '(.+?)' has already been declared/, '$1 ya fue declarada.'], [/Unexpected end of input/, 'Falta cerrar una llave o un paréntesis.'], [/missing \) after argument list/, 'Falta cerrar un paréntesis.'], [/Unexpected token '?(.+?)'?$/, 'Hay un error de escritura cerca de $1.'], [/Invalid or unexpected token/, 'Hay un símbolo inesperado. Revisa que las comillas cierren.']
  ].reduce((t, [r, x]) => t === m && r.test(m) ? m.replace(/^Uncaught (\w+: )?/, '').replace(r, x) : t, m);
  const web = (retos, { valor = 15 } = {}) => Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= retos.length) return api.terminar();
      const C = retos[i], len = C.len || 'js', nombre = { html: 'HTML', css: 'CSS', js: 'JavaScript' }[len]; let ayuda = false, listo = false, turno = 0; api.parcial(i / retos.length);
      const teclas = { html: ['<', '>', '/', '=', '"', '-'], css: ['{', '}', ':', ';', '.', '#', '-', '(', ')'], js: ['{', '}', '(', ')', ';', '=', "'", '`', '$', '.', '>', '[', ']'] }[len];
      const dado = [len !== 'html' && C.html && C.ver !== false ? ['HTML que ya está en la página', C.html] : 0, len === 'js' && C.css && C.verCss ? ['CSS que ya está en la página', C.css] : 0].filter(Boolean);
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${retos.length}</small><strong>${esc(C.t)}</strong></div><p class="guia">${esc(C.guia)}</p>${dado.map(([n, t]) => `<details class="dado"${t.length < 420 ? ' open' : ''}><summary>${n}</summary><pre class="cod">${esc(t)}</pre></details>`).join('')}<div class="lab editor"><div><label class="campo">Tu código ${nombre}<textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" rows="${Math.min(20, Math.max(6, C.sol.split('\n').length + 1))}"></textarea></label><div class="teclas" aria-label="Teclas rápidas">${teclas.map(k => `<button type="button" data-t="${esc(k)}">${esc(k)}</button>`).join('')}</div><div class="fila" style="margin-bottom:16px"><button class="btn correr">Ejecutar</button><button class="btn sec pista">Pista</button><button class="btn sec sol">Ver solución</button></div></div><div><p class="campo" style="margin-bottom:5px">Resultado</p><iframe title="Resultado de tu código" sandbox="allow-scripts allow-forms" style="height:${C.alto || 220}px"></iframe><div class="consola" hidden><b>Consola</b><pre></pre></div><ul class="pruebas" aria-live="polite">${C.pruebas.map(([n]) => `<li>${esc(n)}</li>`).join('')}</ul><div class="pie"></div></div></div>`;
      subir(zona);
      const $ = s => zona.querySelector(s), ta = $('textarea'), marco = $('iframe'); ta.value = C.ini || '';
      const pagina = (texto, ficha, probar) => {
        const cierra = s => s.replace(/<\/script/gi, '<\\/script');
        const antes = `<script>(()=>{const T=${ficha};let n=0;const S=window.__salida=[];const di=a=>typeof a==='string'?a:a instanceof Error?a.message:a===undefined?'undefined':typeof a==='function'?'[función]':a instanceof Element?'<'+a.tagName.toLowerCase()+'>':typeof a==='object'&&a?JSON.stringify(a):String(a);for(const k of['log','info','warn','error'])console[k]=(...a)=>{S.push(a.map(di).join(' '))};window.__err=null;const mal=m=>{window.__err??=m;};addEventListener('error',e=>{if(e.message)mal(e.message)});addEventListener('unhandledrejection',e=>mal(e.reason?.message||String(e.reason)));window.__ciclo=()=>{if(++n>200000)throw Error('Un ciclo no termina. Revisa su condición.')};addEventListener('submit',e=>{if(!e.defaultPrevented){window.__envio=true;e.preventDefault()}});addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(a)e.preventDefault()});window.__fin=r=>parent.postMessage({ficha:T,r,err:window.__err,salida:S.slice(0,60)},'*')})()<\/script>`;
        const pru = `<script>(async()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],est=(s,p)=>getComputedStyle(typeof s==='string'?document.querySelector(s):s)[p],pausa=(ms=30)=>new Promise(r=>setTimeout(r,ms)),clic=async s=>{(typeof s==='string'?document.querySelector(s):s).click();await pausa()},escribir=async(s,v)=>{const e=document.querySelector(s);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));await pausa()},tecla=async(k,s)=>{(s?document.querySelector(s):document).dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));await pausa()},salida=window.__salida,codigo=${cierra(JSON.stringify(texto)).replace(/<!--/g, '<\\!--')};await pausa(${C.espera || 60});const r=[];if(${probar})for(const f of [${cierra(C.pruebas.map(p => p[1].toString()).join(',\n'))}]){try{r.push(!!await f())}catch(e){r.push(false)}}window.__fin(r)})()<\/script>`;
        const libs = (C.lib || []).map(l => LIBS[l]).join('');
        const js = len === 'js' ? texto : '', guion = (C.prep ? `<script>${cierra(C.prep)}<\/script>` : '') + (js ? `<script>${cierra(vigilar(js))}<\/script>` : '');
        if (C.doc) return texto + antes + pru;
        return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${antes}${(C.lib || []).some(l => l !== 'vue') ? '' : `<style>${BASE}</style>`}${libs}<style>${C.css || ''}\n${len === 'css' ? texto : ''}</style></head><body>${len === 'html' ? texto : C.html || ''}${guion}${pru}</body></html>`;
      };
      const correr = probar => new Promise(bien => {
        const ficha = ++turno; let reloj;
        const oir = ev => { if (ev.source !== marco.contentWindow || ev.data?.ficha !== ficha) return; fin(ev.data); };
        const fin = d => { clearTimeout(reloj); removeEventListener('message', oir); bien(d); };
        addEventListener('message', oir); reloj = setTimeout(() => fin(null), 9000);
        marco.srcdoc = pagina(ta.value, ficha, probar);
      });
      const mostrar = d => {
        const c = $('.consola'), l = [...(d?.salida || [])]; if (d?.err) l.push('Error: ' + traduceJS(d.err));
        c.hidden = !l.length; c.querySelector('pre').textContent = l.join('\n');
      };
      const probar = async () => {
        const b = $('.correr'); b.disabled = true; $('.pie').innerHTML = listo ? $('.pie').innerHTML : '';
        const d = await correr(true); if (!b.isConnected) return; b.disabled = false; mostrar(d);
        const r = d?.r || C.pruebas.map(() => false), lis = [...zona.querySelectorAll('.pruebas li')]; lis.forEach((x, k) => x.classList.toggle('ok', !!r[k]));
        const falta = (C.usa || []).find(([x]) => !x.test(ta.value)), vacio = !ta.value.trim(), ok = !vacio && d && r.every(Boolean) && !falta;
        if (listo) return;
        if (ok) {
          listo = true; api.sumar(ayuda === 'sol' ? 0 : ayuda ? Math.ceil(valor * .7) : valor);
          $('.pie').innerHTML = respuesta(true, 'Reto cumplido', C.e) + `<button class="btn">${i + 1 < retos.length ? 'Siguiente reto' : 'Terminar nivel'}</button>`;
          const s = $('.pie .btn'); s.onclick = () => { i++; uno(); }; s.focus({ preventScroll: true });
        } else $('.pie').innerHTML = respuesta(false, 'Todavía no', vacio ? 'Escribe tu código antes de ejecutar.' : !d ? 'La página no respondió. Revisa si algún ciclo no termina.' : d.err ? traduceJS(d.err) : falta && r.every(Boolean) ? falta[1] : 'Falta: ' + C.pruebas[r.findIndex(x => !x)][0].toLowerCase() + '.');
        $('.pie').scrollIntoView({ block: 'nearest' });
      };
      $('.correr').onclick = probar;
      $('.pista').onclick = () => { ayuda ||= true; if (!listo) $('.pie').innerHTML = respuesta(true, 'Pista', C.pista); };
      $('.sol').onclick = () => { if (!listo) ayuda = 'sol'; ta.value = C.sol; probar(); };
      zona.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { ta.setRangeText(b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.focus(); });
      ta.onkeydown = ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); probar(); } };
      correr(false).then(d => { if (d && turno === 1 && !d.err) mostrar(d); });
    };
    uno();
  }, { tipo: 'web', datos: retos, max: retos.length * valor });

  /* niveles: [nombre, insignia, resumen, guía, dinámica] */
  const actividad = a => M.iniciar({ ...a, niveles: a.niveles.map(([nombre, insignia, resumen, guia, montar]) => ({ nombre, insignia, resumen, guia, montar })) });
  window.DIN = { actividad, clasificar, cuestionario, ordenar, simular, encontrar: M.encontrar, ficha, lineas, web, rejilla, barra: M.barra, esc };
})();
