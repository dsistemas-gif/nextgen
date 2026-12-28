(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Sistemas de memoria', tema: 'Jerarquía de memoria', titulo: 'La pirámide',
  intro: 'Lo que más usas debe estar cerca. Coloca cada dato en su nivel y ajusta una memoria para que casi nunca espere.',
  logro: 'Ordenas la jerarquía y calculas el tiempo medio de acceso.',
  niveles: [
    ['Cada cosa en su nivel', 'Buen archivista', 'Clasifica nueve descripciones.', 'Coloca cada una en su nivel.', clasificar(['Registros|Dentro del núcleo', 'Caché|Junto al núcleo', 'Memoria principal|RAM', 'Almacenamiento|SSD y disco'], [
      ['Tarda menos de 1 ns', 0, 'Es el nivel más rápido.'], ['Conserva los datos sin energía', 3, 'Los demás niveles son volátiles.'], ['Guarda líneas de 64 bytes de lo usado hace poco', 1, 'Copia bloques de la RAM.'], ['Contiene los programas abiertos', 2, 'Se cargan ahí para ejecutarse.'], ['MINI tiene cuatro', 0, 'Son R0 a R3.'],
      ['Se mide en terabytes', 3, 'Es el nivel más grande.'], ['Suele construirse con SRAM en tres niveles', 1, 'Son L1, L2 y L3.'], ['Tarda de 80 a 100 ns', 2, 'Es decenas de veces más lenta que la caché.'], ['Una falta de espacio aquí provoca intercambio con el disco', 2, 'El sistema mueve páginas.']])],
    ['Ajusta la memoria', 'Afinador', 'Cumple la meta en tres casos.', 'Tiempo medio = acierto + fallos × penalización. Mira cómo cambia con cada decisión.', (() => {
      const C = { p: ['Caché pequeña', 1, 10], m: ['Caché mediana', 2, 4], g: ['Caché grande', 4, 3] }, A = { d: ['Datos en desorden', 2], o: ['Datos en orden', 1] };
      const caso = (t, nota, pen, meta, max, sol, e) => ({ t, nota, e, sol, g: [['c', 'Caché', Object.entries(C).map(([k, [n, a, f]]) => [k, n, `Acierto: ${a} ns. Fallos base: ${f}%`])], ['a', 'Recorrido del programa', [['d', A.d[0], 'Duplica los fallos'], ['o', A.o[0], 'Aprovecha la localidad']]]], ver: ({ c, a }) => { const [, ac, f] = C[c], r = f * A[a][1], T = ac + r / 100 * pen, costo = { p: 1, m: 2, g: 4 }[c]; return { html: barra('Tiempo medio', T, 30, T.toFixed(1) + ' ns', T > meta), filas: [['Tasa de fallos', r + '%'], ['Costo relativo', costo, costo <= max, 'Esa caché es demasiado cara para este producto.'], ['Meta: ' + meta + ' ns', T <= meta ? 'Cumplida' : 'Falta', T <= meta, 'El tiempo medio todavía es alto.']] }; } });
      return simular([
        caso('Un teléfono económico', 'Un fallo cuesta 80 ns. Meta: 10 ns. Costo máximo: 1.', 80, 10, 1, { c: 'p', a: 'o' }, '1 + 10% × 80 = 9 ns. Ordenar los datos salió gratis.'),
        caso('Una laptop', 'Un fallo cuesta 100 ns. Meta: 6 ns. Costo máximo: 2.', 100, 6, 2, { c: 'm', a: 'o' }, '2 + 4% × 100 = 6 ns.'),
        caso('Un servidor con memoria lejana', 'Un fallo cuesta 300 ns. Meta: 13 ns. Costo máximo: 4.', 300, 13, 4, { c: 'g', a: 'o' }, '4 + 3% × 300 = 13 ns. Con penalizaciones altas conviene fallar menos aunque el acierto sea más lento.')]); })()],
    ['Reto final', 'Localidad total', 'Seis preguntas del subtema.', 'Descubre qué programa aprovecha mejor la memoria.', cuestionario([
      ['Un ciclo usa la misma variable mil veces. ¿Qué localidad es?', 'Temporal', 'Espacial', 'Global', 'Física', 'Se repite en el tiempo.'],
      ['¿Qué programa aprovecha mejor la caché?', 'El que recorre una lista en orden', 'El que salta al azar', 'El que lee cada dato una vez en todo el disco', 'El que no usa datos', 'El bloque ya trae a los vecinos.'],
      ['Acierto de 1 ns, 10% de fallos y penalización de 50 ns. ¿Tiempo medio?', '6 ns', '51 ns', '5 ns', '11 ns', '1 + 0.10 × 50 = 6.'],
      ['Al bajar en la pirámide, la memoria es:', 'Más grande, lenta y barata', 'Más pequeña y rápida', 'Igual de rápida', 'Más cara por byte', 'Por eso se combinan niveles.'],
      ['¿Por qué se siente tanto quedarse sin RAM?', 'El SSD es unas mil veces más lento', 'La pantalla se apaga', 'La CPU se detiene por completo', 'Se borra el disco', 'El sistema usa almacenamiento en lugar de memoria.'],
      ['Una imagen guardada por renglones se recorre por columnas. ¿Qué ocurre?', 'Hay muchos más fallos de caché', 'Se borra', 'Va más rápido', 'Cambia de color', 'Cada acceso cae en un bloque distinto.']])]] });
})();
