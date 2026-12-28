(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'RISC y CISC', titulo: 'Simple o complejo',
  intro: 'Una orden larga o varias cortas. Descubre qué estilo termina primero, porque no siempre es el que imaginas.',
  logro: 'Comparas RISC y CISC con instrucciones, CPI y frecuencia.',
  niveles: [
    ['Dos estilos', 'Ojo de diseñador', 'Clasifica nueve rasgos.', '¿De qué estilo es típico cada rasgo?', clasificar(['RISC|Órdenes simples', 'CISC|Órdenes complejas', 'Los dos|Hoy lo comparten'], [
      ['Instrucciones de 1 a 15 bytes', 1, 'Es el caso de x86-64.'], ['Solo carga y guardado usan la memoria', 0, 'Los cálculos ocurren entre registros.'], ['Núcleos con segmentación', 2, 'Todos los procesadores actuales la usan.'], ['add dword ptr [rbx], 5', 1, 'Lee, suma y guarda con una sola instrucción.'], ['lw, addi y sw para sumar a un dato', 0, 'Son tres instrucciones de RISC-V.'],
      ['Instrucciones de longitud fija', 0, 'Facilita buscarlas y decodificarlas.'], ['Nació cuando la memoria era cara', 1, 'Convenían programas cortos.'], ['Usan memoria caché', 2, 'Es independiente del estilo.'], ['ARM y RISC-V', 0, 'Son arquitecturas de este estilo.']])],
    ['Carrera de estilos', 'Juez imparcial', 'Elige el chip en tres casos.', 'Tiempo = instrucciones × CPI ÷ frecuencia. Los datos son de ejemplo.', (() => {
      const caso = (t, nota, C, R, meta, W, sol, e) => ({ t, nota, e, sol, g: [['c', 'Chip', [['c', 'CISC', `${C[0]} millones, CPI ${C[1]}`], ['r', 'RISC', `${R[0].toLocaleString('es-MX').replace(/,/g, ' ')} millones, CPI ${R[1]}`]]], ['f', 'Frecuencia', [['2', '2 GHz', ''], ['3', '3 GHz', '']]]], ver: ({ c, f }) => { const [n, cpi] = c === 'c' ? C : R, s = n / 1000 * cpi / +f, w = (c === 'c' ? 1.5 : .5) * (f === '3' ? 2 : 1); return { html: barra('Tiempo', s, 1.3, s.toFixed(2) + ' s', s > meta), filas: [['Meta: ' + meta.toFixed(2) + ' s', s <= meta ? 'Cumplida' : 'Falta', s <= meta, 'Tarda demasiado con este programa.'], ['Potencia', w.toFixed(1) + ' W', w <= W, 'La batería no duraría lo necesario.']] }; } });
      return simular([
        caso('Programa de cálculo', 'Meta: 0.45 segundos. Potencia máxima: 3 W.', [600, 2.5], [1000, 1.2], .45, 3, { c: 'r', f: '3' }, '1.0 × 1.2 ÷ 3 = 0.40 s. Ganó con más instrucciones.'),
        caso('Programa con muchos accesos a memoria', 'Aquí el CPI de RISC sube a 2.4. Meta: 0.55 segundos. Potencia máxima: 3 W.', [600, 2.5], [1000, 2.4], .55, 3, { c: 'c', f: '3' }, 'CISC tarda 0.50 s y RISC, 0.80 s. La etiqueta no decide.'),
        caso('Reloj con batería para siete días', 'Meta: 0.70 segundos. Potencia máxima: 0.6 W.', [600, 2.5], [1000, 1.2], .7, .6, { c: 'r', f: '2' }, 'A 2 GHz tarda 0.60 s y usa 0.5 W. Para un reloj basta.')]); })()],
    ['Reto final', 'Más allá de la etiqueta', 'Seis preguntas del subtema.', 'Usa la fórmula cuando haya números.', cuestionario([
      ['900 millones de instrucciones, CPI 1.5 y 3 GHz. ¿Cuánto tarda?', '0.45 s', '1.35 s', '4.05 s', '0.20 s', '0.9 × 1.5 ÷ 3 = 0.45.'],
      ['¿Qué hace un x86 actual con una instrucción compleja?', 'La divide en microoperaciones', 'La rechaza', 'La manda a otra computadora', 'La borra', 'Después las ejecuta un núcleo parecido al de RISC.'],
      ['¿Qué ventaja tiene una ISA abierta?', 'Se implementa sin pagar licencia por ella', 'Es más rápida siempre', 'No necesita programas', 'No usa energía', 'RISC-V es el ejemplo más conocido.'],
      ['¿Cuál es el reto principal de RISC-V?', 'Tener software y drivers disponibles', 'Su precio de licencia', 'Que no existe', 'Que solo suma', 'Cada programa debe existir para esa arquitectura.'],
      ['¿Quién tarda menos?', 'Depende de instrucciones, CPI y frecuencia', 'Siempre RISC', 'Siempre CISC', 'El que cuesta más', 'Hay que medir con el programa real.'],
      ['Una empresa hará millones de relojes. ¿Por qué acepta reescribir dos drivers?', 'Se paga una vez y el ahorro de batería es permanente', 'Porque es obligatorio', 'Porque es más divertido', 'Porque así tiene más memoria', 'El costo se reparte entre todos los relojes.']])]] });
})();
