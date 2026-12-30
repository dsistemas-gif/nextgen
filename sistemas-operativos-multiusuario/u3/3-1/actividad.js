(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Introducción a la administración de servidores', tema: 'Conceptos de servidores', titulo: 'Arma el centro de datos',
  intro: 'Tienes equipos físicos y muchas peticiones. Reconoce a cada servidor por su trabajo y reparte las máquinas virtuales.',
  logro: 'Identificas servidores por su servicio y dimensionas un anfitrión sin saturarlo.',
  niveles: [
    ['¿Quién atiende?', 'Recepcionista', 'Reconoce ocho servicios.', 'Elige el servidor que atiende cada petición.', clasificar(['Web|Páginas', 'Base de datos|Consultas', 'Correo|Mensajes', 'Directorio|Cuentas de la red', 'DNS|Nombres'], [
      ['Una petición al puerto 443', 0, 'Es HTTPS.'], ['¿Qué dirección tiene cafelindero.example?', 4, 'DNS traduce nombres.'], ['Postfix recibe un mensaje', 2, 'Postfix transporta correo.'], ['Una consulta al puerto 5432', 1, 'Es el puerto de PostgreSQL.'],
      ['Una persona inicia sesión en cualquier equipo de la empresa', 3, 'Active Directory centraliza las cuentas.'], ['Nginx entrega una imagen', 0, 'Nginx es un servidor web.'], ['Un programa lee su buzón por el puerto 993', 2, 'Es IMAP cifrado.'], ['MySQL guarda un pedido', 1, 'Es un gestor de bases de datos.']])],
    ['Reparto de recursos', 'Arquitecto', 'Aloja máquinas en tres anfitriones.', 'Elige qué máquinas virtuales alojar. Las barras muestran cuánto queda.', (() => {
      const V = { web: ['Web', 2, 4], bd: ['Base de datos', 4, 16], correo: ['Correo', 2, 8], arch: ['Archivos', 2, 4], prueba: ['Pruebas', 4, 12], repo: ['Reportes', 6, 24] };
      const caso = (t, nota, nuc, ram, op, req, sol, e) => ({ t, nota, e, sol: { m: sol }, g: [['m', 'Máquinas virtuales', op.map(k => [k, V[k][0], `${V[k][1]} núcleos, ${V[k][2]} GB`]), true]],
        ver: ({ m }) => { const n = m.reduce((s, k) => s + V[k][1], 0), r = m.reduce((s, k) => s + V[k][2], 0), falta = req.filter(k => !m.includes(k)).map(k => V[k][0]);
          return { html: barra('Núcleos', n, nuc, `${n} de ${nuc}`, n > nuc) + barra('RAM', r, ram, `${r} de ${ram} GB`, r > ram), filas: [['Núcleos suficientes', n <= nuc ? 'Sí' : 'No', n <= nuc, 'Pediste más núcleos de los disponibles.'], ['RAM suficiente', r <= ram ? 'Sí' : 'No', r <= ram, 'Sin RAM suficiente habrá swap y todo será lento.'], ['Servicios obligatorios', falta.length ? 'Falta: ' + falta.join(', ') : 'Completos', !falta.length, 'Falta alojar: ' + falta.join(', ') + '.']] }; } });
      return simular([
        caso('Café Lindero', 'Hay 14 núcleos y 56 GB después de reservar para el hipervisor. Son obligatorios web, base de datos, correo y archivos.', 14, 56, ['web', 'bd', 'correo', 'arch', 'repo'], ['web', 'bd', 'correo', 'arch'], ['web', 'bd', 'correo', 'arch'], 'Usan 10 núcleos y 32 GB. Reportes necesita 6 núcleos y ya no cabe.'),
        caso('Un equipo pequeño', 'Quedan 6 núcleos y 24 GB. Son obligatorias la web y la base de datos.', 6, 24, ['web', 'bd', 'correo', 'prueba'], ['web', 'bd'], ['web', 'bd'], 'Los 6 núcleos se ocupan por completo, aunque sobren 4 GB. Manda el recurso que se acaba primero.'),
        caso('Falla el segundo anfitrión', 'Un solo equipo con 10 núcleos y 32 GB debe sostener lo esencial: web, base de datos y correo. Agrega archivos si cabe, pero no pruebas ni reportes.', 10, 32, ['web', 'bd', 'correo', 'arch', 'prueba', 'repo'], ['web', 'bd', 'correo', 'arch'], ['web', 'bd', 'correo', 'arch'], 'Cabe justo: 10 núcleos y 32 GB. En una emergencia se apaga lo que no es esencial.')]); })()],
    ['Reto final', 'Siempre encendido', 'Seis preguntas del subtema.', 'Distingue redundancia de respaldo.', cuestionario([
      ['¿Qué hipervisor trabaja directo sobre el hardware?', 'El de tipo 1', 'El de tipo 2', 'Un contenedor', 'Un navegador', 'VMware ESXi y Hyper-V son ejemplos.'],
      ['¿Qué comparten los contenedores de un anfitrión?', 'El núcleo del sistema', 'La pantalla', 'Las contraseñas', 'La memoria de los demás', 'Por eso arrancan en segundos.'],
      ['Alguien borra una carpeta en un equipo con RAID 1. ¿Qué pasa?', 'Se borra en los dos discos', 'Queda en el segundo disco', 'El RAID la recupera', 'Se apaga el equipo', 'RAID copia también los errores. Hace falta un respaldo.'],
      ['¿Qué ofrece la memoria ECC?', 'Detecta y corrige errores de un bit', 'Duplica la capacidad', 'Cifra el disco', 'Baja el precio', 'Es habitual en servidores.'],
      ['¿Por qué una instantánea no es un respaldo?', 'Vive en el mismo almacenamiento que la máquina', 'Tarda un año', 'Solo guarda texto', 'No se puede crear', 'Si se pierde el equipo, se pierden las dos.'],
      ['¿Qué RAID pierde todo si falla un disco?', 'RAID 0', 'RAID 1', 'RAID 5', 'Ninguno', 'Solo busca velocidad.']])]] });
})();
