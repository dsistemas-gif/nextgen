(() => {
  const { iniciar, cuestionario, clasificar, ordenar, respuesta, esc, barajar, subir } = INSUCO;
  /* Historia con consecuencias: cada opción suma equipos afectados y horas perdidas. La primera es la recomendada. */
  const H = [
    { t: '09:10. Una pantalla muestra una nota de rescate. La persona está nerviosa.', o: [['Desconectar el cable de red y apagar el Wi-Fi', 0, 0, 'El equipo ya no alcanza a los demás.'], ['Reiniciar para ver si se quita', 3, 1, 'El cifrado continuó y se perdió información de la memoria.'], ['Conectar el respaldo para salvar archivos', 2, 6, 'El respaldo también se cifró.']] },
    { t: '09:15. El equipo está aislado. ¿A quién le dices?', o: [['Avisar al responsable con hora, equipo y síntomas', 0, 0, 'La respuesta se coordina con datos.'], ['A nadie, para evitar un regaño', 5, 4, 'Otros equipos siguieron encendidos sin saberlo.'], ['Publicarlo en las redes de la empresa', 0, 3, 'Los clientes se alarmaron y nadie resolvió el problema.']] },
    { t: '09:30. Hay 12 computadoras en la misma oficina.', o: [['Revisar las demás y aislar las que tengan señales', 1, 1, 'Encontraste una segunda a tiempo y no pasó de ahí.'], ['Pedir que todos sigan trabajando', 6, 3, 'Se cifraron carpetas compartidas.'], ['Formatear las 12 de inmediato', 0, 10, 'Perdiste evidencia y trabajo en equipos sanos.']] },
    { t: '10:20. La nota promete la clave por 25 000 pesos si pagan hoy.', o: [['No pagar, reportar y buscar una herramienta de descifrado confiable', 0, 1, 'Conservas el dinero y las opciones.'], ['Pagar rápido', 0, 5, 'Pagaste y la clave nunca llegó.'], ['Discutir con los atacantes desde el equipo infectado', 1, 2, 'Volviste a conectar el equipo a la red.']] },
    { t: '11:00. El respaldo del domingo está en una caja, desconectado.', o: [['Verificarlo en un equipo sano antes de usarlo', 0, 1, 'Está limpio y completo.'], ['Restaurarlo en el equipo infectado', 1, 6, 'La amenaza seguía activa y cifró los archivos.'], ['Borrarlo por si está infectado', 0, 20, 'Eliminaste la mejor vía de recuperación.']] },
    { t: '12:30. Hay que recuperar los dos equipos afectados.', o: [['Reinstalar desde un medio confiable y actualizar antes de conectar', 0, 3, 'El sistema vuelve a ser confiable.'], ['Borrar la nota y seguir', 4, 4, 'El programa continuaba instalado.'], ['Reinstalar y conectar sin actualizar', 2, 5, 'Entró otra vez por la misma falla.']] },
    { t: '16:30. Los archivos están de vuelta.', o: [['Cambiar contraseñas desde un equipo limpio y vigilar', 0, 1, 'Cierras el acceso que pudieron robar.'], ['Celebrar y terminar', 2, 4, 'Entraron con una contraseña robada.'], ['Usar la misma contraseña en todo para recordarla', 3, 3, 'Una clave robada abrió varias cuentas.']] },
    { t: 'Al día siguiente, la dirección pregunta qué sigue.', o: [['Documentar la causa, corregirla y ensayar el protocolo', 0, 1, 'El próximo incidente será menor.'], ['Buscar a quién despedir', 0, 2, 'Nadie volverá a reportar un error.'], ['Prohibir el tema', 0, 2, 'La falla sigue abierta.']] }];
  const historia = Object.assign((zona, api) => {
    let i = 0, eq = 1, h = 0;
    const uno = () => {
      api.parcial(i / H.length);
      if (i >= H.length) return api.terminar();
      const E = H[i], ops = barajar(E.o.map((o, k) => ({ o, k })));
      zona.innerHTML = `<div class="marc"><span>Equipos afectados <b>${eq}</b></span><span>Horas perdidas <b>${h}</b></span><span>Decisión <b>${i + 1}</b> de ${H.length}</span></div><div class="reto"><small>Bitácora del incidente</small><strong>${esc(E.t)}</strong></div><div class="dos-op una">${ops.map(x => `<button data-k="${x.k}">${esc(x.o[0])}</button>`).join('')}</div><div class="pie"></div>`; subir(zona);
      zona.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const [, de, dh, e] = E.o[b.dataset.k], ok = b.dataset.k === '0'; eq = Math.min(12, eq + de); h += dh; if (ok) api.sumar(8);
        zona.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (x.dataset.k === '0') x.setAttribute('aria-pressed', 'true'); });
        zona.querySelector('.marc').innerHTML = `<span>Equipos afectados <b>${eq}</b></span><span>Horas perdidas <b>${h}</b></span><span>Decisión <b>${i + 1}</b> de ${H.length}</span>`;
        const fin = i === H.length - 1;
        zona.querySelector('.pie').innerHTML = respuesta(ok, ok ? 'Buena decisión' : `Consecuencia: ${de ? `${de} ${de === 1 ? 'equipo' : 'equipos'} más y ` : ''}${dh} ${dh === 1 ? 'hora' : 'horas'}`, e + (ok ? '' : ' La opción marcada era la recomendada.')) + (fin ? `<p><b>Balance:</b> ${eq} de 12 equipos afectados y ${h} horas perdidas. Con las mejores decisiones habrían sido 2 equipos y 8 horas.</p>` : '') + `<button class="btn">${fin ? 'Terminar nivel' : 'Continuar'}</button>`;
        zona.querySelector('.pie .btn').onclick = () => { i++; uno(); };
      });
    };
    uno();
  }, { max: 64, prueba(z) { for (let j = 0; j < H.length; j++) { z.querySelector('[data-k="0"]').click(); z.querySelector('.pie .btn').click(); } } });
  iniciar({
    id: '5.5', unidad: 'Unidad V. Antivirus y malware', tema: '¿Cómo se elimina un virus?', titulo: 'Protocolo de limpieza',
    intro: 'Suena el teléfono: algo pasa en la oficina. Tus decisiones determinan cuántos equipos se afectan y cuántas horas se pierden.',
    logro: 'Contienes, limpias, recuperas y aprendes, en ese orden.',
    niveles: [
      { nombre: '¿En qué fase va?', insignia: 'Protocolo claro', resumen: 'Ubica diez acciones en su fase.', guia: 'Piensa si la acción ocurre antes, durante o después del incidente.', montar: clasificar([{ n: 'Preparar', d: 'Antes del problema' }, { n: 'Contener', d: 'Evitar que avance' }, { n: 'Erradicar', d: 'Eliminar la amenaza' }, { n: 'Recuperar', d: 'Volver a operar' }, { n: 'Aprender', d: 'Evitar que se repita' }], [
        { t: 'Escribir una lista de contactos de emergencia', g: 0, e: 'Durante la crisis ya es tarde para buscarla.' }, { t: 'Quitar el cable de red', g: 1, e: 'Frena la expansión.' }, { t: 'Reinstalar el sistema desde un medio confiable', g: 2, e: 'Elimina lo que pudiera esconderse.' }, { t: 'Copiar los archivos desde un respaldo verificado', g: 3, e: 'Solo en un equipo limpio.' }, { t: 'Explicar por escrito cómo entró', g: 4, e: 'La causa orienta la mejora.' }, { t: 'Probar que el respaldo se puede restaurar', g: 0, e: 'Una copia sin probar es una esperanza.' }, { t: 'Suspender una cuenta comprometida', g: 1, e: 'Cierra el paso al intruso.' }, { t: 'Ejecutar un examen sin conexión', g: 2, e: 'Encuentra amenazas que se ocultan.' }, { t: 'Reabrir el sistema de facturación', g: 3, e: 'Se vuelve a la operación normal.' }, { t: 'Cambiar la política de macros después del incidente', g: 4, e: 'Es una lección aplicada.' }]) },
      { nombre: 'Incidente en vivo', insignia: 'Mando sereno', resumen: 'Ocho decisiones con consecuencias.', guia: 'No puedes volver atrás. Observa cómo cambian los equipos afectados y las horas.', montar: historia },
      { nombre: 'Procedimientos exactos', insignia: 'Paso a paso', resumen: 'Ordena una limpieza y un aviso.', guia: 'Elige el paso que sigue.', montar: ordenar([
        { t: 'Elimina un adware de tu computadora', inicio: 'Aparecen anuncios', fin: 'Equipo limpio', pista: 'Primero corta la conexión y encuentra el programa. El examen confirma el trabajo.', pasos: [{ n: 'Desconectar la red y guardar tu trabajo', e: 'Evita más descargas.' }, { n: 'Desinstalar el programa sospechoso reciente', e: 'Ordena la lista por fecha.' }, { n: 'Quitar extensiones y permisos del navegador', e: 'Ahí suele permanecer.' }, { n: 'Ejecutar un examen completo', e: 'Busca restos.' }, { n: 'Reconectar y actualizar', e: 'Comprueba que el problema no vuelva.' }] },
        { t: 'Recupera una cuenta de correo robada', inicio: 'Tus contactos reciben mensajes raros', fin: 'Cuenta protegida', pista: 'Usa un equipo limpio. Después cierra la puerta y revisa qué dejó el intruso.', pasos: [{ n: 'Entrar desde un equipo limpio y cambiar la contraseña', e: 'Usa la opción de recuperación si ya no entras.' }, { n: 'Cerrar todas las sesiones abiertas', e: 'Expulsa al intruso.' }, { n: 'Activar la verificación en dos pasos', e: 'La clave robada ya no bastará.' }, { n: 'Revisar reglas de reenvío y datos de recuperación', e: 'Es donde suelen dejar una puerta trasera.' }, { n: 'Avisar a tus contactos', e: 'Para que no abran los mensajes.' }] }]) },
      { nombre: 'Decisiones difíciles', insignia: 'Criterio de respuesta', resumen: 'Ocho dilemas reales.', guia: 'Elige la mejor opción.', montar: cuestionario([
        { q: 'No puedes desconectar de la red un equipo que se está cifrando. ¿Qué haces?', o: ['Apagarlo', 'Dejarlo encendido', 'Conectar el respaldo', 'Instalar otro antivirus'], e: 'Apagar es el recurso cuando no se puede aislar.' },
        { q: 'La amenaza reaparece después de tres limpiezas. ¿Qué conviene?', o: ['Reinstalar el sistema', 'Limpiar por cuarta vez', 'Ignorarla', 'Cambiar el monitor'], e: 'El sistema ya no es confiable.' },
        { q: '¿Qué contraseña cambias primero?', o: ['La del correo principal', 'La del juego', 'La del Wi-Fi del vecino', 'Ninguna'], e: 'Con el correo se restablecen las demás.' },
        { q: 'El antivirus no puede desinfectar tu tesis. ¿Qué opción conserva la posibilidad de recuperarla?', o: ['Cuarentena', 'Eliminar', 'Permitir', 'Formatear'], e: 'Queda aislada mientras buscas una copia o una herramienta.' },
        { q: 'Tienes copias del domingo y del miércoles. La infección empezó el martes. ¿Cuál restauras?', o: ['La del domingo', 'La del miércoles', 'Las dos a la vez', 'Ninguna'], e: 'Debe ser anterior a la infección.' },
        { q: '¿Qué aviso es mejor?', o: ['Desde las 9:12 suspendimos el sistema. No enciendan el área 2. Nuevo aviso a las 11:00', '¡Nos hackearon a todos!', 'Todo está perfecto', 'Pregunten a sistemas'], e: 'Informa hechos, instrucciones y próximo aviso.' },
        { q: '¿Cuándo termina un incidente?', o: ['Cuando se corrige la causa', 'Cuando enciende el equipo', 'Al borrar la nota', 'Al final del turno'], e: 'Si no, volverá.' },
        { caso: 'Se copiaron los datos de 200 clientes.', q: '¿Qué corresponde?', o: ['Revisar las obligaciones legales y avisar a las personas afectadas', 'Guardar silencio', 'Culpar al antivirus', 'Borrar la lista'], e: 'La transparencia permite que se protejan.' }]) }]
  });
})();
