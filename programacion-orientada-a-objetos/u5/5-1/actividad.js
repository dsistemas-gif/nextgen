(() => {
const { actividad, cuestionario, ordenar, encontrar, lineas } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Aplicaciones avanzadas', tema: 'Excepciones', titulo: 'Plan B',
  intro: 'Los programas también tienen malos días. Prepara un plan para cuando algo falle.',
  logro: 'Sigues el recorrido de una excepción y la atiendes sin ocultarla.',
  niveles: [
    ['El recorrido', 'Rastreador', 'Ordena dos secuencias.', 'Piensa qué línea se ejecuta después.', ordenar([
      ['prestar() lanza una excepción dentro de un try con catch y finally', 'Se llama a prestar()', 'El programa continúa', 'La excepción interrumpe y busca quién la atienda.', [
        ['throw crea y lanza la excepción', 'Aquí se interrumpe prestar().'], ['Se omite el resto del bloque try', 'Las líneas siguientes no se ejecutan.'], ['Se ejecuta el catch que corresponde', 'Es el de ese tipo o de una clase superior.'], ['Se ejecuta finally', 'Ocurre con error o sin él.']]],
      ['Leer la traza de una excepción', 'Aparece un texto largo en rojo', 'Sabes qué corregir', 'Empieza por la primera línea.', [
        ['Leer el tipo de la excepción', 'Dice qué clase de problema es.'], ['Leer el mensaje', 'Suele traer el valor que lo provocó.'], ['Buscar la primera línea que sea de tu código', 'Las otras pueden ser de la biblioteca.'], ['Abrir ese archivo en ese número', 'Ahí empezó el problema o muy cerca.']]]])],
    ['Malas prácticas', 'Inspector de fallas', 'Encuentra seis problemas en dos programas.', 'Un error oculto es peor que un error visible.', encontrar([
      { t: 'Guardar un préstamo', bien: 'Esa línea está bien.', html: lineas(['try {', '    archivo.guardar(prestamo);', 'a:} catch (Exception e) { }', 'b:System.out.println("Guardado con éxito");', '', 'void prestar() {', 'c:    if (ejemplares == 0) throw new Exception("error");', '    ejemplares--;', '}']), fallas: { a: { n: 'Catch vacío y demasiado general', e: 'Se traga cualquier problema sin avisar.' }, b: { n: 'Siempre dice que guardó', e: 'El mensaje debe ir dentro del try, después de guardar.' }, c: { n: 'Tipo y mensaje vagos', e: 'Conviene SinEjemplaresException con el título.' } } },
      { t: 'Leer un archivo de socios', bien: 'Esa línea está bien.', html: lineas(['a:BufferedReader r = new BufferedReader(new FileReader("s.txt"));', 'try {', '    int edad = Integer.parseInt(r.readLine());', '} catch (Exception e) {', '    System.out.println("Falló");', 'b:} catch (NumberFormatException e) {', '    System.out.println("La edad no es un número");', '} finally {', 'c:    return;', '}']), fallas: { a: { n: 'Recurso sin cierre seguro', e: 'try (BufferedReader r = ...) lo cierra solo.' }, b: { n: 'Nunca se alcanza', e: 'El catch general está antes. No compila: va primero el específico.' }, c: { n: 'return en finally', e: 'Oculta la excepción que venía en camino.' } } }])],
    ['Reto final', 'Plan B listo', '¿Qué bloque se ejecuta?', 'Seis preguntas del subtema.', cuestionario([
      ['No ocurre ningún error. ¿Qué bloques se ejecutan?', 'try y finally', 'try y catch', 'Solo catch', 'Solo finally', 'El catch espera un error.'],
      ['Ocurre un error y ningún catch corresponde. ¿Qué pasa?', 'Se ejecuta finally y la excepción sube a quien llamó', 'Se ignora', 'Se ejecuta el primer catch', 'El programa vuelve a intentar', 'Si nadie la atiende, el hilo termina.'],
      ['¿Qué excepción obliga el compilador a atender o declarar?', 'IOException', 'NullPointerException', 'ArithmeticException', 'ArrayIndexOutOfBoundsException', 'Es una excepción verificada.'],
      ['¿Qué diferencia hay entre throw y throws?', 'throw lanza y throws anuncia en la firma', 'Son iguales', 'throw anuncia y throws lanza', 'throws es de Python', 'throws avisa a quien usa el método.'],
      ['¿Qué produce 5 / 0 con enteros?', 'ArithmeticException', '0', 'Infinity', 'null', 'Con double el resultado sería Infinity.'],
      ['¿Dónde conviene atender una excepción?', 'Donde se pueda hacer algo útil', 'Siempre en la misma línea', 'Solo en main', 'En ninguna parte', 'Si un método no sabe qué hacer, la deja subir.']])]] });
})();
