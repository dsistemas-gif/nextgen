(() => {
  const { iniciar, cuestionario, clasificar, ordenar, respuesta, esc } = INSUCO;

  /* Nivel 3: simulador de memoria. gb = consumo ilustrativo */
  const APPS = { juego: ['Videojuego', 3.5], foto: ['Editor de fotos', 1.9], nav: ['Navegador', 1.8], video: ['Videollamada', 1.2], excel: ['Excel', .6], word: ['Word', .4], musica: ['Música', .3], anti: ['Antivirus', .3] };
  const SO = 3;
  const TURNOS = [
    { ram: 8, t: 'La computadora va lentísima. Necesito que responda, pero sigo editando una foto y no la he guardado.', debe: ['foto', 'anti'], ini: ['juego', 'foto', 'musica', 'anti'], e: 'El videojuego ocupaba 3.5 GB. Al cerrarlo, el sistema dejó de usar la memoria virtual.' },
    { ram: 8, t: 'Ya guardé la foto. Ahora entro a clase: necesito la videollamada, el navegador y Word.', debe: ['video', 'nav', 'word', 'anti'], e: 'Cerrar el editor de fotos dejó espacio para los tres programas de la clase.' },
    { ram: 8, t: 'Sin salir de la videollamada, abre Excel para capturar un reporte.', debe: ['video', 'excel', 'anti'], e: 'Con 8 GB no cabe todo con holgura. Fue necesario cerrar algo que ya no se usaba.' },
    { ram: 8, t: 'Terminó la clase. Un mensaje me dice que cierre el antivirus para ir más rápido. Tú decides. Necesito el editor de fotos y el navegador.', debe: ['foto', 'nav', 'anti'], e: 'El antivirus ocupa solo 0.3 GB. Cerrarlo casi no libera memoria y te deja sin protección.' },
    { ram: 16, t: 'Instalamos 16 GB de RAM. Abre el videojuego, la videollamada y el navegador a la vez.', debe: ['juego', 'video', 'nav', 'anti'], e: 'Con más memoria, el mismo procesador atiende todo sin recurrir al disco.' }
  ];
  const memoria = (zona, api) => {
    let i = 0, abiertas = new Set(TURNOS[0].ini);
    const turno = () => {
      if (i >= TURNOS.length) return api.terminar();
      const T = TURNOS[i]; let intentos = 0, listo = false;
      api.parcial(i / TURNOS.length);
      zona.innerHTML = `<div class="reto"><small>Solicitud ${i + 1} de ${TURNOS.length}</small><strong>${esc(T.t)}</strong></div><div class="lab"><div><div class="grupo"><h3>Toca un programa para abrirlo o cerrarlo</h3><div class="ops" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${Object.entries(APPS).map(([k, a]) => `<button class="op" data-a="${k}"><b>${a[0]}</b><small></small></button>`).join('')}</div></div></div><div class="panel"><div class="fila" style="justify-content:space-between"><span>Memoria en uso, de ${T.ram} GB</span><span class="total"></span></div><div class="med"><span class="riel" style="height:22px"><i></i></span></div><p class="estado" role="status" style="min-height:52px"></p><div class="out"></div><button class="btn">Atender la solicitud</button></div></div>`;
      const uso = () => SO + [...abiertas].reduce((a, k) => a + APPS[k][1], 0);
      const pintar = () => {
        const u = uso(), f = u / T.ram, mal = f > .9;
        zona.querySelectorAll('[data-a]').forEach(b => { const s = abiertas.has(b.dataset.a); b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); b.lastChild.textContent = `${APPS[b.dataset.a][1]} GB, ${s ? 'abierto' : 'cerrado'}`; });
        const t = zona.querySelector('.total'); t.textContent = u.toFixed(1) + ' GB'; t.classList.toggle('mal', mal);
        zona.querySelector('.med').classList.toggle('mal', mal); zona.querySelector('.riel i').style.width = Math.min(100, f * 100) + '%';
        zona.querySelector('.estado').textContent = f > 1 ? `Faltan ${(u - T.ram).toFixed(1)} GB. El sistema usa memoria virtual en el disco y todo se vuelve lento.` : mal ? `Uso de ${Math.round(f * 100)}%. El equipo está al límite.` : `Uso de ${Math.round(f * 100)}%. El equipo responde con fluidez. Windows y sus servicios ocupan ${SO} GB.`;
      };
      zona.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { if (listo) return; const k = b.dataset.a; abiertas.has(k) ? abiertas.delete(k) : abiertas.add(k); pintar(); });
      const b = zona.querySelector('.panel .btn');
      b.onclick = () => {
        intentos++;
        const faltan = T.debe.filter(k => !abiertas.has(k)), f = uso() / T.ram, out = zona.querySelector('.out');
        if (!faltan.length && f <= .9) {
          listo = true; api.sumar(intentos === 1 ? 15 : 8); out.innerHTML = respuesta(true, 'Solicitud atendida', T.e);
          b.textContent = i + 1 < TURNOS.length ? 'Siguiente solicitud' : 'Terminar nivel'; b.onclick = () => { i++; turno(); scrollTo(0, 0); };
        } else out.innerHTML = respuesta(false, 'Aún no se puede atender', faltan.includes('anti') ? 'El equipo quedó sin antivirus. Vuelve a abrirlo.' : faltan.length ? 'Falta un programa que la persona necesita.' : 'La memoria rebasa 90%. Cierra algo que no se haya pedido.');
      };
      pintar();
    };
    turno();
  };

  const G = [{ n: 'De sistema', d: 'Hace funcionar el equipo' }, { n: 'De aplicación', d: 'Resuelve tareas del usuario' }, { n: 'De programación', d: 'Sirve para crear software' }];
  iniciar({
    id: '1.2', unidad: 'Unidad I. Introducción', tema: 'Componentes del software', titulo: 'Administrador del sistema',
    intro: 'Eres responsable de las computadoras de una oficina. Ordena sus capas, clasifica sus programas y evita que se queden sin memoria.',
    logro: 'Entiendes cómo cooperan las capas del software y sabes administrar un equipo. Completaste la Unidad I.',
    niveles: [
      { nombre: 'Pon todo en su lugar', insignia: 'Arquitecto de capas', resumen: 'Ordena las capas del software y los pasos del arranque.', guia: 'Elige en cada turno el elemento que sigue. Ganas 5 puntos si aciertas a la primera.', max: 60, montar: ordenar([
        { t: 'Ordena las capas, desde la persona hasta los circuitos', inicio: 'Arriba, lo más cercano a la persona', fin: 'Abajo, lo que se puede tocar', pista: 'Piensa en quién le pide servicios a quién. Cada capa solo habla con la de abajo.', pasos: [
          { n: 'Usuario', e: 'Da las órdenes y recibe los resultados.' }, { n: 'Software de aplicación', e: 'Es lo que la persona ve y usa, como Word o el navegador.' }, { n: 'Bibliotecas y servicios', e: 'Ofrecen funciones comunes a las aplicaciones.' }, { n: 'Núcleo del sistema operativo', e: 'Reparte la CPU, la memoria y los archivos.' }, { n: 'Controladores y firmware', e: 'Traducen las órdenes para cada dispositivo.' }, { n: 'Hardware', e: 'Ejecuta físicamente la operación.' }] },
        { t: 'Ordena el arranque de una computadora', inicio: 'Primero', fin: 'Al final', pista: 'El firmware trabaja antes que el sistema operativo, porque este todavía está en el disco.', pasos: [
          { n: 'Se presiona el botón de encendido', e: 'La fuente estabiliza el voltaje.' }, { n: 'Se ejecuta el firmware UEFI', e: 'Sus instrucciones están en un chip de la placa.' }, { n: 'La prueba POST revisa el hardware', e: 'Comprueba CPU, memoria y pantalla.' }, { n: 'El gestor de arranque localiza el sistema', e: 'Lo busca en el almacenamiento.' }, { n: 'El núcleo se copia a la RAM', e: 'Desde aquí manda el sistema operativo.' }, { n: 'Aparece el inicio de sesión', e: 'Ya puedes abrir tus programas.' }] }]) },
      { nombre: 'Clasifica el programa', insignia: 'Catálogo impecable', resumen: 'Distingue software de sistema, aplicación y programación.', guia: 'Pregúntate a quién sirve: al equipo, a la persona que hace una tarea o a quien crea programas.', max: 60, montar: clasificar(G, [
        { t: 'Ubuntu', g: 0, e: 'Es una distribución de Linux, es decir, un sistema operativo.' }, { t: 'Controlador de la impresora', g: 0, e: 'Permite que el sistema operativo hable con el dispositivo.' }, { t: 'Firmware UEFI', g: 0, e: 'Inicia el hardware antes de cargar el sistema operativo.' }, { t: 'Android', g: 0, e: 'Administra el hardware de teléfonos y tabletas.' },
        { t: 'Excel', g: 1, e: 'Resuelve cálculos y tablas para la persona usuaria.' }, { t: 'Navegador web', g: 1, e: 'Es una aplicación, aunque dentro de él funcionen otras.' }, { t: 'Sistema de nómina', g: 1, e: 'Es una aplicación vertical para recursos humanos.' }, { t: 'Reproductor de música', g: 1, e: 'Atiende una tarea directa del usuario.' },
        { t: 'Visual Studio Code', g: 2, e: 'Es un editor para escribir código.' }, { t: 'Compilador de C', g: 2, e: 'Traduce el código fuente a instrucciones de la máquina.' }, { t: 'Intérprete de Python', g: 2, e: 'Traduce y ejecuta los programas escritos en Python.' }, { t: 'Git', g: 2, e: 'Guarda la historia de los cambios en el código.' }]) },
      { nombre: 'Que no falte memoria', insignia: 'Maestro de la RAM', resumen: 'Atiende cinco solicitudes sin saturar el equipo.', guia: 'Abre y cierra programas hasta cumplir lo que pide cada persona. Mantén el uso por debajo de 90%. Los consumos son ilustrativos.', max: 75, montar: memoria },
      { nombre: 'Decide como profesional', insignia: 'Criterio profesional', resumen: 'Resuelve ocho casos de licencias, nube y seguridad.', guia: 'Lee cada situación y elige la mejor decisión. Aquí no hay reloj, así que piensa con calma.', max: 80, montar: cuestionario([
        { caso: 'Un compañero ofrece un activador para usar gratis la suite ofimática de la oficina.', q: '¿Qué respondes?', o: ['Usar una licencia válida o una alternativa libre', 'Instalarlo solo en un equipo', 'Instalarlo y desactivar el antivirus', 'Usarlo durante la prueba'], e: 'Es ilegal y una vía común de infección. LibreOffice cubre muchas necesidades sin costo.' },
        { caso: 'Tras reinstalar Windows, la impresora no funciona. El cable y la tinta están bien.', q: '¿Qué revisas primero?', o: ['El controlador de la impresora', 'La memoria RAM', 'La tarjeta gráfica', 'El navegador'], e: 'Sin el controlador correcto, el sistema operativo no sabe comunicarse con ella.' },
        { q: 'Un programa es gratis, pero nadie puede ver ni modificar su código. ¿Qué es?', o: ['Freeware', 'Software libre', 'Código abierto', 'Dominio público'], e: 'Gratis no significa libre. El software libre permite estudiarlo, modificarlo y compartirlo.' },
        { caso: 'Una empresa quiere correo y documentos en línea sin administrar servidores.', q: '¿Qué modelo le conviene?', o: ['SaaS', 'IaaS', 'PaaS', 'Un servidor propio'], e: 'En SaaS recibes la aplicación lista y administras solo tus datos y usuarios.' },
        { caso: 'El personal pospone las actualizaciones porque interrumpen el trabajo.', q: '¿Cuál es la mejor solución?', o: ['Programarlas fuera del horario laboral', 'Desactivarlas para siempre', 'Instalarlas una vez al año', 'Dejar que cada quien decida'], e: 'Así se corrigen las fallas de seguridad sin afectar la jornada.' },
        { q: '¿Cuál es la diferencia entre programa y proceso?', o: ['El proceso es el programa en ejecución', 'El proceso es más caro', 'El programa solo existe en la nube', 'No hay diferencia'], e: 'Un programa guardado no consume RAM. Al ejecutarse se convierte en proceso y recibe recursos.' },
        { caso: 'Un asistente de IA te entrega cinco referencias para tu ensayo.', q: '¿Qué haces?', o: ['Buscar cada una en su fuente original', 'Copiarlas tal cual', 'Citar al asistente como autor de todas', 'Usar solo las más recientes'], e: 'Los modelos generativos pueden inventar referencias. Compruébalas y declara el uso de IA.' },
        { caso: 'Todos en la oficina comparten la cuenta de administrador.', q: '¿Cuál es el mayor riesgo?', o: ['Un malware tendría control total y nadie sabría quién hizo cada cambio', 'El equipo gasta más luz', 'La pantalla se ve distinta', 'Se llena la papelera'], e: 'Cada persona debe tener su cuenta con los permisos que necesita.' }]) }
    ]
  });
})();
