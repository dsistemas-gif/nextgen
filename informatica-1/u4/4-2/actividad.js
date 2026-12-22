(() => {
  const { iniciar, cuestionario, clasificar, ordenar, respuesta, esc, subir } = INSUCO;
  const $ = n => (n < 0 ? '-' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');

  /* Simulador: tres negocios. El estudiante ajusta el proceso y decide. */
  const CASOS = [
    { t: 'Florería Las Dalias', nota: 'Recibe 400 pedidos al mes. En papel gasta 5.50 pesos por pedido entre impresión y captura.', n: 400, papel: 5.5, ok: 'digital', e: 'Con mucho volumen, el costo fijo se reparte entre cientos de pedidos.' },
    { t: 'Taller de bordado Hilo Fino', nota: 'Recibe 20 pedidos al mes. En papel gasta 5.50 pesos por pedido.', n: 20, papel: 5.5, ok: 'papel', e: 'Con 20 pedidos no se cubre la suscripción. Una opción gratuita sí podría convenir.' },
    { t: 'Gimnasio Ritmo', nota: 'Recibe 120 inscripciones al mes. En papel gasta 7 pesos por registro.', n: 120, papel: 7, ok: 'digital', e: 'Está por arriba del punto de equilibrio, aunque el ahorro es moderado.' }
  ];
  const FIJO = 300, DIG = 1;
  const simula = Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= CASOS.length) return api.terminar();
      const c = CASOS[i], eq = Math.ceil(FIJO / (c.papel - DIG)); let intentos = 0, sel = null, listo = false; api.parcial(i / CASOS.length);
      zona.innerHTML = `<div class="reto"><small>Caso ${i + 1} de ${CASOS.length}</small><strong>${esc(c.t)}</strong></div><p class="nota">${esc(c.nota)} El formulario cuesta ${FIJO} pesos al mes, más 1 peso de revisión por registro.</p>
      <div class="graf"></div><label class="campo">Registros al mes: <b class="cuantos"></b><input type="range" min="0" max="500" step="1" value="250"></label>
      <div class="duo-costo"></div>
      <label class="campo">¿Desde cuántos registros conviene lo digital?<input class="eq" inputmode="numeric" autocomplete="off" placeholder="Mueve el control y observa el cruce"></label>
      <p class="etq">¿Qué recomiendas a este negocio?</p><div class="dos-op"><button class="tarj" data-r="papel" aria-pressed="false">Conservar el papel por ahora</button><button class="tarj" data-r="digital" aria-pressed="false">Contratar el formulario</button></div>
      <p><button class="btn ver">Presentar recomendación</button></p><div class="pie"></div>`;
      subir(zona);
      const q = s => zona.querySelector(s), rg = q('input[type=range]'), X = v => 50 + v * 1.08, Y = v => 200 - v / 3500 * 180;
      const pinta = () => {
        const v = +rg.value, a = v * c.papel, b = FIJO + v * DIG; q('.cuantos').textContent = v;
        q('.graf').innerHTML = `<svg viewBox="0 0 620 240" role="img" aria-label="Costo del papel ${$(a)} y costo digital ${$(b)} con ${v} registros"><path d="M50 10V200H600" fill="none" stroke="#9a9ca1" stroke-width="2"/><path d="M50 200L590 ${Y(500 * c.papel)}" stroke="#2b2b2e" stroke-width="4"/><path d="M50 ${Y(FIJO)}L590 ${Y(FIJO + 500)}" stroke="#e30613" stroke-width="4"/><path d="M${X(v)} 10V200" stroke="#9a9ca1" stroke-dasharray="5 5" stroke-width="2"/><circle cx="${X(v)}" cy="${Y(a)}" r="7" fill="#2b2b2e"/><circle cx="${X(v)}" cy="${Y(b)}" r="7" fill="#e30613"/><text x="585" y="${Y(500 * c.papel) + 34}" text-anchor="end" font-size="17" font-weight="700" fill="#2b2b2e">Papel</text><text x="585" y="${Y(FIJO + 500) + 26}" text-anchor="end" font-size="17" font-weight="700" fill="#e30613">Digital</text><text x="50" y="226" font-size="15" fill="#6b6d72">0</text><text x="590" y="226" font-size="15" text-anchor="end" fill="#6b6d72">500 registros</text></svg>`;
        q('.duo-costo').innerHTML = `<div><small>Papel</small><b>${$(a)}</b></div><div><small>Digital</small><b>${$(b)}</b></div><div><small>${a >= b ? 'Ahorro digital' : 'Costo extra digital'}</small><b>${$(Math.abs(a - b))}</b></div>`;
      };
      rg.oninput = pinta; pinta();
      zona.querySelectorAll('.tarj').forEach(b => b.onclick = () => { if (listo) return; sel = b.dataset.r; zona.querySelectorAll('.tarj').forEach(x => x.setAttribute('aria-pressed', x === b)); });
      q('.ver').onclick = () => {
        if (listo) { i++; return uno(); }
        const n = parseInt(q('.eq').value, 10);
        if (!sel || isNaN(n)) return q('.pie').innerHTML = respuesta(false, 'Falta información', 'Escribe el punto de equilibrio y elige una recomendación.');
        intentos++; const cerca = Math.abs(n - eq) <= 2, bien = sel === c.ok;
        if (cerca && bien) { listo = true; api.sumar(intentos === 1 ? 20 : 12); q('.pie').innerHTML = respuesta(true, 'Recomendación aprobada', `${FIJO} ÷ (${c.papel} - 1) = ${(FIJO / (c.papel - DIG)).toFixed(1)}, conviene desde ${eq} registros. ${c.e}`); q('.ver').textContent = i + 1 < CASOS.length ? 'Siguiente caso' : 'Terminar nivel'; }
        else q('.pie').innerHTML = respuesta(false, 'Revisa tu cálculo', !cerca ? `Divide la suscripción entre lo que ahorra cada registro.${intentos > 1 ? ` Cada registro digital ahorra ${c.papel - 1} pesos.` : ' También puedes buscar el cruce de las líneas.'}` : `El negocio tiene ${c.n} registros y el punto de equilibrio es ${eq}. Compáralos.`);
      };
    };
    uno();
  }, { max: 60, prueba(z) { for (const c of CASOS) { z.querySelector('.eq').value = Math.ceil(FIJO / (c.papel - DIG)); z.querySelector(`[data-r=${c.ok}]`).click(); z.querySelector('.ver').click(); if (!z.querySelector('.resp.ok')) throw Error(c.t); if (c !== CASOS[2]) z.querySelector('.ver').click(); else z.querySelector('.ver').click(); } } });

  iniciar({
    id: '4.2', unidad: 'Unidad IV. Formularios digitales', tema: '¿Cómo los formularios digitales pueden beneficiar a tu negocio?', titulo: 'Papel contra digital',
    intro: 'Tres negocios te piden consejo. Mueve los números, encuentra el punto de equilibrio y recomienda con evidencia, aunque la respuesta sea conservar el papel.',
    logro: 'Sabes calcular cuándo conviene digitalizar y lees los resultados con prudencia.',
    niveles: [
      { nombre: '¿Qué tipo de beneficio es?', insignia: 'Ojo de negocio', resumen: 'Clasifica diez situaciones.', guia: 'Fíjate en qué cambió: dinero, tiempo, errores o conocimiento.', montar: clasificar([{ n: 'Ahorro', d: 'Tiempo o dinero' }, { n: 'Precisión', d: 'Menos errores' }, { n: 'Información', d: 'Decidir a tiempo' }, { n: 'Riesgo', d: 'No es un beneficio' }], [
        { t: 'Ya nadie transcribe 400 hojas', g: 0, e: 'Se eliminan horas de captura.' }, { t: 'El campo rechaza fechas que no existen', g: 1, e: 'La validación evita el error.' }, { t: 'La gráfica muestra hoy qué producto se agota', g: 2, e: 'Permite actuar a tiempo.' }, { t: 'El 15% de la clientela no usa internet', g: 3, e: 'Puede quedar excluida sin una alternativa.' }, { t: 'Se dejaron de comprar formatos impresos', g: 0, e: 'Es un ahorro directo.' }, { t: 'El nombre se escribe una sola vez', g: 1, e: 'Sin transcripción hay menos cambios accidentales.' }, { t: 'Las quejas se comparan por sucursal cada mañana', g: 2, e: 'La comparación orienta la decisión.' }, { t: 'Los datos quedaron visibles para cualquiera', g: 3, e: 'La protección de datos es una responsabilidad.' }, { t: 'El proveedor subió el precio y no permite exportar', g: 3, e: 'Es dependencia de un proveedor.' }, { t: 'El pedido incluye siempre talla y color', g: 1, e: 'Los campos obligatorios evitan datos faltantes.' }]) },
      { nombre: 'Punto de equilibrio', insignia: 'Asesoría honesta', resumen: 'Mueve el simulador y aconseja a tres negocios.', guia: 'Busca dónde se cruzan las líneas. Después compara ese número con los registros reales del negocio.', montar: simula },
      { nombre: 'Implementa el cambio', insignia: 'Transición suave', resumen: 'Ordena la digitalización y una automatización.', guia: 'Elige el paso que sigue.', montar: ordenar([
        { t: 'Digitaliza un proceso sin perder clientes', inicio: 'Proceso en papel', fin: 'Mejora demostrada', pista: 'No se puede demostrar una mejora sin medir antes.', pasos: [{ n: 'Medir tiempo y errores actuales', e: 'Será tu punto de comparación.' }, { n: 'Calcular costo y beneficio', e: 'Decide si vale la pena.' }, { n: 'Diseñar el formulario y una alternativa para quien no lo use', e: 'Nadie queda fuera.' }, { n: 'Hacer una prueba piloto', e: 'Con pocos registros.' }, { n: 'Capacitar al equipo y publicar', e: 'Con lo aprendido en la prueba.' }, { n: 'Medir otra vez y comparar', e: 'Usa los mismos indicadores.' }] },
        { t: 'Automatiza la atención de una queja', inicio: 'La persona envía', fin: 'Caso cerrado', pista: 'Primero se registra y se confirma. Después se asigna y se resuelve.', pasos: [{ n: 'Se guarda una fila en la hoja', e: 'Hay evidencia.' }, { n: 'La persona recibe confirmación', e: 'Sabe que la escucharon.' }, { n: 'Se asigna responsable y fecha', e: 'Alguien responde por el caso.' }, { n: 'Se resuelve y se registra la solución', e: 'La automatización no sustituye este paso.' }, { n: 'Se pregunta si quedó satisfecha', e: 'Cierra el ciclo de mejora.' }] }]) },
      { nombre: 'Lee los resultados', insignia: 'Pensamiento crítico', resumen: 'Ocho interpretaciones de datos.', guia: 'Desconfía de las conclusiones demasiado grandes.', montar: cuestionario([
        { caso: 'Se invitó a 800 clientes. Contestaron 40 y 36 están satisfechos.', q: '¿Qué afirmación es correcta?', o: ['De las 40 personas que respondieron, 36 están satisfechas', 'El 90% de los clientes está satisfecho', 'Los 760 restantes están molestos', 'La encuesta es inútil'], e: 'Solo conocemos la opinión del 5%.' },
        { q: 'Papel: 2 400 pesos al mes. Digital: 900. Inversión: 4 500. ¿Cuándo se recupera?', o: ['En 3 meses', 'En 5 meses', 'En 2 meses', 'Nunca'], e: 'El ahorro es de 1 500 al mes. 4 500 ÷ 1 500 = 3.' },
        { q: 'Una hora de trabajo cuesta 90 pesos. ¿Cuánto cuestan 4 minutos?', o: ['6 pesos', '4 pesos', '22.50 pesos', '3.60 pesos'], e: '90 ÷ 60 = 1.50 por minuto. Por 4 son 6.' },
        { caso: 'El resumen muestra: 50% prefiere el domingo. Contestaron 4 personas.', q: '¿Qué agregas al informe?', o: ['El número de respuestas: 2 de 4', 'Un color más llamativo', 'Más decimales', 'Nada'], e: 'Un porcentaje sin su total puede engañar.' },
        { caso: 'Desde que hay formulario, subieron las ventas. También empezó el regreso a clases.', q: '¿Qué concluyes?', o: ['No se sabe cuánto se debe a cada causa', 'El formulario causó todo', 'Las clases causaron todo', 'Las ventas son falsas'], e: 'Que ocurran juntos no demuestra una causa.' },
        { q: 'Los errores cuestan 3 600 pesos al mes y el tiempo, 800. ¿Qué cuidas primero?', o: ['La validación de los campos', 'El color del formulario', 'La velocidad de escritura', 'El logotipo'], e: 'Conviene atacar el costo mayor.' },
        { q: '¿Quién queda fuera de una encuesta enviada solo por internet?', o: ['Quien no tiene conexión o dispositivo', 'Nadie', 'Solo las personas jóvenes', 'Quien tiene correo'], e: 'Es la brecha digital. Ofrece otra vía.' },
        { q: '¿Cuándo conviene conservar el papel?', o: ['Con pocos registros y sin conexión estable', 'Cuando hay miles de registros', 'Cuando se necesita una gráfica diaria', 'Nunca'], e: 'La mejor herramienta depende del contexto.' }]) }]
  });
})();
