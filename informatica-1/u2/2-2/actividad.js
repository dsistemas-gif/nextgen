(() => {
  const { iniciar, cuestionario, clasificar, encontrar, simulador, esc } = INSUCO;
  /* [nombre, MB, ¿debe copiarse?] */
  const filtros = {
    tmp: ['Excluir .tmp y .bak', 'Temporales y copias automáticas', a => /\.(tmp|bak)$/.test(a[0])],
    iso: ['Excluir .iso y .exe', 'Instaladores', a => /\.(iso|exe)$/.test(a[0])],
    tilde: ['Excluir nombres que empiezan con ~$', 'Archivos de bloqueo de Office', a => a[0].startsWith('~$')],
    grande: ['Excluir mayores de 500 MB', 'Por tamaño', a => a[1] > 500],
    video: ['Excluir .mp4', 'Videos', a => /\.mp4$/.test(a[0])],
    viejo: ['Excluir lo anterior a este año', 'Por fecha', a => a[3]]
  };
  const caso = (t, archivos, tope, sol, e) => ({
    t, e, sol: { f: sol }, nota: `Activa las reglas necesarias. No pierdas ningún archivo valioso y deja la copia en ${tope} MB o menos.`,
    grupos: [{ id: 'f', n: 'Filtros de exclusión, unidos con O', multi: true, opcional: true, ops: Object.entries(filtros).map(([k, f]) => ({ k, n: f[0], d: f[1] })) }],
    evaluar({ f }) {
      const fuera = a => f.some(k => filtros[k][2](a)), entra = archivos.filter(a => !fuera(a)), mb = entra.reduce((s, a) => s + a[1], 0), perdidos = archivos.filter(a => a[2] && fuera(a));
      const vista = `<table class="datos">${archivos.map(a => `<tr class="${fuera(a) ? 'mal' : 'bien'}"><td>${esc(a[0])}<br><small class="nota">${a[2] ? 'Valioso' : 'Prescindible'}, ${a[1]} MB${a[3] ? ', de hace dos años' : ''}</small></td><td>${fuera(a) ? 'Fuera' : 'Se copia'}</td></tr>`).join('')}</table><p class="total ${mb > tope ? 'mal' : ''}">${mb} MB</p>`;
      return { vista, ok: !perdidos.length && mb <= tope, msg: perdidos.length ? `Se perdería ${perdidos[0][0]}. Quita la regla que lo deja fuera.` : `La copia ocupa ${mb} MB. Todavía entran archivos prescindibles.` };
    }
  });
  iniciar({
    id: '2.2', unidad: 'Unidad II. Copia de respaldo', tema: 'Areca Backup', titulo: 'Filtros de Areca',
    intro: 'Una copia útil deja fuera la basura y nunca pierde lo valioso. Diseña filtros y mira su efecto al instante.',
    logro: 'Tus filtros separan lo valioso de lo prescindible y sabes leer un informe con cuidado.',
    niveles: [
      { nombre: '¿Vale la pena copiarlo?', insignia: 'Buen criterio', resumen: 'Separa lo irrepetible de lo prescindible.', guia: 'Pregúntate si podrías volver a obtener ese archivo y con cuánto esfuerzo.', montar: clasificar([{ n: 'Copiar', d: 'Perderlo sería grave' }, { n: 'Excluir', d: 'Puede obtenerse otra vez' }], [
        { t: 'entrevista-abuela.mp4', g: 0, e: 'Pesa mucho, pero es irrepetible.' }, { t: 'instalador-libreoffice.exe', g: 1, e: 'Se descarga de nuevo desde el sitio oficial.' }, { t: 'inventario-2026.xlsx', g: 0, e: 'Es información de trabajo única.' }, { t: 'cache_navegador.tmp', g: 1, e: 'El programa lo vuelve a crear.' }, { t: '~$informe.docx', g: 1, e: 'Es un archivo de bloqueo que Word crea mientras el documento está abierto.' }, { t: 'biblioteca-mendeley.bib', g: 0, e: 'Contiene tus referencias y correcciones.' }, { t: 'render_final.png, que tarda seis horas en generarse', g: 0, e: 'Se puede volver a crear, pero el costo justifica copiarlo.' }, { t: 'Papelera de reciclaje', g: 1, e: 'Ya decidiste que no la necesitas.' }]) },
      { nombre: 'Laboratorio de filtros', insignia: 'Filtro fino', resumen: 'Configura reglas para tres carpetas.', guia: 'Las reglas están unidas con O: basta una para dejar fuera el archivo. Observa la lista mientras decides.', montar: simulador([
        caso('Carpeta de una tesis', [['tesis.docx', 4, 1], ['~$tesis.docx', 1, 0], ['datos.xlsx', 2, 1], ['entrevista.mp4', 900, 1], ['cache.tmp', 300, 0], ['office.iso', 5000, 0]], 906, ['tmp', 'iso', 'tilde'], 'Pasaste de 6 207 a 906 MB. Filtrar por tamaño habría eliminado la entrevista.'),
        caso('Carpeta de un despacho contable', [['balance.xlsx', 12, 1], ['facturas-anteriores.zip', 450, 1, 1], ['balance.bak', 12, 0], ['curso-grabado.mp4', 2200, 0], ['contpaq.exe', 800, 0], ['contratos.pdf', 60, 1]], 522, ['tmp', 'iso', 'video'], 'Aquí el video sí es prescindible. Las facturas antiguas se conservan por obligación fiscal, así que la fecha no es buen filtro.'),
        caso('Carpeta de una banda de música', [['maqueta.wav', 700, 1], ['concierto.mp4', 3000, 1], ['letras.docx', 1, 1], ['~$letras.docx', 1, 0], ['editor-audio.iso', 1400, 0], ['disco-anterior.wav', 650, 1, 1], ['mezcla.tmp', 900, 0]], 4351, ['tmp', 'iso', 'tilde'], 'Los archivos más pesados son los más valiosos. Ni el tamaño ni la fecha servían.')], { boton: 'Ejecutar simulación' }) },
      { nombre: 'Lee el informe', insignia: 'Lectura atenta', resumen: 'Localiza lo que salió mal en dos informes.', guia: 'Toca las líneas que muestran un problema. Si tocas una línea correcta, el siguiente hallazgo vale menos.', montar: encontrar([
        { t: 'El programa dice "terminado". ¿Todo está bien?', bien: 'Esta línea es normal.', html: `<pre><span data-h="">Tarea: Contabilidad diaria</span>
<span data-h="">Tipo: incremental</span>
<span data-h="disco">Destino: C:\\Respaldo   (origen: C:\\Contabilidad)</span>
<span data-h="">Archivos revisados: 1 204</span>
<span data-h="cero">Archivos copiados: 0</span>
<span data-h="uso">Error: ventas.xlsx en uso por otro proceso</span>
<span data-h="">Duración: 14 segundos</span></pre>`, fallas: { disco: { n: 'Mismo disco', e: 'Origen y destino comparten la unidad C. Si falla, se pierden los dos.' }, cero: { n: 'Nada se copió', e: 'En una oficina activa, cero archivos copiados es una señal de alarma.' }, uso: { n: 'Archivo abierto', e: 'El archivo de ventas no entró en la copia porque alguien lo tenía abierto.' } } },
        { t: 'Informe de una copia en red', bien: 'Esta línea es normal.', html: `<pre><span data-h="">Tarea: Proyectos</span>
<span data-h="ftp">Destino: ftp://192.168.1.20/copias</span>
<span data-h="clave">Cifrado: desactivado</span>
<span data-h="">Tipo: completa</span>
<span data-h="filtro">Filtro activo: excluir *.dwg  (120 archivos omitidos)</span>
<span data-h="">Archivos copiados: 3 480</span>
<span data-h="fecha">Última restauración probada: nunca</span></pre>`, fallas: { ftp: { n: 'Transferencia sin cifrar', e: 'FTP envía los datos y la contraseña en claro. SFTP los cifra.' }, clave: { n: 'Copia legible por cualquiera', e: 'Si alguien obtiene el archivo, podrá abrirlo.' }, filtro: { n: 'Filtro equivocado', e: 'Los archivos .dwg son los planos. El filtro dejó fuera el trabajo principal.' }, fecha: { n: 'Sin prueba de restauración', e: 'Nadie sabe si esta copia puede recuperarse.' } } }]) },
      { nombre: 'Elige con criterio', insignia: 'Administración responsable', resumen: 'Ocho preguntas sobre Areca y software libre.', guia: 'Lee cada caso y elige la mejor opción.', montar: cuestionario([
        { q: '¿Qué enfoque protege mejor si aparece un tipo de archivo nuevo?', o: ['Excluir lo que sobra y copiar lo demás', 'Incluir solo una lista de extensiones', 'Copiar solo archivos pequeños', 'Copiar solo lo de hoy'], e: 'Con exclusión, lo desconocido entra en la copia.' },
        { q: 'Alguien escribe: copiar si termina en .docx Y termina en .xlsx. ¿Qué se copia?', o: ['Nada', 'Todo', 'Solo los .docx', 'Solo los .xlsx'], e: 'Ningún archivo cumple ambas condiciones. Debía usar O.' },
        { q: '¿Qué es una bifurcación de software?', o: ['Un proyecto que continúa el código por separado', 'Un virus que se divide', 'Una copia ilegal', 'Un tipo de compresión'], e: 'Areca tiene una bifurcación con versiones de 2026.' },
        { caso: 'Una copia se interrumpe por un apagón.', q: '¿Qué evita que quede a medias?', o: ['El mecanismo de transacciones', 'La compresión Zip', 'El filtro por tamaño', 'El nombre de la tarea'], e: 'Si la copia no termina, se revierte y las anteriores quedan intactas.' },
        { q: 'Descubres hoy un error que cometiste hace dos semanas. ¿Qué función necesitas?', o: ['Recuperar a una fecha anterior', 'Comprimir más', 'Una nueva copia completa', 'Un filtro por extensión'], e: 'La última copia ya contiene el error. Hace falta un estado previo.' },
        { q: '¿Qué dato te dice si un programa libre sigue vivo?', o: ['La fecha de sus versiones y cambios recientes', 'El color de su icono', 'Que sea gratuito', 'Que aparezca en un libro'], e: 'La actividad reciente indica que alguien corrige sus errores.' },
        { q: 'Para detectar cambios, Areca compara tamaño y fecha. ¿Qué cambio podría escaparse?', o: ['Uno que conserve ambos datos', 'Un archivo nuevo', 'Un archivo que creció', 'Un archivo modificado hoy'], e: 'Por eso conviene hacer de vez en cuando una copia completa.' },
        { q: '¿Puede Areca recuperar Windows completo tras cambiar el disco?', o: ['No, respalda archivos y no imágenes del sistema', 'Sí, siempre', 'Solo en macOS', 'Sí, si la copia es Zip'], e: 'Para eso se usa un programa de imagen de disco o se reinstala el sistema.' }]) }]
  });
})();
