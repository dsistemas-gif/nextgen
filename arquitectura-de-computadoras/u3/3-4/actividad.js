(() => {
const { actividad, cuestionario, ordenar, predecir, rejilla } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Sistemas de memoria', tema: 'Memoria virtual', titulo: 'El traductor',
  intro: 'Dos programas usan la misma dirección y no chocan. Traduce sus direcciones y atiende un fallo de página.',
  logro: 'Traduces direcciones virtuales y explicas qué ocurre en un fallo de página.',
  niveles: [
    ['Traduce direcciones', 'Traductor certificado', 'Resuelve nueve pasos.', 'Página = dirección ÷ tamaño, sin decimales. Física = marco × tamaño + desplazamiento.', (() => {
      const tb = rejilla(['Página', 'Marco'], [[0, 3], [1, 7], [2, 'no está en RAM'], [3, 1]]);
      const tr = (d, m, ops) => { const p = Math.floor(d / 1000), o = d % 1000, F = m === null ? null : m * 1000 + o; return { t: `Dirección virtual ${d.toLocaleString('es-MX').replace(/,/g, ' ')}`, nota: 'Para calcular con facilidad, aquí cada página mide 1 000 bytes.', ini: tb, pasos: [
        { q: `¿En qué página está ${d.toLocaleString('es-MX').replace(/,/g, ' ')}?`, ops: ['0', '1', '2', '3'], k: p, e: `${d} ÷ 1 000 = ${p} y sobran ${o}.` },
        { q: '¿Cuál es el desplazamiento?', ops: ops[0], k: ops[0].indexOf(String(o)), e: 'Es el residuo y no cambia al traducir.' },
        { q: '¿Qué dirección física le toca?', ops: ops[1], k: ops[1].indexOf(F === null ? 'Ninguna: fallo de página' : String(F)), e: F === null ? 'La página 2 no tiene marco. El sistema debe traerla.' : `${m} × 1 000 + ${o} = ${F}.` }] }; };
      return predecir([tr(1250, 7, [['125', '250', '1250', '7'], ['1250', '7250', '3250', 'Ninguna: fallo de página']]), tr(3040, 1, [['304', '40', '3', '1040'], ['3040', '1040', '7040', 'Ninguna: fallo de página']]), tr(2600, null, [['26', '260', '600', '2'], ['2600', '7600', '1600', 'Ninguna: fallo de página']])]); })()],
    ['Fallo de página', 'Rescatista', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['La página no está en la RAM', 'Un programa lee la dirección 2 600', 'El programa continúa sin enterarse', 'Primero se detecta, después se busca espacio y al final se repite la instrucción.', [['La MMU avisa que falta la página', 'Es el circuito que traduce.'], ['El sistema operativo toma el control', 'El programa espera.'], ['Busca un marco libre o retira una página', 'Hace espacio.'], ['Copia la página desde el almacenamiento', 'Es el paso más lento.'], ['Actualiza la tabla de páginas', 'Ahora tiene marco.'], ['Repite la instrucción', 'Esta vez funciona.']]],
      ['Una traducción rápida', 'La CPU genera una dirección virtual', 'Llega el dato', 'La TLB se consulta antes que la tabla.', [['Se busca la página en la TLB', 'Guarda las traducciones recientes.'], ['La TLB entrega el marco', 'Hubo acierto.'], ['Se une el marco con el desplazamiento', 'Se forma la dirección física.'], ['Se consulta la caché o la RAM', 'Se obtiene el contenido.']]]])],
    ['Reto final', 'Memoria sin límites', 'Seis preguntas del subtema.', 'Lee cada caso con atención.', cuestionario([
      ['¿Cuánto mide una página común?', '4 KiB', '4 bytes', '4 GB', '64 bytes', '64 bytes es el tamaño usual de una línea de caché.'],
      ['Páginas de 4 096 bytes. ¿En qué página está la dirección 9 000?', '2', '0', '1', '9', '2 × 4 096 = 8 192 y sobran 808.'],
      ['¿Por qué un programa no puede leer la memoria de otro?', 'Cada uno tiene su propia tabla de páginas', 'Porque son amables', 'Porque usan otra CPU', 'Porque no hay cables', 'La MMU rechaza lo que no está en su tabla.'],
      ['El equipo se congela, la CPU está al 10% y el disco al 100%. ¿Qué ocurre?', 'Hiperpaginación', 'Un ciclo infinito', 'Falta de internet', 'Un refresco de DRAM', 'Mueve páginas en lugar de avanzar.'],
      ['¿Qué solución ataca la causa?', 'Ampliar la RAM', 'Cambiar el monitor', 'Subir el volumen', 'Desinstalar la TLB', 'Las páginas activas no caben.'],
      ['¿Qué guarda la TLB?', 'Traducciones recientes', 'Contraseñas', 'Archivos borrados', 'Pistas del disco', 'Evita consultar la tabla en cada acceso.']])]] });
})();
