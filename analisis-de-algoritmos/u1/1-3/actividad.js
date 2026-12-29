const { iniciar, cuestionario, clasificar, calcular, traza, opciones, rejilla, cod, mil } = INSUCO;
const cuenta = (t, lineas, pide, f, pista, e) => ({ t, vista: cod(lineas), pide, r: f(), tol: 0, pista, e });
const rec = (t, a, b, costo, n, orden, otros, fc, cierre) => { const pasos = [], filas = [], v = x => rejilla(['Nivel', 'Problemas', 'Tamaño', 'Costo del nivel'], x); let k = 1, s = n, i = 0, tot = 0;
  while (s >= 1) { const c = k * costo(s), fila = [i, k, s, c];
    if (i) pasos.push({ pide: `Nivel ${i}: ¿cuántos problemas hay y de qué tamaño?`, r: `${k} de tamaño ${s}`, ops: opciones(`${k} de tamaño ${s}`, `${k * a} de tamaño ${s}`, `${k / a} de tamaño ${s}`, `${k} de tamaño ${s * b}`), vista: v([...filas, [i, '?', '?', '?']]), e: `Cada problema genera ${a === 1 ? 'uno' : a} de la mitad de tamaño.`, pista: `Multiplica los problemas por ${a} y divide el tamaño entre ${b}.` });
    pasos.push({ pide: `¿Cuánto trabajo suma el nivel ${i}?`, r: c, ops: opciones(c, c * 2, c + 1, Math.max(c / 2 | 0, 0), c + 3), vista: v([...filas, [i, k, s, '?']]), e: `${k} × ${costo(s)} = ${c}.`, pista: `Multiplica el número de problemas por el costo propio de cada uno, que es ${fc}.` });
    filas.push(fila); tot += c; k *= a; s = s / b; i++; }
  pasos.push({ pide: `La suma es ${tot}. ¿Qué orden tiene esta recurrencia?`, r: orden, ops: opciones(orden, ...otros), vista: v([...filas, ['Total', '', '', tot]]), e: cierre, pista: 'Observa cómo cambia el costo de un nivel a otro y cuántos niveles hay.' });
  return { t, pasos, fin: v([...filas, ['Total', '', '', tot]]), cierre }; };
iniciar({
  id: '1.3', unidad: 'Unidad I. Análisis de algoritmos', tema: 'Algoritmos iterativos y recursivos', titulo: 'Contador de pasos',
  intro: 'Antes de medir con un reloj, cuenta. Un ciclo y una recurrencia dicen cuánto trabajo esconden si sabes leerlos.',
  logro: 'Ya sabes contar las vueltas de un ciclo y sumar los niveles de una recursión.',
  niveles: [
    { nombre: 'Vueltas exactas', insignia: 'Contador preciso', resumen: 'Calcula cuántas veces se ejecuta una línea.', guia: 'Lee el código y escribe el número exacto. Puedes hacer una tabla en papel.', montar: calcular([
      cuenta('Dos ciclos independientes', ['for i in range(30):', '    for j in range(8):', '        trabajo()'], '¿Cuántas veces se ejecuta trabajo()?', () => 240, 'El ciclo interior da 8 vueltas por cada vuelta del exterior.', '30 × 8 = 240.'),
      cuenta('Un ciclo triangular', ['for i in range(12):', '    for j in range(i):', '        trabajo()'], '¿Cuántas veces se ejecuta trabajo()?', () => { let c = 0; for (let i = 0; i < 12; i++) for (let j = 0; j < i; j++) c++; return c; }, 'Suma 0 + 1 + 2 + … + 11.', 'La suma de 0 a 11 es 12 × 11 ÷ 2 = 66.'),
      cuenta('El que divide', ['n = 1000', 'while n > 1:', '    n = n // 2', '    trabajo()'], '¿Cuántas veces se ejecuta trabajo()?', () => { let c = 0, n = 1000; while (n > 1) { n = n >> 1; c++; } return c; }, 'Ve dividiendo entre 2 y descarta decimales: 500, 250, 125, 62…', '500, 250, 125, 62, 31, 15, 7, 3, 1: son 9 vueltas. Es el piso de log₂ 1000.'),
      cuenta('Dos ciclos seguidos', ['for i in range(50):', '    trabajo()', 'for i in range(50):', '    for j in range(50):', '        trabajo()'], '¿Cuántas veces se ejecuta trabajo() en total?', () => 2550, 'Los bloques seguidos se suman. Los anidados se multiplican.', '50 + 50 × 50 = 2,550. El bloque anidado domina.'),
      cuenta('Uno lineal y otro que divide', ['for i in range(100):', '    j = 64', '    while j > 1:', '        j = j // 2', '        trabajo()'], '¿Cuántas veces se ejecuta trabajo()?', () => 600, 'Primero cuenta las vueltas del while: 32, 16, 8…', 'El while da 6 vueltas porque 64 = 2⁶. En total, 100 × 6 = 600.')]) },
    { nombre: 'Nivel por nivel', insignia: 'Arborista', resumen: 'Resuelve dos recurrencias sumando su árbol.', guia: 'Cada nivel del árbol tiene cierto número de problemas. Completa la tabla de arriba hacia abajo.', montar: traza([
      rec('T(n) = 2T(n/2) + n, con n = 8', 2, 2, s => s, 8, 'Θ(n log n)', ['Θ(n)', 'Θ(n²)', 'Θ(log n)'], 'su tamaño', 'Todos los niveles cuestan n y hay log₂ n + 1 niveles. El total es Θ(n log n).'),
      rec('T(n) = 2T(n/2) + 1, con n = 8', 2, 2, () => 1, 8, 'Θ(n)', ['Θ(n log n)', 'Θ(log n)', 'Θ(n²)'], '1', 'El costo se duplica en cada nivel. El último domina y tiene n problemas: Θ(n).')], { valor: 3 }) },
    { nombre: 'Código a la vista', insignia: 'Lector de código', resumen: 'Clasifica fragmentos por su orden.', guia: 'Busca ciclos anidados, divisiones entre dos y trabajo oculto en funciones conocidas.', montar: clasificar([{ n: 'Θ(log n)', d: 'Divide' }, { n: 'Θ(n)', d: 'Una pasada' }, { n: 'Θ(n log n)', d: 'Ordenar o repetir divisiones' }, { n: 'Θ(n²)', d: 'Todos contra todos' }], [
      { t: 'Sumar todos los elementos de una lista', g: 1, e: 'Una visita por elemento.' },
      { t: 'Comparar cada alumno con todos los demás', g: 3, e: 'Son n(n − 1)/2 parejas.' },
      { t: 'Ordenar una lista con sorted() y mostrar el primero', g: 2, e: 'Ordenar cuesta Θ(n log n). Para obtener solo el menor bastaba min(), que es Θ(n).' },
      { t: 'Dividir n entre 2 hasta llegar a 1', g: 0, e: 'Cada vuelta quita la mitad.' },
      { t: 'Tres ciclos sobre la lista, uno después de otro', g: 1, e: 'n + n + n = 3n. Sigue siendo lineal.' },
      { t: 'Para cada elemento, una búsqueda binaria', g: 2, e: 'n búsquedas de log n pasos.' },
      { t: 'Para cada elemento de una lista, preguntar si está en otra lista de tamaño n', g: 3, e: 'El operador in recorre la lista. Son n recorridos de hasta n pasos.' },
      { t: 'Función recursiva que se llama una vez con n // 2', g: 0, e: 'T(n) = T(n/2) + 1.' }]) },
    { nombre: 'Reto final', insignia: 'Analista', resumen: 'Ocho preguntas del tema.', guia: 'Lee con calma y elige la mejor respuesta.', montar: cuestionario([
      { q: '¿Cuántas parejas distintas se forman con 20 elementos?', o: ['190', '400', '200', '40'], e: '20 × 19 ÷ 2 = 190.' },
      { q: '¿Qué orden tiene T(n) = T(n − 1) + 1?', o: ['Θ(n)', 'Θ(log n)', 'Θ(n²)', 'Θ(1)'], e: 'Baja de uno en uno, con un paso cada vez.' },
      { q: '¿Qué orden tiene T(n) = T(n − 1) + n?', o: ['Θ(n²)', 'Θ(n)', 'Θ(n log n)', 'Θ(2ⁿ)'], e: 'Suma n + (n − 1) + … + 1, que es n(n + 1)/2.' },
      { q: '¿Qué orden tiene T(n) = 2T(n − 1) + 1?', o: ['Θ(2ⁿ)', 'Θ(n)', 'Θ(n²)', 'Θ(log n)'], e: 'Cada llamada genera dos y el tamaño solo baja uno.' },
      { q: 'En el teorema maestro, ¿qué representa a en T(n) = aT(n/b) + f(n)?', o: ['El número de subproblemas', 'El tamaño de cada subproblema', 'El costo de combinar', 'El número de niveles'], e: 'b indica cuánto se reduce el tamaño y f(n) es el trabajo de dividir y combinar.' },
      { q: 'T(n) = 4T(n/2) + n. ¿Qué orden tiene?', o: ['Θ(n²)', 'Θ(n)', 'Θ(n log n)', 'Θ(n⁴)'], e: 'n elevado a log₂ 4 es n², y domina sobre n.' },
      { caso: 'Un ciclo recorre n elementos. Dentro llama a una función que ordena la lista completa.', q: '¿Cuál es el costo total?', o: ['Θ(n² log n)', 'Θ(n log n)', 'Θ(n)', 'Θ(n²)'], e: 'n veces n log n. Ordenar una sola vez fuera del ciclo lo evitaría.' },
      { q: '¿Qué indica el costo amortizado?', o: ['El promedio por operación en una secuencia completa', 'El costo de la operación más lenta de la secuencia', 'El costo cuando hay suerte', 'El precio de la memoria'], e: 'Una operación cara se compensa con muchas baratas, sin usar probabilidad.' }]) }]
});
