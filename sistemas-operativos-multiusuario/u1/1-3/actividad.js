(() => {
const { actividad, cuestionario, ordenar, simular } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Introducción a los sistemas operativos', tema: 'Procesos y concurrencia', titulo: 'Turno en la CPU',
  intro: 'Eres el planificador. Reparte la CPU, mira la línea de turnos y evita que alguien espere de más.',
  logro: 'Calculas esperas, eliges un algoritmo de planificación y reconoces una condición de carrera.',
  niveles: [
    ['Reparte los turnos', 'Planificador', 'Resuelve tres casos.', 'Elige el algoritmo. Verás quién usa la CPU en cada momento y cuánto espera cada proceso.', (() => {
      const correr = (p, a) => {
        const n = Object.keys(p), r = { ...p }, linea = [], fin = {}, ini = {}; let cola = [...n];
        if (a === 'sjf') cola.sort((x, y) => p[x] - p[y]);
        const q = a === 'rr1' ? 1 : a === 'rr4' ? 4 : Infinity;
        while (cola.length) { const x = cola.shift(); ini[x] ??= linea.length; for (let k = 0; k < Math.min(q, p[x]) && r[x] > 0; k++) { linea.push(x); r[x]--; } if (r[x] > 0) cola.push(x); else fin[x] = linea.length; }
        const esp = n.map(x => fin[x] - p[x]);
        return { linea, ini, media: esp.reduce((s, v) => s + v, 0) / n.length, cambios: linea.filter((x, i) => i && x !== linea[i - 1]).length, primera: Math.max(...n.map(x => ini[x])) };
      };
      const col = { A: 'var(--rojo)', B: '#2b2b2e', C: '#8b8d92', D: '#f0959b' };
      const dibujo = l => `<div style="display:flex;flex-wrap:wrap;gap:3px;margin:0 0 12px" aria-label="Orden: ${l.join(' ')}">${l.map(x => `<span style="width:24px;height:30px;border-radius:4px;display:grid;place-items:center;font-weight:700;color:${x === 'D' ? '#2b2b2e' : '#fff'};background:${col[x]}">${x}</span>`).join('')}</div>`;
      const caso = (t, nota, p, metas, sol, e) => ({ t, nota, e, sol: { a: sol }, g: [['a', 'Algoritmo', [['fcfs', 'FCFS', 'Por orden de llegada'], ['sjf', 'SJF', 'Primero el más corto'], ['rr1', 'Round Robin, quantum 1', 'Un turno muy corto'], ['rr4', 'Round Robin, quantum 4', 'Un turno más largo']]]],
        ver: ({ a }) => { const r = correr(p, a); return { html: dibujo(r.linea), filas: metas(r) }; } });
      const f = v => v.toFixed(1);
      return simular([
        caso('Lotes de la noche', 'Llegan juntos A (6), B (2) y C (1). Nadie está mirando: solo importa que la espera media sea de 2 unidades o menos.', { A: 6, B: 2, C: 1 }, r => [['Espera media', f(r.media), r.media <= 2, 'La espera media es alta. ¿Y si los cortos pasan primero?'], ['Cambios de proceso', r.cambios]], 'sjf', 'SJF deja al largo al final y baja la espera media a 1.3.'),
        caso('Cuatro personas frente a la pantalla', 'Llegan juntos A (5), B (5), C (5) y D (5). Todas deben recibir su primer turno antes de 4 unidades.', { A: 5, B: 5, C: 5, D: 5 }, r => [['Última en recibir su primer turno', 'tras ' + r.primera, r.primera < 4, 'Alguien mira una pantalla congelada demasiado tiempo.'], ['Espera media', f(r.media)], ['Cambios de proceso', r.cambios]], 'rr1', 'Con turnos cortos todas avanzan pronto. El costo son más cambios de proceso.'),
        caso('Cambiar cuesta', 'Llegan juntos A (8), B (4) y C (4). Quieres que nadie espere más de 8 unidades para empezar, que A no acapare más de 4 seguidas al inicio y 4 cambios o menos.', { A: 8, B: 4, C: 4 }, r => { const s = r.linea.findIndex(x => x !== 'A'); return [['Primer turno más tardío', 'tras ' + r.primera, r.primera <= 8, 'Alguien tarda demasiado en empezar.'], ['Turno inicial de A', s < 0 ? 0 : s, s <= 4, 'A acapara la CPU al inicio.'], ['Cambios de proceso', r.cambios, r.cambios <= 4 && r.linea[0] === 'A', r.linea[0] === 'A' ? 'Se pierde tiempo cambiando de proceso.' : 'Se pide respetar la llegada: A empieza.']]; }, 'rr4', 'Un quantum mediano equilibra respuesta y cambios.')]); })()],
    ['Vida y accidentes de un proceso', 'Testigo', 'Ordena dos historias.', 'Elige lo que ocurre después.', ordenar([
      ['Un reporte que lee el disco', 'Bruno ejecuta el programa', 'El proceso desaparece de la tabla', 'De bloqueado nunca se pasa directo a la CPU.', [['Se crea y queda listo', 'Espera su turno en la fila.'], ['Recibe la CPU', 'Pasa a en ejecución.'], ['Pide un archivo y se bloquea', 'Otro proceso aprovecha la CPU.'], ['Llega el dato y vuelve a listo', 'Tiene que formarse otra vez.'], ['Recibe la CPU y termina', 'Deja su código de salida.'], ['El padre lee el código de salida', 'Mientras no lo haga, queda como zombi.']]],
      ['La venta que se perdió', 'El contador de folios vale 100', 'Vale 101, aunque hubo dos ventas', 'El problema está en leer antes de que el otro guarde.', [['La caja 1 lee 100', 'Guarda el valor en su memoria.'], ['La caja 2 lee 100', 'La caja 1 todavía no ha guardado.'], ['La caja 1 guarda 101', 'Hasta aquí todo parece bien.'], ['La caja 2 guarda 101', 'Borra el avance de la otra. Con un mutex habría leído 101.']]]])],
    ['Reto final', 'Mano firme', 'Seis preguntas del subtema.', 'Haz las cuentas en papel cuando haga falta.', cuestionario([
      ['¿Qué comparten los hilos de un proceso?', 'La memoria y los archivos abiertos', 'Nada', 'Solo el nombre', 'La memoria de otros usuarios', 'Por eso crearlos cuesta menos y coordinarlos exige más.'],
      ['A espera un candado de B y B espera uno de A. ¿Qué es?', 'Interbloqueo', 'Multiprogramación', 'Fallo de página', 'Tubería', 'Pedir los candados en el mismo orden lo previene.'],
      ['¿Qué hace kill 2350?', 'Pide al proceso 2350 que termine', 'Borra el archivo 2350', 'Apaga el servidor', 'Muestra 2350 procesos', 'Envía la señal TERM, que permite cerrar con orden.'],
      ['Llegan juntos procesos de 3, 1 y 2. ¿Cuál es la espera media con SJF?', '1.3', '2.0', '3.0', '0.5', 'Esperan 0, 1 y 3. La media es 4 / 3.'],
      ['¿Qué mecanismo usa ps aux | grep nginx?', 'Una tubería', 'Memoria compartida', 'Un semáforo', 'Un disco', 'La salida de uno es la entrada del otro.'],
      ['Dos personas compran el mismo asiento. ¿Qué lo corrige de verdad?', 'Que consultar y marcar sean una sola operación protegida', 'Un servidor más rápido', 'Una pantalla más grande', 'Pedirles que esperen', 'Más velocidad solo hace el error menos frecuente.']])]] });
})();
