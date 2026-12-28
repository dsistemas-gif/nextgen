(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Variables y tipos', titulo: 'La caja correcta',
  intro: 'Cada dato necesita una caja de su tamaño. Elige el tipo y después declara tus propias variables.',
  logro: 'Eliges el tipo de cada dato y declaras variables correctamente.',
  niveles: [
    ['¿Qué tipo es?', 'Clasificador', 'Elige el tipo de ocho datos.', '¿Con qué tipo guardarías cada dato?', clasificar(['int|Enteros', 'double|Decimales', 'char|Un carácter', 'Texto|Varios caracteres'], [
      ['Número de hermanos', 0, 'Se cuenta en enteros.'], ['Estatura en metros', 1, 'Tiene decimales.'], ['Grupo: A, B o C', 2, 'Es una sola letra.'], ['Número telefónico', 3, 'No se suma y puede empezar con 0.'],
      ['Precio de un café', 1, 'Lleva centavos.'], ['Año de nacimiento', 0, 'Es un entero.'], ['Respuesta s o n', 2, 'Basta un carácter.'], ['Nombre completo', 3, 'Son muchos caracteres. Lo verás en la Unidad VI.']])],
    ['Declara y muestra', 'Primeras variables', 'Completa tres programas.', 'Escribe lo que falta y ejecuta.', programa([
      { t: 'Una edad', guia: 'Declara la variable entera edad con el valor 19 y muéstrala.', ini: '// declara edad aquí\nprintf("%d\\n", edad);', sol: 'int edad = 19;\nprintf("%d\\n", edad);', pista: 'Tipo, nombre, signo igual, valor y punto y coma.', e: 'Declarar y dar valor en la misma línea evita usar basura.' },
      { t: 'El precio perdió los centavos', guia: 'Debe mostrar 45.90. Corrige el tipo y el formato.', ini: 'int precio = 45.90;\nprintf("%d\\n", precio);', sol: 'double precio = 45.90;\nprintf("%.2f\\n", precio);', pista: 'Un decimal va en double y se muestra con %.2f.', e: 'Un int descarta la fracción sin avisar.' },
      { t: 'Ficha', guia: 'Declara grupo con la letra B y nota con 8.5. Muestra: Grupo B, nota 8.5', ini: '\nprintf("Grupo %c, nota %.1f\\n", grupo, nota);', sol: 'char grupo = \'B\';\ndouble nota = 8.5;\nprintf("Grupo %c, nota %.1f\\n", grupo, nota);', pista: 'La letra va entre comillas simples.', e: 'Cada tipo tiene su formato: %c para char y %f para double.' }])],
    ['Reto final', 'Memoria firme', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué nombre de variable es válido?', 'total_2', '2total', 'año', 'int', 'No empieza con dígito, no lleva ñ y no es palabra reservada.'],
      [['¿Qué imprime?', 'int x = 7.9;\nprintf("%d", x);'], '7', '8', '7.9', 'Nada', 'Se pierde la fracción. No se redondea.'],
      ['¿Qué diferencia hay entre nota y Nota?', 'Son dos variables distintas', 'Son la misma', 'Nota es un tipo', 'nota no es válida', 'C distingue mayúsculas de minúsculas.'],
      ['¿Para qué sirve const?', 'Para que el valor no cambie', 'Para que sea más rápido', 'Para usar decimales', 'Para leer datos', 'Si el programa intenta cambiarlo, no compila.'],
      ['¿Qué pasa si usas una variable sin darle valor?', 'Tiene un valor desconocido', 'Siempre vale 0', 'Siempre vale 1', 'El programa la borra', 'Por eso conviene iniciarla al declararla.']])]] });
})();
