(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a los sistemas operativos', tema: 'Conceptos básicos', titulo: 'El jefe de la orquesta',
  intro: 'El sistema operativo dirige a muchos músicos a la vez. Reconoce qué función atiende cada tarea y recorre su historia.',
  logro: 'Identificas las funciones de un sistema operativo y sabes qué problema resolvió cada etapa.',
  niveles: [
    ['¿Quién se encarga?', 'Buen reparto', 'Asigna ocho tareas a una función.', 'Elige la función del sistema operativo que atiende cada situación.', clasificar(['Procesos|Programas en ejecución', 'Memoria|Espacio para trabajar', 'Archivos|Información guardada', 'Seguridad|Quién puede hacer qué'], [
      ['Decidir a cuál programa le toca la CPU', 0, 'Es trabajo del planificador de procesos.'],
      ['Impedir que un programa lea el espacio de otro', 1, 'La protección de memoria aísla a cada programa.'],
      ['Guardar una factura dentro de una carpeta', 2, 'El sistema de archivos da nombre y lugar a los datos.'],
      ['Pedir contraseña al iniciar sesión', 3, 'Primero se comprueba la identidad.'],
      ['Terminar un reporte que quedó atorado', 0, 'Un reporte en marcha es un proceso.'],
      ['Usar el disco como apoyo cuando la RAM no alcanza', 1, 'Es la memoria virtual.'],
      ['Llevar la cuenta de los bloques libres del disco', 2, 'Así sabe dónde escribir lo nuevo.'],
      ['Negar a Bodega el acceso a la nómina', 3, 'Los permisos separan a los usuarios.']])],
    ['Seis décadas de turnos', 'Cronista', 'Ordena dos historias.', 'Elige siempre lo que ocurrió después.', ordenar([
      ['De las tarjetas al teléfono', 'Una computadora ocupa un cuarto', 'Llevas un sistema en el bolsillo', 'Cada etapa resolvió un desperdicio de la anterior.', [['Procesamiento por lotes', 'Los programas se ejecutaban uno tras otro.'], ['Multiprogramación', 'Mientras uno espera, otro trabaja.'], ['Tiempo compartido con UNIX', 'Muchas personas usan la misma máquina.'], ['Computadoras personales con MS-DOS', 'Se vuelve a un solo usuario, ahora en casa.'], ['Aparece el núcleo Linux', 'Linus Torvalds lo publicó en 1991.'], ['Teléfonos inteligentes', 'Android usa el núcleo Linux.']]],
      ['Bruno entra al servidor', 'Bruno escribe su nombre', 'Bruno trabaja en su carpeta', 'Nadie recibe permisos antes de demostrar quién es.', [['El sistema pide la contraseña o la llave', 'Comprueba la identidad.'], ['El sistema compara el dato con el registrado', 'Si no coincide, termina aquí.'], ['El sistema crea su sesión con su usuario y sus grupos', 'De ellos dependen los permisos.'], ['El shell queda listo para recibir órdenes', 'Es un proceso que pertenece a Bruno.']]]])],
    ['Reto final', 'Primer movimiento', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué distingue a un sistema multiusuario?', 'Separa sesiones, permisos y recursos de varias personas', 'Tiene muchas ventanas abiertas', 'Necesita varios procesadores', 'Solo funciona con internet', 'Lo esencial es distinguir y separar a cada persona.'],
      ['Seis empleados usan la cuenta admin. ¿Qué se pierde?', 'Saber quién hizo cada cosa', 'La velocidad del disco', 'La conexión de red', 'La licencia', 'Sin cuentas separadas no hay responsables ni permisos.'],
      ['¿Qué garantiza un sistema de tiempo real?', 'Que la respuesta llega dentro de un plazo', 'Que es el más rápido de todos', 'Que muestra la hora exacta', 'Que nunca se apaga', 'Importa cumplir el plazo siempre.'],
      ['¿Qué significa que el SO sea una máquina extendida?', 'Que esconde los detalles difíciles del hardware', 'Que ocupa mucho espacio', 'Que usa dos monitores', 'Que tiene más memoria', 'Los programas piden guardar y no controlan el disco.'],
      ['MS-DOS era:', 'Monousuario y monotarea', 'Multiusuario y multitarea', 'De tiempo real', 'Distribuido', 'Atendía a una persona con un programa a la vez.'],
      ['¿Qué orden muestra las sesiones abiertas en Linux?', 'who', 'df', 'mkdir', 'chmod', 'Lista usuario, terminal, hora y origen.']])]] });
})();
