(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '6.2', unidad: 'Unidad VI. Cadenas y archivos', tema: 'Funciones para cadenas', titulo: 'Caja de textos',
  intro: 'Medir, copiar, unir y comparar: string.h ya sabe hacerlo.',
  logro: 'Usas string.h y evitas los errores típicos.',
  niveles: [
    ['¿Qué resulta?', 'Lector de textos', 'Predice cinco resultados.', 'Sigue cada función de string.h.', cuestionario([
      [['¿Qué imprime?', 'printf("%d", (int) strlen("Hola mundo"));'], '10', '9', '11', '8', 'Cuenta el espacio, pero no el \\0.'],
      [['¿Qué imprime?', 'char s[20] = "sol";\nstrcat(s, "edad");\nprintf("%s", s);'], 'soledad', 'sol edad', 'edad', 'edadsol', 'strcat agrega al final sin espacio.'],
      [['¿Qué imprime?', 'char s[20] = "lunes";\nstrcpy(s, "mar");\nprintf("%s", s);'], 'mar', 'marnes', 'lunesmar', 'lunes', 'strcpy copia también el \\0.'],
      [['¿Qué imprime?', 'printf("%d", strcmp("casa", "casa") == 0);'], '1', '0', '4', 'casa', 'strcmp devuelve 0 si son iguales y la comparación vale 1.'],
      [['¿Qué imprime?', 'if (strcmp("ana", "luis") < 0) printf("ana");\nelse printf("luis");'], 'ana', 'luis', 'analuis', 'Nada', 'Un valor negativo indica que la primera va antes.']])],
    ['Genera usuarios', 'Cuentas nuevas', 'Programa dos soluciones.', 'Los encabezados ya están incluidos.', programa([
      { t: 'Contraseña correcta', inc: 'string.h', guia: 'Lee una palabra. Muestra «Entra» si es c99 y «Denegado» si no.', ini: 'char p[20];\nscanf("%19s", p);\nif (p == "c99") printf("Entra\\n");\nelse printf("Denegado\\n");', sol: 'char p[20];\nscanf("%19s", p);\nif (strcmp(p, "c99") == 0) printf("Entra\\n");\nelse printf("Denegado\\n");', in: ['c99', 'c98', 'C99'], usa: [[/strcmp/, 'Usa strcmp.']], pista: '== compara direcciones, no letras.', e: 'strcmp devuelve 0 cuando los textos son iguales.' },
      { t: 'Usuario', inc: 'string.h ctype.h', guia: 'Lee nombre y apellido, una palabra cada uno. El usuario es la primera letra del nombre, el apellido y todo en minúsculas. Con Ana Ruiz: aruiz', ini: 'char nom[20], ape[20], usu[30];\nscanf("%19s %19s", nom, ape);\n\nprintf("%s\\n", usu);', sol: 'char nom[20], ape[20], usu[30];\nscanf("%19s %19s", nom, ape);\nusu[0] = nom[0];\nusu[1] = \'\\0\';\nstrcat(usu, ape);\nfor (int i = 0; usu[i] != \'\\0\'; i++) usu[i] = tolower(usu[i]);\nprintf("%s\\n", usu);', in: ['Ana Ruiz', 'Luis PEREZ', 'eva Diaz'], pista: 'Pon la inicial y el \\0, une el apellido con strcat y convierte.', e: 'Sin el \\0 después de la inicial, strcat no sabría dónde empezar.' }])],
    ['Reto final', 'Textos bajo control', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Cómo se copia un texto en un arreglo ya declarado?', 'strcpy(destino, origen);', 'destino = origen;', 'destino == origen;', 'strcmp(destino, origen);', 'Un arreglo no admite asignación directa.'],
      ['¿Qué devuelve strcmp si los textos son iguales?', '0', '1', '-1', 'El texto', 'Es fácil equivocarse: 0 significa iguales.'],
      ['Vas a unir dos textos de 8 y 6 letras. ¿Cuánto espacio necesita el destino?', '15', '14', '8', '13', '8 + 6 + 1 para el \\0.'],
      ['¿Qué hace strstr(texto, "sol")?', 'Busca «sol» dentro del texto', 'Une «sol» al texto', 'Copia «sol»', 'Borra «sol»', 'Devuelve NULL si no lo encuentra.'],
      ['¿Por qué se prefiere snprintf a strcat para armar mensajes?', 'Porque respeta el tamaño del destino', 'Porque es más corto', 'Porque no usa memoria', 'Porque compara', 'Nunca escribe más de lo que cabe.']])]] });
})();
