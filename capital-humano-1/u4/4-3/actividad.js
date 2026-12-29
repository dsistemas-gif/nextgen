const { iniciar, cuestionario, calcular, rondas, clasificar, tabla, barra } = INSUCO;
const nota = (r, c) => barra('Resultados', r, 100, r + '%') + barra('Conductas', c, 100, c + '%');
const conf = (n, d) => barra('Confianza', n, 100, n + '%', n < 50) + barra('Claridad', d, 100, d + '%', d < 50);
const ERR = [{ n: 'Halo', d: 'Un rasgo tiñe todo' }, { n: 'Recencia', d: 'Solo cuenta lo último' }, { n: 'Tendencia central', d: 'Todos en medio' }, { n: 'Severidad o indulgencia', d: 'Todos bajos o todos altos' }];
iniciar({
  id: '4.3', unidad: 'Unidad IV. Subsistema de organización de recursos humanos', tema: 'Evaluación del desempeño', titulo: 'La conversación difícil',
  intro: 'Tienes registros, números y una silla enfrente. Prepara una evaluación justa y practica las palabras que cuesta decir.',
  logro: 'Ya puedes evaluar con evidencia y dar retroalimentación sobre conductas.',
  niveles: [
    { nombre: 'Caza el error', insignia: 'Calibrador', resumen: 'Reconoce cuatro errores de evaluación.', guia: 'Fíjate en qué información usó quien evaluó.', montar: clasificar(ERR, [
      { t: '«Presenta muy bien, así que le puse 10 en documentación»', g: 0, e: 'Una habilidad influyó en otra no comprobada.' }, { t: '«Ayer rompió una lámpara; su año fue malo»', g: 1, e: 'Un hecho reciente ocultó once meses.' }, { t: '«A todos les puse 3 de 5 para no discutir»', g: 2, e: 'Nadie recibe información útil.' }, { t: '«En mi área nadie merece más de 6»', g: 3, e: 'Es severidad: el criterio es de la jefatura, no del puesto.' }, { t: '«Todos tienen 10; son buena gente»', g: 3, e: 'Es indulgencia.' }, { t: '«Entregó un gran proyecto esta semana. Olvidemos el resto»', g: 1, e: 'La recencia también puede favorecer.' }, { t: '«Es puntual; seguro también coopera»', g: 0, e: 'La puntualidad no demuestra colaboración.' }]) },
    { nombre: 'Suma con cuidado', insignia: 'Evaluador de evidencias', resumen: 'Calcula resultados, conductas y total.', guia: 'Resultados: logro ÷ meta. Conductas: puntos obtenidos ÷ puntos posibles.', montar: calcular([
      { t: 'Resultados de Iker', vista: tabla([['Meta', '80 instalaciones'], ['Logró', '72']]), pide: 'Porcentaje', r: 90, pista: 'Divide 72 entre 80.', e: '72 ÷ 80 = 90%.' },
      { t: 'Conductas de Iker', vista: tabla([['Calidad', '4 de 5'], ['Colaboración', '5 de 5'], ['Seguridad', '3 de 5']]), pide: 'Porcentaje', r: 80, pista: 'Suma 12 de 15.', e: '12 ÷ 15 = 80%.' },
      { t: 'Total con pesos 60 y 40', vista: nota(90, 80), pide: 'Calificación final', r: 86, pista: 'Multiplica 90 × 0.60 y 80 × 0.40.', e: '54 + 32 = 86. Aun así, seguridad 3 se atiende primero.' }]) },
    { nombre: 'Siéntate a conversar', insignia: 'Conversación honesta', resumen: 'Lleva una charla con el formato SBI.', guia: 'Situación, conducta e impacto. Después pregunta y escucha.', montar: rondas([{ t: 'Con Leire', pasos: [
      { q: 'Leire interrumpió a Sol en una junta. ¿Cómo empiezas?', vista: conf(60, 20), despues: conf(70, 85), o: ['Ayer, en la junta, interrumpiste tres veces a Sol y no conocimos el requisito de pago', 'Eres muy grosera', 'Todos se quejan de ti', 'Hay que mejorar la actitud'], e: 'Hay situación, conducta e impacto. No hay etiqueta.' },
      { q: 'Leire se queda en silencio. ¿Qué haces?', vista: conf(60, 85), despues: conf(78, 85), o: ['Preguntar: «¿Cómo lo viste tú?» y esperar', 'Repetir más fuerte', 'Cambiar de tema', 'Terminar la reunión'], e: 'El silencio puede ser reflexión. Una pregunta abre la conversación.' },
      { q: 'Explica: «Tenía cinco minutos y el cliente ya se iba». ¿Qué sigue?', vista: conf(78, 85), despues: conf(88, 92), o: ['Reconocer la presión y acordar turnos para hablar', 'Decir que es un pretexto', 'Prometer que no volverá a haber juntas', 'Bajarle la calificación'], e: 'El contexto explica; el acuerdo cambia la próxima junta.' }] },
      { t: 'Con Aurelio', pasos: [
      { q: 'Aurelio trabajó muy bien. ¿Qué reconocimiento enseña más?', vista: conf(70, 40), despues: conf(88, 90), o: ['Tu nota del viernes permitió resolver la falla en diez minutos', 'Eres un genio', 'Buen trabajo', 'Sigue así'], e: 'Nombra la conducta y su efecto. Así puede repetirse.' },
      { q: 'Pide un aumento en la conversación sobre aprendizaje. ¿Qué respondes?', vista: conf(88, 90), o: ['Acordar una fecha para el sueldo y volver al plan', 'Prometerlo sin consultar', 'Ignorar la petición', 'Retirar el reconocimiento'], e: 'Separar ambos temas permite atender bien cada uno.' }] }], { valor: 6 }) },
    { nombre: 'Reto final', insignia: 'Mentor del desempeño', resumen: 'Ocho preguntas del tema.', guia: 'Lee todas las opciones antes de responder.', montar: cuestionario([
      { q: '¿Qué se evalúa?', o: ['El trabajo realizado, con criterios conocidos', 'El valor de la persona', 'La amistad con la jefatura', 'La vida privada'], e: 'Una evaluación habla de desempeño, no de dignidad.' },
      { q: '¿Qué ventaja tiene una escala anclada en conductas?', o: ['Describe lo que significa cada nivel', 'Se construye en un minuto', 'Elimina todos los sesgos', 'No requiere evidencia'], e: 'Reduce interpretaciones distintas.' },
      { q: '¿Qué ocurre en una reunión de calibración?', o: ['Las jefaturas comparan criterios antes de comunicar', 'Se elige a quién despedir', 'Se promedian edades', 'Se ajusta el aire'], e: 'Ayuda a corregir severidad o indulgencia.' },
      { caso: 'Recepción promedia 9.8 y cocina 6.1 con jefaturas distintas.', q: '¿Qué puedes concluir?', o: ['Quizá se comparan evaluadores, no equipos', 'Cocina trabaja mal', 'Recepción merece el bono', 'Los números no mienten'], e: 'Primero hay que calibrar y revisar evidencias.' },
      { q: '¿Qué encontraron Kluger y DeNisi?', o: ['En más de un tercio de los casos la retroalimentación empeoró el desempeño', 'Siempre ayuda', 'Nunca funciona', 'Solo sirve por escrito'], e: 'El riesgo aumenta si se dirige a la persona y no a la tarea.' },
      { q: '¿Qué significa SBI?', o: ['Situación, conducta e impacto', 'Sueldo, bono e incentivo', 'Seguimiento breve individual', 'Sistema básico integral'], e: 'Es un formato para hablar de hechos.' },
      { caso: '70% del área falla en lo mismo.', q: '¿Dónde buscas la causa?', o: ['En el proceso, la capacitación o las metas', 'En la personalidad de cada quien', 'En el horóscopo', 'En una sola persona'], e: 'Una falla común sugiere un problema del sistema.' },
      { q: '¿Por qué separar desarrollo y sueldo?', o: ['Porque al defender el sueldo se deja de escuchar', 'Porque la ley lo prohíbe', 'Porque el sueldo no importa', 'Para ocultar información'], e: 'Ambas conversaciones son necesarias, en momentos distintos.' }
    ]) }
  ]
});
