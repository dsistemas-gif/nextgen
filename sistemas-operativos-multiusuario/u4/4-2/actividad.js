(() => {
const { actividad, cuestionario, simular, encontrar, ficha, lineas, esc } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Administración de servicios y aplicaciones', tema: 'Bases de datos', titulo: 'Guardián de datos',
  intro: 'Tres cuentas piden permisos y dos servidores están demasiado abiertos. Decide quién pasa y hasta dónde.',
  logro: 'Asignas permisos mínimos y reconoces una base de datos expuesta.',
  niveles: [
    ['Permisos a la medida', 'Mínimo privilegio', 'Configura tres cuentas.', 'Elige los permisos y el origen permitido. Verás qué puede hacer la cuenta.', (() => {
      const P = [['SELECT', 'SELECT', 'Consultar'], ['INSERT', 'INSERT', 'Agregar'], ['UPDATE', 'UPDATE', 'Modificar'], ['DELETE', 'DELETE', 'Borrar filas'], ['DROP', 'DROP', 'Eliminar tablas']];
      const caso = (t, nota, need, host, H, e) => ({ t, nota, e, sol: { p: need, h: host }, g: [['p', 'Permisos sobre pedidos.*', P, true], ['h', 'Se conecta desde', H]],
        ver: ({ p, h }) => { const falta = need.filter(x => !p.includes(x)), sobra = p.filter(x => !need.includes(x)), o = H.find(x => x[0] === h); return { html: `<p class="mono" style="font-size:14px;overflow-wrap:anywhere">GRANT ${P.map(x => x[0]).filter(x => p.includes(x)).join(', ')} ON pedidos.* TO 'cuenta'@'${esc(o[3])}';</p>`, filas: [['Puede hacer su trabajo', falta.length ? 'No' : 'Sí', !falta.length, 'Le falta: ' + falta.join(', ') + '.'], ['Permisos de más', sobra.length ? sobra.join(', ') : 'Ninguno', !sobra.length, 'No necesita: ' + sobra.join(', ') + '.'], ['Origen', o[1], h === host, 'Ese origen no corresponde a su trabajo.']] }; } });
      const loc = ['local', 'Este servidor', '', 'localhost'], todo = ['todo', 'Cualquier lugar', '', '%'], con = ['conta', 'El equipo de la contadora', '', '192.168.56.21'];
      return simular([
        caso('Reportes de la contadora', 'Solo consulta, desde su computadora 192.168.56.21.', ['SELECT'], 'conta', [loc, con, todo], 'Una cuenta de solo lectura no puede dañar datos ni por error.'),
        caso('Aplicación web de pedidos', 'Vive en el mismo servidor. Registra pedidos, los consulta y cambia su estado. Nunca los borra.', ['SELECT', 'INSERT', 'UPDATE'], 'local', [loc, con, todo], 'Si alguien engaña a la aplicación, no podrá borrar ni eliminar tablas.'),
        caso('Limpieza nocturna', 'Un script del mismo servidor busca pedidos cancelados de hace cinco años y los borra.', ['SELECT', 'DELETE'], 'local', [loc, con, todo], 'Necesita SELECT para leer la condición y DELETE para borrar. No requiere DROP.')]); })()],
    ['Puertas abiertas', 'Inspector', 'Encuentra siete riesgos.', 'Toca cada renglón que ponga en peligro los datos.', encontrar([
      { t: 'Servidor MySQL de la agencia', bien: 'Este ajuste es razonable.', html: ficha([['ajuste', 'valor'], ['bind-address', 'a:0.0.0.0'], ['puerto 3306 en el cortafuegos', 'b:abierto a internet'], ['cuenta app', 'solo desde localhost'], ['cuenta root', 'c:acepta conexiones de cualquier lugar'], ['registro de consultas lentas', 'activo'], ['último respaldo', 'd:nunca se ha restaurado']]),
        fallas: { a: { n: 'Escucha en todas las interfaces', e: 'Si la aplicación está en el mismo equipo, basta 127.0.0.1.' }, b: { n: 'Puerto público', e: 'Los programas automáticos lo encuentran pronto.' }, c: { n: 'Administrador remoto', e: 'root debe entrar solo desde el servidor.' }, d: { n: 'Respaldo sin probar', e: 'Es una suposición hasta que se restaura.' } } },
      { t: 'pg_hba.conf de PostgreSQL', bien: 'Esta regla es razonable.', html: lineas(['# tipo  base     usuario   origen            método', 'local   all      postgres                    peer', 'host    pedidos  app       127.0.0.1/32      scram-sha-256', 'a:host    all      all       0.0.0.0/0         md5', 'b:host    pedidos  reportes  192.168.56.0/24   trust', 'c:host    pedidos  reportes  192.168.56.0/24   password']),
        fallas: { a: { n: 'Todos, desde cualquier lugar', e: 'Permite que cualquier equipo intente entrar a cualquier base.' }, b: { n: 'trust no pide contraseña', e: 'Cualquiera en esa red entra con solo escribir el nombre.' }, c: { n: 'password viaja sin protección', e: 'Envía la contraseña en texto simple. Usa scram-sha-256.' } } }])],
    ['Reto final', 'Datos a salvo', 'Seis preguntas del subtema.', 'Piensa qué pasaría si algo sale mal.', cuestionario([
      ['¿Qué herramienta crea un respaldo lógico en MySQL?', 'mysqldump', 'pg_dump', 'fdisk', 'netplan', 'Guarda las instrucciones para reconstruir la base.'],
      ['¿Dónde conviene restaurar un respaldo de prueba?', 'En otra base', 'Sobre la base en operación', 'En el escritorio', 'En ningún lugar', 'Así se comprueba sin arriesgar los datos.'],
      ['¿Qué puerto usa PostgreSQL?', '5432', '3306', '443', '25', 'El 3306 es de MySQL.'],
      ['La aplicación usa la cuenta root. ¿Cuál es el riesgo?', 'Quien engañe a la aplicación controla toda la base', 'Que sea más lenta', 'Que gaste más papel', 'Ninguno', 'Cada aplicación necesita su propia cuenta limitada.'],
      ['¿Qué ajuste de MySQL reserva memoria para datos frecuentes?', 'innodb_buffer_pool_size', 'bind-address', 'port', 'server_name', 'Leer de la RAM es mucho más rápido que del disco.'],
      ['¿Qué ajustas primero si la base va lenta?', 'Un valor a la vez, y mides el efecto', 'Diez valores a la vez', 'La contraseña', 'El nombre del servidor', 'Si cambias todo, no sabrás qué ayudó.']])]] });
})();
