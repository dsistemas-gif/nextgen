(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Componentes básicos', titulo: 'Arma tu equipo',
  intro: 'Tres clientes, tres presupuestos y ningún peso de sobra. Reconoce las piezas y arma el equipo correcto.',
  logro: 'Eliges componentes según el trabajo y detectas el cuello de botella.',
  niveles: [
    ['¿Qué hace cada pieza?', 'Manos al chasis', 'Clasifica nueve componentes.', 'Coloca cada elemento en su función.', clasificar(['Procesar|Ejecuta instrucciones', 'Memoria en uso|Se borra al apagar', 'Conservar|Guarda sin energía', 'Entrada y salida|Comunica con el exterior'], [
      ['Núcleo de la CPU', 0, 'Ejecuta instrucciones.'], ['Módulo DDR5', 1, 'Es memoria principal.'], ['SSD', 2, 'Conserva los datos sin energía.'], ['Tarjeta de red', 3, 'Entra y sale información.'], ['Caché L2', 1, 'Es memoria volátil junto al núcleo.'],
      ['Disco duro', 2, 'Guarda en platos magnéticos.'], ['Pantalla táctil', 3, 'Es entrada y salida a la vez.'], ['ALU', 0, 'Realiza los cálculos.'], ['Micrófono', 3, 'Convierte sonido en datos.']])],
    ['Tres clientes', 'Asesor confiable', 'Arma tres equipos con presupuesto.', 'Elige una opción de cada grupo. Mira el costo y lo que cada cliente necesita. Los precios son de ejemplo.', (() => {
      const CPU = { b: ['CPU de 4 núcleos', 1800], m: ['CPU de 8 núcleos', 4200], a: ['CPU de 16 núcleos', 9500] }, RAM = { 8: ['8 GB', 900], 16: ['16 GB', 1700], 64: ['64 GB', 6200] }, AL = { h: ['Disco duro 2 TB', 1300], s: ['SSD 512 GB', 1100], n: ['SSD NVMe 2 TB', 2900] };
      const ops = o => Object.entries(o).map(([k, [n, p]]) => [k, n, p.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos']);
      const caso = (t, nota, max, ok, m, sol, e) => ({ t, nota, e, sol, g: [['c', 'Procesador', ops(CPU)], ['r', 'Memoria', ops(RAM)], ['a', 'Almacenamiento', ops(AL)]], ver: s => { const $ = CPU[s.c][1] + RAM[s.r][1] + AL[s.a][1]; return { filas: [['Costo', $.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', $ <= max, 'Se pasa del presupuesto de ' + max.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos.'], ['Procesador', CPU[s.c][0], ok.c.includes(s.c), m.c], ['Memoria', RAM[s.r][0], ok.r.includes(+s.r), m.r], ['Almacenamiento', AL[s.a][0], ok.a.includes(s.a), m.a]] }; } });
      return simular([
        caso('Recepción de un consultorio', 'Usa navegador, correo y agenda. Presupuesto: 5 000 pesos. Debe responder con varias ventanas abiertas.', 5000, { c: ['b', 'm', 'a'], r: [16, 64], a: ['s', 'n'] }, { c: '', r: 'Con 8 GB y muchas ventanas se quedará sin memoria.', a: 'Con disco duro el arranque será lento.' }, { c: 'b', r: '16', a: 's' }, 'La CPU económica sobra para esta tarea. El dinero rinde más en RAM y SSD.'),
        caso('Edición de video en 4K', 'Trabaja con archivos de cientos de gigabytes. Presupuesto: 19 000 pesos.', 19000, { c: ['a'], r: [64], a: ['n'] }, { c: 'La exportación aprovecha muchos núcleos.', r: 'Los proyectos en 4K necesitan mucha memoria.', a: 'Hacen falta velocidad y capacidad.' }, { c: 'a', r: '64', a: 'n' }, 'Aquí las tres piezas trabajan al máximo y cada una se justifica.'),
        caso('Servidor de cámaras del vecindario', 'Graba todo el día y necesita al menos 2 TB. Presupuesto: 5 000 pesos.', 5000, { c: ['b', 'm', 'a'], r: [8, 16, 64], a: ['h', 'n'] }, { c: '', r: '', a: 'En 512 GB cabe muy poco video.' }, { c: 'b', r: '8', a: 'h' }, 'Grabar en secuencia no exige velocidad. El disco duro da la capacidad al menor costo.')]); })()],
    ['Reto final', 'Técnico atento', 'Seis preguntas del subtema.', 'Busca la mejor respuesta.', cuestionario([
      ['CPU al 12%, memoria al 98% y disco al 100%. ¿Qué mejora ayuda más?', 'Más RAM', 'Otra CPU', 'Otro teclado', 'Una pantalla mayor', 'El sistema usa el disco porque la memoria está llena.'],
      ['¿Cuántas direcciones se forman con 12 líneas?', '4 096', '12', '1 200', '144', '2 elevado a la 12 es 4 096.'],
      ['¿Qué bus indica si se lee o se escribe?', 'Control', 'Datos', 'Direcciones', 'Energía', 'Lleva las señales de operación.'],
      ['¿Qué es un SoC?', 'Un chip que integra CPU, gráficos y controladores', 'Un sistema operativo', 'Una memoria externa', 'Un cable', 'Es común en teléfonos.'],
      ['¿Qué pieza conserva tus archivos al apagar?', 'El SSD', 'La RAM', 'La caché', 'Los registros', 'Las otras tres son volátiles.'],
      ['¿Qué es un cuello de botella?', 'El componente que limita al conjunto', 'El más caro', 'El más nuevo', 'Un cable roto', 'Mejorar otra pieza casi no ayuda.']])]] });
})();
