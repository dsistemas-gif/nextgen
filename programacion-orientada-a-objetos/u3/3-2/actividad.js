(() => {
const { actividad, clasificar, cuestionario, simular, ficha, cod } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Herencia', tema: 'Herencia simple y múltiple', titulo: 'El dilema del diamante',
  intro: 'Dos padres, dos respuestas distintas. Averigua cómo decide cada lenguaje.',
  logro: 'Reconoces las formas de herencia y conoces la solución de Java, C++ y Python.',
  niveles: [
    ['Formas de herencia', 'Clasificador', 'Clasifica ocho jerarquías.', 'Cuenta cuántas bases directas tiene cada clase.', clasificar(['Simple|Una base y una derivada', 'Multinivel|Una cadena', 'Jerárquica|Varias derivadas de una base', 'Múltiple|Varias bases directas'], [
      ['Libro hereda de Material', 0, 'Una base y una derivada.'], ['Audiolibro hereda de Libro, y Libro de Material', 1, 'Es una cadena de tres clases.'], ['Libro, Revista y Video heredan de Material', 2, 'Tres clases comparten la misma base.'], ['En Python: class Audiolibro(Libro, Audio)', 3, 'Tiene dos bases directas.'],
      ['Perro hereda de Mamifero, y Mamifero de Animal', 1, 'Hay tres niveles.'], ['En C++: class Anfibio : public Auto, public Lancha', 3, 'Dos clases después de los dos puntos.'], ['Cuadrado y Circulo heredan de Figura', 2, 'Una base con varias derivadas.'], ['Gerente hereda de Empleado', 0, 'Es el caso más sencillo.']])],
    ['¿Lo permite el lenguaje?', 'Intérprete', 'Resuelve tres diseños.', 'Combina lenguaje y declaración. El resultado cambia al instante.', (() => {
      const L = [['java', 'Java'], ['cpp', 'C++'], ['py', 'Python']], N = { java: 'Java', cpp: 'C++', py: 'Python' };
      return simular([
        { t: 'Un audiolibro en Java que sea libro y se pueda reproducir', nota: 'Java admite una sola clase base.', g: [['a', 'Después de extends', [['libro', 'Libro'], ['dos', 'Libro, Audio']]], ['b', 'Después de implements', [['nada', 'Nada'], ['rep', 'Reproducible', 'Es una interfaz'], ['aud', 'Audio', 'Es una clase']]]], sol: { a: 'libro', b: 'rep' }, e: 'Una clase base y las interfaces que hagan falta.',
          ver: ({ a, b }) => ({ html: cod(`class Audiolibro extends ${a === 'dos' ? 'Libro, Audio' : 'Libro'}${b === 'nada' ? '' : ' implements ' + (b === 'rep' ? 'Reproducible' : 'Audio')} { ... }`), filas: [['Una sola clase base', a === 'libro' ? 'Sí' : 'No', a === 'libro', 'Java no compila con dos clases en extends.'], ['implements recibe una interfaz', b === 'aud' ? 'No' : 'Sí', b !== 'aud', 'Audio es una clase. Con implements solo van interfaces.'], ['Se puede reproducir', b === 'rep' ? 'Sí' : 'No', b === 'rep', 'Falta la capacidad de reproducirse.']] }) },
        { t: 'En Python, ficha() debe responder "audio"', nota: 'Libro responde "libro" y Audio responde "audio". Audiolibro no define ficha().', g: [['o', 'Bases de Audiolibro', [['la', 'class Audiolibro(Libro, Audio)'], ['al', 'class Audiolibro(Audio, Libro)'], ['l', 'class Audiolibro(Libro)']]]], sol: { o: 'al' }, e: 'Python busca en el orden en que escribiste las bases.',
          ver: ({ o }) => ({ filas: [['Orden de búsqueda', { la: 'Audiolibro, Libro, Audio', al: 'Audiolibro, Audio, Libro', l: 'Audiolibro, Libro' }[o]], ['Audiolibro().ficha()', o === 'al' ? 'audio' : 'libro', o === 'al', 'La primera versión encontrada es la de Libro.']] }) },
        { t: 'Elige un lenguaje que herede de dos clases y busque en un orden fijo sin intervención', nota: 'El equipo no quiere escribir reglas adicionales para el diamante.', g: [['l', 'Lenguaje', L]], sol: { l: 'py' }, e: 'El orden de Python se llama MRO.',
          ver: ({ l }) => ({ filas: [['Lenguaje', N[l]], ['Herencia múltiple de clases', l === 'java' ? 'No' : 'Sí', l !== 'java', 'Java solo admite una clase base.'], ['Resuelve el orden por su cuenta', l === 'py' ? 'Sí' : 'No', l === 'py', 'En C++ quien programa indica qué versión usar.']] }) }]); })()],
    ['Reto final', 'Diamante pulido', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué provoca el problema del diamante?', 'Heredar de dos clases con un ancestro común', 'Tener muchas subclases', 'Usar interfaces', 'Olvidar un constructor', 'Hay dos caminos hacia el mismo ancestro.'],
      ['¿Cómo evita Java el diamante entre clases?', 'Solo permite una clase base', 'Elige al azar', 'Usa la clase más corta', 'Prohíbe la herencia', 'Para lo demás están las interfaces.'],
      ['¿Qué es el MRO?', 'El orden en que Python busca un método', 'Un tipo de interfaz', 'Un compilador', 'Una clase base', 'Se consulta con Clase.mro().'],
      ['¿Cuántas interfaces puede implementar una clase de Java?', 'Varias', 'Solo una', 'Ninguna si ya hereda', 'Exactamente dos', 'Se separan con comas.'],
      ['¿Qué responde new Audiolibro() instanceof Material si hay una cadena de herencia?', 'true', 'false', 'No compila', 'null', 'Todo lo que está más arriba en la cadena también cuenta.'],
      ['Un dron es una aeronave y lleva cámara. ¿Qué diseño conviene en Java?', 'Heredar de Aeronave y tener una Camara', 'Heredar de las dos', 'Heredar solo de Camara', 'Copiar el código de las dos', 'La cámara es una parte.']])]] });
})();
