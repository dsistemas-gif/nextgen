(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '6.1', unidad: 'Unidad VI. Recursos humanos', tema: 'Funciones de recursos humanos', titulo: 'El primer contrato',
  intro: 'Contratar a alguien cambia tus números y tus obligaciones. Calcula cuánto cuesta de verdad un puesto.',
  logro: 'Relacionas cada tarea con su función y calculas prestaciones mínimas de ley.',
  niveles: [
  ['El recorrido de una persona', 'Funciones de RH', 'Clasifica nueve tareas.', '¿A qué función corresponde?', clasificar(['Atraer y seleccionar|Antes de entrar', 'Integrar y capacitar|Para trabajar bien', 'Pagar y cumplir|Obligaciones', 'Evaluar y cuidar|Para mejorar y conservar'], [
    ['Publicar una vacante', 0, 'Atrae candidaturas.'], ['Mostrar las salidas de emergencia el primer día', 1, 'Es parte de la inducción.'], ['Inscribir a la persona en el IMSS', 2, 'Se hace dentro de los cinco días hábiles.'], ['Revisar resultados y acordar mejoras', 3, 'Es evaluación del desempeño.'], ['Aplicar una prueba de trabajo', 0, 'Ayuda a elegir.'], ['Entregar el aguinaldo antes del 20 de diciembre', 2, 'Es una fecha legal.'], ['Enseñar a usar la selladora', 1, 'Es capacitación para el puesto.'], ['Preguntar por qué alguien se va', 3, 'La entrevista de salida muestra qué corregir.'], ['Guardar el contrato firmado', 2, 'Las condiciones deben constar por escrito.']])],
  ['Prestaciones en pesos', 'Cálculo justo', 'Calcula las prestaciones mínimas de tres personas con un año de trabajo.', 'Aguinaldo: 15 días. Vacaciones: 12 días. Prima: 25% de las vacaciones.', simular([['Marisol, mostrador', 400], ['Julio, almacén', 380], ['Dana, diseño', 600]].map(([t, d]) => {
    const A = 15 * d, P = 12 * d * .25, M = Math.round((A + P) / 12);
    return { t, nota: `Salario diario: ${d} pesos.`, e: `Aguinaldo: 15 × ${d} = ${A}. Prima: 12 × ${d} × 0.25 = ${P}. Apartado: (${A} + ${P}) ÷ 12 = ${M} al mes.`, sol: { a: String(A), p: String(P), m: String(M) },
      g: [['a', 'Aguinaldo', [30 * d, A, 12 * d].map(x => [String(x), x + ' pesos', ''])], ['p', 'Prima vacacional', [P, 12 * d, 15 * d * .5].map(x => [String(x), x + ' pesos', ''])], ['m', 'Apartado mensual para ambos', [Math.round(A / 12), M, Math.round((A + P) / 6)].map(x => [String(x), x + ' pesos', ''])]],
      ver: s => ({ html: barra('Sueldo de 30 días', 30 * d, 30 * d, 30 * d + ' pesos') + barra('Apartado mensual', +s.m, 30 * d, s.m + ' pesos'), filas: [['Aguinaldo', s.a, +s.a === A, 'Son 15 días de salario.'], ['Prima vacacional', s.p, +s.p === P, 'Es 25% del pago de 12 días de vacaciones.'], ['Apartado', s.m, +s.m === M, 'Suma aguinaldo y prima, y divide entre 12.']] }) }; }))],
  ['Reto final', 'Contratación legal', 'Seis preguntas del subtema.', 'Cifras y reglas vigentes en enero de 2027.', cuestionario([
    ['¿Cuántos días de vacaciones corresponden tras el primer año?', '12', '6', '15', '30', 'Aumentan con los años de servicio.'],
    ['La jornada máxima ordinaria en 2027 es de:', '46 horas semanales', '48 horas', '40 horas', '50 horas', 'Bajará dos horas cada año hasta llegar a 40 en 2030.'],
    ['Con salario diario de 500, el aguinaldo mínimo anual es:', '7 500 pesos', '6 000 pesos', '15 000 pesos', '5 000 pesos', '15 × 500 = 7 500.'],
    ['Una persona cumple horario y recibe órdenes, pero firmó por honorarios. Existe:', 'Relación laboral', 'Solo una amistad', 'Una sociedad', 'Nada', 'Los hechos cuentan más que el nombre del papel.'],
    ['Al bajar la jornada, el salario:', 'No se reduce', 'Baja igual', 'Se duplica', 'Se paga en especie', 'La reforma protege el ingreso.'],
    ['¿Cuándo se aparta el dinero del aguinaldo?', 'Cada mes', 'En diciembre', 'Nunca', 'Cuando sobra', 'Así diciembre no sorprende.']])]] });
})();
