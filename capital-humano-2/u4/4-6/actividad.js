(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '4.6', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Evaluar programas', titulo: '¿Sirvió el curso?',
  intro: 'Todos salieron contentos. ¿Y el trabajo mejoró? Busca evidencia y calcula si valió la pena.',
  logro: 'Usas los cuatro niveles de evaluación y calculas el retorno de un programa.',
  niveles: [
    ['Cuatro escalones', 'Buena evidencia', 'Relaciona ocho evidencias.', '¿Qué nivel mide cada una?', clasificar(['Reacción', 'Aprendizaje', 'Conducta', 'Resultados'], [
      ['Encuesta al salir: 9.4', 0, 'Mide la opinión.'], ['El examen sube de 5 a 9', 1, 'Compara antes y después.'], ['Dos meses después usan la lista de revisión', 2, 'Lo aplican en el trabajo.'], ['Los errores bajan 40% en seis meses', 3, 'Mejoró el negocio.'],
      ['Comentario: el instructor fue claro', 0, 'Es una opinión.'], ['La jefa observa que ya documentan', 2, 'Es una conducta en el puesto.'], ['Resuelven un caso correctamente al final', 1, 'Demuestran lo aprendido.'], ['Se ahorran 80 000 pesos al año', 3, 'Es un resultado económico.']])],
    ['¿Lo repetimos?', 'Retorno comprobado', 'Calcula tres retornos.', 'ROI = (beneficio − costo) ÷ costo × 100.', (() => {
      const caso = (t, ins, per, hrs, ph, ben, ops, sol, rep, e) => ({ t, nota: `Instructor y materiales: ${ins.toLocaleString('es-MX').replace(/,/g, ' ')}. Asistentes: ${per}, con ${hrs} horas a ${ph} pesos. Beneficio anual: ${ben.toLocaleString('es-MX').replace(/,/g, ' ')}.`, e, sol: { r: String(sol), d: rep }, g: [['r', 'Retorno', ops.map(x => [String(x), x + '%', ''])], ['d', 'Decisión', [['s', 'Repetirlo', 'Generó más de lo que costó'], ['n', 'Rediseñarlo antes de repetir', 'No recuperó su costo']]]],
        ver: s => { const c = ins + per * hrs * ph; return { filas: [['Horas de asistentes', (per * hrs * ph).toLocaleString('es-MX').replace(/,/g, ' ')], ['Costo total', c.toLocaleString('es-MX').replace(/,/g, ' ')], ['Tu retorno', s.r + '%', +s.r === sol, 'Incluye las horas de los asistentes en el costo.'], ['Tu decisión', s.d === 's' ? 'Repetir' : 'Rediseñar', s.d === rep, 'Compara el beneficio con el costo total.']] }; } });
      return simular([
        caso('Pruebas de software', 30000, 10, 16, 125, 80000, [167, 60, 40], 60, 's', 'El costo es 50 000. Quien olvida las horas obtiene 167% y se engaña.'),
        caso('Creatividad en la montaña', 60000, 20, 20, 100, 80000, [33, -20, 20], -20, 'n', 'El costo es 100 000 y el beneficio 80 000. Gustó mucho, pero no recuperó su costo.'),
        caso('Atención a clientes', 25000, 15, 10, 100, 100000, [150, 300, 60], 150, 's', 'El costo es 40 000 y la ganancia neta 60 000. El retorno es 150%.')]);
    })()],
    ['Reto final', 'Evaluador', 'Cinco preguntas del subtema.', 'Distingue lo que gusta de lo que funciona.', cuestionario([
      ['Beneficio 90 000 y costo 60 000. ¿ROI?', '50%', '150%', '30%', '67%', '30 000 ÷ 60 000 × 100 = 50.'],
      ['¿Cuándo se diseña la evaluación?', 'Antes del curso', 'Un año después', 'Nunca', 'Al pagar', 'Hace falta un dato inicial para comparar.'],
      ['Aprendieron, pero no lo aplican. ¿Qué revisas primero?', 'El entorno y el apoyo del jefe', 'La encuesta', 'El refrigerio', 'El diploma', 'Puede haber obstáculos en el puesto.'],
      ['¿Qué nivel mide una encuesta de satisfacción?', 'Reacción', 'Conducta', 'Resultados', 'Aprendizaje', 'Que guste no prueba que se aprendió.'],
      ['¿Qué costo se olvida con frecuencia?', 'Las horas de los asistentes', 'El instructor', 'El salón', 'Los materiales', 'También se paga ese tiempo.']])]] });
})();
