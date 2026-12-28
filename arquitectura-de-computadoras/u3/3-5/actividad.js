(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Sistemas de memoria', tema: 'Almacenamiento secundario', titulo: 'Elige la unidad',
  intro: 'Platos que giran o cargas inmóviles. Reconoce cada tecnología y recomienda la que mejor sirve a cada cliente.',
  logro: 'Comparas discos y SSD con datos de velocidad, costo y duración.',
  niveles: [
    ['Reconoce la tecnología', 'Ojo de técnico', 'Clasifica nueve rasgos.', '¿A qué medio corresponde?', clasificar(['Disco duro|Platos magnéticos', 'SSD|Memoria flash', 'Cinta|Archivo a largo plazo'], [
      ['Tiene un brazo que busca la pista', 0, 'Ese movimiento toma milisegundos.'], ['Reparte las escrituras para gastar parejo', 1, 'Es la nivelación de desgaste.'], ['Conviene para archivar durante años a bajo costo', 2, 'Se usa en respaldos masivos.'], ['Gira a 7 200 RPM', 0, 'Son 120 vueltas por segundo.'], ['Usa el protocolo NVMe', 1, 'Se conecta por PCI Express.'],
      ['Una caída encendido puede dañarlo de inmediato', 0, 'La cabeza flota a nanómetros del plato.'], ['Sus celdas pueden ser TLC o QLC', 1, 'Guardan tres o cuatro bits.'], ['Hay que recorrerla en orden para llegar a un dato', 2, 'El acceso es secuencial.'], ['Indica su duración en TBW', 1, 'Son los terabytes que garantiza escribir.']])],
    ['Tres clientes', 'Consejero de datos', 'Recomienda una unidad a cada cliente.', 'Observa el tiempo, el costo y la duración. Los precios son de ejemplo.', (() => {
      const U = { h: ['Disco duro 12 TB', 12, 80, 200, 4800, Infinity], s: ['SSD SATA 1 TB', 1, 90000, 550, 1300, 600], n: ['SSD NVMe 2 TB', 2, 900000, 6000, 2900, 1200] };
      const caso = (t, nota, f, bien, e) => ({ t, nota, e, sol: { u: bien }, g: [['u', 'Unidad', Object.entries(U).map(([k, x]) => [k, x[0], x[4].toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos'])]], ver: ({ u }) => ({ filas: f(U[u], u) }) });
      const d = x => x === Infinity ? 'Sin límite TBW' : x.toLocaleString('es-MX').replace(/,/g, ' ') + ' días';
      return simular([
        caso('Videovigilancia: 0.7 TB al día', 'Debe conservar 15 días de video y durar cinco años.', x => [['Días de video', Math.floor(x[1] / .7), x[1] / .7 >= 15, 'No caben 15 días de video.'], ['Duración', d(x[5] === Infinity ? Infinity : Math.floor(x[5] / .7)), x[5] / .7 >= 1825, 'Se agotarían las escrituras garantizadas antes de cinco años.'], ['Costo por TB', Math.round(x[4] / x[1]).toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos']], 'h', 'Escribe en secuencia y necesita mucho espacio. El disco duro es ideal.'),
        caso('Laptop de 2014 con puerto SATA', 'Tarda tres minutos en arrancar: hace 40 000 lecturas pequeñas. Presupuesto: 1 500 pesos.', (x, u) => [['40 000 lecturas', (40000 / x[2]).toFixed(1) + ' s', 40000 / x[2] < 5, 'El brazo tendría que moverse 40 000 veces.'], ['Se puede conectar', u === 'n' ? 'No tiene ranura NVMe' : 'Sí', u !== 'n', 'Ese equipo no tiene ranura M.2.'], ['Costo', x[4].toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', x[4] <= 1500, 'Se pasa del presupuesto.']], 's', 'Es la mejora más notable para un equipo viejo.'),
        caso('Edición de video en 4K', 'Necesita leer al menos 2 000 MB/s y guardar 1.5 TB del proyecto actual.', x => [['Lectura', x[3].toLocaleString('es-MX').replace(/,/g, ' ') + ' MB/s', x[3] >= 2000, 'La reproducción se detendría.'], ['Capacidad', x[1] + ' TB', x[1] >= 1.5, 'No cabe el proyecto.']], 'n', 'Aquí la velocidad se nota en cada minuto de trabajo.')]); })()],
    ['Reto final', 'Datos a salvo', 'Seis preguntas del subtema.', 'Haz las cuentas con calma.', cuestionario([
      ['Un disco gira a 6 000 RPM. ¿Cuál es su latencia media de giro?', '5 ms', '10 ms', '100 ms', '0.5 ms', '100 vueltas por segundo son 10 ms por vuelta. La mitad son 5.'],
      ['¿Por qué copiar cien mil archivos pequeños es lento en un disco duro?', 'El brazo se mueve en cada archivo', 'Pesan más', 'La pantalla tarda', 'La RAM se borra', 'Domina el tiempo de búsqueda.'],
      ['¿Qué celda dura más?', 'SLC', 'TLC', 'QLC', 'Todas igual', 'Guarda un solo bit y se desgasta menos.'],
      ['Vas a donar una computadora con SSD. ¿Qué haces con los datos?', 'Usar el borrado seguro del fabricante', 'Vaciar la papelera', 'Cambiar el nombre de la carpeta', 'Nada', 'La papelera solo quita el nombre del archivo.'],
      ['Un SSD de 600 TBW recibe 0.5 TB diarios. ¿Cuántos días cubre?', '1 200', '300', '600', '3 000', '600 ÷ 0.5 = 1 200.'],
      ['¿Qué reporta SMART?', 'La salud de la unidad', 'El clima', 'La velocidad de internet', 'Las contraseñas', 'Permite reemplazarla antes de que falle.']])]] });
})();
