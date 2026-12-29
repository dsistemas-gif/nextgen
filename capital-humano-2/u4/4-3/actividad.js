(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Necesidades de capacitación', titulo: '¿Falta saber o falta otra cosa?',
  intro: 'Pedir un curso es fácil. Lo difícil es saber si serviría. Investiga la causa antes de gastar.',
  logro: 'Diagnosticas si un problema se debe a saber, poder o querer.',
  niveles: [
    ['Ocho problemas', 'Detective', 'Descubre la causa.', '¿No sabe, no puede o no quiere?', clasificar(['No sabe|Falta aprender', 'No puede|Faltan medios', 'No quiere|Falta motivo'], [
      ['Usa mal el sistema instalado ayer', 0, 'Nadie le ha enseñado.'], ['Entrega tarde porque espera tres firmas', 1, 'El proceso lo detiene.'], ['Omite un paso que explica a otros', 2, 'Conoce el paso y elige no hacerlo.'], ['Escribe fórmulas incorrectas', 0, 'Necesita aprender y practicar.'],
      ['No atiende rápido porque hay una caja para 90 clientes', 1, 'Falta capacidad instalada.'], ['Vende menos desde que quitaron la comisión', 2, 'Cambió el incentivo.'], ['No usa arnés porque no hay de su talla', 1, 'Falta equipo adecuado.'], ['Confunde los códigos de producto en su primera semana', 0, 'Está aprendiendo.']])],
    ['Tres áreas', 'Diagnóstico certero', 'Encuentra causa y solución.', 'Los datos te dicen dónde mirar.', decidir([
      ['Bodega', 'El 90% aprobó el curso, pero los errores aparecen solo con la luz del turno nocturno.', [['Causa', [['No pueden: la iluminación es mala', '', 'Coincide con el turno', 1], ['No saben', '', 'Aprobaron el curso', 0]]], ['Solución', [['Mejorar la iluminación', '', 'Bajan los errores de noche', 1], ['Repetir el curso', '', 'Seguirán sin ver bien', 0]]]], 'El patrón por turno señala una condición de trabajo.'],
      ['Ventas', 'Tres personas nuevas cotizan mal. Las antiguas no fallan.', [['Causa', [['No saben', '', 'Solo fallan las nuevas', 1], ['No quieren', '', 'No hay señales de ello', 0]]], ['Solución', [['Práctica con cotizaciones y acompañamiento', '', 'Aprenden el procedimiento', 1], ['Capacitar a toda la empresa', '', 'Gasta en quien ya sabe', 0]]]], 'El análisis por persona evita capacitar a quien no lo necesita.'],
      ['Soporte', 'Conocen el método para documentar, pero el bono solo cuenta llamadas.', [['Causa', [['No quieren: documentar les resta bono', '', 'El incentivo va en contra', 1], ['No saben', '', 'Lo explican sin error', 0]]], ['Solución', [['Incluir la documentación en la meta', '', 'Documentar también cuenta', 1], ['Curso de redacción', '', 'El bono no cambia', 0]]]], 'Lo que se premia es lo que se hace.']])],
    ['Reto final', 'Causa antes que curso', 'Cinco preguntas del subtema.', 'Calcula la prioridad cuando haga falta.', cuestionario([
      ['Impacto 4 y urgencia 3. ¿Prioridad?', '12', '7', '1', '43', 'Se multiplican.'],
      ['¿Cuáles son los tres niveles de análisis?', 'Organización, tarea y persona', 'Alto, medio y bajo', 'Lunes, martes y viernes', 'Curso, taller y examen', 'Van de la estrategia al individuo.'],
      ['¿Qué problema tiene preguntar solo qué curso quieres?', 'Produce una lista de gustos', 'Es ilegal', 'Toma meses', 'Nadie responde', 'Se necesita comparar con datos.'],
      ['¿Cuál caso se resuelve con capacitación?', 'No sabe usar la herramienta', 'No tiene la herramienta', 'No le pagan el bono', 'Espera una autorización', 'Solo la falta de conocimiento.'],
      ['¿Qué atiendes primero?', 'Seguridad en alturas, 5 × 5', 'Hojas de cálculo, 2 × 2', 'Clientes, 4 × 3', 'Un curso de moda', 'Tiene la prioridad más alta: 25.']])]] });
})();
