(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Consideraciones éticas, sociales y legales', tema: 'Diversidad', titulo: 'Equipo de mil colores',
  intro: 'Diseñar para todos empieza por escuchar a todos. Separa hechos de prejuicios y quita barreras.',
  logro: 'Reconoces estereotipos y propones ajustes que permiten participar.',
  niveles: [
    ['¿Hecho o estereotipo?', 'Mirada limpia', 'Clasifica nueve frases.', 'Un hecho se comprueba. Un estereotipo generaliza.', clasificar(['Hecho|Se puede comprobar', 'Estereotipo|Generaliza sin prueba', 'Práctica incluyente|Quita una barrera'], [
      ['24 de 60 empleados son mujeres', 0, 'Es un dato verificable.'], ['Los mayores no aprenden tecnología', 1, 'La edad no determina la capacidad.'], ['Agregar subtítulos a los videos', 2, 'Sirve a personas sordas y a muchas más.'], ['Los jóvenes no se comprometen', 1, 'Juzga a un grupo completo.'], ['La entrada tiene tres escalones', 0, 'Se observa y se mide.'],
      ['Repartir la palabra en las juntas', 2, 'Permite participar a todos.'], ['Las madres faltan más', 1, 'Es una suposición sobre un grupo.'], ['Preguntar qué ajuste necesita la persona', 2, 'Evita suponer.'], ['Una de ocho jefaturas la ocupa una mujer', 0, 'Es un dato que invita a investigar.']])],
    ['Quita la barrera', 'Diseño para todos', 'Ajusta tres equipos.', 'Cambia el entorno y no a la persona.', decidir([
      ['Un analista ciego en el despacho', 'El sistema interno no funciona con su lector de pantalla.', [['Ajuste', [['Corregir el sistema para que sea accesible', '', 'Puede hacer su trabajo', 1], ['Dejarlo solo en el teléfono', '', 'Se desperdicia su capacidad', 0]]], ['¿Cuándo se prueba?', [['Antes de su ingreso y con él', '', 'Empieza en igualdad', 1], ['Cuando se queje', '', 'Pierde meses', 0]]]], 'Contratar sin adaptar no es incluir.'],
      ['Siempre hablan los mismos tres', 'El equipo es diverso, pero la mayoría calla.', [['Dinámica', [['Ideas por escrito y ronda de palabra', '', 'Aparecen opiniones nuevas', 1], ['Obligar a hablar a los callados', '', 'Los expone y los incomoda', 0]]], ['Señal de avance', [['Más personas proponen ideas', '', 'Mide la inclusión', 1], ['Juntas más largas', '', 'No dice quién participa', 0]]]], 'Diversidad es quién está. Inclusión es quién participa.'],
      ['Junta diaria a las 7:00', 'Cuatro personas llevan a sus hijos a la escuela.', [['Ajuste', [['Moverla a las 9:30', '', 'Todas pueden asistir', 1], ['Descontarles el retraso', '', 'Castiga el cuidado', 0]]], ['¿Cómo se decide?', [['Preguntar al equipo completo', '', 'El horario funciona para todos', 1], ['Que lo decida quien vive más cerca', '', 'Crea otra desigualdad', 0]]]], 'Un ajuste sencillo puede cambiar quién participa.']])],
    ['Reto final', 'Inclusión real', 'Cinco preguntas del subtema.', 'Fíjate en los datos.', cuestionario([
      ['40% de la plantilla son mujeres y solo 12.5% de las jefaturas. ¿Qué revisas?', 'Cómo se deciden los ascensos', 'El color de la oficina', 'La puntualidad', 'Nada', 'Entran, pero no ascienden.'],
      ['¿Qué es un sesgo inconsciente?', 'Un atajo mental que inclina el juicio', 'Un delito', 'Una enfermedad', 'Una regla escrita', 'Se reduce con criterios definidos antes.'],
      ['¿Qué es equidad?', 'Dar el apoyo necesario para tener la misma oportunidad', 'Dar exactamente lo mismo siempre', 'Favorecer a los amigos', 'Ignorar las diferencias', 'Una rampa no es un privilegio.'],
      ['¿Un equipo diverso rinde más de forma automática?', 'No, necesita respeto, reglas y buen liderazgo', 'Sí, siempre', 'Nunca', 'Solo si es pequeño', 'También puede tener más desacuerdos.'],
      ['¿Quién sabe mejor qué ajuste hace falta?', 'La persona que lo necesita', 'Internet', 'El vecino', 'El proveedor', 'Por eso se le pregunta.']])]] });
})();
