(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Administración de memoria y sistemas de archivos', tema: 'Sistemas de archivos', titulo: 'Arma el disco',
  intro: 'Llegaron tres discos nuevos y una pila de archivos sin lugar. Acomódalos y prepara cada disco para su trabajo.',
  logro: 'Sabes dónde vive cada archivo en Linux y eliges tabla y formato con argumentos.',
  niveles: [
    ['Cada cosa en su directorio', 'Buen orden', 'Coloca nueve archivos.', 'Elige el directorio de Linux que corresponde.', clasificar(['/etc|Configuración', '/var|Registros y datos variables', '/home|Personas', '/dev|Dispositivos'], [
      ['La configuración del servidor web', 0, 'Los ajustes de los servicios viven en /etc.'], ['El registro de accesos del sitio', 1, 'Crece todos los días, en /var/log.'], ['Las notas personales de Elena', 2, 'Cada persona tiene su carpeta.'],
      ['El segundo disco, sdb', 3, 'Aparece como /dev/sdb.'], ['fstab, la lista de discos por montar', 0, 'Es /etc/fstab.'], ['La cola de mensajes del correo', 1, 'Está en /var/spool.'],
      ['Las llaves SSH de Bruno', 2, 'Se guardan en su carpeta .ssh.'], ['Los archivos de la base MySQL', 1, 'Por omisión, en /var/lib/mysql.'], ['La terminal de la sesión', 3, 'Por ejemplo, /dev/pts/0.']])],
    ['Taller de discos', 'Manos a la obra', 'Prepara tres unidades.', 'Elige tabla y sistema de archivos. Mira qué exigencia se cumple.', (() => {
      const FS = [['fat32', 'FAT32', 'Sencillo y universal'], ['exfat', 'exFAT', 'Universal, archivos grandes'], ['ntfs', 'NTFS', 'Permisos de Windows'], ['ext4', 'ext4', 'Permisos de Linux y journal']], TB = [['mbr', 'MBR', 'Hasta 2 TB'], ['gpt', 'GPT', 'Actual']];
      const caso = (t, nota, sol, req, e) => ({ t, nota, e, sol, g: [['t', 'Tabla de particiones', TB], ['f', 'Sistema de archivos', FS]], ver: s => ({ filas: req.map(([n, ok, m]) => { const v = ok(s); return [n, v ? 'Cumple' : 'No cumple', v, m]; }) }) });
      return simular([
        caso('Disco de datos de 4 TB para Ubuntu Server', 'Guardará las carpetas de Ventas y Bodega con permisos por grupo.', { t: 'gpt', f: 'ext4' }, [['Usa los 4 TB completos', s => s.t === 'gpt', 'MBR con sectores de 512 bytes llega a 2 TB.'], ['Permisos de usuarios y grupos de Linux', s => s.f === 'ext4', 'Ese formato no guarda los permisos de Linux de forma natural.'], ['Se recupera tras un apagón', s => ['ext4', 'ntfs'].includes(s.f), 'Hace falta un journal.']], 'GPT aprovecha el tamaño y ext4 guarda permisos con journal.'),
        caso('Memoria USB para videos de 6 GB', 'El cliente la abrirá en Windows, macOS o una televisión reciente. Mide 64 GB.', { t: 'mbr', f: 'exfat' }, [['Acepta archivos de 6 GB', s => s.f !== 'fat32', 'FAT32 no admite archivos de 4 GB o más.'], ['La leen y escriben Windows y macOS', s => ['fat32', 'exfat'].includes(s.f), 'macOS no escribe NTFS por sí solo y ninguno lee ext4 de fábrica.']], 'exFAT resuelve las dos exigencias. La tabla puede ser cualquiera de las dos.'),
        caso('Volumen de archivos en Windows Server, 8 TB', 'Lo usarán 60 personas con permisos distintos.', { t: 'gpt', f: 'ntfs' }, [['Usa los 8 TB', s => s.t === 'gpt', 'MBR se queda en 2 TB.'], ['Permisos con listas de control de Windows', s => s.f === 'ntfs', 'Windows aplica sus permisos en NTFS.']], 'NTFS con GPT es la combinación habitual en Windows Server.')]); })()],
    ['Reto final', 'Disco listo', 'Seis preguntas del subtema.', 'Recuerda los cuatro pasos para preparar un disco.', cuestionario([
      ['¿Dónde se guarda el nombre de un archivo en ext4?', 'En el directorio', 'En el inodo', 'En la MMU', 'En el journal', 'El directorio une nombres con números de inodo.'],
      ['¿Qué haces antes de reiniciar si editaste fstab?', 'Probar con mount -a', 'Formatear otra vez', 'Borrar /home', 'Nada', 'Un error en fstab puede impedir el arranque.'],
      ['¿Cuál es el orden correcto?', 'Tabla, partición, formato y montaje', 'Montaje, formato, tabla y partición', 'Formato, tabla, montaje y partición', 'Partición, montaje, tabla y formato', 'No se monta algo que no tiene formato.'],
      ['¿Qué permite LVM?', 'Ampliar volúmenes sin mover los datos', 'Leer discos sin conectarlos', 'Evitar los respaldos', 'Cambiar la CPU', 'Los discos forman un grupo del que se toma espacio.'],
      ['Hay 40% de espacio libre y no se crean archivos. ¿Qué revisas?', 'Los inodos, con df -i', 'El monitor', 'El DNS', 'La hora', 'Millones de archivos pequeños pueden agotarlos.'],
      ['Al borrar un archivo grande, el sistema:', 'Libera sus bloques y elimina el nombre', 'Escribe ceros en todo', 'Lo copia a otro disco', 'Reinicia', 'Por eso tarda un instante.']])]] });
})();
