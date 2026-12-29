const { actividad, terminal, guiado, D, A } = SO;
const arbol = `<pre style="margin:0;font-size:16px;line-height:1.5">/
└── home
    └── ana
        ├── fotos
        │   └── 2026
        │       └── playa.jpg
        └── notas
            ├── redes.txt
            └── so.txt</pre>`;
const ruta = (desde, r, dest, otras, e) => ({ vista: `<p>Estás en <b>${desde}</b></p>` + arbol, pide: `¿A dónde lleva ${r}?`, ops: [dest, ...otras].sort(), r: dest, e, pista: 'Cada .. sube un nivel. El punto es la carpeta actual. Si empieza con /, parte de la raíz.' });
const navega = () => D({ home: D({ alumno: D({ escuela: D({ redes: D({ 'practica1.txt': A('ok\n') }), so: D({ 'apuntes.txt': A('Unidad 4\n') }) }), musica: D() }) }) });
const caos = () => D({ home: D({ alumno: D({ descargas: D({ 'SO_tarea1.pdf': A('x'), 'SO_tarea2.pdf': A('x'), 'foto1.jpg': A('x'), 'foto2.jpg': A('x'), 'instalador_viejo.tmp': A('x'), 'tarea final FINAL.docx': A('x') }) }) }) });
const n = (s, p) => s.nodo('/home/alumno/' + p);
actividad('4.5', {
  intro: 'Un árbol de carpetas, una terminal y una mudanza pendiente. Ordena sin perder un solo archivo.', logro: 'Ya te mueves por el árbol con los ojos cerrados.', insignia: 'Archivista',
  niveles: [
    ['Navega el árbol', 'Senderista', 'Cinco misiones.', 'Usa cd para moverte y pwd si te pierdes.', terminal(navega, '/home/alumno', [
      { t: 'Entra a la carpeta escuela/so', pista: 'cd y la ruta relativa.', sol: ['cd escuela/so'], ok: s => s.cwd === '/home/alumno/escuela/so', e: 'Usaste una ruta relativa.' },
      { t: 'Desde aquí, pasa a redes usando una ruta relativa', pista: 'Sube con .. y baja a redes.', sol: ['cd ../redes'], ok: s => s.cwd === '/home/alumno/escuela/redes' && s.ultima.includes('..'), e: '.. te llevó a escuela y de ahí bajaste a redes.' },
      { t: 'Regresa a tu carpeta personal con una sola orden', pista: 'La virgulilla ~ representa tu carpeta personal.', sol: ['cd ~'], ok: s => s.cwd === '/home/alumno', e: 'cd ~ funciona desde cualquier sitio.' },
      { t: 'Crea de una vez las carpetas proyectos/2026/datos', pista: 'mkdir -p crea también las intermedias.', sol: ['mkdir -p proyectos/2026/datos'], ok: s => n(s, 'proyectos/2026/datos')?.d, e: 'Sin -p tendrías que crear una por una.' },
      { t: 'Muestra el árbol completo', pista: 'La orden se llama como la planta, en inglés.', sol: ['tree'], ok: s => s.ultima.startsWith('tree') && !s.error, e: 'tree dibuja la estructura.' }])],
    ['Resuelve rutas', 'Brújula interna', 'Cinco rutas.', 'Sigue cada parte de la ruta, de izquierda a derecha.', guiado([{ t: 'Rutas relativas y absolutas', pasos: [
      ruta('/home/ana/fotos/2026', '../../notas', '/home/ana/notas', ['/home/notas', '/home/ana/fotos/notas', '/notas'], 'Dos niveles arriba está ana.'), ruta('/home/ana/notas', '../fotos/2026/playa.jpg', '/home/ana/fotos/2026/playa.jpg', ['/home/ana/notas/fotos/2026/playa.jpg', '/fotos/2026/playa.jpg'], 'Subes una vez y bajas tres.'), ruta('/home/ana/fotos', '/home/ana/notas/so.txt', '/home/ana/notas/so.txt', ['/home/ana/fotos/home/ana/notas/so.txt', '/so.txt'], 'Es absoluta: no importa dónde estás.'), ruta('/home/ana/notas', './redes.txt', '/home/ana/notas/redes.txt', ['/redes.txt', '/home/ana/redes.txt'], 'El punto es la carpeta actual.'), ruta('/home/ana', '../..', '/', ['/home', '/home/ana'], 'De ana a home y de home a la raíz.')], fin: arbol }])],
    ['Rescata la carpeta', 'Orden restaurado', 'Seis misiones.', 'Primero crea, después mueve y al final borra.', terminal(caos, '/home/alumno/descargas', [
      { t: 'Mira qué hay en descargas', pista: 'ls', sol: ['ls'], ok: s => /^ls\b/.test(s.ultima) && s.salida.includes('SO_tarea1.pdf'), e: 'Observar antes de mover.' },
      { t: 'Crea dos carpetas aquí: so y fotos', pista: 'mkdir acepta varios nombres.', sol: ['mkdir so fotos'], ok: s => n(s, 'descargas/so')?.d && n(s, 'descargas/fotos')?.d, e: 'Una orden, dos carpetas.' },
      { t: 'Mueve todos los PDF que empiezan con SO_ a la carpeta so', pista: 'El asterisco representa cualquier texto: SO_*.pdf', sol: ['mv SO_*.pdf so/'], ok: s => n(s, 'descargas/so/SO_tarea1.pdf') && n(s, 'descargas/so/SO_tarea2.pdf') && !n(s, 'descargas/SO_tarea1.pdf'), e: 'El patrón eligió los dos.' },
      { t: 'Mueve las fotografías JPG a fotos', pista: 'mv *.jpg y la carpeta.', sol: ['mv *.jpg fotos/'], ok: s => n(s, 'descargas/fotos/foto1.jpg') && n(s, 'descargas/fotos/foto2.jpg'), e: 'Mover en el mismo volumen es instantáneo.' },
      { t: 'Cambia «tarea final FINAL.docx» a 2026-05-14_SO_ensayo_v3.docx', pista: 'mv también cambia nombres. Usa comillas porque hay espacios.', sol: ['mv "tarea final FINAL.docx" 2026-05-14_SO_ensayo_v3.docx'], ok: s => n(s, 'descargas/2026-05-14_SO_ensayo_v3.docx') && !n(s, 'descargas/tarea final FINAL.docx'), e: 'Fecha, materia, contenido y versión.' },
      { t: 'Borra instalador_viejo.tmp', pista: 'rm y el nombre exacto. En la consola no hay papelera.', sol: ['rm instalador_viejo.tmp'], ok: s => !n(s, 'descargas/instalador_viejo.tmp') && n(s, 'descargas/so') && n(s, 'descargas/fotos/foto1.jpg'), e: 'Terminaste sin perder nada importante.' }])]],
  quiz: [
    ['¿Qué distingue a una ruta absoluta en Linux?', 'Empieza con /', 'Termina en .txt', 'Contiene ..', 'Usa mayúsculas', 'Parte de la raíz.'],
    ['Cambias foto.jpg por foto.pdf. ¿Qué ocurre?', 'El contenido sigue siendo una imagen', 'Se convierte en PDF', 'Se borra', 'El sistema convierte la imagen en documento', 'La extensión solo sugiere un programa.'],
    ['Mover un archivo de 20 GB dentro del mismo volumen es instantáneo porque…', 'solo cambian los directorios', 'se copia muy rápido', 'se borra una parte', 'se copian los bloques en segundo plano', 'Los bloques no se mueven.'],
    ['¿Por qué se expulsa una memoria USB?', 'Para escribir lo pendiente en los buffers', 'Para desfragmentarla antes de retirarla', 'Para borrarla', 'Para cambiar su nombre', 'Retirarla antes puede dejar archivos incompletos.'],
    ['En Linux, Notas y notas son…', 'dos nombres distintos', 'el mismo directorio', 'un error', 'enlaces', 'Distingue mayúsculas.'],
    ['¿Qué entrega el sistema al abrir un archivo?', 'Un descriptor', 'Una contraseña', 'Una copia impresa', 'Un inodo nuevo', 'El programa usa ese número para leer y escribir.']]
});
