(() => {
const { actividad, cuestionario, ordenar, programa } = DIN;
actividad({ id: '6.3', unidad: 'Unidad VI. Cadenas y archivos', tema: 'Archivos de texto', titulo: 'Abre, lee, cierra',
  intro: 'Tus datos dejan la memoria y llegan al disco. Aquí tienes un disco simulado para practicar.',
  logro: 'Abres, escribes, lees y cierras un archivo en el orden correcto.',
  niveles: [
    ['El orden correcto', 'Archivista', 'Ordena dos procesos.', 'Elige en orden cada paso.', ordenar([
      ['Guardar una lista', 'Tienes los nombres en memoria.', 'El archivo está completo en el disco.', 'No se puede escribir en un archivo que no se abrió.', [['fopen con el modo "w"', 'Crea el archivo.'], ['Comprobar que no sea NULL', 'Tal vez no se pudo abrir.'], ['fprintf en un ciclo', 'Escribe los datos.'], ['fclose', 'Asegura que todo llegue al disco.']]],
      ['Sumar los números de un archivo', 'Existe numeros.txt.', 'Se muestra la suma.', 'La suma se muestra cuando ya no queda nada por leer.', [['fopen con el modo "r"', 'Solo para leer.'], ['Comprobar que no sea NULL', 'El archivo puede no existir.'], ['fscanf mientras devuelva 1', 'Lee hasta el final.'], ['fclose', 'Ya no se necesita.'], ['printf de la suma', 'La salida.']]]])],
    ['Tu disco', 'Escribano', 'Programa tres archivos.', 'Los archivos existen solo dentro de esta actividad.', programa([
      { t: 'Escribe una lista', guia: 'Crea datos.txt con los números del 1 al 5, uno por línea. No muestres nada en pantalla.', ver: 'datos.txt', ini: 'FILE *f = fopen("datos.txt", "w");\n\nfclose(f);', sol: 'FILE *f = fopen("datos.txt", "w");\nfor (int i = 1; i <= 5; i++) fprintf(f, "%d\\n", i);\nfclose(f);', pista: 'fprintf es como printf, pero su primer dato es el archivo.', e: 'fprintf(f, …) escribe en el archivo en lugar de la pantalla.' },
      { t: 'Suma lo que lees', arch: { 'ventas.txt': '120\n80\n45\n' }, guia: 'Lee los enteros de ventas.txt y muestra su suma.', ini: 'FILE *f = fopen("ventas.txt", "r");\nint x, s = 0;\n\nfclose(f);\nprintf("%d\\n", s);', sol: 'FILE *f = fopen("ventas.txt", "r");\nint x, s = 0;\nwhile (fscanf(f, "%d", &x) == 1) s += x;\nfclose(f);\nprintf("%d\\n", s);', pista: 'while (fscanf(f, "%d", &x) == 1)', e: 'Cuando se acaban los datos, fscanf deja de devolver 1.' },
      { t: 'Agrega sin borrar', arch: { 'lista.txt': 'Ana\nLuis\n' }, guia: 'Agrega el nombre Eva al final de lista.txt. El programa borra a los demás.', ver: 'lista.txt', ini: 'FILE *f = fopen("lista.txt", "w");\nfprintf(f, "Eva\\n");\nfclose(f);', sol: 'FILE *f = fopen("lista.txt", "a");\nfprintf(f, "Eva\\n");\nfclose(f);', pista: 'Cambia el modo de apertura.', e: 'El modo a escribe al final y conserva lo anterior.' }])],
    ['Reto final', 'Buen archivo', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué pasa si abres con "w" un archivo que ya existe?', 'Se borra su contenido', 'Se agrega al final', 'Da error', 'Se abre para lectura', 'Usa "a" para conservarlo.'],
      ['¿Qué devuelve fopen si no puede abrir?', 'NULL', '0 bytes', 'Un archivo vacío', 'El nombre', 'Hay que comprobarlo siempre.'],
      ['¿Para qué sirve fclose?', 'Termina de escribir y libera el archivo', 'Borra el archivo', 'Lo imprime', 'Lo copia', 'Sin él pueden perderse los últimos datos.'],
      ['¿Qué modo usas para leer una lista que ya existe?', '"r"', '"w"', '"a"', '"x"', 'r viene de read.'],
      ['¿Con qué lees renglones que tienen espacios?', 'fgets', 'fscanf con %s', 'fprintf', 'fclose', '%s se detendría en el primer espacio.']])]] });
})();
