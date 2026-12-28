(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a la POO', tema: 'Paradigmas', titulo: 'Detective de paradigmas',
  intro: 'Cada fragmento deja una pista sobre la forma de pensar de quien lo escribió. Descubre el paradigma.',
  logro: 'Reconoces los paradigmas y sabes cuándo conviene cada uno.',
  niveles: [
    ['Huellas en el código', 'Ojo clínico', 'Reconoce ocho fragmentos.', 'Decide a qué paradigma pertenece cada descripción.', clasificar(['Estructurado|Funciones y pasos', 'Orientado a objetos|Objetos que colaboran', 'Funcional|Funciones sin efectos', 'Lógico|Hechos y reglas'], [
      ['calcularMulta(dias) recibe un número y sigue tres pasos', 0, 'Es una función que recibe datos sueltos.'],
      ['prestamo.multa() responde con sus propios datos', 1, 'El objeto guarda el retraso y conoce la regla.'],
      ['ventas, filtrar mayores de 1000, sumar', 2, 'Es una cadena de funciones que no modifica la lista original.'],
      ['abuelo(X, Z) si padre(X, Y) y padre(Y, Z)', 3, 'Se escribe una regla y el sistema deduce la respuesta.'],
      ['Un ciclo recorre un arreglo y acumula en una variable', 0, 'Usa secuencias, ciclos y variables que cambian.'],
      ['Socio, Libro y Prestamo se envían mensajes', 1, 'Son objetos que colaboran.'],
      ['Una función que siempre da lo mismo con la misma entrada y no cambia nada externo', 2, 'Es una función pura.'],
      ['Se declaran hechos: libro(aura). prestado(aura, ana).', 3, 'Los hechos y las reglas son la base del paradigma lógico.']])],
    ['Línea del tiempo', 'Cronista', 'Ordena una historia y un método de decisión.', 'Elige siempre lo que sigue.', ordenar([
      ['Tres décadas de ideas', 'Empieza en los años sesenta', 'Termina en los noventa', 'Piensa cuál idea necesitó de la anterior.', [
        ['Simula aparece en Noruega para simular sistemas', 'Dahl y Nygaard publicaron su artículo en 1966.'], ['Alan Kay y su equipo desarrollan Smalltalk', 'Fue en los años setenta.'], ['Floyd dedica su conferencia del premio Turing a los paradigmas', 'Se publicó en 1979.'], ['Se publica el catálogo de 23 patrones de diseño', 'Gamma, Helm, Johnson y Vlissides, 1994.']]],
      ['Cómo elegir un enfoque', 'Recibes un problema', 'Empiezas a programar', 'Primero se entiende y al final se decide.', [
        ['Describir el problema sin hablar de código', 'Sin entenderlo, cualquier elección es una apuesta.'], ['Buscar si hay entidades con datos y reglas propias', 'Si las hay, la POO es buena candidata.'], ['Comparar dos enfoques con un caso pequeño', 'Un ejemplo breve muestra las diferencias.'], ['Elegir y anotar el motivo', 'La razón servirá cuando alguien pregunte.']]]])],
    ['Reto final', 'Caso resuelto', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué es un paradigma de programación?', 'Una forma de organizar la solución', 'Un lenguaje moderno', 'Un tipo de computadora', 'Un error de diseño', 'Un mismo lenguaje puede admitir varios.'],
      ['¿A qué familia pertenece SQL?', 'Declarativa', 'Imperativa', 'Estructurada', 'Orientada a objetos', 'Dices qué quieres y el sistema decide cómo obtenerlo.'],
      ['¿Qué junta la POO en una misma pieza?', 'Los datos y las operaciones que los usan', 'Los errores y los comentarios', 'El teclado y la pantalla', 'Dos lenguajes', 'Esa pieza es el objeto.'],
      ['Conviertes Celsius a Fahrenheit. ¿Qué basta?', 'Una función', 'Una jerarquía de clases', 'Un patrón de diseño', 'Una base de hechos', 'Es una fórmula sin entidades.'],
      ['¿Qué significa que Python sea multiparadigma?', 'Que admite varios estilos', 'Que funciona en muchos países', 'Que tiene varios compiladores', 'Que no usa objetos', 'Puedes combinar funciones, objetos y estilo funcional.'],
      ['¿Qué problema aparece cuando muchas funciones cambian las mismas variables globales?', 'Un cambio pequeño rompe partes lejanas', 'El programa deja de compilar siempre', 'La pantalla se apaga', 'Se pierde la conexión', 'Nadie sabe quién modificó el dato.']])]] });
})();
