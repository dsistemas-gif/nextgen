(() => {
const { actividad, clasificar, cuestionario, predecir } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Clases y Objetos', tema: 'Definición de clases y objetos', titulo: 'Fábrica de objetos',
  intro: 'Lee código real de Java, sigue las referencias y descubre qué objeto cambia en cada caso.',
  logro: 'Creas objetos y sabes a cuál apunta cada variable.',
  niveles: [
    ['Partes de una clase', 'Buen lector', 'Clasifica ocho fragmentos.', 'Observa la sintaxis: tipos, paréntesis y la palabra new.', clasificar(['Atributo|Dato del objeto', 'Método|Operación', 'Creación|Nace un objeto', 'Uso|Se accede a un miembro'], [
      ['String titulo;', 0, 'Declara un dato con su tipo.'], ['void describir() { ... }', 1, 'Tiene tipo de retorno, nombre y paréntesis.'], ['new Libro()', 2, 'El operador new crea el objeto.'], ['a.paginas = 132;', 3, 'Con el punto se llega al atributo de un objeto.'],
      ['int paginas;', 0, 'Declara un dato entero.'], ['boolean estaVencido() { ... }', 1, 'Devuelve verdadero o falso.'], ['Socio s = new Socio();', 2, 'Crea un socio y guarda su referencia.'], ['a.describir();', 3, 'Se llama a un método del objeto.']])],
    ['¿Qué imprime?', 'Mente de JVM', 'Predice cuatro programas.', 'Dibuja las flechas en papel antes de responder.', predecir('class Libro { String titulo; int paginas; }', [
      ['Libro a = new Libro();\na.titulo = "Aura";\nLibro b = a;\nb.titulo = "Rayuela";\nSystem.out.println(a.titulo);', 'Rayuela', 'Aura', 'null', 'No compila', 'a y b apuntan al mismo objeto.'],
      ['Libro a = new Libro();\nSystem.out.println(a.titulo + " " + a.paginas);', 'null 0', 'Nada', '0 null', 'titulo paginas', 'Los atributos sin asignar valen null y 0.'],
      ['Libro a = new Libro();\nLibro b = new Libro();\na.paginas = 62;\nb.paginas = 62;\nSystem.out.println(a == b);', 'false', 'true', '62', 'null', 'Tienen los mismos valores, pero son dos objetos.'],
      ['Libro a = new Libro();\nLibro b = new Libro();\na.paginas = 10;\nb.paginas = 20;\na = b;\nb.paginas = 30;\nSystem.out.println(a.paginas);', '30', '10', '20', '0', 'Desde a = b, las dos variables apuntan al segundo objeto.']])],
    ['Reto final', 'Fabricante', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué guarda una variable de tipo clase?', 'Una referencia al objeto', 'El objeto completo', 'El nombre de la clase', 'Una copia del código', 'Por eso dos variables pueden apuntar al mismo objeto.'],
      ['¿Qué pasa al llamar a un método con una variable que vale null?', 'Ocurre un NullPointerException', 'Se crea un objeto', 'Devuelve cero', 'No pasa nada', 'No hay objeto que reciba la llamada.'],
      ['¿Cómo comparas el contenido de dos textos?', 'Con equals', 'Con ==', 'Con =', 'Con new', 'El operador == compara referencias.'],
      ['¿Cuál nombre de clase sigue la convención de Java?', 'PrestamoVencido', 'prestamo_vencido', 'prestamoVencido', 'PRESTAMOVENCIDO', 'Las clases empiezan con mayúscula en cada palabra.'],
      ['¿Quién libera los objetos que ya nadie usa?', 'El recolector de basura', 'El compilador', 'La persona usuaria', 'El método main', 'Forma parte de la JVM.'],
      ['¿Cuál es el valor inicial de un atributo boolean?', 'false', 'true', 'null', '0', 'Las variables locales, en cambio, no tienen valor inicial.']])]] });
})();
