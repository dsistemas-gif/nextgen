const { actividad, guiado, planificar, calcula, tabla } = SO;
const p = (n, ll, r) => ({ n, ll, r });
actividad('2.3', {
  intro: 'Por hoy, tú eres la CPU. Cada algoritmo tiene su regla y tú debes respetarla.', logro: 'Ya puedes simular cuatro planificadores a mano y comparar sus resultados.', insignia: 'Mente de planificador',
  niveles: [
    ['Sin interrupciones', 'Fila en orden', 'FCFS y SJF.', 'Aquí nadie pierde la CPU antes de terminar. Solo decides cuando queda libre.', guiado([
      planificar('FCFS', [p('A', 3, 2), p('B', 0, 7), p('C', 5, 1), p('D', 1, 4)], { t: 'FCFS: el primero que llega', nota: 'Observa la hora de llegada, no el orden de la tabla.' }), planificar('SJF', [p('A', 0, 6), p('B', 1, 8), p('C', 2, 3), p('D', 4, 5)], { t: 'SJF: el más corto primero', nota: 'Compara solo a los que ya llegaron.' })])],
    ['Con interrupciones', 'Reflejos de núcleo', 'SRTF y Round Robin.', 'Ahora el sistema puede quitar la CPU. Fíjate en lo que le falta a cada uno.', guiado([
      planificar('SRTF', [p('A', 0, 8), p('B', 1, 4), p('C', 2, 9), p('D', 3, 5)], { t: 'SRTF: al que menos le falta', nota: 'Cada llegada obliga a decidir otra vez.' }), planificar('RR', [p('A', 0, 5), p('B', 1, 3), p('C', 2, 6)], { q: 2, t: 'Round Robin con quantum 2', nota: 'Quien agota su turno vuelve al final de la cola. Si alguien llega en ese mismo intervalo, se forma antes.' })])],
    ['El marcador del duelo', 'Jueza imparcial', 'Tres promedios.', 'Ráfagas de 12, 4 y 2 ms que llegan juntas y en ese orden.', calcula(
      ['Espera promedio con FCFS', tabla([['P1', '12 ms'], ['P2', '4 ms'], ['P3', '2 ms']]), 'Promedio en ms', 9.33, 'Las esperas son 0, 12 y 16.', '(0 + 12 + 16) ÷ 3 = 9.33 ms.', .1], ['Espera promedio con SJF', tabla([['P1', '12 ms'], ['P2', '4 ms'], ['P3', '2 ms']]), 'Promedio en ms', 2.67, 'Orden: P3, P2, P1. Las esperas son 0, 2 y 6.', '(0 + 2 + 6) ÷ 3 = 2.67 ms.', .1], ['Estima la próxima ráfaga', tabla([['Estimación anterior', '10 ms'], ['Ráfaga real', '6 ms'], ['Peso de lo reciente', '0.5']]), 'Nueva estimación en ms', 8, '0.5 × 6 + 0.5 × 10', '3 + 5 = 8 ms.'])]],
  quiz: [
    ['¿Qué es el efecto convoy?', 'Los cortos esperan detrás de uno largo', 'Muchos procesos terminan a la vez', 'La CPU aumenta de temperatura', 'Un proceso crea copias sin fin', 'Es el defecto típico de FCFS.'],
    ['¿Qué algoritmo minimiza la espera promedio si todos están disponibles?', 'SJF', 'FCFS', 'Round Robin', 'El azar', 'Atender primero lo breve reduce la espera de los demás.'],
    ['¿Cómo se combate la inanición con prioridades?', 'Con envejecimiento', 'Con más disco', 'Apagando el temporizador', 'Con un quantum infinito', 'La prioridad sube mientras el proceso espera.'],
    ['Round Robin con un quantum enorme se comporta como…', 'FCFS', 'SRTF', 'SJF', 'EDF', 'Cada proceso termina antes de agotar su turno.'],
    ['¿Qué planificador empezó a usar Linux desde la versión 6.6?', 'EEVDF', 'SJF puro', 'FCFS', 'El del avestruz', 'Reemplazó de forma gradual a CFS.'],
    ['¿Por qué SJF es difícil de aplicar tal cual?', 'No se conoce la duración futura', 'Necesita dos procesadores', 'Solo funciona en Windows', 'Obliga a dar turnos muy breves a todos', 'Se estima a partir de ráfagas anteriores.']]
});
