(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '3.5', unidad: 'Unidad III. Dotación de personal', tema: 'Evaluar la contratación', titulo: 'Tablero de contratación',
  intro: 'Contratar rápido no siempre es contratar bien. Lee el tablero y decide dónde poner el dinero.',
  logro: 'Interpretas indicadores de velocidad, costo y calidad de la contratación.',
  niveles: [
    ['¿Qué dice el dato?', 'Lector de tableros', 'Interpreta ocho resultados.', '¿Habla de velocidad, costo o calidad?', clasificar(['Velocidad', 'Costo', 'Calidad'], [
      ['32 días de la solicitud a la aceptación', 0, 'Es el tiempo de cobertura.'], ['8 000 pesos por contratado', 1, 'Es el gasto entre las contrataciones.'], ['80% sigue después de un año', 2, 'Es la retención.'], ['La jefa califica con 9 a la nueva analista', 2, 'Mide desempeño y satisfacción.'],
      ['La agencia cobró 30 000 pesos', 1, 'Es un gasto externo.'], ['La vacante lleva 70 días abierta', 0, 'Avisa de un proceso lento.'], ['Tres personas renunciaron en su primer mes', 2, 'Puede fallar la selección o la bienvenida.'], ['Horas de entrevistadores pagadas', 1, 'Es un gasto interno que suele olvidarse.']])],
    ['La mejor fuente', 'Costo con sentido', 'Compara fuentes en tres casos.', 'Divide el gasto entre las personas que permanecen un año.', (() => {
      const m = x => Math.round(x).toLocaleString('es-MX').replace(/,/g, ' ');
      const caso = (t, A, B, sol, e) => ({ t, nota: [A, B].map(f => `${f[0]}: ${m(f[1])} pesos, ${f[2]} contratados, ${f[3]} siguen al año.`).join(' '), e, sol: { f: sol, r: 'p' },
        g: [['r', '¿Qué dato usas para decidir?', [['c', 'Costo por contratado', 'Gasto ÷ contratados'], ['p', 'Costo por persona que permanece', 'Gasto ÷ quienes siguen']]], ['f', 'Fuente para el próximo año', [['a', A[0], ''], ['b', B[0], '']]]],
        ver: s => ({ filas: [...[A, B].map(f => [f[0], m(f[1] / f[s.r === 'c' ? 2 : 3]) + ' pesos']), ['Dato elegido', s.r === 'p' ? 'Incluye calidad' : 'Ignora quién se fue', s.r === 'p', 'Ese dato no toma en cuenta a quienes se fueron.'], ['Fuente', s.f === 'a' ? A[0] : B[0], s.f === sol, 'La otra fuente cuesta menos por persona que permanece.']] }) });
      return simular([
        caso('Área de soporte', ['Bolsa en línea', 60000, 10, 5], ['Recomendados', 40000, 5, 4], 'b', 'Quedan en 12 000 y 10 000 pesos. La fuente que parecía cara resulta mejor.'),
        caso('Personal de tienda', ['Feria de empleo', 24000, 12, 8], ['Anuncio en radio', 20000, 20, 4], 'a', 'La feria cuesta 3 000 por persona que permanece y el anuncio 5 000.'),
        caso('Ingeniería', ['Agencia', 90000, 3, 3], ['Bolsa en línea', 70000, 7, 2], 'a', 'Son 30 000 contra 35 000. Una retención completa puede justificar una fuente cara.')]);
    })()],
    ['Reto final', 'Decisión medida', 'Cinco preguntas del subtema.', 'Lee los indicadores juntos.', cuestionario([
      ['Se contrata en 10 días y la mitad se va en tres meses. ¿Qué indica?', 'Prisa en la selección', 'Un gran proceso', 'Costo alto', 'Falta de solicitudes', 'La velocidad sin calidad sale cara.'],
      ['Contratados 20, siguen 16. ¿Retención?', '80%', '16%', '20%', '125%', '16 ÷ 20 × 100 = 80.'],
      ['¿Qué es un falso negativo?', 'Rechazar a quien habría sido excelente', 'Contratar a quien no funciona', 'Un currículo falso', 'Una oferta rechazada', 'Casi nunca se descubre.'],
      ['¿Qué suele reducir las salidas del primer mes?', 'Una buena inducción', 'Un contrato más largo', 'Más entrevistas', 'Un anuncio llamativo', 'La bienvenida también influye.'],
      ['¿Cómo se calcula el costo por contratación?', 'Gasto interno más externo entre contrataciones', 'Solo lo que cobra la agencia', 'Sueldo por doce', 'Días por solicitudes', 'Las horas del personal también cuestan.']])]] });
})();
