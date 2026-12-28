(() => {
const { actividad, cuestionario, ordenar, encontrar, lineas } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción a la POO', tema: 'Java, C++ y Python', titulo: 'Primer programa',
  intro: 'Acompaña a tu código desde el editor hasta la pantalla y repara lo que no compila.',
  logro: 'Conoces el camino del código, lees errores y comparas tres lenguajes.',
  niveles: [
    ['Del código a la pantalla', 'Compilador', 'Ordena dos procesos.', 'Elige el paso que sigue.', ordenar([
      ['Un programa en Java', 'Tienes una idea', 'Aparece el resultado', 'Primero se escribe, luego se compila y al final se ejecuta.', [
        ['Escribir Hola.java', 'El archivo se llama igual que la clase pública.'], ['Ejecutar javac Hola.java', 'El compilador revisa el código.'], ['Se crea Hola.class con bytecode', 'Es el resultado de compilar.'], ['Ejecutar java Hola', 'Se llama a la máquina virtual.'], ['La JVM inicia por el método main', 'Es el punto de entrada.']]],
      ['Corregir un error de compilación', 'El compilador se queja', 'El programa compila', 'Lee antes de cambiar algo.', [
        ['Leer el archivo y el número de línea', 'El mensaje dice dónde buscar.'], ['Leer la descripción del error', 'Dice qué esperaba el compilador.'], ['Corregir solo ese error', 'Un error suele provocar otros.'], ['Volver a compilar', 'Muchos de los demás habrán desaparecido.']]]])],
    ['Taller de reparación', 'Lector de errores', 'Encuentra siete errores en dos programas.', 'Toca cada línea que impide compilar.', encontrar([
      { t: 'Archivo Saludo.java', bien: 'Esa línea es correcta.', html: lineas(['a:public class saludo {', 'b:    public static void main(string[] args) {', '        String nombre = "Ana";', 'c:        System.out.println("Hola, " + nombre)', '    }', '}']), fallas: { a: { n: 'Nombre distinto al archivo', e: 'La clase pública debe llamarse Saludo, con mayúscula.' }, b: { n: 'Java distingue mayúsculas', e: 'El tipo es String, no string.' }, c: { n: 'Falta el punto y coma', e: 'Cada instrucción termina con punto y coma.' } } },
      { t: 'Archivo Suma.java', bien: 'Esa línea es correcta.', html: lineas(['public class Suma {', '    public static void main(String[] args) {', 'a:        int a = "5";', '        int b = 3;', 'b:        int total = a + c;', 'c:        system.out.println(total);', 'd:    ]', '}']), fallas: { a: { n: 'Tipo incompatible', e: '"5" es un texto. Un int se escribe sin comillas.' }, b: { n: 'Variable que no existe', e: 'Nunca se declaró c. Se quería usar b.' }, c: { n: 'System va con mayúscula', e: 'Es el nombre de una clase.' }, d: { n: 'Cierre equivocado', e: 'Un bloque se cierra con llave y no con corchete.' } } }])],
    ['Reto final', 'Políglota', 'Seis preguntas sobre tres lenguajes.', 'Compara Java, C++ y Python.', cuestionario([
      ['¿Qué ejecuta el bytecode de Java?', 'La máquina virtual (JVM)', 'El procesador, sin ayuda', 'El navegador', 'El editor', 'Por eso el mismo archivo .class sirve en varios sistemas.'],
      ['¿Qué lenguaje no declara el tipo de cada variable?', 'Python', 'Java', 'C++', 'Los tres lo declaran', 'Python tiene tipos dinámicos.'],
      ['¿En cuál quien programa controla la memoria?', 'C++', 'Java', 'Python', 'En ninguno', 'Java y Python la administran de forma automática.'],
      ['¿Cuál no permite heredar de varias clases?', 'Java', 'C++', 'Python', 'Los tres lo permiten', 'Java usa interfaces para esos casos.'],
      ['¿Qué incluye el JDK?', 'El compilador, la JVM y herramientas', 'Solo un editor de texto', 'Una base de datos', 'Un antivirus', 'Es lo que se instala para desarrollar.'],
      ['¿Qué ventaja da revisar los tipos al compilar?', 'Muchos errores aparecen antes de ejecutar', 'El programa se escribe solo', 'No hace falta probar', 'El archivo pesa menos', 'Aun así se necesitan pruebas: compilar no significa que sea correcto.']])]] });
})();
