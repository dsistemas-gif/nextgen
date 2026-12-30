(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Seguridad de servidores', tema: 'Seguridad del sistema', titulo: 'Blinda el servidor',
  intro: 'Tres servidores acaban de instalarse y sus puertos están abiertos. Cierra lo que sobra sin detener el servicio.',
  logro: 'Escribes una política de cortafuegos y sabes interpretar las alertas de un IDS.',
  niveles: [
    ['Negar por defecto', 'Portero', 'Configura tres cortafuegos.', 'Elige solo lo que debe quedar abierto. Todo lo demás se niega.', (() => {
      const O = { web: ['443 desde internet', 'HTTPS'], http: ['80 desde internet', 'HTTP, para redirigir'], sshi: ['22 desde la red interna', 'Administración'], ssht: ['22 desde internet', 'Administración'], bdt: ['3306 desde internet', 'MySQL'], bda: ['3306 desde el servidor web', 'MySQL'], smtp: ['25 desde internet', 'Correo entre servidores'], sub: ['587 desde internet', 'Envío de personas'], imap: ['993 desde internet', 'Lectura de buzones'], tel: ['23 desde internet', 'Telnet, sin cifrar'] };
      const caso = (t, nota, op, need, por, e) => ({ t, nota, e, sol: { p: need }, g: [['p', 'Permitir', op.map(k => [k, ...O[k]]), true]],
        ver: ({ p }) => { const falta = need.filter(x => !p.includes(x)), sobra = p.filter(x => !need.includes(x)); return { filas: [['El servicio funciona', falta.length ? 'No' : 'Sí', !falta.length, 'Falta permitir: ' + falta.map(k => O[k][0]).join(', ') + '.'], ['Puertas de más', sobra.length ? sobra.map(k => O[k][0]).join(', ') : 'Ninguna', !sobra.length, por[sobra[0]] || 'Este servidor no necesita: ' + sobra.map(k => O[k][0]).join(', ') + '.']] }; } });
      const X = { ssht: 'La administración no debe quedar abierta a todo internet.', bdt: 'La base de datos nunca se expone a internet.', tel: 'Telnet envía la contraseña sin cifrar.' };
      return simular([
        caso('Servidor web', 'Atiende al público con HTTPS y redirige desde el 80. Se administra desde la oficina.', ['web', 'http', 'sshi', 'ssht', 'bdt', 'tel'], ['web', 'http', 'sshi'], X, 'Tres reglas con motivo claro. Lo demás se niega.'),
        caso('Servidor de base de datos', 'Solo lo usa el servidor web. Se administra desde la oficina.', ['web', 'sshi', 'ssht', 'bdt', 'bda'], ['sshi', 'bda'], X, 'El puerto se abre solo para el equipo que lo necesita.'),
        caso('Servidor de correo', 'Recibe de otros servidores. El personal envía y lee desde su casa. Se administra desde la oficina.', ['smtp', 'sub', 'imap', 'sshi', 'ssht', 'bdt', 'tel'], ['smtp', 'sub', 'imap', 'sshi'], X, 'Cada puerto corresponde a una función del correo.')]); })()],
    ['¿Alarma o falsa alarma?', 'Analista', 'Clasifica ocho resultados.', 'Decide qué ocurrió en cada caso.', clasificar(['Verdadero positivo|Alertó y era un ataque', 'Falso positivo|Alertó y era legítimo', 'Falso negativo|No alertó y era un ataque', 'Verdadero negativo|No alertó y todo era normal'], [
      ['El IDS alerta por el respaldo nocturno programado', 1, 'Es una actividad conocida. Se ajusta la regla.'], ['El IDS alerta por 400 intentos de contraseña desde otro país', 0, 'Es un ataque automático real.'], ['Alguien copió la base durante tres noches y nadie recibió avisos', 2, 'Es el caso más peligroso.'], ['Los clientes compran con normalidad y no hay alertas', 3, 'El sistema guardó silencio con razón.'],
      ['El IPS bloquea a un cliente cuyo apellido lleva apóstrofo', 1, 'Un IPS mal ajustado detiene ventas.'], ['Alerta por una petición de /.env en un sitio que no la usa', 0, 'Alguien buscaba contraseñas. Aunque no lo logre, es un intento real.'], ['Un programa malicioso nuevo pasa sin firma conocida', 2, 'Las firmas solo reconocen lo ya descrito.'], ['Una actualización programada se descarga sin avisos', 3, 'Comportamiento normal, sin alerta.']])],
    ['Reto final', 'Servidor blindado', 'Seis preguntas del subtema.', 'Piensa en capas.', cuestionario([
      ['¿Qué es endurecer un servidor?', 'Quitar lo innecesario y ajustar lo que queda', 'Comprar uno más pesado', 'Ponerle más memoria', 'Apagarlo de noche', 'Reduce los puntos por los que se puede entrar.'],
      ['¿Qué haces antes de activar ufw a distancia?', 'Permitir SSH desde tu red', 'Cerrar la sesión', 'Borrar las reglas', 'Reiniciar', 'Si no, te quedas fuera del servidor.'],
      ['¿Qué diferencia a un IPS de un IDS?', 'Puede bloquear el tráfico', 'Es más antiguo', 'No usa firmas', 'Solo funciona en Windows', 'Por eso un falso positivo le cuesta más a la empresa.'],
      ['¿Qué ajuste evita entrar directo como root por SSH?', 'PermitRootLogin no', 'listen 443', 'bind-address', 'maxretry', 'Se entra con una cuenta propia y se usa sudo.'],
      ['¿Qué significa que un cortafuegos guarde el estado?', 'Reconoce las respuestas a conexiones que ya permitió', 'Recuerda contraseñas', 'Guarda archivos', 'Muestra el clima', 'La respuesta regresa sin otra regla.'],
      ['¿Cómo conviene empezar con un IPS nuevo?', 'En modo de detección, para ajustar', 'Bloqueando todo', 'Sin reglas', 'Un viernes por la noche', 'Primero se conoce el tráfico normal.']])]] });
})();
