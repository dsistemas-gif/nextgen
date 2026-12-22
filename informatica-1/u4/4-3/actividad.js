(() => {
  const { iniciar, cuestionario, clasificar, respuesta, esc, subir } = INSUCO;
  const TIPOS = { '': 'Elige un tipo', corta: 'Respuesta corta', parrafo: 'Párrafo', opcion: 'Opción múltiple', casillas: 'Casillas', escala: 'Escala', fecha: 'Fecha' };
  const REGLAS = { '': 'Sin regla', diez: 'Exactamente 10 dígitos', correo: 'Formato de correo', rango: 'Número entre 1 y 4' };
  const RX = { diez: [/^\d{10}$/, 'Escribe 10 dígitos, sin espacios.'], correo: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Escribe un correo como nombre@ejemplo.mx.'], rango: [/^[1-4]$/, 'Escribe un número del 1 al 4.'] };
  /* tipo correcto, obligatorio, regla, opciones; usar=0 significa que no debe pedirse */
  const CLIENTES = [
    { t: 'Taller de cocina, registro de asistentes', nota: 'Encargo: «Necesito saber quién viene, cómo llamarle por teléfono, qué día prefiere y qué recetas le interesan, que pueden ser varias. Los comentarios son opcionales».', bien: 'Pediste lo justo y cada campo cuida la calidad del dato.', datos: [
      { k: 'nombre', n: 'Nombre', tipo: 'corta', ob: 1, r: '' }, { k: 'tel', n: 'Teléfono', tipo: 'corta', ob: 1, r: 'diez' }, { k: 'dia', n: 'Día preferido', tipo: 'opcion', ob: 1, r: '', op: ['Sábado', 'Domingo'] }, { k: 'rec', n: 'Recetas que te interesan', tipo: 'casillas', ob: 0, r: '', libre: 1, op: ['Pan', 'Sopas', 'Postres'] }, { k: 'com', n: 'Comentarios', tipo: 'parrafo', ob: 0, r: '' }, { k: 'curp', n: 'CURP', usar: 0 }] },
    { t: 'Restaurante, reservación de mesa', nota: 'Encargo: «Las mesas son para 4 personas como máximo. Quiero la fecha exacta, confirmar por correo y saber cómo calificaron su visita anterior, si es que tuvieron una».', bien: 'La regla de 1 a 4 evita reservaciones imposibles y el campo de fecha, confusiones.', datos: [
      { k: 'fecha', n: 'Fecha', tipo: 'fecha', ob: 1, r: '' }, { k: 'per', n: 'Número de personas', tipo: 'corta', ob: 1, r: 'rango' }, { k: 'mail', n: 'Correo electrónico', tipo: 'corta', ob: 1, r: 'correo' }, { k: 'cal', n: 'Califica tu visita anterior', tipo: 'escala', ob: 0, r: '' }, { k: 'ing', n: 'Ingreso mensual', usar: 0 }, { k: 'sal', n: 'Padecimientos médicos', usar: 0 }] }
  ];
  const constructor = Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= CLIENTES.length) return api.terminar();
      const C = CLIENTES[i], est = Object.fromEntries(C.datos.map(d => [d.k, { usar: false, tipo: '', ob: false, r: '' }])); let intentos = 0, listo = false; api.parcial(i / 2);
      const sel = (k, c, O) => `<select data-k="${k}" data-c="${c}" aria-label="${c === 'tipo' ? 'Tipo de campo' : 'Regla'}">${Object.entries(O).map(([v, n]) => `<option value="${v}">${n}</option>`).join('')}</select>`;
      zona.innerHTML = `<div class="reto"><small>Cliente ${i + 1} de 2</small><strong>${esc(C.t)}</strong></div><p class="nota">${esc(C.nota)}</p><div class="taller-f"><div><h3>Diseño</h3>${C.datos.map(d => `<div class="fila-f"><label class="chk"><input type="checkbox" data-k="${d.k}" data-c="usar">${esc(d.n)}</label><div class="ajuste" hidden>${sel(d.k, 'tipo', TIPOS)}${sel(d.k, 'r', REGLAS)}<label class="chk"><input type="checkbox" data-k="${d.k}" data-c="ob">Obligatorio</label></div></div>`).join('')}</div><div><h3>Vista previa que funciona</h3><form class="previa" novalidate></form></div></div><p><button class="btn ver">Entregar al cliente</button></p><div class="pie"></div>`;
      subir(zona);
      const previa = zona.querySelector('.previa');
      const campo = d => { const e = est[d.k], n = `name="${d.k}"`, op = d.op || ['Opción 1', 'Opción 2']; return ({ '': '<span class="nota">Falta elegir el tipo</span>', corta: `<input ${n}>`, parrafo: `<textarea ${n} rows="2"></textarea>`, fecha: `<input type="date" ${n}>`, opcion: op.map(o => `<label class="chk"><input type="radio" ${n} value="${o}">${o}</label>`).join(''), casillas: op.map(o => `<label class="chk"><input type="checkbox" ${n} value="${o}">${o}</label>`).join(''), escala: `<div class="escala">${[1, 2, 3, 4, 5].map(o => `<label>${o}<input type="radio" ${n} value="${o}"></label>`).join('')}</div>` })[e.tipo]; };
      const pinta = () => { const v = C.datos.filter(d => est[d.k].usar); previa.innerHTML = v.length ? v.map(d => `<div class="preg"><b>${esc(d.n)}${est[d.k].ob ? ' <span class="ob">(obligatorio)</span>' : ''}</b>${campo(d)}<span class="err" role="alert"></span></div>`).join('') + '<button class="btn sec">Enviar respuesta de prueba</button><p class="env" role="status"></p>' : '<p class="nota">Marca los datos que vas a pedir. Aquí aparecerá tu formulario.</p>'; };
      previa.onsubmit = ev => { ev.preventDefault(); const fd = new FormData(previa); let mal = 0; C.datos.filter(d => est[d.k].usar).forEach((d, j) => { const e = est[d.k], v = fd.getAll(d.k).join(', ').trim(), x = previa.querySelectorAll('.err')[j]; x.textContent = e.ob && !v ? 'Esta pregunta es obligatoria.' : e.r && v && !RX[e.r][0].test(v) ? RX[e.r][1] : ''; if (x.textContent) mal++; }); previa.querySelector('.env').textContent = mal ? '' : 'Respuesta registrada. Así la vería tu cliente en su hoja.'; };
      zona.querySelector('.taller-f').onchange = ev => { const { k, c } = ev.target.dataset; if (!k || listo) return; est[k][c] = ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value; if (c === 'usar') ev.target.closest('.fila-f').querySelector('.ajuste').hidden = !ev.target.checked; pinta(); };
      zona.querySelector('.ver').onclick = () => {
        if (listo) { i++; return uno(); }
        intentos++; const f = [];
        for (const d of C.datos) { const e = est[d.k]; if (d.usar === 0) { if (e.usar) f.push(`«${d.n}» no hace falta para este servicio. Quítalo.`); continue; } if (!e.usar) { f.push(`Falta pedir «${d.n}».`); continue; } if (e.tipo !== d.tipo) f.push(`Revisa el tipo de campo de «${d.n}».`); else if (d.r !== e.r) f.push(d.r ? `«${d.n}» acepta cualquier texto. Agrega una regla.` : `La regla de «${d.n}» impediría respuestas válidas.`); if (!d.libre && !!d.ob !== e.ob) f.push(d.ob ? `Sin «${d.n}» el servicio no funciona. Hazlo obligatorio.` : `«${d.n}» debería ser opcional.`); }
        const p = zona.querySelector('.pie');
        if (!f.length) { listo = true; api.sumar(intentos === 1 ? 30 : intentos === 2 ? 22 : 15); p.innerHTML = respuesta(true, 'Cliente satisfecho', C.bien); zona.querySelector('.ver').textContent = i ? 'Terminar nivel' : 'Siguiente cliente'; }
        else p.innerHTML = respuesta(false, f.length === 1 ? 'Falta un detalle' : `Hay ${f.length} detalles por resolver`, f.slice(0, 2).join(' '));
      };
      pinta();
    };
    uno();
  }, { max: 60, prueba(z) { for (const C of CLIENTES) { for (const d of C.datos) { if (d.usar === 0) continue; const set = (c, v) => { const x = z.querySelector(`[data-k="${d.k}"][data-c="${c}"]`); if (x.type === 'checkbox') x.checked = v; else x.value = v; x.dispatchEvent(new Event('change', { bubbles: true })); }; set('usar', true); set('tipo', d.tipo); set('r', d.r); if (d.ob) set('ob', true); } z.querySelector('.previa').requestSubmit(); if (!z.querySelector('.previa .err').textContent) throw Error('la vista previa no valida'); z.querySelector('.ver').click(); if (!z.querySelector('.resp.ok')) throw Error(z.querySelector('.pie').textContent); if (C === CLIENTES[0]) z.querySelector('.ver').click(); } z.querySelector('.ver').click(); } });

  /* Laboratorio de expresiones regulares */
  const PAT = [
    { t: 'Código postal: exactamente 5 cifras', si: ['56334', '01000', '90210'], no: ['5633', '563341', '56-34', 'cinco'], sol: '^[0-9]{5}$', p: 'Empieza con ^, indica una cifra con [0-9], la cantidad con {5} y termina con $.', e: 'El inicio y el final impiden que sobren caracteres.' },
    { t: 'Matrícula: una letra mayúscula y 4 cifras', si: ['A1234', 'Z0001'], no: ['a1234', '1234A', 'AB123', 'A12345'], sol: '^[A-Z][0-9]{4}$', p: '[A-Z] es una mayúscula. Después van las cifras.', e: 'Cada parte del patrón describe una parte de la matrícula.' },
    { t: 'Talla: S, M, L o XL', si: ['S', 'M', 'L', 'XL'], no: ['XS', 's', 'SML', '32'], sol: '^(S|M|L|XL)$', p: 'La barra vertical significa «o». Agrupa las opciones entre paréntesis.', e: 'En este caso sería mejor una lista desplegable. La mejor validación es no tener que escribir.' }
  ];
  const patrones = Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= PAT.length) return api.terminar();
      const P = PAT[i]; let intentos = 0, listo = false; api.parcial(i / PAT.length);
      zona.innerHTML = `<div class="reto"><small>Patrón ${i + 1} de ${PAT.length}</small><strong>${esc(P.t)}</strong></div><form class="formula"><label class="campo">Expresión regular<input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="^...$"></label><button class="btn">Probar patrón</button></form><div class="muestras"></div><div class="pie"></div>`; subir(zona);
      const inp = zona.querySelector('input'), caja = zona.querySelector('.muestras');
      const revisa = () => { let r = null; try { if (inp.value.trim()) r = new RegExp(inp.value.trim()); } catch { } const f = (s, si) => { const v = r ? r.test(s) === si : null; return `<li class="${v === null ? '' : v ? 'ok' : 'mal'}"><code>${esc(s)}</code><span>${v === null ? 'Sin probar' : r.test(s) ? 'Aceptado' : 'Rechazado'}</span></li>`; }; caja.innerHTML = `<div><b>Debe aceptar</b><ul>${P.si.map(s => f(s, true)).join('')}</ul></div><div><b>Debe rechazar</b><ul>${P.no.map(s => f(s, false)).join('')}</ul></div>`; return !!r && P.si.every(s => r.test(s)) && P.no.every(s => !r.test(s)); };
      inp.oninput = () => !listo && revisa(); revisa();
      zona.querySelector('form').onsubmit = ev => { ev.preventDefault(); if (listo) { i++; return uno(); } intentos++; const ok = revisa(); if (ok) { listo = true; inp.readOnly = true; api.sumar(intentos === 1 ? 10 : 6); zona.querySelector('form .btn').textContent = i + 1 < PAT.length ? 'Siguiente patrón' : 'Terminar nivel'; } zona.querySelector('.pie').innerHTML = ok ? respuesta(true, 'El patrón funciona', P.e) : respuesta(false, 'Alguna muestra no pasa como debería', P.p + (intentos > 2 ? ` Una solución es ${P.sol}` : '')); };
    };
    uno();
  }, { max: 30, prueba(z) { for (const P of PAT) { z.querySelector('input').value = P.sol; z.querySelector('form').requestSubmit(); if (!z.querySelector('.resp.ok')) throw Error(P.t); z.querySelector('form').requestSubmit(); } } });

  iniciar({
    id: '4.3', unidad: 'Unidad IV. Formularios digitales', tema: 'Aplicaciones para crear formularios online', titulo: 'Constructor de formularios',
    intro: 'Abre tu estudio. Construirás formularios que funcionan, escribirás reglas y elegirás la aplicación adecuada para cada cliente.',
    logro: 'Construyes, validas y publicas formularios con criterio. Completaste la Unidad IV.',
    niveles: [
      { nombre: 'Atiende a dos clientes', insignia: 'Estudio abierto', resumen: 'Construye un formulario con vista previa funcional.', guia: 'Marca solo los datos necesarios y ajusta cada campo. Puedes contestar la vista previa para probarla.', montar: constructor },
      { nombre: 'Laboratorio de patrones', insignia: 'Regla de oro', resumen: 'Escribe tres expresiones regulares.', guia: 'Las muestras se revisan mientras escribes.', montar: patrones },
      { nombre: '¿Qué aplicación conviene?', insignia: 'Criterio técnico', resumen: 'Recomienda herramientas según la necesidad.', guia: 'Considera costo, volumen, funciones y cuentas disponibles.', montar: clasificar([{ n: 'Google Forms', d: 'Gratuita y sencilla' }, { n: 'Microsoft Forms', d: 'Para quien usa Microsoft 365' }, { n: 'Jotform', d: 'Pagos y firmas' }, { n: 'LimeSurvey', d: 'Investigación y servidor propio' }], [
        { t: 'Encuesta escolar de 300 personas, sin presupuesto y con cuentas de Gmail', g: 0, e: 'No tiene costo y guarda en Hojas de cálculo.' }, { t: 'Solicitudes internas de una empresa que trabaja en Teams', g: 1, e: 'Usa las cuentas y permisos existentes.' }, { t: 'Pedidos con anticipo pagado en línea', g: 2, e: 'Integra cobros. Revisa los límites del plan.' }, { t: 'Estudio universitario que exige guardar datos en su servidor', g: 3, e: 'Es de código abierto y puede instalarse en un servidor propio.' }, { t: 'Contrato que el cliente firma en pantalla', g: 2, e: 'Incluye campos de firma.' }, { t: 'Cuestionario de una clase en Google Classroom', g: 0, e: 'Se integra directamente con Classroom.' }, { t: 'Resultados que deben abrirse en el Excel corporativo de Microsoft 365', g: 1, e: 'La conexión con Excel es directa.' }]) },
      { nombre: 'Publica sin sorpresas', insignia: 'Lanzamiento seguro', resumen: 'Ocho decisiones antes y después de publicar.', guia: 'Elige la mejor respuesta.', montar: cuestionario([
        { q: '¿Qué vínculo envías a quienes responderán?', o: ['El vínculo para responder', 'El vínculo de edición', 'El de la hoja de respuestas', 'El de tu Drive'], e: 'Con el de edición podrían cambiar tus preguntas.' },
        { q: '¿Cómo compruebas qué verá el público?', o: ['Abriendo el vínculo en una ventana de incógnito', 'Mirando el editor', 'Preguntando después', 'Imprimiéndolo'], e: 'Así no usas tus permisos de propietario.' },
        { caso: 'Esperas 350 registros y usarás una cuenta personal gratuita de Microsoft Forms.', q: '¿Qué riesgo hay?', o: ['Se detendrá en 200 respuestas', 'Ninguno', 'Solo acepta 10 preguntas', 'No funciona en celular'], e: 'Microsoft indica 200 respuestas por formulario para cuentas gratuitas.' },
        { q: '¿Qué tipo de pregunta permite saltar a otra sección en Google Forms?', o: ['Opción múltiple o lista desplegable', 'Párrafo', 'Fecha', 'Cuadrícula'], e: 'Son las únicas dos, según la ayuda de Google.' },
        { q: '¿Qué haces con las respuestas de prueba?', o: ['Eliminarlas antes de abrir', 'Contarlas', 'Publicarlas', 'Duplicarlas'], e: 'Alterarían los resultados.' },
        { q: 'El texto de ejemplo dentro del campo sustituye a la etiqueta. ¿Es buena idea?', o: ['No, desaparece al escribir y confunde', 'Sí, ahorra espacio', 'Sí, siempre', 'Solo en computadoras'], e: 'La recomendación de accesibilidad es conservar una etiqueta visible.' },
        { caso: 'El taller tiene 30 lugares y ya van 30 registros.', q: '¿Qué corresponde?', o: ['Dejar de aceptar respuestas y explicar la lista de espera', 'Seguir recibiendo', 'Borrar el formulario', 'Eliminar los últimos registros'], e: 'Un mensaje claro evita molestias.' },
        { q: 'El evento terminó hace un año. ¿Qué haces con los teléfonos?', o: ['Eliminarlos según el plazo que informaste', 'Venderlos', 'Usarlos para otro negocio', 'Publicarlos'], e: 'La finalidad ya se cumplió.' }]) }]
  });
})();
