(() => {
const { actividad, cuestionario, ordenar, simular, cod } = DIN;
actividad({ id: '6.4', unidad: 'Unidad VI. Buenas prácticas', tema: 'Pruebas unitarias', titulo: 'Cazador de fallas',
  intro: 'Hay errores escondidos en métodos que parecen correctos. Elige las pruebas que los atrapan.',
  logro: 'Eliges casos que encuentran errores y juzgas si una suite es confiable.',
  niveles: [
    ['Atrapa el error', 'Cazador', 'Encuentra tres errores escondidos.', 'Elige el menor conjunto de casos que revise lo normal y descubra la falla.', (() => {
      const caso = (t, nota, codigo, casos, malos, normal, sol, max, e) => ({ t, nota, e, g: [['c', 'Casos de prueba', casos.map(([k, n, , d]) => [k, n, d]), true]], sol: { c: sol },
        ver: ({ c }) => ({ html: cod(codigo), filas: [...casos.filter(x => c.includes(x[0])).map(x => [x[1], x[2]]), ['Revisa un caso normal', c.some(k => normal.includes(k)) ? 'Sí' : 'No', c.some(k => normal.includes(k)), 'También hay que comprobar que lo común funciona.'], ['Descubre el error', c.some(k => malos.includes(k)) ? 'Sí' : 'No', c.some(k => malos.includes(k)), 'Todas pasan y el error sigue ahí. Busca los límites.'], ['Pruebas elegidas', c.length, c.length <= max, `Con ${max} bastan. Varias comprueban lo mismo.`]] }) });
      return simular([
        caso('Multa de 5 pesos a partir del primer día de retraso', 'Con 0 días o menos la multa es 0.', 'static int multa(int dias) {\n  return dias * 5;\n}', [['a', 'multa(3)', 'Devuelve 15, correcto'], ['b', 'multa(4)', 'Devuelve 20, correcto'], ['c', 'multa(10)', 'Devuelve 50, correcto'], ['d', 'multa(-2)', 'Devuelve -10, se esperaba 0', 'Entregó antes']], ['d'], ['a', 'b', 'c'], ['a', 'd'], 2, 'El valor negativo mostró la falla.'),
        caso('Descuento para compras de 500 pesos o más', 'Debe aplicarse también con 500 exactos.', 'static boolean conDescuento(int total) {\n  return total > 500;\n}', [['a', 'conDescuento(100)', 'Devuelve false, correcto'], ['b', 'conDescuento(200)', 'Devuelve false, correcto'], ['c', 'conDescuento(500)', 'Devuelve false, se esperaba true', 'El límite'], ['d', 'conDescuento(900)', 'Devuelve true, correcto']], ['c'], ['a', 'b', 'd'], ['c', 'd'], 2, 'El error estaba en el límite: debía ser mayor o igual.'),
        caso('Buscar el número mayor de un arreglo', 'Debe funcionar con cualquier arreglo que tenga elementos.', 'static int mayor(int[] n) {\n  int m = 0;\n  for (int x : n) if (x > m) m = x;\n  return m;\n}', [['a', 'mayor({3, 9, 4})', 'Devuelve 9, correcto'], ['b', 'mayor({7})', 'Devuelve 7, correcto'], ['c', 'mayor({-5, -2, -8})', 'Devuelve 0, se esperaba -2', 'Todos negativos'], ['d', 'mayor({1, 2, 3})', 'Devuelve 3, correcto']], ['c'], ['a', 'b', 'd'], ['a', 'c'], 2, 'm debía empezar con el primer elemento.')]); })()],
    ['Una prueba bien escrita', 'Metódico', 'Ordena dos secuencias.', 'Recuerda: preparar, actuar y comprobar.', ordenar([
      ['Probar que no se presta sin ejemplares', 'El método lleva @Test', 'La prueba termina', 'Son las tres partes de una prueba.', [
        ['Crear un libro con 0 ejemplares', 'Es la preparación.'], ['Llamar a prestar() y guardar la respuesta', 'Es la acción.'], ['Comprobar con assertFalse que la respuesta es false', 'Es la comprobación.']]],
      ['Desarrollo guiado por pruebas', 'Hay un requisito nuevo', 'Se pasa al siguiente requisito', 'La prueba llega antes que el código.', [
        ['Escribir una prueba que describe lo que se quiere', 'Es el punto de partida.'], ['Ejecutarla y ver que falla', 'Confirma que la prueba detecta algo.'], ['Escribir lo mínimo para que pase', 'Sin adornos.'], ['Mejorar el código sin que deje de pasar', 'Es el momento de refactorizar.']]]])],
    ['Reto final', 'Confianza total', '¿Es confiable la suite?', 'Seis preguntas del subtema.', cuestionario([
      ['Una suite tiene 50 pruebas y todas usan multa(3). ¿Es confiable?', 'No, repite el mismo caso', 'Sí, son muchas', 'Sí, si pasan', 'Solo en Java', 'Importa la variedad y no la cantidad.'],
      ['Una prueba no tiene ningún assert y pasa. ¿Qué demuestra?', 'Solo que no se lanzó una excepción', 'Que el resultado es correcto', 'Que no hay errores', 'Que la cobertura es inútil', 'Sin comprobación no se revisa el resultado.'],
      ['La cobertura es del 100 %. ¿Qué significa?', 'Que todas las líneas se ejecutaron en las pruebas', 'Que no hay errores', 'Que el programa es rápido', 'Que se probó con todas las personas', 'Ejecutar una línea no garantiza que sea correcta.'],
      ['Una prueba falla solo cuando se ejecuta después de otra. ¿Qué pasa?', 'No es independiente', 'Es una buena prueba', 'Falta un main', 'El equipo es lento', 'Cada prueba debe preparar sus propios datos.'],
      ['¿Qué valores conviene probar en una regla "de 1 a 7 días"?', '0, 1, 7 y 8', '3, 4 y 5', 'Solo 7', '100 y 200', 'Los errores suelen estar en los límites.'],
      ['Encuentras un error en el programa. ¿Qué haces primero?', 'Escribir una prueba que lo reproduzca', 'Borrar la clase', 'Ocultarlo con un catch', 'Avisar que es normal', 'Así sabrás que se corrigió y que no regresa.']])]] });
})();
