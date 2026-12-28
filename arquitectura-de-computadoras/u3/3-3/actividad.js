(() => {
const { actividad, cuestionario, predecir, rejilla } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Sistemas de memoria', tema: 'Memoria caché', titulo: '¿Acierto o fallo?',
  intro: 'La CPU pide una dirección. ¿Estará en la caché? Anticipa cada acceso y observa cómo cambian las líneas.',
  logro: 'Simulas una caché de mapeo directo y las políticas LRU y FIFO.',
  niveles: [
    ['La caché de MINI', 'Vidente de líneas', 'Predice ocho accesos con mapeo directo.', 'Son 8 líneas de 4 bytes. Bloque = dirección ÷ 4, sin decimales. Línea = bloque módulo 8.', (() => {
      const L = Array(8).fill(null), v = x => rejilla(['Línea', 'Direcciones guardadas'], L.map((b, i) => [i, b === null ? 'vacía' : `${b * 4} a ${b * 4 + 3}`]), i => i === x);
      const ini = v(-1), pasos = [100, 101, 132, 100, 136, 103, 137, 68].map(d => { const b = d >> 2, l = b % 8, hit = L[l] === b, prev = L[l]; L[l] = b; return { q: `La CPU pide la dirección ${d}`, ops: ['Acierto', 'Fallo'], k: hit ? 0 : 1, vista: v(l), e: `Bloque ${b}, línea ${l}. ` + (hit ? 'El bloque ya estaba.' : prev === null ? 'La línea estaba vacía.' : `La ocupaba el bloque ${prev}: fallo de conflicto.`) }; });
      return predecir([{ t: 'Caché vacía de mapeo directo', nota: 'La fila en rosa es la última que se usó.', ini, pasos }]); })()],
    ['¿A quién retiramos?', 'Buen anfitrión', 'Compara LRU y FIFO con la misma secuencia.', 'Hay tres líneas y los bloques pueden ir en cualquiera.', (() => {
      const corre = (pol, seq) => { let c = []; const v = x => rejilla(['Primero en salir', 'Después', 'Último en salir'], [[0, 1, 2].map(i => c[i] ?? 'vacía')]); const ini = v(); return { ini, pasos: seq.map(b => { const hit = c.includes(b), sale = !hit && c.length === 3 ? c[0] : null; if (hit) { if (pol === 'LRU') c = [...c.filter(x => x !== b), b]; } else c = [...(c.length === 3 ? c.slice(1) : c), b]; const ops = sale || hit ? ['Acierto', ...['A', 'B', 'C', 'D'].filter(x => x !== b).map(x => 'Fallo, sale ' + x)] : ['Acierto', 'Fallo, no sale nadie']; return { q: `Se pide el bloque ${b}`, ops, k: hit ? 0 : ops.indexOf(sale ? 'Fallo, sale ' + sale : 'Fallo, no sale nadie'), vista: v(), e: hit ? (pol === 'LRU' ? `${b} pasa a ser el más reciente.` : 'En FIFO un acierto no cambia el orden.') : sale ? `Se retira ${sale}, ${pol === 'LRU' ? 'el menos usado recientemente' : 'el primero en llegar'}.` : 'Todavía había espacio.' }; }) }; };
      const s = ['A', 'B', 'C', 'A', 'D', 'A', 'B'];
      return predecir([{ t: 'Política LRU', nota: 'Sale el que lleva más tiempo sin usarse.', ...corre('LRU', s) }, { t: 'Política FIFO', nota: 'Sale el que entró primero.', ...corre('FIFO', s) }]); })()],
    ['Reto final', 'Caché bajo control', 'Seis preguntas del subtema.', 'Divide las direcciones en papel.', cuestionario([
      ['En la secuencia A, B, C, A, D, A, B, ¿qué política logró más aciertos?', 'LRU, con 2', 'FIFO, con 2', 'Empataron', 'Ninguna acertó', 'FIFO solo logró 1.'],
      ['¿Qué parte de la dirección comprueba qué bloque está guardado?', 'La etiqueta', 'El desplazamiento', 'El índice', 'El color', 'Se compara con la que guarda la línea.'],
      ['Líneas de 64 bytes. ¿Cuántos bits usa el desplazamiento?', '6', '64', '8', '4', '2 elevado a la 6 es 64.'],
      ['Dos datos se expulsan sin parar aunque la caché esté casi vacía. ¿Qué es?', 'Fallos de conflicto', 'Fallos de capacidad', 'Un virus', 'Refresco', 'Les toca la misma línea.'],
      ['¿Qué ventaja da una caché de 4 vías?', 'Cada bloque tiene cuatro lugares posibles', 'Es cuatro veces más grande', 'No necesita etiqueta', 'Nunca falla', 'Reduce los conflictos.'],
      ['¿Qué hace la escritura diferida?', 'Actualiza la memoria al retirar el bloque', 'Nunca guarda los cambios', 'Escribe dos veces', 'Borra la caché', 'Así evita viajes innecesarios.']])]] });
})();
