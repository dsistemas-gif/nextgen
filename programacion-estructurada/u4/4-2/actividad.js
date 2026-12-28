(() => {
const { actividad, cuestionario, programa } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Funciones y modularidad', tema: 'Parámetros y retorno', titulo: 'Copia o dirección',
  intro: '¿La función trabaja con una fotocopia o con el original? De eso depende todo.',
  logro: 'Distingues el paso por valor del paso por dirección.',
  niveles: [
    ['¿Cambió o no?', 'Copia fiel', 'Predice cuatro salidas.', 'Busca los símbolos & y *.', cuestionario([
      [['¿Qué imprime?', 'void sube(int n) { n = n + 1; }\nint main(void)\n{\n    int x = 5;\n    sube(x);\n    printf("%d", x);\n    return 0;\n}'], '5', '6', '1', '0', 'sube cambió su copia.'],
      [['¿Qué imprime?', 'void sube(int *n) { *n = *n + 1; }\nint main(void)\n{\n    int x = 5;\n    sube(&x);\n    printf("%d", x);\n    return 0;\n}'], '6', '5', '1', '0', 'Recibió la dirección y cambió el original.'],
      [['¿Qué imprime?', 'int sube(int n) { return n + 1; }\nint main(void)\n{\n    int x = 5;\n    x = sube(sube(x));\n    printf("%d", x);\n    return 0;\n}'], '7', '6', '5', '11', 'Primero da 6 y con ese valor da 7.'],
      [['¿Qué imprime?', 'void cambia(int *a, int *b) { int t = *a; *a = *b; *b = t; }\nint main(void)\n{\n    int x = 1, y = 2;\n    cambia(&x, &y);\n    printf("%d %d", x, y);\n    return 0;\n}'], '2 1', '1 2', '2 2', '1 1', 'Es el intercambio con auxiliar, sobre los originales.']])],
    ['Entrega dos resultados', 'Doble entrega', 'Programa dos funciones.', 'Escribe solo la función. main está oculto.', programa([
      { t: 'Intercambiar', guia: 'Escribe void intercambiar(int *a, int *b). Debe cambiar los valores de quien la llama.', ini: 'void intercambiar(int *a, int *b)\n{\n    *a = *b;\n    *b = *a;\n}', sol: 'void intercambiar(int *a, int *b)\n{\n    int t = *a;\n    *a = *b;\n    *b = t;\n}', main: 'int main(void) { int x = 5, y = 8; intercambiar(&x, &y); printf("%d %d\\n", x, y); return 0; }', pista: 'Guarda *a en una variable auxiliar.', e: 'El asterisco llega al dato original.' },
      { t: 'Horas y minutos', guia: 'Escribe void convertir(int total, int *h, int *m), que separa los minutos totales en horas y minutos.', ini: 'void convertir(int total, int *h, int *m)\n{\n    h = total / 60;\n    m = total % 60;\n}', sol: 'void convertir(int total, int *h, int *m)\n{\n    *h = total / 60;\n    *m = total % 60;\n}', main: 'int main(void) { int h, m; convertir(137, &h, &m); printf("%d %d\\n", h, m); convertir(60, &h, &m); printf("%d %d\\n", h, m); return 0; }', pista: 'Para escribir en el dato apuntado hace falta un asterisco.', e: 'return entrega un solo valor. Las direcciones permiten entregar varios.' }])],
    ['Reto final', 'Buen mensajero', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué es &x?', 'La dirección de x', 'El valor de x', 'El doble de x', 'Una copia de x', 'Dice en qué lugar de la memoria está.'],
      ['Si p guarda la dirección de x, ¿qué es *p?', 'El valor de x', 'La dirección de x', 'Un producto', 'Un error', 'El asterisco sigue la dirección hasta el dato.'],
      ['¿Por qué scanf lleva &?', 'Porque debe escribir en la variable original', 'Porque lee decimales', 'Por costumbre', 'Porque es más rápido', 'Con una copia, el dato leído se perdería.'],
      ['¿Cuántos valores entrega return?', 'Uno', 'Dos', 'Los que se quiera', 'Ninguno', 'Para más se usan direcciones o una estructura.'],
      ['Una función solo consulta un precio. ¿Cómo se lo pasas?', 'Por valor', 'Por dirección', 'Como variable global', 'Con scanf', 'Así no puede cambiarlo por accidente.']])]] });
})();
