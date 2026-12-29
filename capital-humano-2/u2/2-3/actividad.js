(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Consideraciones éticas, sociales y legales', tema: 'Oportunidades equitativas', titulo: 'Vacante sin sesgos',
  intro: 'Dos vacantes están por publicarse y tienen problemas. Encuéntralos antes que un inspector.',
  logro: 'Detectas requisitos discriminatorios y los sustituyes por requisitos del puesto.',
  niveles: [
    ['Lupa editorial', 'Ojo justo', 'Encuentra ocho frases discriminatorias.', 'Toca cada renglón que no corresponda a una tarea del puesto.', encontrar([
      { t: 'Se solicita recepcionista', bien: 'Este dato sí corresponde al puesto.', html: lineas(['Puesto: recepción', 'a:Sexo: mujer', 'b:Edad: de 18 a 25 años', 'Manejo de agenda digital', 'c:Excelente presentación', 'Un año de experiencia en atención a clientes', 'd:Soltera y sin hijos', 'Horario: 9:00 a 18:00', 'Sueldo: 11 000 pesos mensuales']),
        fallas: { a: { n: 'Sexo', e: 'Ninguna tarea exige un sexo determinado.' }, b: { n: 'Edad', e: 'Excluye sin razón a personas capaces.' }, c: { n: 'Apariencia', e: 'Lo que importa es el trato y la comunicación.' }, d: { n: 'Estado civil e hijos', e: 'Es vida privada y la ley prohíbe usarla.' } } },
      { t: 'Se busca auxiliar de almacén', bien: 'Es un requisito relacionado con el trabajo.', html: lineas(['Puesto: auxiliar de almacén', 'a:Estatura mínima: 1.75 m', 'Registrar entradas y salidas', 'b:Mexicano por nacimiento', 'Uso de patín hidráulico, con capacitación', 'c:Sin discapacidad', 'Disponibilidad para rolar turnos', 'd:Presentar prueba de no embarazo', 'Contrato y prestaciones de ley']),
        fallas: { a: { n: 'Estatura', e: 'Es discriminación indirecta. Una escalera resuelve la tarea.' }, b: { n: 'Lugar de nacimiento', e: 'Basta con tener autorización para trabajar.' }, c: { n: 'Discapacidad', e: 'Se evalúa la capacidad y se ofrecen ajustes.' }, d: { n: 'Prueba de no embarazo', e: 'La Ley Federal del Trabajo la prohíbe.' } } } ])],
    ['¿Lo pide el puesto?', 'Requisito válido', 'Clasifica ocho requisitos.', 'Pregunta qué tarea no podría hacerse sin él.', clasificar(['Válido|Lo exige una tarea', 'Discriminatorio|Excluye sin razón'], [
      ['Licencia de manejo para repartir', 0, 'Es indispensable para la tarea.'], ['Tener menos de 30 años para programar', 1, 'La edad no escribe código.'], ['Inglés avanzado para atender a clientes de Canadá', 0, 'Se usa a diario.'], ['Vivir en cierta colonia', 1, 'Importa llegar a tiempo, no el domicilio.'],
      ['Cédula profesional para dar consulta médica', 0, 'Lo exige la ley.'], ['No tener tatuajes para trabajar en bodega', 1, 'No afecta ninguna tarea.'], ['Viajar dos veces al mes', 0, 'Es una condición real que se avisa.'], ['Practicar cierta religión para ser cajera', 1, 'Es vida privada.']])],
    ['Reto final', 'Igualdad de oportunidades', 'Cinco preguntas del subtema.', 'Busca la tarea detrás del requisito.', cuestionario([
      ['¿Qué es discriminación indirecta?', 'Una regla neutral que perjudica a un grupo sin necesidad', 'Un insulto', 'Un chisme', 'Un requisito legal', 'La estatura mínima es un ejemplo.'],
      ['¿Cómo corriges «hombre fuerte»?', 'Manejar cargas con equipo de apoyo', 'Hombre muy fuerte', 'Persona alta', 'Mujer fuerte', 'Se escribe la tarea y se dan los medios.'],
      ['¿Dónde más debe haber igualdad además de la contratación?', 'En cursos, ascensos, horarios y sueldo', 'En ningún otro lugar', 'Solo en la fiesta', 'Solo en el despido', 'Las oportunidades continúan durante todo el empleo.'],
      ['Un programa filtra currículos. ¿Qué precaución tomas?', 'Revisar si descarta a algún grupo', 'Confiar siempre', 'Ocultarlo', 'Usar solo la foto', 'Puede aprender prejuicios de contrataciones anteriores.'],
      ['¿Qué pregunta sobra en una entrevista?', '¿Piensas tener hijos?', '¿Qué hiciste en tu último proyecto?', '¿Puedes viajar dos veces al mes?', '¿Qué lenguajes manejas?', 'No se relaciona con ninguna tarea.']])]] });
})();
