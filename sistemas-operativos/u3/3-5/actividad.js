const { actividad, guiado, paginas, calcula } = SO;
const B = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], R = [2, 5, 1, 2, 4, 2, 5, 3, 2, 4];
actividad('3.5', {
  intro: 'La memoria está llena y acaba de llegar otra página. Alguien tiene que irse y tú lo decides.', logro: 'Ya simulas FIFO, LRU y OPT, y viste fallar a la intuición.', insignia: 'Decisión sin culpa',
  niveles: [
    ['Tres criterios', 'Portera de la RAM', 'FIFO, LRU y OPT con la misma secuencia.', 'Solo decides cuando no queda un marco libre.', guiado([paginas('FIFO', R, 3, 'FIFO: sale la más antigua'), paginas('LRU', R, 3, 'LRU: sale la que lleva más sin usarse'), paginas('OPT', [2, 5, 1, 2, 4, 2, 5, 4, 2, 5], 3, 'OPT: sale la que tardará más en volver')])],
    ['La anomalía de Belady', 'Testigo de lo imposible', 'Misma secuencia con 3 y con 4 marcos.', 'Usa FIFO. Cuenta los fallos y prepárate para la sorpresa.', guiado([paginas('FIFO', B, 3, 'FIFO con 3 marcos'), paginas('FIFO', B, 4, 'FIFO con 4 marcos', 'Hay más memoria. ¿Habrá menos fallos?')])],
    ['Compara resultados', 'Estadística de fallos', 'Tres cálculos.', 'Tasa de fallos = fallos ÷ referencias × 100.', calcula(
      ['Belady con 3 marcos', [['Fallos', '9'], ['Referencias', '12']], 'Tasa de fallos en %', 75, '9 ÷ 12 × 100', '75%.'], ['Belady con 4 marcos', [['Fallos', '10'], ['Referencias', '12']], 'Tasa de fallos en %', 83.3, '10 ÷ 12 × 100', '83.3%: más memoria y más fallos.', .5], ['Limpia o sucia', [['Leer una página', '0.1 ms'], ['Escribir una página', '0.1 ms'], ['Víctima', 'Modificada']], 'Tiempo total en ms', .2, 'Hay que guardar la vieja y traer la nueva.', '0.1 + 0.1 = 0.2 ms. Con una página limpia sería la mitad.', .005])]],
  quiz: [
    ['¿Por qué OPT no se puede implementar?', 'Exige conocer el futuro', 'Ocupa demasiado disco', 'Solo sirve con 3 marcos', 'Está patentado', 'Se usa como referencia.'],
    ['¿Qué algoritmo sufre la anomalía de Belady?', 'FIFO', 'LRU', 'OPT', 'Ninguno', 'Más marcos pueden producir más fallos.'],
    ['En el algoritmo del reloj, si la manecilla encuentra un 1…', 'lo cambia a 0 y avanza', 'expulsa esa página', 'se detiene', 'agrega un marco', 'Es la segunda oportunidad.'],
    ['¿Por qué no se usa LRU exacto en memoria?', 'Registrar cada acceso cuesta demasiado', 'Produce más fallos cuando hay más marcos', 'Porque necesita internet', 'Porque ignora el pasado', 'Se usan aproximaciones.'],
    ['Entre dos candidatas iguales conviene expulsar…', 'la limpia', 'la modificada', 'la más nueva siempre', 'ninguna', 'No hay que escribirla en disco.'],
    ['LRU con 3 marcos y la secuencia 1, 2, 3, 1, 4. ¿Quién sale?', '2', '1', '3', '4', 'La página 1 se usó de nuevo. La 2 es la más olvidada.']]
});
