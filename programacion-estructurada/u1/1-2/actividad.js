(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Lenguajes y paradigmas', titulo: 'Familia de lenguajes',
  intro: 'Del cero y uno a los lenguajes que usamos hoy. Encuentra el nivel y el estilo de cada uno.',
  logro: 'Distingues niveles de lenguaje, traductores y paradigmas.',
  niveles: [
    ['Cerca o lejos de la máquina', 'Traductor', 'Clasifica ocho elementos por nivel.', 'Decide a qué nivel pertenece cada elemento.', clasificar(['Máquina|Instrucciones binarias', 'Bajo nivel|Ensamblador', 'Alto nivel|Se parece al problema'], [
      ['total = a + b;', 2, 'Es una instrucción de C.'], ['10111000 00000101', 0, 'El procesador la ejecuta sin traducir.'], ['mov eax, 5', 1, 'El ensamblador usa nombres cortos para instrucciones de máquina.'], ['Python', 2, 'Se lee casi como inglés.'],
      ['add eax, b', 1, 'Una instrucción de ensamblador equivale casi a una de máquina.'], ['Lo único que entiende directamente el procesador', 0, 'Todo lo demás se traduce.'], ['Java', 2, 'Es independiente del procesador.'], ['printf("Hola");', 2, 'Una sola línea que se convierte en muchas instrucciones.']])],
    ['Cada quien con su estilo', 'Paradigmas', 'Relaciona ocho descripciones.', '¿Qué paradigma describe?', clasificar(['Estructurado|C, Pascal', 'Orientado a objetos|Java, C++', 'Declarativo|SQL'], [
      ['Usa secuencia, selección e iteración', 0, 'Son sus tres estructuras.'], ['Reúne datos y acciones en objetos', 1, 'Un objeto combina ambas cosas.'], ['Se dice qué se quiere y no cómo obtenerlo', 2, 'SQL pide datos sin explicar el recorrido.'], ['Divide el programa en funciones', 0, 'Es el tema de la Unidad IV.'],
      ['Evita los saltos con goto', 0, 'Dijkstra lo recomendó en 1968.'], ['Define clases como Cliente o Factura', 1, 'Las clases son moldes de objetos.'], ['SELECT nombre FROM alumno', 2, 'Es una consulta declarativa.'], ['Es el que se estudia en este libro', 0, 'Lo practicamos con C.']])],
    ['Reto final', 'Políglota', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué hace un compilador?', 'Traduce todo el programa antes de ejecutarlo', 'Ejecuta línea por línea sin traducir', 'Corrige los errores de lógica', 'Dibuja el diagrama', 'C se compila y el resultado es un ejecutable.'],
      ['¿Qué demostraron Böhm y Jacopini en 1966?', 'Que bastan tres estructuras para cualquier algoritmo', 'Que C es el mejor lenguaje', 'Que los programas no tienen errores', 'Que goto es indispensable', 'Secuencia, selección e iteración.'],
      ['¿Por qué se critica goto?', 'Porque hace difícil seguir el orden del programa', 'Porque es lento', 'Porque no existe en C', 'Porque gasta memoria', 'Existe en C, pero se evita.'],
      ['Un microcontrolador tiene muy poca memoria. ¿Qué lenguaje conviene?', 'C', 'SQL', 'HTML', 'Ninguno', 'C genera programas pequeños y rápidos.'],
      ['¿Qué tienen en común los bloques estructurados?', 'Una entrada y una salida', 'Siempre repiten', 'Nunca deciden', 'No usan variables', 'Por eso se pueden encadenar y anidar.']])]] });
})();
