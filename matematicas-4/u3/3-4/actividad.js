(() => {
const { actividad, clasificar, cuestionario, ordenar, azar, seguido, capturar } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Ecuaciones Diferenciales Lineales de Segundo Orden', tema: 'Variación de parámetros', titulo: 'Cuando el truco falla',
  intro: 'Hay entradas que nadie puede adivinar. Para ellas existe un método que siempre avanza.',
  logro: 'Eliges el método adecuado y aplicas las fórmulas con el wronskiano.',
  niveles: [
    ['¿Qué método usas?', 'Consejero', 'Clasifica ocho ecuaciones y ordena el método.', 'Elige el camino más corto que sí funcione.', seguido(clasificar(['Coeficientes indeterminados', 'Variación de parámetros'], [
      ['y″ + y = sec(x)', 1, 'Las derivadas de la secante no repiten su forma.'], ['y″ + y = x^2', 0, 'Es un polinomio.'], ['y″ - y = ln(x)', 1, 'El logaritmo no está en la lista.'], ['y″ - 2y′ + y = e^{3x}', 0, 'Es una exponencial sin resonancia.'], ['y″ + 4y = cos(2x)', 0, 'Hay resonancia, pero basta multiplicar por x.'], ['y″ + 3y′ + 2y = f(t), con f dada por una tabla de datos', 1, 'Con integración numérica.'], ['x^2y″ - 2y = x, si ya conoces y_1 y y_2', 1, 'Los coeficientes no son constantes.'], ['y″ + y = tan(x)', 1, 'La tangente no está en la lista.']]), ordenar([
      ['Resuelve con variación de parámetros', 'Tienes la ecuación', 'Solución general lista', 'Necesitas y_1 y y_2 antes del wronskiano.', [['Dejar 1 como coeficiente de y″', 'Así se identifica f.'], ['Encontrar y_1 y y_2', 'Con la homogénea.'], ['Calcular W', 'W = y_1y_2′ - y_2y_1′.'], ['Calcular u_1′ y u_2′', '-y_2f/W y y_1f/W.'], ['Integrar para obtener u_1 y u_2', 'Sin constantes.'], ['Formar y_p y sumarle y_h', 'y_p = u_1y_1 + u_2y_2.']]]]))],
    ['Con el wronskiano', 'Artesano', 'Calcula seis resultados.', 'W = y_1y_2′ - y_2y_1′.', capturar([
      { t: 'Wronskiano de cos(x) y sen(x)', c: [['W =', 1]], pista: 'cos^2 + sen^2.', e: 'Vale 1 para todo x.' },
      () => { const a = azar(-4, -2), b = azar(2, 5); return { t: `Wronskiano de e^{${a}x} y e^{${b}x} en x = 0`, nota: 'Toma y_1 como la primera función.', c: [['W =', b - a]], pista: 'En x = 0 las exponenciales valen 1.', e: `${b} - (${a}).` }; },
      { t: '2y″ + 8y = 6sec(2x). En la forma estándar, f(x) = A sec(2x)', c: [['A =', 3]], pista: 'Divide todo entre 2.', e: 'y″ + 4y = 3sec(2x).' },
      { t: 'y″ + y = sec(x). Calcula u_2 = Ax', c: [['A =', 1]], pista: 'u_2′ = cos(x)sec(x)/1.', e: 'u_2′ = 1.' },
      { t: 'y″ - 2y′ + y = e^x/x. ¿Cuánto valen u_1′ y x · u_2′?', c: [['u_1′ =', -1], ['x · u_2′ =', 1]], pista: 'y_1 = e^x, y_2 = xe^x y W = e^{2x}.', e: 'u_1′ = -1 y u_2′ = 1/x.' },
      { t: 'La respuesta al impulso es h(t) = e^{-t} - e^{-2t}. Calcula h(1) con dos decimales', nota: 'e^{-1} = 0.3679 y e^{-2} = 0.1353.', c: [['h(1) =', .23]], pista: 'Resta los dos valores.', e: '0.2326. Es el efecto que queda una semana después.' }])],
    ['Reto final', 'Sin adivinar', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La idea del método es cambiar las constantes por', 'Funciones', 'Ceros', 'Números complejos', 'Derivadas parciales', 'y_p = u_1y_1 + u_2y_2.'],
      ['Si el wronskiano es cero en todo el intervalo, las dos soluciones homogéneas', 'Son dependientes', 'Son independientes', 'Oscilan', 'Son exactas', 'Una es múltiplo de la otra.'],
      ['La ventaja de este método es que', 'Acepta cualquier entrada continua', 'No requiere integrar', 'Evita la homogénea', 'Siempre es más corto', 'A cambio, hay que integrar.'],
      ['Antes de usar las fórmulas, el coeficiente de y″ debe ser', '1', '0', '2', 'Igual a f', 'De lo contrario f queda mal.'],
      ['La respuesta al impulso muestra', 'Cuánto queda de una acción pasada', 'El gasto futuro', 'La condición inicial', 'El orden', 'Sirve para sumar efectos acumulados.'],
      ['Medir una campaña solo mientras está encendida', 'Subestima su efecto', 'Es lo más exacto', 'Lo duplica', 'No cambia nada', 'Parte del efecto llega después.']])]] });
})();
