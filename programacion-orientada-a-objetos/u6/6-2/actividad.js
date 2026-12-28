(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '6.2', unidad: 'Unidad VI. Buenas prácticas', tema: 'Modelado con UML', titulo: 'Lee el plano',
  intro: 'Un diagrama dice en segundos lo que el código tarda en contar. Aprende a leerlo y a revisarlo.',
  logro: 'Lees símbolos UML, detectas errores y pasas del dibujo al código.',
  niveles: [
    ['Símbolos', 'Lector de planos', 'Relaciona diez símbolos.', 'Fíjate en la punta de la línea y en el tipo de trazo.', clasificar(['Relación|Líneas entre clases', 'Visibilidad|Quién puede usarlo', 'Cantidad|Cuántos objetos'], [
      ['Triángulo hueco con línea continua', 0, 'Es herencia y apunta a la base.'], ['El signo -', 1, 'Significa private.'], ['0..*', 2, 'Cero o muchos.'], ['Rombo relleno', 0, 'Es composición: la parte vive con el todo.'], ['El signo +', 1, 'Significa public.'],
      ['1', 2, 'Exactamente uno.'], ['Triángulo hueco con línea punteada', 0, 'Una clase implementa una interfaz.'], ['El signo #', 1, 'Significa protected.'], ['1..*', 2, 'Al menos uno.'], ['Rombo hueco', 0, 'Es agregación: la parte puede existir sola.']])],
    ['Diagramas con errores', 'Revisor', 'Encuentra seis errores en dos diagramas.', 'Cada línea describe una parte del diagrama. Toca las equivocadas.', encontrar([
      { t: 'Biblioteca', bien: 'Esa parte del diagrama es correcta.', html: lineas(['Clase Material, atributo: - titulo : String', 'a:Clase Material, atributo: + ejemplares : int', 'Clase Material, método: + prestar() : boolean', 'b:Flecha de herencia: sale de Material y apunta a Libro', 'c:Un Prestamo corresponde a 0 Socios', 'Un Socio tiene 0..* Prestamos']), fallas: { a: { n: 'Atributo público', e: 'Debe llevar el signo - para protegerlo.' }, b: { n: 'Flecha al revés', e: 'El triángulo apunta a la clase base, Material.' }, c: { n: 'Cantidad imposible', e: 'Todo préstamo pertenece a exactamente 1 socio.' } } },
      { t: 'Tienda en línea', bien: 'Esa parte del diagrama es correcta.', html: lineas(['Pedido con rombo relleno hacia Renglon', 'a:Un Pedido tiene 0..1 Renglones', 'Tarjeta con triángulo y línea punteada hacia la interfaz Pago', 'b:Cliente con triángulo hueco hacia Pedido', 'c:Clase Pedido, método: + total : double()', 'Clase Pedido, atributo: - folio : String']), fallas: { a: { n: 'Cantidad equivocada', e: 'Un pedido puede tener varios renglones: 1..*.' }, b: { n: 'Herencia sin sentido', e: 'Un cliente no es un pedido. Es una asociación.' }, c: { n: 'Método mal escrito', e: 'Los paréntesis van en el nombre: + total() : double.' } } }])],
    ['Reto final', 'Del dibujo al código', 'Convierte dibujos en código.', 'Seis preguntas del subtema.', cuestionario([
      ['¿Qué código corresponde a "- titulo : String"?', 'private String titulo;', 'public String titulo;', 'String titulo();', 'protected int titulo;', 'El signo menos es private.'],
      ['Triángulo hueco y línea continua de Libro a Material. ¿Qué código es?', 'class Libro extends Material', 'class Material extends Libro', 'class Libro implements Material', 'Material m = new Libro();', 'La punta señala la base.'],
      ['Un Socio tiene 0..* Prestamos. ¿Qué atributo lleva Socio?', 'List<Prestamo> prestamos', 'Prestamo prestamo', 'int prestamo', 'Socio prestamos', 'Muchos se representan con una colección.'],
      ['"+ prestar(dias : int) : boolean" equivale a...', 'public boolean prestar(int dias)', 'private boolean prestar(int dias)', 'public int prestar(boolean dias)', 'public void prestar()', 'El tipo de retorno va al final en UML.'],
      ['¿Qué diagrama muestra los mensajes en orden de tiempo?', 'De secuencia', 'De clases', 'De casos de uso', 'Ninguno', 'El tiempo avanza hacia abajo.'],
      ['¿Qué diagrama muestra lo que cada persona puede hacer en el sistema?', 'De casos de uso', 'De clases', 'De secuencia', 'De barras', 'Reúne actores y casos.']])]] });
})();
