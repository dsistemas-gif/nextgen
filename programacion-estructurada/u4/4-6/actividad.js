(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '4.6', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Reutilización', titulo: 'Una vez y para siempre',
  intro: 'Si copias y pegas código, también copias sus errores. Hay una manera mejor.',
  logro: 'Detectas código repetido y lo conviertes en una función reutilizable.',
  niveles: [
    ['Cada cosa en su archivo', 'Orden en casa', 'Clasifica ocho líneas.', 'Tu biblioteca se llama util. ¿En qué archivo va cada línea?', clasificar(['util.h|Lo que se ofrece', 'util.c|Cómo se hace', 'main.c|Quién lo usa'], [
      ['int mayor(int a, int b);', 0, 'El prototipo va en el encabezado.'], ['int mayor(int a, int b) { return a > b ? a : b; }', 1, 'Es la definición.'], ['int main(void)', 2, 'Solo hay un main.'], ['#ifndef UTIL_H', 0, 'Evita que el encabezado se incluya dos veces.'],
      ['printf("%d", mayor(4, 9));', 2, 'Usa la función.'], ['double iva(double m) { return m * 0.16; }', 1, 'Es la definición de la función.'], ['double iva(double m);', 0, 'Es un prototipo.'], ['int opcion = leer_menu();', 2, 'Es parte del programa principal.']])],
    ['Tres en una', 'Reciclaje', 'Generaliza dos funciones.', 'Escribe solo la función. main está oculto.', programa([
      { t: 'Un solo descuento', guia: 'Alguien escribió descuento10, descuento20 y descuento50. Sustitúyelas por double descuento(double precio, double pct). Con 200 y 10 devuelve 180.', ini: 'double descuento(double precio, double pct)\n{\n    return precio * 0.90;\n}', sol: 'double descuento(double precio, double pct)\n{\n    return precio * (1 - pct / 100);\n}', main: 'int main(void) { printf("%.2f %.2f %.2f %.2f\\n", descuento(200, 10), descuento(200, 20), descuento(80, 50), descuento(99, 0)); return 0; }', pista: 'Lo que cambiaba entre las tres se convierte en parámetro.', e: 'Una función con un parámetro más sirve también para descuentos que aún no existen.' },
      { t: 'Leer en un rango', guia: 'Escribe int leer_entre(int min, int max): lee enteros hasta recibir uno dentro del rango y lo devuelve. No muestres mensajes.', ini: 'int leer_entre(int min, int max)\n{\n    int x;\n    scanf("%d", &x);\n    return x;\n}', sol: 'int leer_entre(int min, int max)\n{\n    int x;\n    do {\n        scanf("%d", &x);\n    } while (x < min || x > max);\n    return x;\n}', main: 'int main(void) { int mes = leer_entre(1, 12); int dia = leer_entre(1, 31); printf("%d %d\\n", mes, dia); return 0; }', in: ['15 0 5 40 20', '12 31'], pista: 'Es el do-while de validación, con los límites como parámetros.', e: 'Sirve para meses, días, notas y menús.' }])],
    ['Reto final', 'Cero copias', 'Cinco preguntas.', 'Reconoce el código repetido.', cuestionario([
      ['El mismo cálculo aparece en cinco lugares y tiene un error. ¿Qué problema hay?', 'Hay que corregirlo cinco veces y es fácil olvidar una', 'Ninguno', 'No compila', 'Se ejecuta más despacio', 'Con una función se corrige una sola vez.'],
      [['¿Qué conviene convertir en parámetro?', 'double a = p1 * 1.16;\ndouble b = p2 * 1.16;\ndouble c = p3 * 1.16;'], 'El precio', 'El 1.16', 'El signo *', 'La palabra double', 'Es lo que cambia. La tasa es constante.'],
      ['¿Qué hace #include "util.h"?', 'Agrega los prototipos al archivo', 'Copia el programa completo', 'Ejecuta util', 'Borra duplicados', 'Las comillas buscan primero en la carpeta del proyecto.'],
      ['¿Cómo se compilan los dos archivos?', 'gcc main.c util.c -o programa', 'gcc util.h', 'gcc main.h util.h', 'No se puede', 'Los .c se compilan y los .h se incluyen.'],
      ['Dos fragmentos se parecen, pero cambiarán por motivos distintos. ¿Qué conviene?', 'Dejarlos separados', 'Unirlos siempre', 'Borrar uno', 'Pasarlos a main', 'No todo parecido es repetición.']])]] });
})();
