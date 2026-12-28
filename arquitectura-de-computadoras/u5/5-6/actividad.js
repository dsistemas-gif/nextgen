(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.6', unidad: 'Unidad V. Arquitecturas avanzadas', tema: 'Computación cuántica', titulo: 'Moneda en el aire',
  intro: 'Último reto del libro. Separa la ciencia de la publicidad y prepara tus primeros cúbits.',
  logro: 'Calculas probabilidades de medición y reconoces afirmaciones exageradas.',
  niveles: [
    ['¿Mito o hecho?', 'Lector crítico', 'Clasifica nueve afirmaciones.', 'Desconfía de las promesas demasiado buenas.', clasificar(['Hecho|Tiene sustento', 'Mito|Es falso o exagerado'], [
      ['Medir un cúbit entrega un 0 o un 1', 0, 'La superposición desaparece al medir.'], ['Prueba todas las respuestas y entrega la correcta', 1, 'La interferencia debe diseñarse y solo se conoce para algunos problemas.'], ['El algoritmo de Shor amenaza al cifrado RSA', 0, 'Factoriza enteros con mucha ventaja, aunque aún falta una máquina capaz.'], ['Reemplazará a tu laptop para escribir documentos', 1, 'No ofrece ventaja en tareas comunes.'], ['El entrelazamiento permite enviar mensajes al instante', 1, 'Los resultados están relacionados, pero no transmiten información por sí solos.'],
      ['Los cúbits actuales cometen errores con frecuencia', 0, 'Por eso se investiga la corrección de errores.'], ['La criptografía poscuántica funciona en computadoras comunes', 0, 'El NIST publicó estándares en 2024.'], ['Ya se rompe RSA de 2 048 bits todos los días', 1, 'No existe todavía una máquina con esa capacidad.'], ['Un cúbit lógico se forma con muchos físicos', 0, 'Así se reducen los errores.']])],
    ['Prepara tu cúbit', 'Domador de cúbits', 'Resuelve tres retos.', 'El cúbit empieza en 0 y pasa por dos puertas. X lo invierte. H lo pone en superposición, y otra H puede regresarlo.', (() => {
      const op = { n: v => v, x: ([a, b]) => [b, a], h: ([a, b]) => [(a + b) / Math.SQRT2, (a - b) / Math.SQRT2] };
      const G = [['n', 'Ninguna', 'No cambia nada'], ['x', 'Puerta X', 'Intercambia 0 y 1'], ['h', 'Puerta H', 'Crea o deshace superposición']];
      const caso = (t, nota, meta, medio, sol, e) => ({ t, nota, e, sol, g: [['a', 'Primera puerta', G], ['b', 'Segunda puerta', G]], ver: ({ a, b }) => { const m = op[a]([1, 0]), f = op[b](m), p = Math.round(f[1] ** 2 * 100), sup = Math.abs(m[0] * m[1]) > .01, r = x => (Math.abs(x) < 1e-9 ? 0 : x).toFixed(2).replace('-', '−'); return { html: barra('Medir 0', 100 - p, 100, 100 - p + '%', false) + barra('Medir 1', p, 100, p + '%', false), filas: [['Amplitudes finales', `α = ${r(f[0])}, β = ${r(f[1])}`], ['Probabilidad de medir 1', p + '%', p === meta, 'La meta es ' + meta + '%.'], ...(medio ? [['Superposición entre las dos puertas', sup ? 'Sí' : 'No', sup, 'La primera puerta debe crear superposición.']] : [])] }; } });
      return simular([
        caso('Un 1 seguro', 'Al medir debe salir 1 siempre.', 100, false, { a: 'x', b: 'n' }, 'X funciona como el inversor de un bit común.'),
        caso('Una moneda justa', 'Al medir debe salir 1 la mitad de las veces.', 50, false, { a: 'h', b: 'n' }, 'Cada amplitud mide 0.71 y 0.71² es cerca de 0.5.'),
        caso('La moneda que regresa', 'Pasa por superposición y al medir debe salir 0 siempre.', 0, true, { a: 'h', b: 'h' }, 'Las amplitudes del 1 se cancelan. Es interferencia, y una moneda común no puede hacerlo.')]); })()],
    ['Reto final', 'Arquitecto del futuro', 'Seis preguntas del subtema.', 'Eleva al cuadrado las amplitudes.', cuestionario([
      ['Si α = 0.6 y β = 0.8, ¿cuál es la probabilidad de medir 1?', '64%', '80%', '36%', '60%', '0.8² = 0.64.'],
      ['Si α² = 0.25, ¿cuál es la probabilidad de medir 1?', '75%', '25%', '50%', '100%', 'Las dos probabilidades suman 1.'],
      ['Grover busca entre un millón de elementos. ¿Cuántos pasos necesita, aproximadamente?', '1 000', '1 000 000', '1', '20', 'La raíz de un millón es mil.'],
      ['¿Qué provoca la decoherencia?', 'Pérdida del estado cuántico', 'Más memoria', 'Un disco nuevo', 'Mayor velocidad', 'El entorno altera los cúbits.'],
      ['¿Por qué preocuparse hoy por el cifrado?', 'Alguien puede guardar mensajes y abrirlos después', 'Ya no existe RSA', 'El Wi-Fi es cuántico', 'No hay motivo', 'Importa para información secreta durante décadas.'],
      ['Un proveedor ofrece acelerar tu base de datos con un sistema cuántico. ¿Qué pides?', 'Pruebas comparadas con un método clásico', 'El doble de cúbits', 'Un folleto a color', 'Pagar por adelantado', 'Buscar con índices no tiene ventaja cuántica práctica.']])]] });
})();
