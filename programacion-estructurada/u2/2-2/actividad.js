(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Secuenciales y selectivas', tema: 'Entrada y salida', titulo: 'Ticket perfecto',
  intro: 'Columnas derechas, centavos completos y nada de Enters perdidos.',
  logro: 'Controlas el ancho, los decimales y la lectura de caracteres.',
  niveles: [
    ['¿Cómo se verá?', 'Formato', 'Relaciona cinco formatos.', 'Los corchetes te ayudan a ver los espacios.', cuestionario([
      [['¿Qué imprime?', 'printf("[%5d]", 42);'], '[   42]', '[42   ]', '[00042]', '[42]', 'Ancho 5, alineado a la derecha.'],
      [['¿Qué imprime?', 'printf("[%-5d]", 42);'], '[42   ]', '[   42]', '[-42]', '[42]', 'El signo menos alinea a la izquierda.'],
      [['¿Qué imprime?', 'printf("[%05d]", 42);'], '[00042]', '[   42]', '[42000]', '[42]', 'El 0 rellena con ceros.'],
      [['¿Qué imprime?', 'printf("[%.2f]", 3.14159);'], '[3.14]', '[3.1]', '[3.14159]', '[3]', '.2 deja dos decimales.'],
      [['¿Qué imprime?', 'printf("[%6.1f]", 2.75 + 1);'], '[   3.8]', '[3.8   ]', '[3.75]', '[   3.7]', 'Ancho 6 con un decimal. El valor se redondea.']])],
    ['Imprime el ticket', 'Punto de venta', 'Programa dos salidas.', 'La revisión de estos retos no toma en cuenta los espacios, pero mira tu pantalla: deben quedar alineados.', programa([
      { t: 'Renglón de ticket', guia: 'Lee cantidad (int) y precio (double). Muestra cantidad con ancho 4 y el importe con ancho 10 y dos decimales.', ini: 'int c;\ndouble p;\nscanf("%d %lf", &c, &p);\n', sol: 'int c;\ndouble p;\nscanf("%d %lf", &c, &p);\nprintf("%4d%10.2f\\n", c, c * p);', in: ['2 45.5', '12 8.25'], usa: [[/%4d/, 'Usa %4d para la cantidad.'], [/%10\.2f/, 'Usa %10.2f para el importe.']], pista: 'El importe es cantidad por precio.', e: '%4d y %10.2f mantienen derechas las columnas aunque cambien los números.' },
      { t: 'La letra que no se leía', guia: 'Lee un entero y después una letra. Muestra la letra entre corchetes. El Enter estorba.', ini: 'int n;\nchar op;\nscanf("%d", &n);\nscanf("%c", &op);\nprintf("[%c]\\n", op);', sol: 'int n;\nchar op;\nscanf("%d", &n);\nscanf(" %c", &op);\nprintf("[%c]\\n", op);', in: ['3\ns', '10\nn'], pista: 'Agrega un espacio antes de %c.', e: 'El espacio en " %c" descarta el Enter que quedó pendiente.' }])],
    ['Reto final', 'Lectura segura', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué devuelve scanf?', 'Cuántos datos leyó', 'El dato leído', 'Siempre 1', 'Nada', 'Ese número permite detectar errores.'],
      ['Pides un entero y escriben «hola». ¿Qué devuelve scanf?', '0', '1', '4', 'hola', 'No pudo leer ningún entero.'],
      ['¿Por qué se alinean los importes a la derecha?', 'Para comparar cantidades de un vistazo', 'Porque C lo exige', 'Para gastar menos tinta', 'Por costumbre sin motivo', 'Las unidades quedan debajo de las unidades.'],
      ['En %8.2f, ¿qué significa el 8?', 'El ancho total mínimo', 'Ocho decimales', 'Ocho números', 'El tamaño de letra', 'Incluye el punto y los decimales.'],
      ['¿Qué queda en el búfer después de leer un número con %d?', 'El Enter', 'El número', 'Nada', 'Un cero', 'Por eso el siguiente %c lo toma.']])]] });
})();
