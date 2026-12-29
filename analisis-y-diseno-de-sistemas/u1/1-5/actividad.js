(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Fundamentos del análisis', tema: 'Análisis de viabilidad', titulo: '¿Conviene el proyecto?',
  intro: 'Tú decides si se invierte. Mueve los números, mira cuándo se recupera el dinero y firma tu recomendación.',
  logro: 'Calculas la recuperación y el retorno, y sustentas una decisión.',
  niveles: [
    ['Cinco preguntas', 'Evaluador', 'Clasifica diez situaciones.', 'Decide qué viabilidad está en duda.', clasificar(['Técnica|¿Podemos construirlo?', 'Operativa|¿Lo usarán?', 'Económica|¿Conviene en dinero?', 'Legal o de tiempo|¿Se permite y llega a tiempo?'], [
      ['Los cajeros prefieren su libreta y no quieren capacitarse', 1, 'El sistema puede existir y nadie usarlo.'], ['Nadie del equipo sabe conectar el sistema de pagos', 0, 'Falta conocimiento o contratarlo.'], ['Los beneficios no cubren la renta del servidor', 2, 'Cada mes se pierde dinero.'], ['Se usarían fotos de clientes sin su permiso', 3, 'Hay un problema legal.'], ['Debe estar listo para el Buen Fin y faltan dos semanas', 3, 'El plazo está en duda.'],
      ['La sucursal no tiene internet estable', 0, 'Falta una condición técnica.'], ['Recuperar la inversión tomaría nueve años', 2, 'Es demasiado tiempo para un sistema que cambia rápido.'], ['El sistema agrega cuatro pasos a cada venta', 1, 'En la fila de la caja, nadie lo usará.'], ['El proveedor no permite exportar tus datos', 0, 'Limita lo que podrás hacer después.'], ['El costo de envío de correos se duplicó', 2, 'Cambia las cuentas del proyecto.']])],
    ['Mesa de inversión', 'Decisión sustentada', 'Ajusta tres proyectos.', 'Elige el alcance y el escenario con el que vas a decidir. El beneficio neto ya descuenta la operación.', (() => {
      const $ = n => (n < 0 ? '−' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('es-MX');
      const caso = (t, nota, alc, esc_, meta, sol, e) => ({ t, nota, e, sol, g: [['a', 'Alcance', alc.map(([k, n, i, b]) => [k, n, `Inversión ${$(i)}. Beneficio neto ${$(b)} al año`])], ['s', 'Escenario para decidir', esc_.map(([k, n, f]) => [k, n, `Se logra ${f * 100}% del beneficio`])], ['d', 'Recomendación', [['si', 'Seguir'], ['no', 'Detenerse']]]], ver: s => {
        const [, , i, b] = alc.find(x => x[0] === s.a), f = esc_.find(x => x[0] === s.s)[2], n = b * f, r = n > 0 ? i / n : 99, roi = (n * 3 - i) / i * 100, bien = r <= meta;
        const ac = [-i, -i + n, -i + 2 * n, -i + 3 * n], mx = Math.max(...ac.map(Math.abs));
        return { html: ac.map((v, k) => barra(k ? 'Año ' + k : 'Inversión', Math.abs(v), mx, $(v), v < 0)).join(''), filas: [['Beneficio neto anual', $(n)], ['Recuperación', r > 50 ? 'Nunca' : r.toFixed(1) + ' años'], ['ROI a tres años', Math.round(roi) + '%'], ['Escenario prudente', s.s === 'p' ? 'Sí' : 'No', s.s === 'p', 'Decide con el escenario pesimista. El optimista no protege a nadie.'], [`Recuperación en ${meta} años o menos`, bien ? 'Cumple' : 'No cumple', (s.d === 'si') === bien && (bien || !alc.some(x => x[2] / (x[3] * f) <= meta)), bien ? 'Los números cumplen la meta. ¿Por qué detenerlo?' : s.d === 'si' ? 'Con esos números no se recupera a tiempo.' : 'Antes de detenerlo, prueba el otro alcance.']] }; } });
      const E = [['o', 'Optimista', 1], ['p', 'Pesimista', .6]];
      return simular([
        caso('Tablero de Café Lumbre', 'La gerencia exige recuperar la inversión en 2.5 años o menos.', [['t', 'Completo', 90000, 60000]], E, 2.5, { a: 't', s: 'p', d: 'si' }, 'Aun con 60% del beneficio, 36 000 al año, se recupera en 2.5 años.'),
        caso('Aplicación de una taquería', 'Meta: dos años. Puedes reducir el alcance.', [['t', 'Aplicación con mapa y puntos', 240000, 110000], ['m', 'Página de pedidos', 30000, 40000]], E, 2, { a: 'm', s: 'p', d: 'si' }, 'La versión pequeña se paga en 1.3 años en el peor escenario.'),
        caso('Pantallas en una papelería', 'Meta: dos años. Hay dos alcances posibles.', [['t', 'Cinco pantallas', 100000, 30000], ['m', 'Una pantalla', 40000, 9000]], E, 2, { a: 'm', s: 'p', d: 'no' }, 'Ningún alcance se recupera a tiempo. Detenerse también es un buen resultado.')]); })()],
    ['Reto final', 'Buena inversión', 'Seis preguntas del subtema.', 'Ten a la mano una calculadora.', cuestionario([
      ['Inversión 80 000 y beneficio neto 40 000 al año. ¿Recuperación?', '2 años', '4 años', '6 meses', '3 años', '80 000 ÷ 40 000 = 2.'],
      ['Con esos datos, ¿cuál es el ROI a tres años?', '50%', '150%', '40%', '300%', '(120 000 − 80 000) ÷ 80 000 = 50%.'],
      ['Ya gastaste 400 000 en una aplicación que nadie usa. Ese dinero es…', 'Un costo hundido', 'Una razón para continuar', 'Un beneficio intangible', 'Un ingreso', 'Ninguna decisión lo devuelve.'],
      ['¿Qué indica un VPN mayor que cero?', 'El proyecto rinde más que la tasa exigida', 'El proyecto no cuesta', 'Hay que detenerse', 'Se recupera en un año', 'Considera que el dinero vale menos con el tiempo.'],
      ['¿Qué costo suele olvidarse?', 'Las horas del personal', 'El precio del servidor', 'El dominio', 'La licencia', 'No llega factura, pero se paga.'],
      ['El proyecto es rentable, pero viola la ley. ¿Es viable?', 'No, una respuesta negativa puede detenerlo', 'Sí, porque gana dinero', 'Sí, si es rápido', 'Depende del color', 'Las cinco viabilidades importan.']])]] });
})();
