(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Métodos de capacitación', titulo: 'El método correcto',
  intro: 'Nadie aprende a apagar un incendio con una lectura. Relaciona lo que hay que aprender con la forma de aprenderlo.',
  logro: 'Eliges métodos según la habilidad, el grupo y el presupuesto.',
  niveles: [
    ['Necesidad y método', 'Buena pareja', 'Relaciona ocho necesidades.', '¿Qué debe saber hacer la persona al final?', clasificar(['En el puesto|Con alguien experto', 'Taller|En grupo y con práctica', 'E-learning|En línea', 'Simulación|Sin riesgo real'], [
      ['Usar la caja de una tienda', 0, 'Se aprende con práctica y acompañamiento.'], ['Conocer el reglamento, 300 personas en 12 ciudades', 2, 'Es información para muchos.'], ['Actuar en un incendio', 3, 'Equivocarse de verdad sería peligroso.'], ['Dar retroalimentación en equipo', 1, 'Requiere practicar con otros.'],
      ['Preparar pedidos en el almacén', 0, 'La tarea es concreta.'], ['Volar un avión con mal clima', 3, 'El simulador permite fallar sin daño.'], ['Repasar conceptos en cinco minutos al día', 2, 'Es microaprendizaje.'], ['Crear juntos una campaña', 1, 'El taller produce algo.']])],
    ['Diseña tres cursos', 'Diseñador de cursos', 'Elige método sin rebasar el presupuesto.', 'Costo total = fijo + costo por persona × participantes.', (() => {
      const M = { p: ['Práctica en el puesto', 0, 800], t: ['Taller presencial', 30000, 0], e: ['Curso en línea', 80000, 50], s: ['Simulación', 40000, 500] };
      const caso = (t, nota, n, pres, sirven, sol, e) => ({ t, nota: `${nota} Participantes: ${n}. Presupuesto: ${pres.toLocaleString('es-MX').replace(/,/g, ' ')} pesos.`, e, sol: { m: sol }, g: [['m', 'Método', Object.entries(M).map(([k, [x, f, v]]) => [k, x, `${f.toLocaleString('es-MX').replace(/,/g, ' ')} fijos y ${v} por persona`])]],
        ver: s => { const [x, f, v] = M[s.m], c = f + v * n; return { filas: [['Costo total', c.toLocaleString('es-MX').replace(/,/g, ' '), c <= pres, 'Rebasa el presupuesto.'], ['Costo por persona', (c / n).toLocaleString('es-MX', { maximumFractionDigits: 0 }).replace(/,/g, ' ')], ['¿Enseña lo necesario?', sirven.includes(s.m) ? 'Sí' : 'No', sirven.includes(s.m), `${x} no permite practicar lo que se necesita o no llega a todos.`]] }; } });
      return simular([
        caso('Protección de datos personales', 'Todo el personal, en ocho ciudades, debe conocer las reglas.', 200, 95000, ['e'], 'e', 'El curso cuesta 90 000 pesos, es decir, 450 por persona, y llega a las ocho ciudades.'),
        caso('Presentar proyectos ante clientes', 'El equipo debe hablar, recibir comentarios y mejorar.', 20, 35000, ['t'], 't', 'Hablar en público se aprende hablando. El taller cuesta 1 500 pesos por persona.'),
        caso('Rescate en alturas', 'Una brigada practicará maniobras peligrosas.', 12, 50000, ['s'], 's', 'La simulación cuesta 46 000 pesos y permite equivocarse sin que nadie caiga.')]);
    })()],
    ['Reto final', 'Método con razón', 'Cinco preguntas del subtema.', 'Piensa en la práctica.', cuestionario([
      ['¿Qué es asincrónico?', 'Cada quien avanza a su ritmo', 'Todos se conectan a la misma hora', 'Es siempre presencial', 'No usa internet', 'Lo sincrónico coincide en horario.'],
      ['Curso de 80 000 más 50 por alumno, con 200 alumnos. ¿Costo por persona?', '450', '400', '80 050', '50', '(80 000 + 10 000) ÷ 200 = 450.'],
      ['Riesgo de aprender en el puesto', 'Heredar malos hábitos del instructor', 'No practicar', 'Usar tareas reales', 'Que cueste demasiado', 'Por eso se prepara también a quien enseña.'],
      ['¿Qué combina el aprendizaje mixto?', 'Teoría en línea y práctica presencial', 'Dos idiomas', 'Dos instructores', 'Curso y castigo', 'Aprovecha lo mejor de cada formato.'],
      ['¿Qué orden sigue la formación en el puesto?', 'Preparar, demostrar, practicar y dar seguimiento', 'Practicar, castigar y repetir', 'Leer, firmar y archivar', 'Evaluar, pagar y salir', 'La persona practica después de ver.']])]] });
})();
