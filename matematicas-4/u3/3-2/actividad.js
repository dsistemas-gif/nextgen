(() => {
const { actividad, clasificar, cuestionario, ordenar, encontrar, lineas, azar, seguido, capturar } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Ecuaciones Diferenciales Lineales de Segundo Orden', tema: 'Ecuaciones no homogéneas', titulo: 'Dos piezas, una solución',
  intro: 'Una pieza es la inercia del sistema. La otra es tu efecto. Aprende a distinguirlas.',
  logro: 'Construyes la solución completa y separas la línea base del efecto de una entrada.',
  niveles: [
    ['Arma la solución', 'Ensamblador', 'Clasifica siete rasgos y ordena el método.', 'Piensa qué pieza depende de la entrada.', seguido(clasificar(['Parte homogénea', 'Parte particular'], [
      ['Lleva dos constantes arbitrarias', 0, 'c_1 y c_2 están en y_h.'], ['Depende del lado derecho g(x)', 1, 'Responde a la entrada.'], ['Se calcula con la ecuación igualada a cero', 0, 'Es la conducta sin entrada.'], ['Es 2 en y″ + 3y′ + 2y = 4', 1, 'Porque 2 · 2 = 4.'], ['Es c_1e^{-t} + c_2e^{-2t} en y″ + 3y′ + 2y = 4', 0, 'Sale de las raíces -1 y -2.'], ['Es el efecto de la publicidad', 1, 'La publicidad es la entrada.'], ['Es la inercia del mercado', 0, 'Lo que ocurriría sin campaña.']]), ordenar([
      ['Resuelve y″ + 3y′ + 2y = 4 con y(0) = 0 y y′(0) = 0', 'Tienes la ecuación completa', 'y = 2(1 - e^{-t})^2', 'Las condiciones se aplican sobre la suma.', [['Resolver r^2 + 3r + 2 = 0', 'Raíces -1 y -2.'], ['Escribir y_h con c_1 y c_2', 'Es la parte homogénea.'], ['Encontrar y_p = 2', 'Una constante basta.'], ['Sumar y_h + y_p', 'Ahora sí es la solución general.'], ['Aplicar las condiciones iniciales', 'c_1 = -4 y c_2 = 2.']]]]))],
    ['Calcula y revisa', 'Auditor', 'Calcula cinco resultados y encuentra tres errores.', 'Al final revisarás el reporte de una campaña.', seguido(capturar([
      () => { const c = azar(2, 9), k = azar(2, 9); return { t: `Encuentra la particular constante de y″ + 5y′ + ${c}y = ${c * k}`, c: [['y_p =', k]], pista: 'Las derivadas de una constante son cero.', e: `${c}y = ${c * k}.` }; },
      { t: 'y″ + 4y = 12x + 8. La particular es Ax + B', c: [['A =', 3], ['B =', 2]], pista: 'La segunda derivada es cero.', e: '4A = 12 y 4B = 8.' },
      { t: 'y = c_1e^{-t} + c_2e^{-2t} + 2, con y(0) = 0 y y′(0) = 0', c: [['c_1 =', -4], ['c_2 =', 2]], pista: 'c_1 + c_2 = -2 y -c_1 - 2c_2 = 0.', e: 'c_1 = -2c_2.' },
      { t: 'La respuesta a g_1 es 5 y la respuesta a g_2 es 8. En un sistema lineal, ¿cuál es la respuesta a 2g_1 + g_2?', c: [['Respuesta', 18]], pista: 'Las respuestas se suman y se multiplican igual que las entradas.', e: '10 + 8.' },
      { t: 'Base: 1000 ventas. Con video: 1300. Con búsqueda: 1200. ¿Cuál es el pronóstico lineal con ambos?', c: [['Ventas', 1500]], pista: 'La base se cuenta una vez.', e: '1000 + 300 + 200.' }]), encontrar([{ t: 'Reporte de campaña: toca los tres errores', html: lineas(['Venta normal sin anuncios: 500', 'Con anuncios en video: 620', 'Con anuncios en buscador: 580', 'a:Efecto del video: 620', 'Efecto del buscador: 80', 'b:Pronóstico con ambos: 620 + 580 = 1200', 'Supuesto: el sistema es lineal', 'c:La saturación no afecta este supuesto']), fallas: { a: { n: 'El efecto no es el total', e: 'El efecto es la diferencia: 620 - 500 = 120.' }, b: { n: 'Base contada dos veces', e: 'El pronóstico es 500 + 120 + 80 = 700.' }, c: { n: 'Supuesto mal entendido', e: 'Con saturación el sistema deja de ser lineal y los efectos no se suman completos.' } }, bien: 'Esa línea es correcta.' }]))],
    ['Reto final', 'Pieza maestra', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La solución general es', 'y_h + y_p', 'y_h · y_p', 'Solo y_h', 'Solo y_p', 'Dos piezas que se suman.'],
      ['¿Cuántas soluciones particulares hacen falta?', 'Una cualquiera', 'Dos', 'Todas', 'Ninguna', 'Las demás se obtienen con y_h.'],
      ['La diferencia de dos soluciones de la ecuación completa es', 'Solución de la homogénea', 'Siempre cero', 'La entrada', 'Una particular', 'El lado derecho se cancela.'],
      ['Si las raíces tienen parte real negativa, a largo plazo queda', 'y_p', 'y_h', 'Cero siempre', 'Las constantes', 'La homogénea se apaga.'],
      ['La superposición de entradas falla cuando', 'El sistema no es lineal', 'Hay dos entradas', 'La entrada es constante', 'Las raíces son reales', 'Por ejemplo, si hay saturación.'],
      ['Aplicar las condiciones iniciales solo a y_h', 'Da constantes equivocadas', 'Ahorra tiempo', 'Es obligatorio', 'No cambia nada', 'La función completa es la que debe cumplirlas.']])]] });
})();
