(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '8.2', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'Equipos multiculturales', titulo: 'Un equipo, cinco relojes',
  intro: 'Cuando en México desayunas, en Madrid ya comen y en Tokio duermen. Organiza un equipo donde nadie sufra siempre.',
  logro: 'Resuelves malentendidos con preguntas y encuentras horarios justos.',
  niveles: [
    ['¿Hecho o interpretación?', 'Traductor cultural', 'Resuelve nueve malentendidos.', 'Separa lo que ocurrió, lo que supones y lo que conviene preguntar.', clasificar(['Hecho|Lo que ocurrió', 'Interpretación|Lo que supongo', 'Pregunta útil|Lo aclara'], [
      ['Llegó diez minutos después', 0, 'Se puede medir.'], ['No le importa el proyecto', 1, 'Es una suposición.'], ['¿Qué hora acordamos como inicio?', 2, 'Aclara la regla.'], ['Copió a la directora en el correo', 0, 'Es un hecho.'], ['Me quiere acusar', 1, 'Supone una intención.'],
      ['¿Es solo para informar?', 2, 'Comprueba la intención.'], ['Nadie habló en la junta', 0, 'Es lo observado.'], ['Todos están de acuerdo', 1, 'El silencio no lo confirma.'], ['¿Qué dudas te quedan?', 2, 'Invita a expresarse.']])],
    ['La hora justa', 'Reloj mundial', 'Encuentra la hora de tres equipos.', 'La jornada de todos es de 9:00 a 18:00 y la junta dura una hora. Horario de invierno.', (() => {
      const hh = h => { const d = Math.floor(h / 24), x = ((h % 24) + 24) % 24; return `${x}:00${d > 0 ? ' del día siguiente' : ''}`; };
      const caso = (t, nota, Z, H, sol, e) => ({ t, nota, e, sol: { h: String(sol) }, g: [['h', 'Hora en Ciudad de México', H.map(h => [String(h), h + ':00', ''])]], ver: s => ({ filas: Z.map(([c, d]) => { const x = ((+s.h + d) % 24 + 24) % 24; return [c, hh(+s.h + d), x >= 9 && x <= 17, `En ${c} queda fuera de la jornada.`]; }) }) });
      const alt = { t: 'México, Madrid y Tokio', nota: 'Madrid va 7 horas adelante de Ciudad de México y Tokio 15. No existe una hora cómoda para los tres.', e: 'Cuando no hay hora común, se reparte el esfuerzo y se escribe todo lo que no necesita una junta.', sol: { r: 'a', f: 'e' }, g: [['r', 'Regla de horario', [['t', 'Siempre a la 1:00 de México', '8:00 en Madrid y 16:00 en Tokio'], ['a', 'Alternar quién se desvela', 'Cambia cada mes'], ['m', 'Siempre a las 10:00 de México', '17:00 en Madrid y 1:00 en Tokio']]], ['f', 'Lo demás', [['e', 'Por escrito y grabado', ''], ['j', 'Más juntas', '']]]],
        ver: s => ({ filas: [['Reparto', { t: 'México siempre se desvela', a: 'Todos ceden alguna vez', m: 'Tokio siempre se desvela' }[s.r], s.r === 'a', 'La misma ciudad paga siempre el costo.'], ['Coordinación', s.f === 'e' ? 'Cada quien consulta en su horario' : 'Más desvelos', s.f === 'e', 'Cada junta nueva repite el problema.']] }) };
      return simular([
        caso('México y Madrid', 'Madrid va 7 horas adelante.', [['Ciudad de México', 0], ['Madrid', 7]], [7, 10, 14], 10, 'A las 10:00 de México son las 17:00 en Madrid. Es la última hora en que ambos están en jornada.'),
        caso('México, Bogotá y São Paulo', 'Bogotá va 1 hora adelante y São Paulo 3.', [['Ciudad de México', 0], ['Bogotá', 1], ['São Paulo', 3]], [8, 11, 16], 11, 'A las 11:00 son las 12:00 en Bogotá y las 14:00 en São Paulo.'),
        alt]);
    })()],
    ['Reto final', 'Equipo unido', 'Cinco preguntas del subtema.', 'Calcula las diferencias de hora.', cuestionario([
      ['Son las 9:00 en Ciudad de México y Madrid va 7 horas adelante. ¿Qué hora es allá?', '16:00', '2:00', '14:00', '17:00', '9 + 7 = 16.'],
      ['¿Qué caracteriza a un contexto alto?', 'Importan el tono, la relación y lo que se insinúa', 'Todo se dice de forma explícita', 'Se habla más fuerte', 'No se usan correos', 'En el contexto bajo el mensaje es explícito.'],
      ['¿Qué aporta la diversidad cultural y qué cuesta?', 'Más creatividad y más conflicto inicial', 'Solo problemas', 'Solo ventajas', 'Nada', 'La diferencia está en cómo se dirige.'],
      ['¿Qué conviene acordar al formar un equipo distribuido?', 'Idioma, horario, respuesta y forma de decidir', 'Solo el logotipo', 'La comida favorita', 'Nada', 'Lo escrito evita suposiciones.'],
      ['Te dicen: lo voy a revisar. ¿Qué haces?', 'Preguntar fecha y siguiente paso', 'Suponer que es un sí', 'Suponer que es un no', 'Molestarte', 'La frase puede significar cosas distintas.']])]] });
})();
