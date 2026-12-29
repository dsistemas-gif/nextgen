(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '6.5', unidad: 'Unidad VI. Seguridad y salud', tema: 'Estrés y bienestar', titulo: 'Termómetro del estrés',
  intro: 'Una clase de yoga no arregla 60 horas de trabajo. Baja la temperatura atacando la causa.',
  logro: 'Separas causas de síntomas y equilibras la demanda con la capacidad y el control.',
  niveles: [
    ['¿Causa o síntoma?', 'Termómetro', 'Clasifica nueve señales.', 'La causa está en el trabajo. El síntoma aparece en la persona. El apoyo ayuda a enfrentarlo.', clasificar(['Causa|Viene del trabajo', 'Síntoma|Se nota en la persona', 'Apoyo|Ayuda'], [
      ['Entregas imposibles cada semana', 0, 'Es una demanda excesiva.'], ['Insomnio', 1, 'Es una reacción del cuerpo.'], ['Asesoría psicológica confidencial', 2, 'Ayuda a la persona.'], ['Un jefe que grita', 0, 'Es liderazgo negativo.'], ['Dolor de cabeza frecuente', 1, 'Avisa de una carga sostenida.'],
      ['No poder decidir el orden de las tareas', 0, 'Es falta de control.'], ['Irritabilidad', 1, 'Se nota en el trato.'], ['Líder que escucha y reparte la carga', 2, 'Es apoyo del equipo.'], ['Mensajes de trabajo a medianoche', 0, 'Interfiere con el descanso.']])],
    ['Equilibra tres equipos', 'Carga justa', 'Iguala trabajo y capacidad.', 'Capacidad = personas × 46 horas. Puedes elegir varias acciones.', (() => {
      const caso = (t, nota, per, horas, A, sol, e) => ({ t, nota: `${nota} Son ${per} personas y ${horas} horas de trabajo por semana.`, e, sol: { a: sol }, g: [['a', 'Acciones', Object.entries(A).map(([k, [n, h]]) => [k, n, h ? `Quita ${h} horas` : 'No quita horas']), true]],
        ver: s => { const cap = per * 46, q = s.a.reduce((x, k) => x + A[k][1], 0), r = horas - q, mal = s.a.find(k => A[k][2]); return { html: barra('Trabajo', r, horas, r + ' h', r > cap) + barra('Capacidad', cap, horas, cap + ' h'), filas: [['Capacidad', `${per} × 46 = ${cap}`], ['Trabajo que queda', String(r), r <= cap, 'Todavía hay más trabajo que capacidad.'], ['Efecto en la gente', mal ? 'La desgasta' : 'La cuida', !mal, mal ? A[mal][2] : '']] }; } });
      return simular([
        caso('Desarrollo', 'Nadie ha tomado vacaciones.', 5, 260, { a: ['Aplazar tareas sin urgencia', 20], b: ['Automatizar reportes', 10], y: ['Clase de yoga', 0], x: ['Pedir horas sin registrar', 30, 'Es ilegal y aumenta el desgaste.'] }, ['a', 'b'], 'Se quitan 30 horas y el trabajo iguala las 230 disponibles.'),
        caso('Soporte', 'Atienden también asuntos de otras áreas.', 4, 220, { d: ['Devolver las tareas ajenas', 25], g: ['Guía para que el cliente resuelva dudas', 12], p: ['Pizza los viernes', 0], v: ['Cancelar vacaciones', 20, 'El descanso es un derecho.'] }, ['d', 'g'], 'Quedan 183 horas para una capacidad de 184.'),
        caso('Nómina', 'El trabajo se junta al cierre del mes.', 3, 160, { r: ['Repartir el cierre durante el mes', 14], j: ['Quitar un informe que nadie lee', 9], c: ['Cartel de tú puedes', 0], n: ['Trabajar de noche sin avisar', 20, 'Agrava el cansancio y oculta el problema.'] }, ['r', 'j'], 'Quedan 137 horas para una capacidad de 138.')]);
    })()],
    ['Reto final', 'Bienestar real', 'Cinco preguntas del subtema.', 'Si algo te preocupa de ti, habla con alguien de confianza o con un profesional de la salud.', cuestionario([
      ['Según Karasek, ¿cuándo hay mayor tensión?', 'Muchas exigencias y poco control', 'Pocas exigencias y mucho control', 'Muchas exigencias y mucho control', 'Sin exigencias', 'Dar control es una forma de reducirla.'],
      ['¿Qué describe el desgaste ocupacional?', 'Agotamiento, distancia y menor eficacia', 'Flojera', 'Falta de carácter', 'Un día malo', 'Surge de un estrés crónico sin atender.'],
      ['¿Qué norma trata los riesgos psicosociales?', 'NOM-035-STPS-2018', 'NOM-017-STPS-2024', 'NOM-036-1-STPS-2018', 'NMX-R-025', 'Incluye cargas, jornadas, liderazgo y violencia.'],
      ['¿Qué acción es de nivel organización?', 'Repartir las cargas y fijar plazos realistas', 'Asesoría individual', 'Respirar hondo', 'Dormir más', 'Cambia la causa.'],
      ['5 personas a 46 horas. ¿Capacidad semanal?', '230 horas', '51 horas', '200 horas', '260 horas', '5 × 46 = 230.']])]] });
})();
