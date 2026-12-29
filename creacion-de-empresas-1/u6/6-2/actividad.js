(() => {
const { actividad, cuestionario, simular, encontrar, ficha, lineas, barra } = DIN;
actividad({ id: '6.2', unidad: 'Unidad VI. Recursos humanos', tema: 'Selección de personal', titulo: 'La mejor persona',
  intro: 'Un proceso justo encuentra a mejores personas. Limpia una entrevista y compara candidaturas con una matriz.',
  logro: 'Reconoces preguntas indebidas y eliges con los mismos criterios para todos.',
  niveles: [
  ['Entrevista limpia', 'Trato justo', 'Encuentra seis problemas en dos guías.', 'Toca las preguntas o reglas que deben salir o cambiar.', encontrar([
    { t: 'Guía de entrevista para recepción', bien: 'Es una pregunta útil y relacionada con el puesto.', html: lineas(['1. Cuéntame cómo atendiste a un cliente molesto', 'a:2. ¿Piensas embarazarte pronto?', '3. ¿Puedes cubrir el horario de 8 a 16?', 'b:4. ¿Eres una persona responsable?', '5. ¿Cómo ordenas tres pendientes urgentes?', 'c:6. ¿A qué iglesia vas?']),
      fallas: { a: { n: 'Discriminatoria', e: 'La ley prohíbe rechazar por embarazo.' }, b: { n: 'Todos dirán que sí', e: 'Pide un hecho: cuéntame de una entrega difícil.' }, c: { n: 'Ajena al puesto', e: 'La religión no influye en el trabajo.' } } },
    { t: 'Reglas del proceso', bien: 'Es una buena práctica.', html: ficha([['Paso', 'Regla'], ['Convocatoria', 'a:Solo personas de 20 a 28 años'], ['Preguntas', 'Las mismas y en el mismo orden'], ['Prueba', 'Armar diez pedidos con una lista'], ['Calificación', 'b:Cada entrevistador usa su propia escala'], ['Decisión', 'c:Si es amigo del dueño, pasa directo'], ['Aviso', 'Responder también a quien no fue elegido']]),
      fallas: { a: { n: 'Límite de edad', e: 'Es discriminación si el puesto no lo justifica.' }, b: { n: 'Escalas distintas', e: 'No se pueden comparar los resultados.' }, c: { n: 'Atajo por amistad', e: 'La persona conocida también sigue el proceso.' } } }])],
  ['Matriz de candidaturas', 'Buena elección', 'Elige en tres procesos.', 'Prueba 50%, entrevista 30% y experiencia 20%. Calcula el total de cada persona.', simular([
    ['Auxiliar de empaque', { a: ['Bruno', [6, 9, 8]], b: ['Ceci', [9, 8, 5]], c: ['Darío', [7, 7, 9]] }, 'b', 'Su prueba de trabajo es la más fuerte.'], ['Atención a clientes', { a: ['Elsa', [8, 9, 7]], b: ['Fer', [9, 6, 6]], c: ['Gael', [7, 8, 10]] }, 'a', 'Tiene un perfil alto en los tres criterios.'], ['Repartidor', { a: ['Hugo', [5, 10, 10]], b: ['Inés', [9, 7, 8]], c: ['Joel', [8, 8, 6]] }, 'b', 'La simpatía y los años de Hugo no compensan una prueba de 5.']].map(([t, op, ok, por]) => {
      const T = k => Math.round((op[k][1][0] * .5 + op[k][1][1] * .3 + op[k][1][2] * .2) * 10) / 10, x = op[ok][1];
      return { t, nota: 'Escala de 1 a 10. Todas las personas respondieron lo mismo.', e: `${op[ok][0]}: ${x[0]} × 0.5 + ${x[1]} × 0.3 + ${x[2]} × 0.2 = ${T(ok)}. ${por}`, sol: { p: ok, v: String(T(ok)) }, g: [['p', 'Persona elegida', Object.keys(op).map(k => [k, op[k][0], `Prueba ${op[k][1][0]}, entrevista ${op[k][1][1]}, experiencia ${op[k][1][2]}`])], ['v', 'Total ponderado', [...new Set([T('a'), T('b'), T('c'), 9.4])].sort().map(v => [String(v), String(v), ''])]],
        ver: s => { const y = op[s.p][1]; return { html: barra('Prueba × 0.5', y[0] * .5, 5, String(y[0])) + barra('Entrevista × 0.3', y[1] * .3, 5, String(y[1])) + barra('Experiencia × 0.2', y[2] * .2, 5, String(y[2])), filas: [['Total', s.v, +s.v === T(s.p), 'Multiplica cada calificación por su peso y suma.'], ['Elección', op[s.p][0], s.p === ok, 'Hay otra persona con un total mayor.']] }; } }; }))],
  ['Reto final', 'Selección maestra', 'Seis preguntas del subtema.', 'Justicia y evidencia.', cuestionario([
    ['¿Qué predice mejor el desempeño?', 'Una muestra del trabajo real', 'Una charla agradable', 'La foto', 'La escuela en común', 'Se observa a la persona haciendo la tarea.'],
    ['En el perfil se distingue lo indispensable de lo:', 'Deseable', 'Ilegal', 'Personal', 'Antiguo', 'Una lista exagerada aleja buenas candidaturas.'],
    ['¿Cuál pide un hecho?', 'Cuéntame de una vez que entregaste tarde', '¿Eres puntual?', '¿Te gusta trabajar?', '¿Te consideras bueno?', 'Invita a describir una conducta real.'],
    ['¿Qué ocurre a lo largo del embudo?', 'Hay menos personas y más información', 'Hay más personas', 'Baja la información', 'Sube el sueldo', 'Las etapas costosas van al final.'],
    ['El periodo de prueba general es de hasta:', '30 días', '180 días para todos', '1 año', '7 días', 'Llega a 180 días en dirección y puestos técnicos especializados.'],
    ['Si dos personas empatan conviene:', 'Aplicar una segunda prueba igual para ambas', 'Elegir a la conocida', 'Lanzar una moneda', 'Pagar menos', 'Más evidencia resuelve mejor el empate.']])]] });
})();
