(() => {
const { actividad, clasificar, cuestionario, simular } = BD;
actividad({ id: '4.3', unidad: 'Unidad IV. Normalización', tema: 'Dependencias y claves', titulo: 'Calculadora de cierres',
  intro: 'Enciende atributos y observa a cuáles determinan. Con el menor número posible, ilumina toda la tabla.',
  logro: 'Calculas cierres y encuentras claves candidatas sin adivinar.',
  niveles: [
    ['Enciende la tabla', 'Cierre completo', 'Encuentra la clave de tres esquemas.', 'Elige atributos. La vista calcula su cierre con las dependencias dadas.', (() => {
      const caso = (t, atr, deps, clave, e) => ({ t, nota: 'Dependencias: ' + deps.map(([a, b]) => a.join(', ') + ' → ' + b.join(', ')).join('; '), e, sol: { x: clave }, g: [['x', 'Atributos elegidos', atr.map(a => [a, a, '']), true]], ver: ({ x }) => {
        const cierre = ini => { const c = new Set(ini); for (let n = -1; n !== c.size;) { n = c.size; deps.forEach(([a, b]) => a.every(v => c.has(v)) && b.forEach(v => c.add(v))); } return c; };
        const c = cierre(x), todo = c.size === atr.length, sobra = todo && x.find(a => cierre(x.filter(b => b !== a)).size === atr.length);
        return { html: `<p class="etq">Cierre: { ${atr.filter(a => c.has(a)).join(', ')} }</p>`, filas: [['Atributos determinados', `${c.size} de ${atr.length}`, todo, 'Falta determinar: ' + atr.filter(a => !c.has(a)).join(', ') + '.'], ['Sin atributos de sobra', sobra ? 'Sobra ' + sobra : 'Sí', !sobra, 'Es superclave. Quita ' + sobra + ' para que sea candidata.']] }; } });
      return simular([
        caso('R(A, B, C, D)', ['A', 'B', 'C', 'D'], [[['A'], ['B']], [['B'], ['C']], [['C'], ['D']]], ['A'], 'A determina a B, B a C y C a D. A es clave candidata.'),
        caso('R(A, B, C, D, E)', ['A', 'B', 'C', 'D', 'E'], [[['A'], ['B']], [['B'], ['C']], [['A', 'D'], ['E']]], ['A', 'D'], 'A y D no aparecen a la derecha de ninguna flecha, así que toda clave los contiene.'),
        caso('Préstamos de la biblioteca', ['id_socio', 'socio', 'id_ejemplar', 'titulo', 'fecha', 'entrega'], [[['id_socio'], ['socio']], [['id_ejemplar'], ['titulo']], [['id_ejemplar', 'fecha'], ['id_socio', 'entrega']]], ['id_ejemplar', 'fecha'], 'Un ejemplar se presta una vez en cada fecha. Eso determina todo lo demás.')]); })()],
    ['¿Qué clase de dependencia es?', 'Mapa claro', 'Clasifica nueve dependencias.', 'Tabla: boleta [id_alumno, id_materia], nombre, id_carrera, carrera, materia, creditos, calificacion.', clasificar(['Completa|De toda la clave', 'Parcial|De media clave', 'Transitiva|A través de una no clave', 'No se cumple|Es falsa'], [
      ['id_alumno, id_materia → calificacion', 0, 'Se necesitan los dos.'], ['id_alumno → nombre', 1, 'Basta la mitad de la clave.'], ['id_alumno → id_carrera → carrera', 2, 'Pasa por id_carrera.'], ['nombre → id_alumno', 3, 'Dos personas pueden llamarse igual.'], ['id_materia → creditos', 1, 'No depende del alumno.'],
      ['calificacion → id_alumno', 3, 'Muchos alumnos tienen 9.'], ['id_materia → materia', 1, 'Basta id_materia.'], ['id_carrera → id_alumno', 3, 'Una carrera tiene muchos alumnos.'], ['id_alumno, id_materia → observación de esa nota', 0, 'Depende de la combinación.']])],
    ['Reto final', 'Lógica pura', 'Seis preguntas del subtema.', 'Aplica las reglas de inferencia.', cuestionario([
      ['¿Qué significa X → Y?', 'Cada valor de X tiene un solo valor de Y', 'X es mayor que Y', 'Y es clave primaria', 'X y Y son iguales', 'Se lee: X determina a Y.'],
      ['Si A → B y B → C, entonces:', 'A → C', 'C → A', 'B → A', 'C → B', 'Es la regla de transitividad.'],
      ['¿Los datos de hoy pueden demostrar que una dependencia siempre se cumple?', 'No, solo pueden mostrar que es falsa', 'Sí, si son muchos', 'Sí, siempre', 'Solo con un índice', 'La dependencia es una regla del negocio.'],
      ['R(A, B, C) con A → B y C → B. ¿Cuál es la clave?', 'A, C', 'A', 'B', 'B, C', 'A y C no están a la derecha de ninguna flecha.'],
      ['¿Cuándo una superclave es candidata?', 'Cuando no le sobra ningún atributo', 'Cuando es numérica', 'Cuando es la primera', 'Cuando tiene dos columnas', 'La candidata es mínima.'],
      ['Un código postal abarca varias colonias. Entonces código postal → colonia:', 'Es falsa', 'Es completa', 'Es transitiva', 'Es trivial', 'Un mismo valor de X tiene varios de Y.']])]] });
})();
