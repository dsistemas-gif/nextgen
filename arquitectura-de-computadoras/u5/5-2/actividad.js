(() => {
const { actividad, clasificar, cuestionario, predecir, rejilla } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'Multiprocesadores y multicomputadoras', titulo: 'Juntos o separados',
  intro: 'Un pizarrón para todos o un cuaderno para cada quien. Clasifica sistemas y vigila que nadie lea un dato viejo.',
  logro: 'Distingues memoria compartida y distribuida, y sigues la coherencia de caché.',
  niveles: [
    ['¿Quién comparte?', 'Buen vecino', 'Clasifica nueve sistemas.', 'Pregunta dónde está la memoria y cómo se comunican.', clasificar(['UMA|Una memoria, igual distancia', 'NUMA|Cercana y lejana', 'Clúster|Cada nodo la suya'], [
      ['Procesador de ocho núcleos de una laptop', 0, 'Todos llegan a la RAM en el mismo tiempo.'], ['Servidor con dos procesadores y RAM junto a cada uno', 1, 'La memoria del otro tarda más.'], ['Mil computadoras que intercambian mensajes', 2, 'Usan una red.'], ['Las supercomputadoras de TOP500', 2, 'Están formadas por muchos nodos.'], ['El tiempo de acceso depende de la distancia', 1, 'Es lo que dice su nombre.'],
      ['Se programa con la biblioteca MPI', 2, 'Sirve para enviar mensajes.'], ['Teléfono multinúcleo', 0, 'Los núcleos comparten una memoria.'], ['Un procesador puede leer la memoria cercana al otro', 1, 'La comparte con mayor retraso.'], ['Si un nodo falla, los demás pueden continuar', 2, 'Son computadoras completas.']])],
    ['Coherencia de caché', 'Guardián de copias', 'Predice ocho estados MESI.', 'M: modificada y única. E: única sin cambios. S: compartida. I: inválida.', (() => {
      const v = (a, b, m, x) => rejilla(['Núcleo 1', 'Núcleo 2', 'Memoria'], [[a, b, m]], () => x), P = ['M e I', 'E e I', 'S y S', 'I y M', 'I y E'];
      const p = (q, k, vista, e) => ({ q: q + ' ¿Cómo quedan los núcleos 1 y 2?', ops: P, k, vista, e });
      return predecir([
        { t: 'Un dato X que vale 5', nota: 'La letra es el estado y el número, la copia que guarda ese núcleo.', ini: v('I', 'I', 5), pasos: [
          p('El núcleo 1 lee X.', 1, v('E: 5', 'I', 5, 1), 'Es el único que lo tiene: exclusiva.'),
          p('El núcleo 2 lee X.', 2, v('S: 5', 'S: 5', 5, 1), 'Ahora hay dos copias iguales.'),
          p('El núcleo 1 escribe 8.', 0, v('M: 8', 'I', 5, 1), 'Invalida la copia ajena. La memoria todavía tiene 5.'),
          p('El núcleo 2 lee X.', 2, v('S: 8', 'S: 8', 8, 1), 'El núcleo 1 entrega el valor nuevo y la memoria se actualiza.')] },
        { t: 'Otro dato, Y, que vale 1', nota: 'Las dos cachés empiezan sin él.', ini: v('I', 'I', 1), pasos: [
          p('El núcleo 2 lee Y.', 4, v('I', 'E: 1', 1, 1), 'Solo lo tiene el núcleo 2.'),
          p('El núcleo 2 escribe 2.', 3, v('I', 'M: 2', 1, 1), 'Era exclusiva, así que no tuvo que avisar.'),
          p('El núcleo 1 escribe 3.', 0, v('M: 3', 'I', 2, 1), 'El núcleo 2 entrega su valor y su copia queda inválida.'),
          p('El núcleo 1 lee Y.', 0, v('M: 3', 'I', 2, 1), 'Es un acierto y nada cambia.')] }]); })()],
    ['Reto final', 'Trabajo coordinado', 'Seis preguntas del subtema.', 'Lee cada caso con atención.', cuestionario([
      ['Dos hilos leen un saldo de 1 000 y cada uno retira 800. ¿Qué ocurrió?', 'Una condición de carrera', 'Un fallo de página', 'Un refresco', 'Una burbuja', 'El resultado depende del orden en que actúan.'],
      ['¿Qué lo evita?', 'Un candado', 'Más memoria', 'Una pantalla mayor', 'Un disco duro', 'Solo un hilo entra a la vez.'],
      ['Un trabajo tarda 30 horas. Con 8 nodos y 80% de eficiencia, ¿cuánto tarda?', 'Cerca de 4.7 horas', 'Cerca de 3 horas', '24 horas', '30 horas', '8 × 0.8 = 6.4 y 30 ÷ 6.4 = 4.7.'],
      ['¿Por qué la eficiencia no llega a 100%?', 'Los nodos también se comunican y esperan', 'Los nodos son de colores', 'Falta un teclado', 'La red no pesa', 'Intercambiar datos toma tiempo.'],
      ['¿Qué significa escalar bien?', 'Crecer sin perder mucha eficiencia', 'Subir el volumen', 'Comprar un solo equipo', 'Apagar nodos', 'Es la escalabilidad.'],
      ['¿La coherencia de caché corrige un programa sin candados?', 'No, el error está en el programa', 'Sí, siempre', 'Solo de noche', 'Solo en laptops', 'La coherencia solo mantiene al día las copias.']])]] });
})();
