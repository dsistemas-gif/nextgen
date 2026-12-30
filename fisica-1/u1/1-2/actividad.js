(() => {
const { actividad, clasificar, cuestionario, azar, seguido, capturar } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Antecedentes Históricos', tema: 'Estática y dinámica', titulo: '¿Quieto o en movimiento?',
  intro: 'Puentes, ascensores y cohetes obedecen las mismas leyes. Decide qué rama estudia cada caso.',
  logro: 'Ubicas cada problema en su rama y aplicas las leyes de Newton.',
  niveles: [
    ['¿Qué rama lo estudia?', 'Buen ojo', 'Clasifica ocho situaciones.', 'Pregúntate si hay aceleración y si se piden las causas.', clasificar(['Estática|Equilibrio', 'Cinemática|Describe el movimiento', 'Cinética|Fuerzas y aceleración', 'Cuerpos deformables|Cambia la forma'], [
      ['La tensión de los cables de un semáforo colgado', 0, 'El semáforo está en reposo.'], ['El tiempo que tarda un tren en recorrer 80 km', 1, 'No se pregunta por las fuerzas.'], ['La fuerza del motor que acelera a un auto', 2, 'Relaciona fuerza y aceleración.'], ['Cuánto se estira un cable al colgar una carga', 3, 'Interesa la deformación.'], ['Las reacciones en los pilares de un puente', 0, 'El puente no se mueve.'], ['La altura máxima de un balón', 1, 'Basta con describir la trayectoria.'], ['La fuerza del cinturón durante un choque', 2, 'Hay una desaceleración muy grande.'], ['Cuánto baja el centro de una repisa cargada', 3, 'La repisa se flexiona.']])],
    ['Leyes en acción', 'Ley y orden', 'Clasifica seis casos y calcula cinco resultados.', 'Usa g = 9.81 m/s². Se acepta un error pequeño por redondeo.', seguido(clasificar(['Primera ley|Inercia', 'Segunda ley|F = ma', 'Tercera ley|Acción y reacción'], [
      ['Al frenar el autobús, tu cuerpo sigue hacia adelante', 0, 'Tiende a conservar su velocidad.'], ['El cohete avanza porque expulsa gases hacia atrás', 2, 'Los gases empujan al cohete.'], ['Con la misma fuerza, el carrito vacío acelera más', 1, 'A menor masa, mayor aceleración.'], ['Al remar, empujas el agua y la lancha avanza', 2, 'El agua empuja al remo.'], ['Una nave lejos de todo viaja sin motor', 0, 'Sin fuerza resultante, la velocidad no cambia.'], ['Con el doble de fuerza se obtiene el doble de aceleración', 1, 'Son proporcionales.']]), capturar([
      () => { const mm = azar(2, 9), a = azar(2, 6); return { t: `Una fuerza de ${mm * a} N actúa sobre ${mm} kg. ¿Qué aceleración produce?`, c: [['a (m/s²) =', a]], pista: 'a = F/m.', e: `${mm * a}/${mm} = ${a} m/s².` }; },
      { t: '¿Cuánto pesa una persona de 60 kg?', c: [['W (N) =', 588.6]], pista: 'W = mg.', e: '60 · 9.81 = 588.6 N.' },
      { t: 'Un elevador sube con a = 2 m/s². ¿Qué marca, en newtons, la báscula bajo una persona de 50 kg?', c: [['N =', 590.5]], pista: 'N = m(g + a).', e: '50 · 11.81 = 590.5 N, más que su peso.' },
      { t: 'El mismo elevador sube a velocidad constante', c: [['N =', 490.5]], pista: 'Sin aceleración hay equilibrio.', e: 'N = mg = 490.5 N.' },
      { t: 'Un cable resiste 5000 N y levanta 400 kg. ¿Cuál es la aceleración máxima hacia arriba?', c: [['a (m/s²) =', 2.69]], pista: '5000 = 400(9.81 + a).', e: '5000/400 = 12.5 y 12.5 - 9.81 = 2.69 m/s².' }]))],
    ['Reto final', 'Mecánico de primera', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La estática estudia cuerpos', 'En equilibrio', 'Con aceleración constante', 'Que caen', 'Que giran cada vez más rápido', 'En reposo o con velocidad constante.'],
      ['La diferencia entre cinemática y cinética es que la cinética', 'Incluye las fuerzas', 'No usa el tiempo', 'Solo estudia fluidos', 'Es más antigua', 'La cinemática solo describe.'],
      ['La reacción al peso de un libro es', 'La fuerza del libro sobre la Tierra', 'La normal de la mesa', 'La fricción', 'El aire', 'Acción y reacción actúan en cuerpos distintos.'],
      ['Una caja viaja a velocidad constante. La fuerza resultante es', 'Cero', 'Igual a su peso', 'Hacia adelante', 'Imposible de saber', 'Es la primera ley.'],
      ['En la Luna, la masa de una roca', 'Es la misma que en la Tierra', 'Es seis veces menor', 'Es cero', 'Es mayor', 'Lo que cambia es el peso.'],
      ['Para calcular cuánto se flexiona una viga se usa el modelo de', 'Cuerpo deformable', 'Partícula', 'Cuerpo rígido', 'Fluido', 'El cuerpo rígido no se deforma.']])]] });
})();
