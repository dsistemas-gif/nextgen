(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Introducción', titulo: 'Capa por capa',
  intro: 'Una computadora está hecha de capas que se ayudan sin conocerse. Coloca cada pieza en la suya.',
  logro: 'Distingues arquitectura, organización e implementación, y sabes por qué existe la compatibilidad.',
  niveles: [
    ['Tres niveles', 'Buena ubicación', 'Clasifica nueve elementos.', '¿Es arquitectura, organización o implementación?', clasificar(['Arquitectura (ISA)|Qué puede hacer', 'Organización|Cómo lo hace', 'Implementación|Con qué se construye'], [
      ['La lista de instrucciones que entiende el procesador', 0, 'Es lo que ve quien programa.'], ['Ocho núcleos en un chip', 1, 'Es una decisión interna.'], ['Voltaje de 1.1 V', 2, 'Es una característica física.'], ['32 registros visibles para el programador', 0, 'Los registros visibles forman parte de la ISA.'], ['Caché L3 de 32 MB', 1, 'Los programas funcionan igual con otro tamaño.'],
      ['Material del disipador', 2, 'Pertenece a la construcción.'], ['Formato de una instrucción de suma', 0, 'Define cómo se escribe la orden.'], ['Número de etapas de segmentación', 1, 'Cambia el rendimiento, no el resultado.'], ['Tamaño de los transistores', 2, 'Depende del proceso de fabricación.']])],
    ['El viaje de un toque', 'Guía de capas', 'Ordena dos procesos.', 'Elige siempre el paso que sigue.', ordenar([
      ['De tu dedo al transistor', 'Tocas el icono de la cámara', 'El sensor se enciende', 'Baja por las capas de la Figura 1.1, de arriba hacia abajo.', [['La aplicación recibe el toque', 'Es la capa más alta.'], ['El sistema operativo autoriza usar la cámara', 'Administra permisos y dispositivos.'], ['El procesador recibe instrucciones de su ISA', 'Aquí se cruza del software al hardware.'], ['La microarquitectura las reparte en sus unidades', 'Decide cómo ejecutarlas.'], ['Los transistores cambian de estado', 'Es la capa física.']]],
      ['De una idea a un programa que corre', 'Escribes el código', 'Ves el resultado', 'Primero se traduce y después se ejecuta.', [['El compilador lee el código', 'Entiende el lenguaje de alto nivel.'], ['Genera instrucciones de una ISA', 'Por ejemplo x86-64 o ARM.'], ['El sistema operativo carga el programa en memoria', 'Le asigna un espacio.'], ['La CPU ejecuta las instrucciones', 'Una tras otra.']]]])],
    ['Reto final', 'Arquitecto en formación', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué es la ISA?', 'El acuerdo entre el software y el hardware', 'Una marca de procesadores', 'Un tipo de memoria', 'Un programa antivirus', 'Define las instrucciones y los registros que se pueden usar.'],
      ['Un procesador nuevo tiene más caché y las mismas instrucciones. ¿Qué cambió?', 'La organización', 'La ISA', 'El lenguaje de programación', 'El sistema operativo', 'Los programas siguen funcionando igual.'],
      ['¿Por qué no arrancó el programa del ultrasonido en los equipos ARM?', 'Solo existía para x86-64', 'Faltaba memoria', 'La pantalla era pequeña', 'No había internet', 'Sin compatibilidad de ISA hace falta recompilar o traducir.'],
      ['¿Qué ventaja da trabajar por capas?', 'Cambiar una sin rehacer las demás', 'Usar menos electricidad', 'Eliminar los errores', 'No necesitar programas', 'Cada capa oculta sus detalles.'],
      ['¿Cuántos registros generales tiene MINI?', '4', '8', '256', '16', 'Van de R0 a R3.'],
      ['¿Cuál de estas es una ISA?', 'RISC-V', 'Windows', 'DDR5', 'HDMI', 'También lo son x86-64 y ARM.']])]] });
})();
