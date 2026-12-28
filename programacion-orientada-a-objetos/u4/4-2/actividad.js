(() => {
const { actividad, clasificar, cuestionario } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Polimorfismo', tema: 'Sobrecarga de métodos', titulo: '¿Cuál método?',
  intro: 'Varios métodos comparten nombre y solo uno contesta. Piensa como el compilador.',
  logro: 'Sabes qué versión elige el compilador y qué sobrecargas son válidas.',
  niveles: [
    ['El compilador elige', 'Operador', 'Relaciona ocho llamadas.', 'Primero se busca el tipo exacto y después una conversión.', clasificar(['ver(int n)|Un entero', 'ver(double n)|Un decimal', 'ver(String s)|Un texto', 'ver(int a, int b)|Dos enteros'], [
      ['ver(5)', 0, 'El tipo coincide exactamente.'], ['ver(5.0)', 1, 'Un número con punto es double.'], ['ver("5")', 2, 'Las comillas lo hacen texto.'], ['ver(5, 5)', 3, 'Es la única versión con dos parámetros.'],
      ["ver('A')", 0, 'Un char se convierte en int, porque no hay versión para char.'], ['ver(10L)', 1, 'Un long no cabe en int sin pérdida, así que pasa a double.'], ['ver("a" + 1)', 2, 'La concatenación produce un texto.'], ['ver(7 / 2)', 0, 'La división de dos enteros es un entero.']])],
    ['¿Se vale?', 'Árbitro', 'Juzga ocho parejas en la misma clase.', 'El tipo de retorno y los nombres de los parámetros no distinguen.', clasificar(['Válida|Los parámetros son distintos', 'No compila|La firma se repite'], [
      ['buscar(int) y buscar(String)', 0, 'Cambia el tipo.'], ['int total(int n) y double total(int n)', 1, 'El retorno no distingue.'], ['prestar(Socio) y prestar(Socio, int)', 0, 'Cambia la cantidad.'], ['sumar(int a, int b) y sumar(int x, int y)', 1, 'El nombre de los parámetros no cuenta.'],
      ['enviar(String, int) y enviar(int, String)', 0, 'Cambia el orden de los tipos.'], ['public void abrir() y private void abrir()', 1, 'El modificador de acceso no distingue.'], ['Libro(String) y Libro(String, int)', 0, 'Los constructores también se sobrecargan.'], ['static void ir(int n) y void ir(int n)', 1, 'static no forma parte de la firma.']])],
    ['Reto final', 'Mente de compilador', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué forma la firma de un método?', 'Su nombre y los tipos de sus parámetros, en orden', 'Su retorno y su acceso', 'Su nombre y sus comentarios', 'Los nombres de sus parámetros', 'El tipo de retorno no participa.'],
      ['Existen ver(int, double) y ver(double, int). ¿Qué pasa con ver(1, 1)?', 'No compila por ambigua', 'Elige la primera', 'Elige la segunda', 'Ejecuta las dos', 'Ninguna es más específica que la otra.'],
      ['¿Qué método de Java está sobrecargado?', 'System.out.println', 'main', 'getClass', 'Ninguno', 'Acepta int, double, String, char y más.'],
      ['¿Cuándo conviene sobrecargar?', 'Cuando todas las versiones hacen lo mismo con datos distintos', 'Cuando los métodos hacen cosas distintas', 'Siempre que se pueda', 'Para ahorrar memoria', 'Si hacen cosas distintas, merecen otro nombre.'],
      ['¿Cómo se evita repetir código entre versiones?', 'La versión corta llama a la completa', 'Se copia y se pega', 'Se borra una', 'Se usa static final', 'La regla queda en un solo método.'],
      ['¿Qué recurso usa Python en lugar de sobrecarga?', 'Parámetros con valor por omisión', 'Interfaces', 'Punteros', 'Macros', 'La segunda definición con el mismo nombre reemplaza a la primera.']])]] });
})();
