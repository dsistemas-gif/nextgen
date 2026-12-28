(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '6.5', unidad: 'Unidad VI. Cadenas y archivos', tema: 'Procesamiento de texto', titulo: 'Cuenta palabras',
  intro: 'Contar palabras parece fácil hasta que alguien escribe dos espacios seguidos.',
  logro: 'Recorres un texto con estados y separas datos por comas.',
  niveles: [
    ['Sigue el contador', 'Lector atento', 'Predice cuatro resultados.', 'Avanza carácter por carácter.', cuestionario([
      [['¿Qué imprime?', 'char s[] = "a  b c";\nint n = 0;\nfor (int i = 0; s[i]; i++)\n    if (s[i] == \' \') n++;\nprintf("%d", n);'], '3', '2', '4', '6', 'Cuenta espacios, y hay dos seguidos.'],
      [['¿Qué imprime?', 'char s[] = "a  b c";\nint n = 0, dentro = 0;\nfor (int i = 0; s[i]; i++) {\n    if (s[i] == \' \') dentro = 0;\n    else if (!dentro) { dentro = 1; n++; }\n}\nprintf("%d", n);'], '3', '4', '2', '6', 'Cuenta entradas a una palabra: a, b y c.'],
      [['¿Qué imprime?', 'char s[] = "Hola 2027";\nint n = 0;\nfor (int i = 0; s[i]; i++)\n    if (isdigit(s[i])) n++;\nprintf("%d", n);'], '4', '9', '5', '2027', 'Son cuatro cifras.'],
      [['¿Qué imprime?', 'char s[] = "Ana,19,8.5";\nchar *p = strtok(s, ",");\np = strtok(NULL, ",");\nprintf("%s", p);'], '19', 'Ana', '8.5', 'Ana,19', 'La segunda llamada entrega el segundo dato.']])],
    ['Texto útil', 'Analista de textos', 'Programa dos procesos.', 'Se probarán con textos difíciles.', programa([
      { t: 'Contador de palabras', guia: 'int palabras(char s[]) devuelve cuántas palabras hay. Falla si hay espacios al inicio, dobles o si el texto está vacío.', ini: 'int palabras(char s[])\n{\n    int n = 1;\n    for (int i = 0; s[i] != \'\\0\'; i++)\n        if (s[i] == \' \') n++;\n    return n;\n}', sol: 'int palabras(char s[])\n{\n    int n = 0, dentro = 0;\n    for (int i = 0; s[i] != \'\\0\'; i++) {\n        if (s[i] == \' \') dentro = 0;\n        else if (!dentro) {\n            dentro = 1;\n            n++;\n        }\n    }\n    return n;\n}', main: 'int main(void) { printf("%d %d %d %d\\n", palabras("hola mundo"), palabras("  dos  veces "), palabras(""), palabras("uno")); return 0; }', pista: 'Usa una variable dentro que valga 1 mientras estás en una palabra.', e: 'Se cuentan los inicios de palabra, no los espacios.' },
      { t: 'Un renglón CSV', inc: 'string.h stdlib.h', guia: 'Separa el renglón y muestra: Ana tiene 19 y promedio 8.5', ini: 'char s[] = "Ana,19,8.5";\n', sol: 'char s[] = "Ana,19,8.5";\nchar *nombre = strtok(s, ",");\nint edad = atoi(strtok(NULL, ","));\ndouble prom = atof(strtok(NULL, ","));\nprintf("%s tiene %d y promedio %.1f\\n", nombre, edad, prom);', usa: [[/strtok|sscanf/, 'Separa el texto con strtok o sscanf.']], pista: 'La primera llamada lleva s y las siguientes NULL.', e: 'atoi y atof convierten el texto en número.' }])],
    ['Reto final', 'Procesador de texto', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué le hace strtok al texto original?', 'Lo modifica al poner \\0 en los separadores', 'Nada', 'Lo ordena', 'Lo borra', 'Trabaja con una copia si todavía necesitas el original.'],
      ['¿Qué hace atoi("25")?', 'Devuelve el entero 25', 'Devuelve el texto 25', 'Suma 2 y 5', 'Cuenta 2 letras', 'Convierte texto en entero.'],
      ['¿Qué es un archivo CSV?', 'Texto con datos separados por comas', 'Una imagen', 'Un ejecutable', 'Una base de datos cifrada', 'Se abre también en una hoja de cálculo.'],
      ['Para comparar sin importar mayúsculas conviene…', 'Convertir ambos textos a minúsculas', 'Usar ==', 'Quitar las letras', 'Usar atoi', 'Se llama normalizar.'],
      ['¿Qué pregunta responde una variable de estado como dentro?', '¿Dónde voy en el recorrido?', '¿Cuánto mide el texto?', '¿Qué hora es?', '¿Quedan archivos?', 'Recuerda lo que ocurrió con el carácter anterior.']])]] });
})();
