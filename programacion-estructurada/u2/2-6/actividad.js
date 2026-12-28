(() => {
const { actividad, cuestionario, simular, programa } = DIN;
actividad({ id: '2.6', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'Problemas con decisiones', titulo: 'Tarifa justa',
  intro: 'Prueba combinaciones hasta encontrar la que cumple cada pedido y luego programa las tarifas.',
  logro: 'Conviertes reglas de negocio en decisiones comprobadas.',
  niveles: [
    ['En la taquilla', 'Taquilla', 'Resuelve tres casos.', 'El boleto cuesta 80 pesos. Los miércoles 50% y a estudiantes 20%. No se acumulan: se aplica el mayor.', (() => {
      const caso = (t, nota, meta, sol, e) => ({ t, nota, e, sol, g: [['d', 'Día', [['mi', 'Miércoles', ''], ['ot', 'Otro día', '']]], ['q', 'Persona', [['es', 'Estudiante', ''], ['ge', 'Público general', '']]], ['n', 'Boletos', [['1', '1', ''], ['2', '2', ''], ['3', '3', '']]]], ver: ({ d, q, n }) => { const ds = d === 'mi' ? 50 : q === 'es' ? 20 : 0, tot = 80 * n * (100 - ds) / 100; return { filas: [['Descuento', ds + '%'], ['Precio por boleto', '$' + (80 * (100 - ds) / 100).toFixed(2)], ['Total', '$' + tot.toFixed(2), ...meta(tot, d, q, n)]] }; } });
      return simular([
        caso('Encuentra una compra que cueste 128 pesos', 'Cambia el día, la persona y los boletos.', t => [t === 128, 'El total debe ser exactamente 128 pesos.'], { d: 'ot', q: 'es', n: '2' }, 'Dos boletos de estudiante a 64 pesos.'),
        caso('Tres boletos al menor precio posible', '¿Cuánto es lo menos que pagan tres personas?', (t, d, q, n) => [n === '3' && t === 120, 'Compra tres boletos y busca el descuento mayor.'], { d: 'mi', q: 'ge', n: '3' }, 'En miércoles da igual ser estudiante: el descuento de 50% ya es el mayor.'),
        caso('El caso sin descuento', 'Encuentra la combinación que paga el precio completo por un boleto.', (t, d, q, n) => [t === 80 && n === '1', 'Un boleto debe costar 80 pesos.'], { d: 'ot', q: 'ge', n: '1' }, 'Es el último else de la cascada.')]); })()],
    ['Programa las reglas', 'Tarifas', 'Escribe dos programas.', 'Muestra solo el total con dos decimales.', programa([
      { t: 'Taquilla', guia: 'Lee miercoles (0 o 1) y estudiante (0 o 1). Muestra el precio de un boleto de 80 pesos con las reglas anteriores.', ini: 'int mi, es;\nscanf("%d %d", &mi, &es);\ndouble p = 80;\nif (mi) p = p * 0.50;\nif (es) p = p * 0.80;\nprintf("%.2f\\n", p);', sol: 'int mi, es;\nscanf("%d %d", &mi, &es);\ndouble p = 80;\nif (mi) p = p * 0.50;\nelse if (es) p = p * 0.80;\nprintf("%.2f\\n", p);', in: ['1 1', '1 0', '0 1', '0 0'], pista: 'Los descuentos no se acumulan. Falta una palabra.', e: 'Con else if se aplica un solo descuento.' },
      { t: 'Recibo de luz', guia: 'Los primeros 100 kWh cuestan 1 peso y los que pasan de 100 cuestan 3. Lee los kWh y muestra el pago.', ini: 'int k;\nscanf("%d", &k);\ndouble pago = 0;\n\nprintf("%.2f\\n", pago);', sol: 'int k;\nscanf("%d", &k);\ndouble pago = 0;\nif (k <= 100) pago = k * 1.0;\nelse pago = 100 + (k - 100) * 3.0;\nprintf("%.2f\\n", pago);', in: ['150', '100', '220', '40'], pista: 'Solo los kWh que pasan de 100 se cobran a 3 pesos.', e: '100 a 1 peso, más el excedente a 3 pesos.' }])],
    ['Reto final', 'Analista de reglas', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Tres condiciones de sí o no. ¿Cuántos casos hay?', '8', '6', '3', '9', 'Dos por dos por dos.'],
      ['¿Para qué sirve una tabla de decisión?', 'Para ver si falta algún caso', 'Para ordenar datos', 'Para guardar archivos', 'Para compilar', 'Cada renglón debe tener respuesta.'],
      ['Una pizza puede llevar varios extras. ¿Qué forma conviene?', 'if independientes', 'else if en cascada', 'Un solo else', 'switch sin break', 'Pueden cumplirse varios a la vez.'],
      ['Primera hora 20 y las siguientes 15, máximo 110. ¿Cuánto son 9 horas?', '110', '140', '135', '155', '20 + 8 × 15 da 140, pero hay tope.'],
      ['La regla no dice qué pasa si se cumplen dos descuentos. ¿Qué haces?', 'Preguntar antes de programar', 'Sumarlos', 'Quitarlos', 'Elegir al azar', 'Un caso sin definir es una regla que falta.']])]] });
})();
