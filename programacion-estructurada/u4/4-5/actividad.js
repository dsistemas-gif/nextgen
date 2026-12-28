(() => {
const { actividad, clasificar, cuestionario, programa } = DIN;
actividad({ id: '4.5', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Módulos', titulo: 'Divide el problema',
  intro: 'Un problema grande asusta. Cinco pequeños, no.',
  logro: 'Divides un sistema en módulos con una responsabilidad cada uno.',
  niveles: [
    ['¿A quién le toca?', 'Jefatura de proyecto', 'Reparte ocho tareas.', 'El sistema registra las ventas de una tienda.', clasificar(['Entrada|Pide y valida', 'Cálculo|Obtiene resultados', 'Salida|Muestra'], [
      ['Pedir el precio hasta que sea positivo', 0, 'Es lectura con validación.'], ['Obtener el IVA', 1, 'Es una operación.'], ['Imprimir el ticket', 2, 'Presenta resultados.'], ['Leer la opción del menú', 0, 'Recibe un dato.'],
      ['Decidir el porcentaje de descuento', 1, 'Aplica una regla.'], ['Mostrar el total del día', 2, 'Presenta un dato.'], ['Sumar los importes', 1, 'Es un acumulador.'], ['Dibujar el encabezado con el nombre de la tienda', 2, 'Solo muestra.']])],
    ['Por partes', 'Ensamble', 'Completa dos módulos.', 'main ya está escrito y no se ve. Cumple el contrato de cada función.', programa([
      { t: 'Módulo de cálculo', guia: 'main llama a subtotal(cantidad, precio) y a total(subtotal). El total agrega 16% de IVA. Escribe las dos funciones, que devuelven double.', ini: 'double subtotal(int cantidad, double precio)\n{\n    return 0;\n}\n\ndouble total(double sub)\n{\n    return 0;\n}', sol: 'double subtotal(int cantidad, double precio)\n{\n    return cantidad * precio;\n}\n\ndouble total(double sub)\n{\n    return sub * 1.16;\n}', main: 'int main(void) { double s = subtotal(3, 50); printf("%.2f %.2f\\n", s, total(s)); printf("%.2f\\n", total(subtotal(1, 99.5))); return 0; }', pista: 'Cada función se resuelve en una línea.', e: 'main solo coordina. Las reglas viven en funciones pequeñas.' },
      { t: 'Módulo de salida', guia: 'Escribe void linea(char c, int n), que muestra n veces el carácter c y termina con un salto de línea.', ini: 'void linea(char c, int n)\n{\n\n}', sol: 'void linea(char c, int n)\n{\n    for (int i = 0; i < n; i++) printf("%c", c);\n    printf("\\n");\n}', main: 'int main(void) { linea(\'=\', 12); printf("TICKET\\n"); linea(\'-\', 5); return 0; }', pista: 'Un for con printf("%c", c).', e: 'Con dos parámetros sirve para cualquier separador.' }])],
    ['Reto final', 'Diseño modular', 'Cinco preguntas de diseño.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué significa diseñar de arriba hacia abajo?', 'Partir del problema general hacia los detalles', 'Escribir primero la última línea', 'Programar sin plan', 'Usar solo main', 'Primero los módulos y después su contenido.'],
      ['¿Cómo se comunican bien dos módulos?', 'Con parámetros y valores devueltos', 'Con muchas variables globales', 'Con goto', 'Con comentarios', 'Así se ve qué entra y qué sale.'],
      ['Cambia la tasa de IVA. ¿Cuántos lugares debes corregir?', 'Uno', 'Cada printf', 'Todos los módulos', 'Ninguno', 'La regla debe vivir en un solo lugar.'],
      ['Un módulo pide datos, calcula, guarda e imprime. ¿Qué problema tiene?', 'Poca cohesión', 'Es muy corto', 'Le falta main', 'Ninguno', 'Reúne tareas que cambian por motivos distintos.'],
      ['¿Qué ventaja da dividir en un equipo?', 'Cada quien avanza en su módulo', 'Nadie prueba', 'No se necesita acuerdo', 'El programa ocupa menos disco', 'Basta acordar los encabezados de las funciones.']])]] });
})();
