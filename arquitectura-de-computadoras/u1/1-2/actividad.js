(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Evolución histórica', titulo: 'Máquina del tiempo',
  intro: 'De los bulbos a los aceleradores en unos minutos. Ordena los hechos y encuentra qué problema resolvió cada uno.',
  logro: 'Relacionas cada avance de la computación con el problema que resolvió.',
  niveles: [
    ['Línea del tiempo', 'Cronista', 'Ordena dos historias.', 'Elige lo que ocurrió después.', ordenar([
      ['Ochenta años de computadoras', '1945', 'Hoy', 'Primero bulbos, después transistores y por último chips.', [['ENIAC calcula con bulbos', 'Se terminó en 1945.'], ['Se inventa el transistor', 'Fue en 1947.'], ['IBM presenta System/360', 'Ocurrió en 1964.'], ['Intel vende el 4004', 'Es de 1971.'], ['Llega la IBM PC', 'Salió en 1981.'], ['Los procesadores de escritorio se vuelven multinúcleo', 'Se extendió desde 2005.']]],
      ['Por qué aparecieron los núcleos', 'Los transistores se encogen cada año', 'Compras un procesador de ocho núcleos', 'Piensa en qué se agotó hacia 2005.', [['Suben la frecuencia y la velocidad', 'Todo programa mejoraba solo.'], ['El calor crece demasiado', 'Es el muro de la energía.'], ['La frecuencia se estanca', 'Ya no conviene subirla.'], ['Se colocan varios núcleos en un chip', 'Los transistores adicionales se usan en paralelo.']]]])],
    ['Problema y solución', 'Historiador', 'Asocia ocho problemas con su invento.', '¿Qué avance resolvió cada problema?', clasificar(['Transistor|1947', 'System/360|1964', 'Microprocesador|1971', 'Multinúcleo|Desde 2005', 'Acelerador|Actual'], [
      ['Los bulbos se quemaban con frecuencia', 0, 'El transistor es más confiable y frío.'], ['Cada modelo exigía programas nuevos', 1, 'Una sola arquitectura para toda la familia.'], ['La CPU ocupaba muchas piezas', 2, 'Quedó completa en un chip.'], ['Subir la frecuencia calentaba demasiado', 3, 'Se agregaron núcleos en lugar de GHz.'],
      ['La CPU tarda mucho en multiplicar matrices', 4, 'La GPU y la NPU se especializan en eso.'], ['La computadora costaba tanto que solo la compraban instituciones', 2, 'El microprocesador abrió el camino a la computadora personal.'], ['El equipo consumía mucha energía en interruptores de vidrio', 0, 'Los bulbos necesitaban calentarse.'], ['Al crecer la empresa había que reescribir todo', 1, 'Los modelos grandes ejecutaban los mismos programas.']])],
    ['Reto final', 'Memoria histórica', 'Seis preguntas del subtema.', 'Recuerda causas y consecuencias.', cuestionario([
      ['¿Qué observó Gordon Moore?', 'Que los componentes por chip se duplican con regularidad', 'Que los programas envejecen', 'Que la memoria es lenta', 'Que los chips no se calientan', 'Lo publicó en 1965 y después ajustó el plazo a dos años.'],
      ['¿Cuántas veces crece algo que se duplica 5 veces?', '32', '10', '25', '5', '2 × 2 × 2 × 2 × 2 = 32.'],
      ['¿Qué tecnología define la tercera generación?', 'Circuitos integrados', 'Bulbos', 'Engranes', 'Cúbits', 'Reunieron muchos transistores en una pieza.'],
      ['¿Cuántos transistores tenía aproximadamente el Intel 4004?', '2 300', '23', '2.3 millones', '2 300 millones', 'Hoy un chip tiene miles de millones.'],
      ['¿Qué novedad trajo System/360?', 'Equipos distintos con la misma arquitectura', 'La primera pantalla táctil', 'El primer disco SSD', 'Internet', 'Separó la arquitectura de la máquina.'],
      ['¿Por qué un programa de un solo hilo ya no mejora mucho cada año?', 'Porque la frecuencia casi no sube', 'Porque los discos son peores', 'Porque hay menos transistores', 'Porque ya no se fabrican CPU', 'Las mejoras llegan sobre todo en paralelo.']])]] });
})();
