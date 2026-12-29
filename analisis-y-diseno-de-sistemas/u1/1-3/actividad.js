(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Fundamentos del análisis', tema: 'Metodologías de análisis', titulo: 'Elige la metodología',
  intro: 'No existe la mejor metodología, sino la que conviene a cada proyecto. Aprende a defender tu elección.',
  logro: 'Eliges una metodología según el proyecto y no según la moda.',
  niveles: [
    ['¿De quién hablan?', 'Oído metodológico', 'Clasifica nueve descripciones.', 'Decide a qué enfoque corresponde cada frase.', clasificar(['Cascada|Una etapa termina antes de la otra', 'Prototipos|Un modelo para aprender', 'Ágil|Entregas cortas y frecuentes'], [
      ['Cada etapa se firma antes de iniciar la siguiente', 0, 'Avanza en un solo sentido.'], ['El usuario prueba una maqueta y la corrige', 1, 'El modelo sirve para aprender.'], ['Cada dos semanas hay algo que ya se puede usar', 2, 'Es el resultado de un sprint.'], ['El Product Owner ordena lo pendiente por valor', 2, 'Es un papel de Scrum.'], ['Los requisitos quedan fijos en el contrato', 0, 'Funciona si son claros y estables.'],
      ['El riesgo es tomar el modelo por el producto final', 1, 'Un prototipo no tiene seguridad ni pruebas.'], ['La primera entrega útil llega al final', 0, 'Un error se descubre tarde.'], ['El cliente no sabe explicar lo que quiere, pero lo reconoce al verlo', 1, 'Verlo ayuda a precisar.'], ['Las prioridades se revisan al terminar cada ciclo', 2, 'Se decide con lo aprendido.']])],
    ['Consultor', 'Dictamen firme', 'Recomienda para tres proyectos.', 'Elige enfoque, contacto con el cliente y primera entrega. Las tres decisiones deben ser coherentes.', (() => {
      const g = [['m', 'Enfoque', [['c', 'Cascada'], ['p', 'Prototipos'], ['a', 'Ágil']]], ['f', 'Contacto con el cliente', [['ini', 'Al inicio y al final'], ['mod', 'Después de cada modelo'], ['sem', 'Cada dos semanas']]], ['e', 'Primera entrega', [['todo', 'El sistema completo'], ['maq', 'Un modelo para probar'], ['min', 'Una versión mínima que funciona']]]];
      const par = { c: ['ini', 'todo'], p: ['mod', 'maq'], a: ['sem', 'min'] };
      const caso = (t, nota, b, por, e) => ({ t, nota, e, g, sol: { m: b, f: par[b][0], e: par[b][1] }, ver: s => ({ filas: [['Se ajusta al proyecto', s.m === b ? 'Sí' : 'No', s.m === b, por], ['Contacto coherente con el enfoque', par[s.m][0] === s.f ? 'Sí' : 'No', par[s.m][0] === s.f, 'El contacto elegido no corresponde a ese enfoque.'], ['Entrega coherente con el enfoque', par[s.m][1] === s.e ? 'Sí' : 'No', par[s.m][1] === s.e, 'Esa primera entrega no corresponde a ese enfoque.']] }) });
      return simular([
        caso('Declaración fiscal mensual', 'El formato lo fija una norma. El plazo y el contenido ya se conocen y no cambiarán durante el proyecto.', 'c', 'Los requisitos son fijos y conocidos. Busca el enfoque que aprovecha esa estabilidad.', 'Con requisitos estables, planear todo desde el inicio es razonable.'),
        caso('Campañas en redes sociales', 'Los canales cambian cada mes y Omar puede revisar avances cada dos semanas.', 'a', 'Las prioridades cambian con frecuencia y hay acceso al usuario.', 'Los ciclos cortos permiten cambiar de rumbo sin perder meses.'),
        caso('Pantalla táctil para un museo', 'El director no logra describir lo que imagina. El contenido es poco y no cambiará después de aprobar el diseño.', 'p', 'El problema es que nadie puede describirlo todavía. Conviene enseñarle algo.', 'El modelo convierte una idea borrosa en una decisión.')]); })()],
    ['Reto final', 'Estratega', 'Seis preguntas del subtema.', 'Hay respuestas parecidas. Busca la más precisa.', cuestionario([
      ['¿Cuánto dura como máximo un sprint de Scrum?', 'Un mes', 'Un día', 'Seis meses', 'Un año', 'Los sprints duran un mes o menos.'],
      ['¿Qué es un MVP?', 'La versión más pequeña que permite comprobar una idea', 'La versión con todas las funciones', 'El mejor programador', 'Un manual', 'Sirve para aprender con poco gasto.'],
      ['¿Quién cuida la forma de trabajo en Scrum?', 'El Scrum Master', 'El cliente', 'El contador', 'El proveedor', 'Ayuda al equipo a aplicar Scrum.'],
      ['Un equipo hace reuniones diarias, pero nunca muestra avances. ¿Qué falla?', 'No aprende de quien usará el producto', 'Hace pocas reuniones', 'Usa pocas notas de colores', 'Trabaja con sprints', 'El propósito es recibir respuesta pronto.'],
      ['¿De qué parte el enfoque estructurado?', 'De los datos y los procesos que los transforman', 'De los colores', 'De los objetos y sus clases', 'Del servidor', 'El orientado a objetos parte de objetos y usuarios.'],
      ['¿Se pueden combinar enfoques?', 'Sí, si todos acuerdan cómo', 'Nunca', 'Solo en empresas grandes', 'Solo sin cliente', 'El conflicto nace de expectativas distintas.']])]] });
})();
