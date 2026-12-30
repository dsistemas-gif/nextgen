(() => {
const { actividad, cuestionario, simular, encontrar, ficha, lineas } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Introducción a la administración de servidores', tema: 'Usuarios y permisos', titulo: 'Llaves y permisos',
  intro: 'Ventas, Bodega y los curiosos comparten servidor. Entrega a cada quien la llave justa.',
  logro: 'Traduces una necesidad a permisos de Linux y detectas cuentas peligrosas.',
  niveles: [
    ['Fabrica la llave', 'Cerrajero', 'Asigna permisos a tres recursos.', 'Elige los permisos del dueño, del grupo y de los demás.', (() => {
      const P = [['7', 'rwx', 'Todo'], ['6', 'rw-', 'Leer y escribir'], ['5', 'r-x', 'Leer y entrar o ejecutar'], ['4', 'r--', 'Solo leer'], ['0', '---', 'Nada']], L = { 7: 'rwx', 6: 'rw-', 5: 'r-x', 4: 'r--', 0: '---' };
      const caso = (t, nota, tipo, sol, quien, e) => ({ t, nota, e, sol: { u: sol[0], g: sol[1], o: sol[2] }, g: [['u', 'Dueño', P], ['g', 'Grupo', P], ['o', 'Otros', P]],
        ver: s => ({ html: `<p class="mono" style="font-size:20px;margin:0 0 10px">${tipo}${L[s.u]}${L[s.g]}${L[s.o]} = ${s.u}${s.g}${s.o}</p>`, filas: [['u', 0], ['g', 1], ['o', 2]].map(([k, i]) => [quien[i][0], L[s[k]], s[k] === sol[i], quien[i][1]]) }) });
      return simular([
        caso('Carpeta de pedidos', 'La dueña administra todo. El grupo Ventas también crea y borra pedidos. Nadie más debe entrar.', 'd', ['7', '7', '0'], [['Dueña', 'La dueña necesita leer, escribir y entrar.'], ['Ventas', 'Para crear archivos en una carpeta hacen falta w y x, además de r.'], ['Otros', 'Los demás no deben ver nada.']], '770 es la base. Con 2770, además, los archivos heredan el grupo.'),
        caso('Archivo con la contraseña de la base', 'La dueña lo edita. El grupo web solo lo lee. Nadie lo ejecuta y nadie más lo ve.', '-', ['6', '4', '0'], [['Dueña', 'Leer y escribir basta. No es un programa.'], ['Grupo web', 'Solo debe leer.'], ['Otros', 'Una contraseña no se comparte.']], '640 es habitual en archivos de configuración delicados.'),
        caso('Script que todos pueden usar', 'La dueña lo edita y lo ejecuta. Todos los demás lo leen y lo ejecutan, pero no lo cambian.', '-', ['7', '5', '5'], [['Dueña', 'Edita y ejecuta: necesita todo.'], ['Grupo', 'Leer y ejecutar, sin escribir.'], ['Otros', 'Leer y ejecutar, sin escribir.']], '755 es el permiso común de los programas.')]); })()],
    ['Auditoría de cuentas', 'Auditor', 'Encuentra siete fallas.', 'Toca cada dato que represente un riesgo.', encontrar([
      { t: 'Cuentas del servidor de Café Lindero', bien: 'Este dato no representa un riesgo.', html: ficha([['cuenta', 'UID', 'último acceso', 'situación'], ['root', '0', 'nunca', 'acceso directo desactivado'], ['elena', '1001', 'hoy', 'contadora'], ['soporte', 'a:0', 'hoy', 'proveedor'], ['bruno', '1002', 'ayer', 'bodega'], ['raul', '1003', 'b:hace 14 meses', 'c:ya no trabaja aquí'], ['d:ventas_todos', '1004', 'hoy', 'la usan 5 personas']]),
        fallas: { a: { n: 'Otra cuenta con UID 0', e: 'Tiene el mismo poder que root, con otro nombre.' }, b: { n: 'Cuenta abandonada', e: 'Nadie notaría un acceso extraño.' }, c: { n: 'Exempleado con cuenta activa', e: 'Cada alta necesita su baja.' }, d: { n: 'Cuenta compartida', e: 'No permite saber quién hizo cada cosa.' } } },
      { t: 'Salida de ls -l en /srv/datos', bien: 'Este permiso es razonable.', html: lineas(['drwxrws--- root ventas  pedidos', 'a:drwxrwxrwx root root    contabilidad', '-rw-r----- root web     conexion.conf', 'b:-rw-r--r-- root root    claves.txt', '-rwxr-xr-x root root    respaldo.sh', 'c:-rwxrwxrwx root root    limpiar.sh']),
        fallas: { a: { n: 'Carpeta con 777', e: 'Cualquier cuenta puede cambiar o borrar la contabilidad.' }, b: { n: 'Claves que todos leen', e: 'El último grupo tiene permiso de lectura.' }, c: { n: 'Script que cualquiera modifica', e: 'Si root lo ejecuta, cualquiera podría darle órdenes a root.' } } }])],
    ['Reto final', 'Portador de llaves', 'Seis preguntas del subtema.', 'r vale 4, w vale 2 y x vale 1.', cuestionario([
      ['¿Qué número corresponde a rwxr-x---?', '750', '640', '755', '770', '7 es 4+2+1, 5 es 4+1 y 0 es nada.'],
      ['¿Qué pasa si usas usermod -G sin la a?', 'La persona pierde sus otros grupos adicionales', 'Se borra su carpeta', 'Se crea otro usuario', 'Nada', 'La a significa agregar.'],
      ['¿Qué reemplazo gratuito de CentOS Linux es compatible con Red Hat?', 'Rocky Linux o AlmaLinux', 'Windows Server', 'MS-DOS', 'Android', 'CentOS Linux terminó su soporte en junio de 2024.'],
      ['¿Qué significa x en un directorio?', 'Poder entrar en él', 'Poder borrarlo', 'Que está oculto', 'Que está vacío', 'Sin x no se llega a su contenido.'],
      ['¿Para qué sirve una ACL?', 'Para dar permisos a más usuarios o grupos específicos', 'Para acelerar el disco', 'Para cifrar la red', 'Para instalar programas', 'Se usa cuando dueño, grupo y otros no alcanzan.'],
      ['¿Qué servicio centraliza cuentas en Windows Server?', 'Active Directory', 'Netplan', 'Apache', 'cron', 'Administra cuentas, equipos y políticas de la red.']])]] });
})();
