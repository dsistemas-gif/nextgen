(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a los sistemas operativos', tema: 'Arquitectura', titulo: 'Cruza la frontera',
  intro: 'Entre los programas y el hardware hay una frontera vigilada por el procesador. Averigua quién vive de cada lado y cómo se cruza.',
  logro: 'Distingues el núcleo del espacio de usuario y sabes qué ocurre en una llamada al sistema.',
  niveles: [
    ['¿De qué lado vive?', 'Guardia de frontera', 'Ubica nueve elementos.', 'Decide dónde trabaja cada elemento en un sistema Linux.', clasificar(['Núcleo|Todos los privilegios', 'Espacio de usuario|Pide permiso', 'Hardware|Pieza física'], [
      ['El planificador de procesos', 0, 'Decide quién usa la CPU.'], ['El servidor web Nginx', 1, 'Aunque sea un servicio, es un programa común.'], ['La MMU', 2, 'Es parte del procesador y traduce direcciones.'],
      ['El controlador de la tarjeta de red', 0, 'En Linux los controladores trabajan dentro del núcleo.'], ['El shell Bash', 1, 'Interpreta órdenes y pide servicios al núcleo.'], ['El sistema de archivos ext4', 0, 'Es un módulo del núcleo.'],
      ['Un navegador', 1, 'Si falla, se cierra solo.'], ['El disco SSD', 2, 'Solo el núcleo habla con él.'], ['La base de datos MySQL', 1, 'Es un proceso con su propio usuario.']])],
    ['El viaje de una petición', 'Paso autorizado', 'Ordena dos recorridos.', 'Elige el paso que sigue.', ordenar([
      ['cat lee un archivo', 'El programa necesita los datos', 'El texto aparece en pantalla', 'El permiso se revisa antes de tocar el disco.', [['El programa hace la llamada open', 'Es una petición formal.'], ['El procesador cambia a modo núcleo', 'Ahora se permiten instrucciones privilegiadas.'], ['El núcleo revisa los permisos', 'Si no alcanzan, responde Permission denied.'], ['El núcleo entrega un número de archivo abierto', 'El programa lo usará para leer.'], ['El programa pide leer con read', 'El núcleo copia los datos a su memoria.'], ['El programa escribe el texto en la salida', 'Usa la llamada write.']]],
      ['Un programa se porta mal', 'Intenta escribir en memoria ajena', 'El servidor sigue funcionando', 'El primero en notarlo es el hardware.', [['La MMU detecta que la dirección no es válida', 'Consulta los permisos de la página.'], ['El procesador interrumpe al programa', 'Entrega el control al núcleo.'], ['El núcleo le envía la señal SIGSEGV', 'Es el conocido segmentation fault.'], ['El programa termina y se libera su memoria', 'Los demás procesos no se enteran.']]]])],
    ['Reto final', 'Pase de abordar', 'Seis preguntas del subtema.', 'Piensa de qué lado ocurre cada cosa.', cuestionario([
      ['¿Quién impide que un programa común use instrucciones peligrosas?', 'El procesador, con sus modos de ejecución', 'El antivirus', 'El monitor', 'El programador', 'El modo usuario prohíbe esas instrucciones.'],
      ['¿Qué modelo de núcleo usa Linux?', 'Monolítico y modular', 'Micronúcleo puro', 'Por lotes', 'Ninguno', 'Carga módulos en marcha, pero todos comparten el espacio del núcleo.'],
      ['¿Qué ventaja tiene un micronúcleo?', 'Aísla las fallas de los controladores', 'No necesita memoria', 'No usa mensajes', 'Funciona sin CPU', 'A cambio, intercambia más mensajes.'],
      ['Aparece kernel panic y el nombre de un controlador. ¿Dónde está la falla?', 'En el núcleo o el hardware', 'En el navegador', 'En la hoja de cálculo', 'En la contraseña', 'Una aplicación común no debería tirar todo el sistema.'],
      ['¿Para qué sirve strace?', 'Para ver las llamadas al sistema de un programa', 'Para formatear discos', 'Para crear usuarios', 'Para enviar correo', 'Muestra cada petición y su respuesta.'],
      ['¿Qué suele exigir reiniciar el equipo?', 'Cambiar el núcleo', 'Editar un texto', 'Crear un usuario', 'Actualizar una página web', 'Un servicio se reinicia solo. El núcleo sostiene a todos.']])]] });
})();
