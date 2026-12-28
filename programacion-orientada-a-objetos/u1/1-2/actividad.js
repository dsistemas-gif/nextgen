(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '1.2', unidad: 'Unidad I. Introducción a la POO', tema: 'Conceptos básicos', titulo: 'Clase u objeto',
  intro: 'La biblioteca está llena de clases, objetos, atributos y métodos. Pon cada cosa en su sitio.',
  logro: 'Distingues clase, objeto, atributo y método, y detectas fichas mal hechas.',
  niveles: [
    ['Cada cosa por su nombre', 'Buen ojo', 'Clasifica ocho elementos.', 'Busca pistas: sustantivo común, caso concreto, característica o verbo.', clasificar(['Clase|Una plantilla', 'Objeto|Un caso concreto', 'Atributo|Un dato', 'Método|Una operación'], [
      ['Libro', 0, 'Es la descripción general.'], ['El ejemplar 14 de Pedro Páramo', 1, 'Es un ejemplar concreto.'], ['paginas', 2, 'Es una característica que guarda un valor.'], ['renovar()', 3, 'Es un verbo: algo que se hace.'],
      ['Socio', 0, 'Describe a cualquier persona inscrita.'], ['Ana Ruiz, credencial 14', 1, 'Es una persona concreta.'], ['fechaLimite', 2, 'Es un dato del préstamo.'], ['estaVencido()', 3, 'Responde una pregunta con los datos del objeto.']])],
    ['Fichas con errores', 'Corrector', 'Encuentra cinco fallas en dos fichas.', 'Toca cada línea que tenga un problema.', encontrar([
      { t: 'Clase para una veterinaria', bien: 'Esa línea está bien.', html: lineas(['a:Clase: Firulais', 'Atributo: nombre', 'Atributo: especie', 'b:Atributo: vacunar', 'Método: cumplirAnios()']), fallas: { a: { n: 'Es un objeto', e: 'La clase es Mascota. Firulais es una de ellas.' }, b: { n: 'Es un método', e: 'Vacunar es una acción y no una característica.' } } },
      { t: 'Clase para un cine', bien: 'Esa línea está bien.', html: lineas(['Clase: Funcion', 'Atributo: pelicula', 'a:Atributo: las 19:30', 'Atributo: sala', 'b:Método: butacasLibres = 45', 'c:Atributo: colorDeOjosDelGerente', 'Método: venderBoleto()']), fallas: { a: { n: 'Es un valor', e: 'El atributo es hora. Las 19:30 es su valor en un objeto.' }, b: { n: 'Es un atributo con valor', e: 'Guarda un número. El método sería contarButacasLibres().' }, c: { n: 'Dato que no importa', e: 'Abstraer es omitir lo que no sirve al problema.' } } }])],
    ['Reto final', 'Modelador', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es una instancia?', 'Un objeto creado a partir de una clase', 'Una copia del programa', 'Un método sin nombre', 'Un tipo de error', 'Objeto e instancia se usan como sinónimos.'],
      ['¿Qué es el estado de un objeto?', 'Los valores de sus atributos en un momento', 'El país donde se usa', 'La lista de sus métodos', 'Su nombre', 'Si un valor cambia, cambia su estado.'],
      ['Dos libros tienen el mismo título y páginas. ¿Son el mismo objeto?', 'No, cada uno tiene su identidad', 'Sí, siempre', 'Solo si son nuevos', 'Solo en Java', 'Uno puede estar prestado y el otro no.'],
      ['¿Qué pilar consiste en quedarse con lo esencial?', 'Abstracción', 'Herencia', 'Polimorfismo', 'Compilación', 'El color de ojos de un socio no importa para prestar libros.'],
      ['¿Qué pilar protege los datos?', 'Encapsulamiento', 'Abstracción', 'Herencia', 'Polimorfismo', 'Los datos se usan por medio de operaciones con reglas.'],
      ['En un enunciado, los verbos suelen convertirse en...', 'Métodos', 'Clases', 'Atributos', 'Objetos', 'Prestar, devolver y renovar son métodos.']])]] });
})();
