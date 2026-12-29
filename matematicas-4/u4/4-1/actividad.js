(() => {
const { actividad, clasificar, cuestionario, azar, capturar } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Sistemas de Ecuaciones Diferenciales', tema: 'Sistemas lineales de primer orden', titulo: 'Todo conectado',
  intro: 'Ninguna variable cambia sola. Descubre quién mueve a quién.',
  logro: 'Planteas sistemas, los escribes con matrices y encuentras sus equilibrios.',
  niveles: [
    ['¿Quién influye en quién?', 'Conector', 'Clasifica ocho sistemas.', 'Mira si y aparece en x′ y si x aparece en y′.', clasificar(['Solo x influye en y', 'Solo y influye en x', 'Se influyen entre sí', 'Son independientes'], [
      ['x′ = -2x, y′ = x - y', 0, 'x aparece en la segunda ecuación.'], ['x′ = 3x + y, y′ = 4y', 1, 'y aparece en la primera.'], ['x′ = x + 2y, y′ = 3x - y', 2, 'Hay acoplamiento en los dos sentidos.'], ['x′ = 5x, y′ = -y', 3, 'Cada una depende solo de sí misma.'], ['Matriz ⟦-0.3 0; 0.06 -0.02⟧', 0, 'El cero está arriba a la derecha.'], ['Matriz ⟦2 0; 0 7⟧', 3, 'Es diagonal.'],
      ['Los visitantes se convierten en clientes, pero los clientes no traen visitantes', 0, 'x son visitantes y y son clientes.'], ['Dos plataformas intercambian usuarios cada semana', 2, 'Cada una recibe de la otra.']])],
    ['Matrices y equilibrios', 'Ingeniero de sistemas', 'Calcula seis resultados.', 'Cada fila de la matriz corresponde a una ecuación.', capturar([
      { t: 'Escribe la matriz de x′ = 3x - y, y′ = 4y', col: 2, c: [['Fila 1, columna 1', 3], ['Fila 1, columna 2', -1], ['Fila 2, columna 1', 0], ['Fila 2, columna 2', 4]], pista: 'La primera columna son los coeficientes de x.', e: '⟦3 -1; 0 4⟧.' },
      { t: 'Convierte y″ + 5y′ + 4y = 0 con x_1 = y, x_2 = y′', col: 2, c: [['Fila 1, columna 1', 0], ['Fila 1, columna 2', 1], ['Fila 2, columna 1', -4], ['Fila 2, columna 2', -5]], pista: 'x_1′ = x_2. Despeja y″ para la segunda.', e: 'x_2′ = -4x_1 - 5x_2.' },
      { t: 'V′ = 600 - 0.3V, C′ = 0.06V - 0.02C. Encuentra el equilibrio', c: [['V =', 2000], ['C =', 6000]], pista: 'Resuelve primero V.', e: '600/0.3 = 2000 y 120/0.02 = 6000.' },
      () => { const a = azar(2, 5), k = azar(2, 6), b = azar(1, 4); return { t: `x′ = ${a * k} - ${a}x, y′ = ${b === 1 ? '' : b}x - y. Encuentra el equilibrio`, c: [['x =', k], ['y =', b * k]], pista: 'Iguala a cero la primera ecuación.', e: `x = ${k} y y = ${b === 1 ? '' : b}x.` }; },
      { t: 'x′ = x + 2y, y′ = 3x + 2y. Calcula la flecha en el punto (4, 1)', c: [['x′ =', 6], ['y′ =', 14]], pista: 'Sustituye x = 4 y y = 1.', e: '4 + 2 y 12 + 2.' },
      { t: 'En el embudo, el abandono de clientes baja de 0.02 a 0.01 y V sigue en 2000. ¿Cuál es el nuevo equilibrio de C?', c: [['C =', 12000]], pista: '0.06 · 2000/0.01.', e: 'Reducir a la mitad el abandono duplica los clientes.' }])],
    ['Reto final', 'Pensamiento sistémico', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En un equilibrio de un sistema', 'Todas las derivadas son cero', 'Solo una derivada es cero', 'Las variables son cero', 'Las variables son iguales', 'Nada cambia.'],
      ['Los términos fuera de la diagonal indican', 'Acoplamiento', 'Equilibrio', 'Condiciones iniciales', 'Tiempo', 'Dicen cómo influye una variable en otra.'],
      ['Una ecuación de orden 3 equivale a un sistema de', '3 ecuaciones de orden 1', '1 ecuación', '3 ecuaciones de orden 3', '9 ecuaciones', 'Una por cada derivada menor que 3.'],
      ['En un diagrama, una flecha que sale de la caja', 'Resta en su ecuación', 'Suma en su ecuación', 'No aparece', 'Es una constante', 'Reduce la cantidad guardada.'],
      ['El sistema x′ = Ax + f tiene un único equilibrio si', 'det A no es cero', 'A es cero', 'f es cero', 'A es diagonal', 'Entonces el sistema algebraico tiene solución única.'],
      ['Los programas numéricos piden los sistemas en forma de', 'Primer orden', 'Segundo orden', 'Integral', 'Fracción', 'Por eso se usa la reducción de orden.']])]] });
})();
