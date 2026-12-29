(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '5.5', unidad: 'Unidad V. Remuneración', tema: 'Pago por habilidades', titulo: 'Sube de nivel',
  intro: 'Como en un videojuego, subir de nivel exige demostrar lo que sabes hacer. Diseña una escalera que funcione.',
  logro: 'Distingues tres sistemas de pago y diseñas niveles con pruebas y presupuesto.',
  niveles: [
    ['¿Qué se paga?', 'Tres sistemas', 'Decide en ocho casos.', '¿Se paga el puesto, la habilidad o la competencia?', clasificar(['Por puesto|El lugar que ocupa', 'Por habilidades|Lo que sabe hacer', 'Por competencias|Cómo actúa'], [
      ['Todo cajero gana lo mismo', 0, 'Solo cuenta el puesto.'], ['Gana más al certificarse en redes', 1, 'Acredita una habilidad técnica.'], ['El sueldo sube al demostrar que lidera equipos', 2, 'Se paga una conducta.'], ['Operar una segunda máquina aumenta el pago', 1, 'La persona es más versátil.'],
      ['Tabulador por nombre del cargo', 0, 'Se fija por el puesto.'], ['Se evalúa cómo resuelve conflictos', 2, 'Es una conducta profesional.'], ['Aumento por aprobar la prueba de servidores', 1, 'La habilidad se demuestra.'], ['Se califica la orientación al cliente con hechos', 2, 'Es una competencia.']])],
    ['Tres escaleras', 'Escalera firme', 'Diseña niveles para tres áreas.', 'Elige qué se paga, cómo se acredita y cuántas personas caben.', decidir([
      ['Soporte técnico: 10 personas', 'Necesita 4 expertos en servidores. El nivel 3 cuesta 17 000 pesos.', [['Cómo se acredita', [['Prueba práctica', '', 'Demuestra que sabe', 1], ['Dos años de antigüedad', '', 'El tiempo no garantiza la habilidad', 0]]], ['Cupo del nivel 3', [['4 lugares', '', 'Costo mensual de 68 000', 1], ['10 lugares', '', 'Costo de 170 000 y habilidades sin uso', 0]]]], 'Se paga lo que el área utiliza.'],
      ['Taller mecánico', 'Llegan autos eléctricos y nadie sabe repararlos.', [['Habilidad que se paga', [['Diagnóstico de autos eléctricos', '', 'Responde a los clientes', 1], ['Curso de repostería', '', 'No sirve al trabajo', 0]]], ['Vigencia', [['Renovar la acreditación cada dos años', '', 'Sigue el cambio tecnológico', 1], ['Para siempre', '', 'La habilidad caducará', 0]]]], 'La habilidad pagada debe servir al negocio y mantenerse al día.'],
      ['Consultoría', 'Los clientes piden equipos bien dirigidos.', [['Qué se paga', [['Competencia de liderazgo con conductas descritas', '', 'Se observa y se compara', 1], ['Buena vibra', '', 'Nadie sabe cómo medirla', 0]]], ['Oportunidad', [['Capacitación abierta a todo el equipo', '', 'Todos pueden subir', 1], ['Solo para amigos del director', '', 'Destruye la confianza', 0]]]], 'Una competencia necesita conductas observables y acceso justo.']])],
    ['Reto final', 'Nivel máximo', 'Cinco preguntas del subtema.', 'Haz la suma de la escalera.', cuestionario([
      ['Tres personas de 12 000, tres de 14 000 y cuatro de 17 000. ¿Costo mensual?', '146 000', '43 000', '170 000', '136 000', '36 000 + 42 000 + 68 000.'],
      ['Riesgo del pago por habilidades', 'Pagar lo que no se usa', 'Que nadie aprenda', 'Que sea ilegal', 'Que todos ganen igual', 'Por eso se define un cupo.'],
      ['¿Con qué se acredita un nivel?', 'Con una prueba', 'Con el paso del tiempo', 'Con una recomendación', 'Con un sorteo', 'La habilidad se demuestra.'],
      ['¿Qué ventaja tiene el personal polivalente?', 'Puede cubrir varias tareas', 'Trabaja gratis', 'No necesita descanso', 'No se capacita', 'Da flexibilidad al área.'],
      ['¿Cómo se combinan los sistemas?', 'El puesto fija el rango y la habilidad la posición', 'Se sortea', 'Se pagan dos sueldos', 'No se pueden combinar', 'Aprovecha el orden y el desarrollo.']])]] });
})();
