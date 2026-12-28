(() => {
const { actividad, clasificar, cuestionario, predecir } = DIN;
actividad({ id: '4.3', unidad: 'Unidad IV. Polimorfismo', tema: 'Polimorfismo por sobrescritura', titulo: 'Listas sin preguntas',
  intro: 'Una lista mezclada, un solo ciclo y ningún if. Descubre qué se ejecuta y qué no compila.',
  logro: 'Usas la ligadura dinámica y evitas conversiones peligrosas.',
  niveles: [
    ['¿Qué imprime?', 'Mente de JVM', 'Predice cuatro programas.', 'La variable dice qué se puede pedir. El objeto decide cómo responde.', predecir('class Envio {\n    double costo() { return 100; }\n    String nota() { return "Total " + costo(); }\n}\nclass Moto extends Envio {\n    @Override double costo() { return 60; }\n}\nclass Barco extends Envio {\n    @Override double costo() { return super.costo() * 3; }\n}', [
      ['Envio e = new Moto();\nSystem.out.println(e.costo());', '60.0', '100.0', '60', 'No compila', 'Responde Moto y el tipo double se muestra con decimal.'],
      ['System.out.println(new Barco().nota());', 'Total 300.0', 'Total 100.0', 'Total 60.0', 'Total costo()', 'nota está en Envio, pero costo() se busca en Barco.'],
      ['Envio[] es = { new Moto(), new Barco() };\ndouble t = 0;\nfor (Envio e : es) t += e.costo();\nSystem.out.println(t);', '360.0', '200.0', '160.0', '100.0', 'Son 60 + 300.'],
      ['Envio e = new Barco();\nif (e instanceof Moto) System.out.println("moto");\nelse System.out.println("otro");', 'otro', 'moto', 'null', 'No compila', 'El objeto es un Barco.']])],
    ['¿Compila o falla?', 'Inspector', 'Clasifica ocho líneas.', 'Video hereda de Material y agrega getMinutos(). Se declaró: Material m = new Video(); Material r = new Material();', clasificar(['Funciona|Compila y se ejecuta', 'No compila|Lo detiene el compilador', 'Falla al ejecutar|Lanza una excepción'], [
      ['m.getMinutos();', 1, 'Material no declara getMinutos.'], ['Video v = (Video) m;', 0, 'El objeto sí es un Video.'], ['Video v = (Video) r;', 2, 'r es un Material común: ClassCastException.'], ['Material x = new Video();', 0, 'Un video es un material.'],
      ['Video y = new Material();', 1, 'No todo material es un video.'], ['if (m instanceof Video v) v.getMinutos();', 0, 'Pregunta antes de convertir.'], ['String s = m;', 1, 'Un Material no es un String.'], ['((Video) m).getMinutos();', 0, 'La conversión es válida y después se llama.']])],
    ['Reto final', 'Sin condicionales', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es la ligadura dinámica?', 'Decidir al ejecutar qué versión del método se usa', 'Unir dos archivos', 'Conectar una base de datos', 'Elegir la sobrecarga al compilar', 'Se usa la clase real del objeto.'],
      ['¿Qué determina qué métodos puedes llamar?', 'El tipo de la variable', 'El tamaño del objeto', 'El nombre de la variable', 'El orden de los atributos', 'El objeto determina cuál versión se ejecuta.'],
      ['Una subclase cambia cobrar() para que nunca cobre y nadie lo sepa. ¿Qué pasa?', 'Rompe lo que prometía la base', 'Es buen polimorfismo', 'No compila', 'Mejora el rendimiento', 'Una subclase debe poder sustituir a la base sin sorpresas.'],
      ['¿Qué lanza una conversión incorrecta?', 'ClassCastException', 'NullPointerException', 'IOException', 'Nada', 'Por eso se pregunta antes con instanceof.'],
      ['Agregas la clase Bicicleta a los envíos. ¿Qué modificas en el ciclo que suma costos?', 'Nada', 'Un if más', 'El tipo de la lista', 'Todo el ciclo', 'Bicicleta es un Envio y responde costo().'],
      ['¿Es posible sobrescribir un método static?', 'No, se elige por el tipo escrito en el código', 'Sí, igual que los demás', 'Solo con super', 'Solo en Object', 'Los métodos static no usan ligadura dinámica.']])]] });
})();
