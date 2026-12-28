(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Modelo de Von Neumann', titulo: 'Un camino o dos',
  intro: 'Los programas y los datos pueden compartir la memoria o vivir separados. Descubre qué gana y qué pierde cada diseño.',
  logro: 'Explicas el programa almacenado y comparas los tres modelos.',
  niveles: [
    ['¿De qué modelo se habla?', 'Buen lector', 'Clasifica nueve afirmaciones.', 'Decide a qué modelo describe cada frase.', clasificar(['Von Neumann|Una memoria, un camino', 'Harvard|Dos memorias separadas', 'Harvard modificado|Memoria única y cachés separadas'], [
      ['Instrucciones y datos comparten todo el camino', 0, 'De ahí nace su cuello de botella.'], ['El programa vive en flash y los datos en otra RAM', 1, 'Así trabaja un microcontrolador AVR.'], ['La PC tiene caché de instrucciones y caché de datos', 2, 'Detrás hay una sola memoria principal.'], ['La computadora MINI', 0, 'Tiene una memoria de 256 bytes para todo.'], ['El espacio sobrante de programa no sirve para datos', 1, 'Las memorias no se intercambian.'],
      ['Propuesto en un informe de 1945 sobre la EDVAC', 0, 'Lo firmó John von Neumann.'], ['Une flexibilidad con lectura simultánea', 2, 'Por eso lo usan los teléfonos.'], ['Mientras viaja un dato no puede viajar una instrucción', 0, 'Solo hay un camino.'], ['Dos memorias independientes, sin memoria común', 1, 'Es el modelo Harvard puro.']])],
    ['Diseña tres productos', 'Diseñador práctico', 'Elige modelo y memoria para tres equipos.', 'Mira cuántos turnos de memoria usa cada diseño y si cumple los requisitos.', (() => {
      const N = { v: 'Von Neumann', h: 'Harvard', m: 'Harvard modificado' };
      const caso = (t, nota, inst, flex, simple, bien, e) => ({ t, nota, e, sol: { d: bien }, g: [['d', 'Modelo', [['v', N.v, 'Una memoria'], ['h', N.h, 'Dos memorias fijas'], ['m', N.m, 'Una memoria y dos cachés']]]], ver: ({ d }) => { const tu = d === 'v' ? inst * 2 : inst + 1; return { filas: [['Turnos para ' + inst + ' instrucciones con dato', tu, tu <= inst + 1 || !!simple, 'Necesita leer instrucción y dato a la vez.'], ['Instalar programas nuevos', d === 'h' ? 'Limitado' : 'Sí', d !== 'h' || !flex, 'El espacio de programa y el de datos no se pueden intercambiar.'], ['Circuito', { v: 'Muy simple', h: 'Simple', m: 'Complejo y caro' }[d], d !== 'm' || flex, 'Las cachés cuestan demasiado para este producto.']].concat(simple ? [['Una sola memoria pequeña', d === 'v' ? 'Sí' : 'No', d === 'v', 'Se pidió usar un solo chip de memoria.']] : []) }; } });
      return simular([
        caso('Control de una lavadora', 'Un solo programa que casi nunca cambia. Lee sensores y debe responder a tiempo con un chip barato.', 6, false, false, 'h', 'Harvard lee ambos a la vez y separa el programa de los datos.'),
        caso('Laptop para estudiantes', 'Instala programas de todo tipo y debe ser rápida.', 8, true, false, 'm', 'La memoria se reparte según haga falta y las cachés evitan el choque.'),
        caso('Kit didáctico de cartón y luces', 'Se armará en clase con un solo chip de memoria. La velocidad no importa.', 4, false, true, 'v', 'Con una memoria y un camino basta para aprender. Es el diseño de MINI.')]); })()],
    ['Reto final', 'Programa almacenado', 'Seis preguntas del subtema.', 'Piensa cuántos viajes hacen falta.', cuestionario([
      ['¿Cuál es la idea central del modelo de 1945?', 'Guardar el programa en la memoria', 'Usar pantallas de color', 'Conectar computadoras', 'Eliminar la CPU', 'Se llama programa almacenado.'],
      ['Con un solo camino, ¿cuántos turnos usan 5 instrucciones que leen un dato cada una?', '10', '5', '6', '25', 'Son 5 lecturas de instrucción y 5 de datos.'],
      ['¿Y con dos caminos, traslapando dato e instrucción siguiente?', '6', '10', '5', '3', 'La primera va sola y después coinciden: 5 + 1.'],
      ['¿Qué causa el cuello de botella de Von Neumann?', 'Un camino compartido hacia una memoria lenta', 'Un teclado lento', 'Demasiados registros', 'La falta de pantalla', 'La CPU espera a la memoria.'],
      ['¿En qué orden se ejecutan las instrucciones?', 'Una tras otra, salvo que haya un salto', 'Al azar', 'De la más larga a la más corta', 'Todas a la vez', 'El contador de programa lleva la cuenta.'],
      ['¿Por qué un Arduino Uno no puede llevar 20 KB de datos a su RAM?', 'Su RAM es de 2 KB', 'No tiene memoria', 'Solo acepta texto', 'Necesita internet', 'Sus 32 KB de flash son para el programa.']])]] });
})();
