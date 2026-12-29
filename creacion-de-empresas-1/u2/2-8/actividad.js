(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '2.8', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'El empresario', titulo: 'Un día al mando',
  intro: 'Ponte al mando. Distingue las funciones directivas y rescata tres agendas que solo apagan incendios.',
  logro: 'Priorizas lo importante y reconoces las funciones de quien dirige.',
  niveles: [
  ['Cuatro funciones', 'Buen mando', 'Clasifica ocho acciones.', '¿Qué función directiva es?', clasificar(['Planear|Decidir a dónde y cómo', 'Organizar|Repartir trabajo y recursos', 'Dirigir|Guiar personas', 'Controlar|Comparar y corregir'], [
    ['Fijar la meta de ventas del año', 0, 'Define un resultado futuro.'], ['Asignar quién abre el local', 1, 'Reparte responsabilidades.'], ['Conversar con alguien que bajó su rendimiento', 2, 'Orienta a una persona.'], ['Comparar la merma con la meta', 3, 'Mide y corrige.'], ['Elegir los canales del próximo semestre', 0, 'Es una decisión anticipada.'], ['Definir puestos y horarios', 1, 'Ordena recursos.'], ['Reconocer un buen trabajo', 2, 'Motiva.'], ['Revisar entregas a tiempo cada semana', 3, 'Es seguimiento.']])],
  ['Rescata la agenda', 'Dueño del tiempo', 'Organiza tres semanas.', 'Reparte 40 horas. Lo importante debe tener al menos 12 y lo urgente no puede quedar sin atender.', simular([
    ['Omar, de Nopalia', 'Mensajes 28 horas, entregas 12 y planeación 0.', 8, 'Con respuestas modelo y entregas delegadas recupera tiempo para planear y vender.'], ['Directora de escuela de danza', 'Resuelve inscripciones una por una y no busca maestros.', 10, 'Al delegar inscripciones puede atender lo que sostiene la calidad.'], ['Dueño de taller mecánico', 'Contesta el teléfono todo el día y no capacita.', 12, 'Un horario de llamadas libera horas para capacitar.']].map(([t, nota, min, e]) => ({
      t, nota: `${nota} Lo urgente que no puede faltar suma ${min} horas.`, e, sol: { d: '16', a: 'bloque' }, g: [['d', 'Horas que delegas', [['0', 'Ninguna', ''], ['8', '8 horas', ''], ['16', '16 horas', '']]], ['a', 'Qué haces con el tiempo liberado', [['bloque', 'Bloques fijos para lo importante', 'Clientes nuevos, equipo y finanzas'], ['mas', 'Contestar más mensajes', 'Más rápido, pero lo mismo'], ['nada', 'Esperar a ver qué surge', '']]]],
      ver: s => { const libre = +s.d, imp = s.a === 'bloque' ? libre : 0, urg = 40 - imp; return { html: barra('Importante', imp, 40, imp + ' horas', imp < 12) + barra('Urgente', urg, 40, urg + ' horas'), filas: [['Horas para lo importante', imp, imp >= 12, s.a === 'bloque' ? 'Delega más para llegar a 12 horas.' : 'El tiempo sin destino vuelve a llenarse de urgencias.'], ['Urgencias cubiertas', `${urg} de ${min} necesarias`, urg >= min]] }; } })))],
  ['Reto final', 'Buen timonel', 'Seis preguntas del subtema.', 'Distingue urgente de importante.', cuestionario([
    ['¿Dónde está lo que hace crecer a la empresa?', 'En lo importante que no es urgente', 'En lo urgente', 'En las juntas', 'En los mensajes', 'Por eso se agenda.'],
    ['Falla el horno con pedidos por entregar. ¿Qué es?', 'Importante y urgente', 'Solo urgente', 'Solo importante', 'Ninguno', 'Se atiende de inmediato.'],
    ['Una cotización estándar conviene:', 'Delegarla', 'Ignorarla', 'Atenderla en persona', 'Llevarla a junta', 'Es urgente y se puede resolver con un formato.'],
    ['Comprar al cuñado sin comparar precios es:', 'Un conflicto de interés', 'Una economía de escala', 'Una estrategia', 'Un descuento', 'Un vínculo personal afecta la decisión.'],
    ['4 horas de 50 son:', '8%', '4%', '12.5%', '20%', '4 ÷ 50 = 0.08.'],
    ['¿Por qué importa la ética en los negocios?', 'Sostiene la confianza', 'Evita trabajar', 'Sube el precio', 'Sustituye al contrato', 'La confianza permite vender, contratar y pedir crédito.']])]] });
})();
