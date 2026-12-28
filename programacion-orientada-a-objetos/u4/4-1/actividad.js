(() => {
const { actividad, clasificar, cuestionario, predecir } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Polimorfismo', tema: 'Concepto de polimorfismo', titulo: 'Muchas formas',
  intro: 'La misma orden y respuestas distintas. Reconoce el polimorfismo y predice qué contesta cada objeto.',
  logro: 'Reconoces el polimorfismo en situaciones reales y en código.',
  niveles: [
    ['¿Hay polimorfismo?', 'Observador', 'Clasifica ocho situaciones.', 'Busca un mismo mensaje con respuestas distintas.', clasificar(['Sí hay|Un mensaje, varias respuestas', 'No hay|Falta la variedad o el mensaje común'], [
      ['Le pides calcularCosto() a envíos de moto y de barco, y cada uno cobra a su manera', 0, 'Mismo mensaje y distinta respuesta.'], ['Un ciclo suma los números de un arreglo', 1, 'Todos los elementos se tratan igual.'], ['pagar() funciona con tarjeta, efectivo o vale', 0, 'Cada forma de pago responde distinto.'], ['Un if revisa si es libro, revista o video para calcular los días', 1, 'Decide un condicional y no el objeto.'],
      ['Cada figura sabe calcular su área con area()', 0, 'El círculo y el cuadrado usan fórmulas distintas.'], ['Dos objetos Libro tienen títulos diferentes', 1, 'Cambian los datos y no el comportamiento.'], ['reproducir() suena en un audio y muestra imagen en un video', 0, 'La respuesta depende del objeto.'], ['Una función convierte metros a pies', 1, 'Solo tiene una forma.']])],
    ['¿Qué imprime la lista?', 'Oído fino', 'Predice cuatro programas.', 'Fíjate en la clase con que se creó cada objeto.', predecir('class Material { int dias() { return 7; } }\nclass Revista extends Material {\n    @Override int dias() { return 3; }\n}\nclass Video extends Material {\n    @Override int dias() { return 2; }\n}', [
      ['Material[] m = { new Material(), new Revista(), new Video() };\nfor (Material x : m) System.out.print(x.dias() + " ");', '7 3 2', '7 7 7', '2 3 7', 'No compila', 'Cada objeto responde con su versión.'],
      ['Material[] m = { new Video(), new Video(), new Revista() };\nint s = 0;\nfor (Material x : m) s += x.dias();\nSystem.out.println(s);', '7', '21', '8', '9', 'Son 2 + 2 + 3.'],
      ['Material a = new Revista();\na = new Video();\nSystem.out.println(a.dias());', '2', '3', '7', '5', 'Importa el objeto al que apunta ahora.'],
      ['Material a = new Material();\nMaterial b = new Revista();\nSystem.out.println(a.dias() - b.dias());', '4', '0', '10', '-4', 'Es 7 menos 3.']])],
    ['Reto final', 'Polimorfo', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es el polimorfismo?', 'Que un mismo mensaje obtenga respuestas distintas según el objeto', 'Que un objeto cambie de clase', 'Que una clase tenga muchos atributos', 'Que haya muchos archivos', 'La palabra significa muchas formas.'],
      ['¿Qué tres elementos necesita el polimorfismo por herencia?', 'Un tipo común, métodos sobrescritos y una referencia al tipo común', 'Tres clases, tres objetos y tres métodos', 'Un if, un for y un while', 'Un constructor, un getter y un setter', 'Si falta uno, no se obtiene el efecto.'],
      ['¿Qué ventaja da al agregar un nuevo tipo de material?', 'El código que recorre la lista no cambia', 'El programa deja de compilar', 'Hay que editar todos los if', 'Se borran los demás tipos', 'Solo se escribe la clase nueva.'],
      ['La sobrecarga se resuelve...', 'Al compilar', 'Al ejecutar', 'Al imprimir', 'Al instalar Java', 'Por eso se llama polimorfismo estático.'],
      ['La sobrescritura se resuelve...', 'Al ejecutar', 'Al escribir', 'Al compilar', 'Nunca', 'Se necesita conocer el objeto real.'],
      ['¿Qué señal en el código sugiere usar polimorfismo?', 'Un if que pregunta el tipo en varios lugares', 'Un método corto', 'Un atributo privado', 'Un comentario', 'Cada rama puede volverse un método de su clase.']])]] });
})();
