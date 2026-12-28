(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'SIMD y MIMD', titulo: 'Una orden, muchos datos',
  intro: 'Clase de zumba o cocina de restaurante: en las dos se trabaja en paralelo, pero de manera distinta.',
  logro: 'Usas la taxonomía de Flynn y calculas la ganancia de vectores y núcleos.',
  niveles: [
    ['La taxonomía de Flynn', 'Ojo de Flynn', 'Clasifica nueve situaciones.', 'Cuenta las corrientes de instrucciones y las de datos.', clasificar(['SISD|Una orden, un dato', 'SIMD|Una orden, muchos datos', 'MISD|Muchas órdenes, un dato', 'MIMD|Muchas órdenes, muchos datos'], [
      ['MINI ejecuta SUMA R0, #1', 0, 'Una instrucción y un dato.'], ['Treinta personas siguen la misma orden de baile', 1, 'La misma orden para todas.'], ['Cada cocinero prepara un platillo distinto', 3, 'Órdenes y datos distintos.'], ['AVX suma ocho pares de números a la vez', 1, 'Es una instrucción vectorial.'], ['Tres circuitos distintos verifican el mismo dato', 2, 'Se usa para detectar errores.'],
      ['Un procesador de ocho núcleos con ocho programas', 3, 'Cada núcleo sigue su propio programa.'], ['Aclarar todos los puntos de una foto con NEON', 1, 'La misma suma en muchos puntos.'], ['Un clúster donde cada nodo hace una tarea', 3, 'Es MIMD con memoria distribuida.'], ['Un solo cajero atiende a una persona a la vez', 0, 'No hay paralelismo.']])],
    ['Menos pasos', 'Domador de vectores', 'Acelera tres trabajos.', 'Pasos = datos ÷ (carriles × núcleos), redondeado hacia arriba.', (() => {
      const caso = (t, nota, n, vec, meta, maxN, sol, e) => ({ t, nota, e, sol, g: [['l', 'Vector', [['1', 'Sin vector', '1 dato por instrucción'], ['4', '4 carriles', '128 bits'], ['8', '8 carriles', '256 bits']]], ['c', 'Núcleos', [['1', '1 núcleo', ''], ['4', '4 núcleos', ''], ['8', '8 núcleos', '']]]], ver: ({ l, c }) => { const p = Math.ceil(n / ((vec ? +l : 1) * +c)); return { html: barra('Pasos', p, n, p.toLocaleString('es-MX').replace(/,/g, ' '), p > meta), filas: [['Ganancia ideal', (n / p).toFixed(0) + ' veces'], ['Meta: ' + meta + ' pasos', p <= meta ? 'Cumplida' : 'Falta', p <= meta, vec ? 'Todavía son demasiados pasos.' : 'Cada dato necesita una decisión distinta: el vector no ayuda aquí.'], ['Núcleos', c, +c <= maxN, 'Solo hay ' + maxN + (maxN === 1 ? ' núcleo libre.' : ' núcleos libres.')], ['Vector', l === '1' ? 'No se usa' : l + ' carriles', vec || l === '1', 'Ese vector no aporta nada en este trabajo.']] }; } });
      return simular([
        caso('Sumar dos listas de 1 000 números', 'Solo hay un núcleo libre. Meta: 125 pasos.', 1000, true, 125, 1, { l: '8', c: '1' }, '1 000 ÷ 8 = 125 instrucciones.'),
        caso('Aclarar 3 200 puntos de una foto', 'Hay 4 núcleos libres. Meta: 100 pasos.', 3200, true, 100, 4, { l: '8', c: '4' }, '3 200 ÷ 32 = 100. Vectores y núcleos se multiplican.'),
        caso('Recorrer 800 ramas con decisiones distintas', 'Hay 8 núcleos libres. Meta: 100 pasos.', 800, false, 100, 8, { l: '1', c: '8' }, 'Es trabajo para MIMD: cada núcleo sigue su propia rama.')]); })()],
    ['Reto final', 'Coreografía perfecta', 'Seis preguntas del subtema.', 'Haz las divisiones con calma.', cuestionario([
      ['¿Cuántos números de 16 bits caben en un vector de 256 bits?', '16', '8', '32', '256', '256 ÷ 16 = 16.'],
      ['¿Qué significa SIMT en una GPU?', 'Muchos hilos ejecutan la misma instrucción', 'Un solo hilo muy rápido', 'Un tipo de cable', 'Una memoria', 'Cada hilo usa datos distintos.'],
      ['¿Por qué SIMD ayuda poco cuando hay muchas decisiones?', 'Cada dato necesita una operación distinta', 'Los vectores se cansan', 'No hay datos', 'Falta pantalla', 'La orden ya no es la misma para todos.'],
      ['¿Por qué NumPy es más rápido que un ciclo en Python?', 'Usa código compilado que aprovecha vectores', 'Usa otra computadora', 'Borra datos', 'Evita la memoria', 'Una sola llamada procesa el arreglo completo.'],
      ['¿Qué es SPMD?', 'Todos ejecutan el mismo programa con su parte de los datos', 'Un solo procesador muy grande', 'Un disco paralelo', 'Una clase de monitor', 'Es el estilo usual en los clústeres.'],
      ['Con 32 veces de ganancia ideal, un programa solo mejoró 12. ¿Qué lo limita con frecuencia?', 'El ancho de banda de la memoria', 'El color del gabinete', 'La impresora', 'El idioma', 'Los datos no llegan con suficiente rapidez.']])]] });
})();
