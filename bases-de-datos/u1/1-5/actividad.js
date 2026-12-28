(() => {
const { actividad, clasificar, cuestionario, simular } = BD;
actividad({ id: '1.5', unidad: 'Unidad I. Introducción a las bases de datos', tema: 'Ventajas y desventajas', titulo: '¿Conviene o no?',
  intro: 'Tres negocios te piden opinión. A veces la mejor respuesta es una hoja de cálculo.',
  logro: 'Puedes justificar cuándo conviene un SGBD y cuándo es un gasto innecesario.',
  niveles: [
    ['Dos lados de la balanza', 'Juicio justo', 'Clasifica nueve afirmaciones.', '¿Es ventaja, costo o una idea falsa?', clasificar(['Ventaja|Beneficio real', 'Costo o riesgo|Hay que preverlo', 'Mito|No es cierto'], [
      ['Cada quien ve solo lo que necesita', 0, 'Los permisos se definen por usuario y tabla.'], ['Alguien debe administrar respaldos y accesos', 1, 'Requiere tiempo y conocimiento.'], ['Con un SGBD ya no hacen falta respaldos', 2, 'Los discos fallan igual.'], ['Las reglas se cumplen siempre', 0, 'No dependen de la memoria de nadie.'], ['Si el servidor cae, todas las áreas se detienen', 1, 'Es un punto único de falla.'],
      ['Siempre es mejor que una hoja de cálculo', 2, 'Depende del caso.'], ['Varias personas trabajan sin sobrescribirse', 0, 'Es control de concurrencia.'], ['Un mal diseño se arrastra durante años', 1, 'Corregirlo después es caro.'], ['Un SGBD corrige solo los datos equivocados', 2, 'Rechaza lo que rompe una regla, pero no adivina el valor correcto.']])],
    ['Dictamen profesional', 'Consultor honesto', 'Resuelve tres casos.', 'Elige la herramienta y la siguiente acción. Mira los puntos de cada criterio.', (() => {
      const caso = (t, nota, h, s, bien, acc, e) => ({ t, nota, e, sol: { h: bien, a: acc }, g: [['h', 'Herramienta', [['hoja', 'Hoja de cálculo', 'Inmediata y sin instalación'], ['sgbd', 'SGBD', 'Reglas, permisos y concurrencia']]], ['a', 'Primera acción', [['orden', 'Definir quién captura y respaldar el archivo', ''], ['disenar', 'Diseñar el modelo antes de instalar', ''], ['comprar', 'Comprar el servidor más caro', '']]]],
        ver: ({ h: x, a }) => { const v = x === 'hoja' ? h : s, tot = v.reduce((p, q) => p + q, 0); return { filas: [['Usuarios a la vez', v[0] + ' de 5'], ['Integridad', v[1] + ' de 5'], ['Costo adecuado', v[2] + ' de 5'], ['Total', tot + ' de 15', x === bien, 'La otra herramienta obtiene más puntos en este caso.'], ['Primera acción', a === acc ? 'Adecuada' : 'Precipitada', a === acc, a === 'comprar' ? 'Primero se define la necesidad y luego se compra.' : 'Esa acción corresponde a la otra herramienta.']] }; } });
      return simular([
        caso('Vendedora independiente con 30 clientas', 'Ella captura todo y revisa sus ventas una vez por semana.', [5, 4, 5], [5, 5, 1], 'hoja', 'orden', 'Una persona, pocos datos y poco riesgo. La hoja basta si se respalda.'),
        caso('Refaccionaria con tres sucursales', 'Nueve cajeros venden del mismo inventario al mismo tiempo.', [1, 2, 4], [5, 5, 3], 'sgbd', 'disenar', 'La concurrencia y el inventario compartido justifican el SGBD, y se empieza por el diseño.'),
        caso('Nómina de 200 personas', 'Un error cuesta dinero y los sueldos son confidenciales.', [2, 1, 4], [5, 5, 3], 'sgbd', 'disenar', 'La integridad y la confidencialidad pesan más que la comodidad.')]); })()],
    ['Reto final', 'Decisión fundamentada', 'Seis preguntas del subtema.', 'Busca la respuesta con mejor argumento.', cuestionario([
      ['¿Qué pregunta ayuda más a decidir?', '¿Cuántas personas modifican los datos a la vez?', '¿Qué color prefieren?', '¿Qué usa la competencia?', '¿Cuál es el más nuevo?', 'La concurrencia es uno de los criterios principales.'],
      ['¿Qué es el costo total de propiedad?', 'Compra, operación, personal y mantenimiento', 'Solo la licencia', 'Solo el servidor', 'El precio de venta', 'Un producto gratuito también cuesta operarlo.'],
      ['¿Cómo se reduce el riesgo de un punto único de falla?', 'Con respaldos probados y un servidor de reemplazo', 'Apagando el servidor', 'Con más usuarios', 'Borrando datos', 'Se prepara la recuperación antes de la falla.'],
      ['Pesos: usuarios 50%, integridad 50%. La hoja obtiene 2 y 2. El SGBD, 5 y 4. ¿Qué total tiene el SGBD?', '4.5', '9', '2', '5', '5 × 0.5 + 4 × 0.5 = 4.5.'],
      ['¿Cuál es un uso correcto de ambas herramientas?', 'Operar en el SGBD y analizar una parte en la hoja', 'Capturar en la hoja y olvidar la base', 'Tener dos versiones de cada venta', 'Usar la hoja como respaldo único', 'Los datos se cuidan en un solo lugar.'],
      ['Un taller con un solo capturista abrirá dos sucursales. ¿Cuándo diseñas la base?', 'Antes de abrirlas', 'Cuando se pierdan datos', 'Nunca', 'Cinco años después', 'Diseñar con anticipación evita migrar con prisa.']])]] });
})();
