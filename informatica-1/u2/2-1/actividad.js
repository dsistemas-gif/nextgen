(() => {
  const { iniciar, cuestionario, clasificar, simulador, tabla, esc } = INSUCO;

  /* Lugares donde puede vivir una copia y desastres que resiste */
  const LUGAR = {
    carpeta: ['Otra carpeta del mismo disco', 'Gratis', 0, 'interno', []],
    conectado: ['Disco externo siempre conectado', '1 200 pesos', 1200, 'externo', ['disco', 'borrado']],
    cajon: ['Disco externo que se desconecta', '1 200 pesos', 1200, 'externo', ['disco', 'borrado', 'cifrado']],
    familiar: ['Disco en casa de un familiar', '1 300 pesos', 1300, 'externo', ['disco', 'borrado', 'cifrado', 'robo', 'agua']],
    sinc: ['Carpeta sincronizada sin historial', '100 pesos', 100, 'nube', ['disco', 'robo', 'agua']],
    nube: ['Nube con versiones', '600 pesos', 600, 'nube', ['disco', 'borrado', 'cifrado', 'robo', 'agua']]
  };
  const DESASTRE = { disco: 'Falla el disco', borrado: 'Se borra una carpeta por error', cifrado: 'Un ransomware cifra todo', robo: 'Roban el equipo y lo conectado', agua: 'Se inunda el local' };
  const reparto = (t, tope, sol, e) => ({
    t, e, sol: { copias: sol },
    nota: `El original vive en la computadora. Elige dos lugares para tus copias. Presupuesto: ${tope} pesos.`,
    grupos: [{ id: 'copias', n: 'Lugares para las dos copias', multi: true, max: 2, ops: Object.entries(LUGAR).map(([k, l]) => ({ k, n: l[0], d: l[1] })) }],
    evaluar({ copias }) {
      const costo = copias.reduce((a, k) => a + LUGAR[k][2], 0), vivos = Object.keys(DESASTRE).map(d => copias.filter(k => LUGAR[k][4].includes(d)).length);
      const medios = new Set(['interno', ...copias.map(k => LUGAR[k][3])]).size, fuera = copias.some(k => ['familiar', 'sinc', 'nube'].includes(k));
      const vista = `<p><b>${copias.length ? 'Copias que sobreviven a cada desastre' : 'Elige tus copias para ver qué resisten'}</b></p>` + (copias.length ? tabla([...Object.values(DESASTRE).map((d, i) => [d, vivos[i] ? `${vivos[i]} a salvo` : 'Ninguna', vivos[i] > 0]), ['Costo', `${costo} de ${tope} pesos`, costo <= tope]]) : '');
      const msg = copias.length < 2 ? 'Faltan copias. La regla pide tres en total: el original y dos más.' : costo > tope ? 'El plan rebasa el presupuesto.' : !fuera ? 'No hay ninguna copia fuera del lugar.' : vivos.includes(0) ? 'Hay un desastre que acaba con todas las copias.' : copias.includes('carpeta') ? 'Una carpeta del mismo disco no cuenta como copia aparte.' : medios < 3 ? 'Busca que tus copias usen medios distintos entre sí.' : '';
      return { vista, ok: !msg, msg };
    }
  });

  /* Piezas necesarias para restaurar */
  const restaurar = (t, piezas, sol, pista, e) => ({
    t, e, sol: { p: sol }, nota: 'Marca solo las copias indispensables. Copiar de más alarga la recuperación.',
    grupos: [{ id: 'p', n: 'Copias disponibles', multi: true, fila: true, ops: piezas.map(([k, n, d]) => ({ k, n, d })) }],
    evaluar({ p }) {
      const gb = piezas.filter(x => p.includes(x[0])).reduce((a, x) => a + x[3], 0), falta = sol.some(k => !p.includes(k)), sobra = p.some(k => !sol.includes(k));
      return { vista: `<p class="total">${gb} GB</p><p>por restaurar, en ${p.length} ${p.length === 1 ? 'pieza' : 'piezas'}. A 100 MB/s tardarían unos ${Math.round(gb * 10 / 60)} minutos.</p>`, ok: !falta && !sobra, msg: falta ? pista : 'Hay piezas que no hacen falta para llegar a ese día.' };
    }
  });
  const D = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  const semana = (tipo, tam) => D.map((d, i) => [d, d, i ? `${tipo}, ${tam(i)} GB` : 'Completa, 60 GB', i ? tam(i) : 60]);

  iniciar({
    id: '2.1', unidad: 'Unidad II. Copia de respaldo', tema: 'Copia de respaldo', titulo: 'Operación 3-2-1',
    intro: 'Tres personas te confían su información. Reparte las copias, resiste cinco desastres y restaura lo perdido.',
    logro: 'Sabes diseñar un plan 3-2-1 y elegir qué restaurar. Ya puedes proteger tu propia información.',
    niveles: [
      { nombre: '¿Cuenta como respaldo?', insignia: 'Ojo crítico', resumen: 'Distingue respaldos reales de falsos respaldos.', guia: 'Un respaldo es una copia separada que permite recuperar un estado anterior.', montar: clasificar([{ n: 'Sí protege', d: 'Es una copia útil' }, { n: 'Falso respaldo', d: 'Da confianza sin proteger' }], [
        { t: 'Una copia mensual en un disco guardado en otra casa', g: 0, e: 'Está separada y resiste robo, incendio y ransomware.' },
        { t: 'Mover las fotos a una USB y borrarlas del equipo', g: 1, e: 'Sigue existiendo una sola copia, solo que en otro lugar.' },
        { t: 'Dos carpetas con lo mismo en el disco C', g: 1, e: 'Si el disco falla, se pierden ambas.' },
        { t: 'Una copia nocturna en la nube con historial de versiones', g: 0, e: 'Está fuera del lugar y permite volver a un estado anterior.' },
        { t: 'Una copia que siempre termina con errores y nadie revisa', g: 1, e: 'Puede faltar justo el archivo que necesitas. El registro se lee.' },
        { t: 'El Historial de archivos de Windows en un disco externo', g: 0, e: 'Guarda versiones en otro dispositivo. Mejora si además lo desconectas.' },
        { t: 'Una carpeta sincronizada sin papelera ni versiones', g: 1, e: 'Repite en la nube cualquier borrado o error.' },
        { t: 'Una copia cifrada cuya restauración se probó ayer', g: 0, e: 'Protegida y verificada. Así se ve un buen respaldo.' }]) },
      { nombre: 'Cinco desastres', insignia: 'A prueba de todo', resumen: 'Elige dos lugares para las copias y enfrenta los riesgos.', guia: 'La tabla muestra cuántas copias sobreviven a cada desastre. Busca que ninguno te deje en cero, sin pasarte del presupuesto.', montar: simulador([
        reparto('Estudiante con su tesis y poco presupuesto', 1800, ['cajon', 'nube'], 'Un disco que se desconecta resiste el ransomware y la nube resiste el robo. Son dos medios y una copia externa.'),
        reparto('Estudio de fotografía: su local se inundó el año pasado', 1950, ['familiar', 'nube'], 'Con dos copias fuera del local, ni la inundación ni el robo detienen al negocio.'),
        reparto('Abuela que quiere conservar fotos y borra cosas sin querer', 1900, ['cajon', 'nube'], 'Las versiones y el disco desconectado perdonan los borrados accidentales.')]) },
      { nombre: 'Restaura el servidor', insignia: 'Rescate limpio', resumen: 'Escoge las copias que hacen falta.', guia: 'La carpeta pesa 60 GB y cambian 3 GB cada día. Las copias se hacen por la noche.', montar: simulador([
        restaurar('Incremental diaria. El servidor falla el jueves a mediodía', semana('Incremental', () => 3), ['Dom', 'Lun', 'Mar', 'Mié'], 'Cada incremental depende de la anterior. La cadena empieza en la completa y no puede tener huecos.', 'La completa y todas las incrementales hasta el miércoles. La del jueves aún no existía.'),
        restaurar('Diferencial diaria. El servidor falla el viernes por la mañana', semana('Diferencial', i => i * 3), ['Dom', 'Jue'], 'Necesitas la completa y la última diferencial anterior a la falla.', 'La diferencial del jueves ya contiene todo lo que cambió desde el domingo.'),
        restaurar('Incremental diaria. Alguien dañó un archivo el miércoles y quieres su estado del martes', semana('Incremental', () => 3), ['Dom', 'Lun', 'Mar'], 'Llega solo hasta la noche del martes y no dejes huecos en la cadena.', 'Restauraste hasta el martes. Incluir el miércoles habría traído de vuelta el daño.')], { boton: 'Restaurar' }) },
      { nombre: 'Decide y calcula', insignia: 'Mente preparada', resumen: 'Ocho preguntas de RPO, RTO, tiempos y seguridad.', guia: 'Ten a la mano papel o calculadora.', montar: cuestionario([
        { caso: 'Una tienda respalda a las 23:00. Su equipo falla al día siguiente a las 17:00.', q: '¿Cuántas horas de trabajo puede perder?', o: ['18 horas', '6 horas', '23 horas', 'Ninguna'], e: 'De las 23:00 a las 17:00 hay 18 horas sin copia.' },
        { q: 'Un consultorio acepta perder hasta 2 horas de registros. ¿Qué frecuencia cumple ese RPO?', o: ['Cada 2 horas o menos', 'Una vez al día', 'Cada semana', 'Al cerrar el mes'], e: 'El tiempo entre copias no puede superar el RPO.' },
        { q: '¿Cuánto tarda en copiarse un archivo de 30 GB a 100 MB/s?', o: ['5 minutos', '3 minutos', '30 minutos', '50 minutos'], e: '30 000 MB entre 100 MB/s son 300 segundos, es decir, 5 minutos.' },
        { q: 'Tu internet sube a 40 Mbps. ¿Cuántos megabytes sube por segundo?', o: ['5 MB/s', '40 MB/s', '320 MB/s', '4 MB/s'], e: 'Un byte tiene 8 bits: 40 entre 8 son 5.' },
        { q: '¿Qué copia conviene si quieres ocupar el menor espacio cada día?', o: ['Incremental', 'Completa', 'Diferencial', 'Todas ocupan lo mismo'], e: 'Guarda solo lo que cambió desde la última copia de cualquier tipo.' },
        { caso: 'Cifraste el respaldo y anotaste la contraseña únicamente dentro de esa misma computadora.', q: '¿Qué problema tendrás si se pierde el equipo?', o: ['No podrás abrir el respaldo', 'El respaldo se borrará solo', 'Cualquiera podrá leerlo', 'Ninguno'], e: 'La clave debe guardarse en otro lugar, como un administrador de contraseñas.' },
        { q: '¿Qué define el RTO?', o: ['Cuánto tiempo puedes estar sin el servicio', 'Cuánta información aceptas perder', 'Cuántas copias guardas', 'El tamaño del disco'], e: 'El RTO es el tiempo máximo para volver a operar.' },
        { q: '¿Cuál es la mejor prueba de que un respaldo funciona?', o: ['Restaurar un archivo y abrirlo', 'Ver el icono verde del programa', 'Revisar que ocupe espacio', 'Preguntar a quien lo instaló'], e: 'Solo la restauración demuestra que la información puede recuperarse.' }]) }]
  });
})();
