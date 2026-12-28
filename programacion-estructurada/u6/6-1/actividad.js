(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '6.1', unidad: 'Unidad VI. Cadenas y archivos', tema: 'Declaración de cadenas', titulo: 'Letra por letra',
  intro: 'Todo texto en C termina con un carácter invisible. Encuéntralo y aprovéchalo.',
  logro: 'Declaras cadenas con espacio suficiente y las recorres.',
  niveles: [
    ['El carácter final', 'Vista aguda', 'Resuelve cinco casos.', 'Recuerda contar el carácter \\0.', cuestionario([
      ['¿Cuántas casillas necesita como mínimo la palabra «Hola»?', '5', '4', '6', '8', 'Cuatro letras y el \\0.'],
      [['¿En qué índice está el \\0?', 'char s[10] = "INSUCO";'], '6', '5', '9', '10', 'Las letras ocupan del 0 al 5.'],
      [['¿Qué imprime?', 'char s[] = "casa";\ns[2] = \'m\';\nprintf("%s", s);'], 'cama', 'cmsa', 'casm', 'casa', 'El índice 2 es la tercera letra.'],
      [['¿Qué imprime?', 'char s[] = "programa";\ns[4] = \'\\0\';\nprintf("%s", s);'], 'prog', 'progr', 'programa', 'rama', 'printf se detiene al encontrar el \\0.'],
      ['¿Qué declaración es correcta?', 'char n[20] = "Ana";', "char n[20] = 'Ana';", 'char n = "Ana";', 'string n = "Ana";', 'El texto va entre comillas dobles y necesita un arreglo.']])],
    ['Recorre el texto', 'Editor', 'Programa tres funciones.', 'Escribe solo la función. main está oculto.', programa([
      { t: 'Contar una letra', guia: 'int contar(char s[], char c) devuelve cuántas veces aparece c en s.', ini: 'int contar(char s[], char c)\n{\n    int n = 0;\n\n    return n;\n}', sol: 'int contar(char s[], char c)\n{\n    int n = 0;\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        if (s[i] == c) n++;\n    return n;\n}', main: 'int main(void) { printf("%d %d %d\\n", contar("banana", \'a\'), contar("INSUCO", \'x\'), contar("", \'a\')); return 0; }', pista: 'Recorre mientras s[i] sea distinto de \\0.', e: 'El \\0 indica dónde termina, así que no hace falta conocer el tamaño.' },
      { t: 'A mayúsculas', guia: 'void mayusculas(char s[]) convierte el texto. Puedes usar toupper.', ini: 'void mayusculas(char s[])\n{\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        toupper(s[i]);\n}', sol: 'void mayusculas(char s[])\n{\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        s[i] = toupper(s[i]);\n}', main: 'int main(void) { char a[] = "hola mundo", b[] = "C99 es genial"; mayusculas(a); mayusculas(b); printf("%s\\n%s\\n", a, b); return 0; }', pista: 'toupper devuelve la letra. Falta guardarla.', e: 'toupper no cambia el carácter: devuelve otro.' },
      { t: 'Invertir', guia: 'void invertir(char s[]) da vuelta al texto. «roma» se convierte en «amor».', ini: 'void invertir(char s[])\n{\n    int n = strlen(s);\n\n}', sol: 'void invertir(char s[])\n{\n    int n = strlen(s);\n    for (int i = 0; i < n / 2; i++) {\n        char t = s[i];\n        s[i] = s[n - 1 - i];\n        s[n - 1 - i] = t;\n    }\n}', main: 'int main(void) { char a[] = "roma", b[] = "INSUCO", c[] = "x"; invertir(a); invertir(b); invertir(c); printf("%s %s %s\\n", a, b, c); return 0; }', pista: 'Intercambia el primero con el último hasta la mitad.', e: 'Si llegaras hasta el final, todo volvería a su lugar.' }])],
    ['Reto final', 'Dueño del texto', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ["¿Qué diferencia hay entre 'A' y \"A\"?", 'El primero es un carácter y el segundo una cadena', 'Ninguna', 'El primero ocupa más', 'El segundo es un número', '"A" ocupa dos casillas: la letra y el \\0.'],
      ['El usuario escribe «Ana Ruiz» y se lee con %s. ¿Qué se guarda?', 'Ana', 'Ana Ruiz', 'Ruiz', 'Nada', '%s se detiene en el espacio.'],
      ['¿Con qué se lee una línea completa?', 'fgets', 'scanf con %d', 'getchar una sola vez', 'printf', 'fgets respeta el tamaño del arreglo.'],
      ['¿Qué deja fgets al final del texto?', 'El salto de línea', 'Un espacio', 'Un cero numérico', 'Nada', 'Suele quitarse antes de usar el texto.'],
      ['¿Qué pasa si falta el \\0?', 'printf sigue leyendo memoria ajena', 'Se agrega solo', 'No compila', 'Se imprime una letra', 'Aparecen símbolos extraños o el programa falla.']])]] });
})();
