(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '7.4', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Motivación y bienestar', titulo: '¿Qué te mueve?',
  intro: 'La mesa de ping pong está vacía. Tal vez la gente quería otra cosa. Descubre qué quita la molestia y qué da ganas.',
  logro: 'Distingues higiene de motivación y eliges políticas según cada persona.',
  niveles: [
    ['Higiene o motivador', 'Teoría en acción', 'Clasifica diez factores.', '¿Evita la molestia o genera entusiasmo?', clasificar(['Higiene|Evita la molestia', 'Motivador|Genera entusiasmo'], [
      ['Sueldo puntual', 0, 'Si falta, molesta mucho.'], ['Logro de un proyecto difícil', 1, 'Nace del propio trabajo.'], ['Baños limpios', 0, 'Son condiciones básicas.'], ['Reconocimiento por una idea', 1, 'Aumenta las ganas de aportar.'], ['Reglas claras', 0, 'Evitan conflictos.'],
      ['Aprender algo nuevo', 1, 'Es crecimiento.'], ['Silla cómoda', 0, 'Es una condición de trabajo.'], ['Más responsabilidad', 1, 'Da significado.'], ['Trato correcto del supervisor', 0, 'Su ausencia provoca renuncias.'], ['Ver el efecto de tu trabajo en alguien', 1, 'Da sentido.']])],
    ['Tres personas', 'Motivador', 'Elige una política para cada una.', 'Escucha la señal antes de actuar.', decidir([
      ['Julia captura 300 facturas al día', 'Tiene buen sueldo, comete errores y se aburre.', [['Necesita', [['Variedad y autonomía', '', 'El trabajo es monótono', 1], ['Más facturas', '', 'Aumenta el aburrimiento', 0]]], ['Política', [['Automatizar y que revise los casos raros', '', 'Usa su criterio y ve resultados', 1], ['Mesa de ping pong', '', 'Regresa a las mismas facturas', 0]]]], 'Enriquecer un puesto no es agregar más de lo mismo.'],
      ['Tomás pregunta si habrá recortes', 'Hay rumores desde hace un mes.', [['Necesita', [['Seguridad', '', 'Teme perder su empleo', 1], ['Un reto mayor', '', 'No puede concentrarse', 0]]], ['Política', [['Información clara sobre la situación', '', 'Baja el rumor', 1], ['Concurso del mejor empleado', '', 'Aumenta la tensión', 0]]]], 'Primero se atiende la base.'],
      ['Clara resolvió una falla el domingo', 'Nadie dijo nada el lunes.', [['Necesita', [['Reconocimiento', '', 'Su esfuerzo fue invisible', 1], ['Vigilancia', '', 'La desanima', 0]]], ['Política', [['Agradecer el hecho concreto y compensar el tiempo', '', 'Se siente valorada y se cumple la ley', 1], ['Felicitación general a la empresa', '', 'No menciona lo que hizo', 0]]]], 'El reconocimiento específico y pronto acompaña al pago, no lo sustituye.']])],
    ['Reto final', 'Energía propia', 'Cinco preguntas del subtema.', 'Piensa en el punto neutro.', cuestionario([
      ['¿Qué pasa si solo hay factores de higiene?', 'No hay molestia, pero tampoco entusiasmo', 'Todos están motivados', 'Todos renuncian', 'Nada importa', 'La persona queda en un punto neutro.'],
      ['¿Qué es enriquecer un puesto?', 'Dar autonomía, variedad y resultados visibles', 'Pagar en especie', 'Dar más tareas iguales', 'Poner adornos', 'Cambia la calidad del trabajo.'],
      ['Los pagos atrasados bajan de 40 a 12. ¿Reducción?', '70%', '28%', '30%', '12%', '28 ÷ 40 × 100 = 70.'],
      ['¿Cuándo funciona una política de flexibilidad?', 'Cuando todos pueden usarla sin ser mal vistos', 'Cuando es secreta', 'Cuando solo la usa el jefe', 'Nunca', 'Una política que nadie se atreve a usar no existe.'],
      ['¿Qué reconocimiento es mejor?', 'Tu reporte evitó un error de 20 000 pesos', 'Buen trabajo a todos', 'Ya era hora', 'Un aplauso anual', 'Es específico y muestra el efecto.']])]] });
})();
