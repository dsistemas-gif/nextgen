(() => {
const { actividad, cuestionario, encontrar, lineas, web } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Introducción a HTML5', tema: 'Etiquetas y atributos', titulo: 'Anatomía de una etiqueta',
  intro: 'Caza etiquetas mal escritas y escribe HTML que se dibuja al momento.',
  logro: 'Distingues etiqueta, elemento y atributo, y escribes marcado bien anidado.',
  niveles: [
    ['Caza etiquetas', 'Ojo clínico', 'Encuentra siete errores en dos páginas.', 'Toca cada línea que tenga un error de HTML.', encontrar([
      { t: 'Menú de la panadería', bien: 'Esta línea está bien escrita.', html: lineas(['<h1>Panadería El Trigal</h1>', 'a:<p>Abrimos a las <strong>7:00</p></strong>', '<ul>', 'b:\u00a0\u00a0<li>Conchas<li>', '  <li>Bolillos</li>', '</ul>', 'c:<img src="C:\\Fotos\\pan.jpg" alt="Pan dulce">', 'd:<a>Ver el mapa</a>']),
        fallas: { a: { n: 'Etiquetas cruzadas', e: 'strong se abrió al último, así que se cierra primero.' }, b: { n: 'Falta la diagonal de cierre', e: 'Debe terminar con </li>.' }, c: { n: 'Ruta de tu propio disco', e: 'Nadie más tiene esa carpeta. Usa una ruta relativa, como img/pan.jpg.' }, d: { n: 'Enlace sin destino', e: 'Falta el atributo href.' } } },
      { t: 'Ficha de un taller', bien: 'Esta línea está bien escrita.', html: lineas(['<h2>Taller de Git</h2>', 'a:<img src="img/taller.jpg">', '<p>Trae tu laptop.</p>', 'b:<br></br>', 'c:<a href=registro nuevo.html>Inscríbete</a>', '<hr>']),
        fallas: { a: { n: 'Imagen sin alt', e: 'Quien no ve la imagen necesita su descripción.' }, b: { n: 'Elemento vacío con cierre', e: 'br no tiene contenido y no se cierra.' }, c: { n: 'Valor sin comillas', e: 'El espacio corta el valor. Las comillas lo mantienen junto.' } } }])],
    ['Escribe y mira', 'Primeras líneas', 'Tres retos con HTML de verdad.', 'Escribe el código y presiona Ejecutar. Si te atoras, pide una pista.', web([
      { t: 'Un título y un párrafo', len: 'html', guia: 'Escribe un título de nivel 1 que diga Feria de Proyectos y un párrafo con cualquier texto que tenga una palabra importante marcada con strong.', pista: 'Usa h1, p y, dentro del párrafo, strong.', sol: '<h1>Feria de Proyectos</h1>\n<p>Más de <strong>40 equipos</strong> participan.</p>', e: 'strong está dentro del párrafo y se cierra antes que él.',
        pruebas: [['Hay un h1 con el texto Feria de Proyectos', () => $('h1').textContent.trim() === 'Feria de Proyectos'], ['Hay un párrafo con texto', () => $('p').textContent.trim().length > 3], ['El párrafo tiene un strong con texto', () => $('p strong').textContent.trim() !== '']] },
      { t: 'Una lista', len: 'html', guia: 'Escribe una lista sin orden con tres elementos: Robótica, Web y Redes.', pista: 'ul contiene a los li. Cada elemento va en su propio li.', sol: '<ul>\n  <li>Robótica</li>\n  <li>Web</li>\n  <li>Redes</li>\n</ul>', e: 'Los li son hijos directos de ul.',
        pruebas: [['Hay una lista ul', () => $('ul')], ['Tiene tres elementos li', () => $$('ul > li').length === 3], ['Los textos son Robótica, Web y Redes', () => $$('ul > li').map(x => x.textContent.trim()).join() === 'Robótica,Web,Redes']] },
      { t: 'Un enlace que explica a dónde va', len: 'html', guia: 'Escribe un enlace a registro.html con un texto que diga a dónde lleva. No uses "clic aquí".', pista: 'El destino va en href. El texto va entre la apertura y el cierre.', sol: '<a href="registro.html">Registra tu equipo</a>', e: 'Un lector de pantalla puede listar los enlaces sin el texto que los rodea. Por eso cada uno debe entenderse solo.',
        pruebas: [['El enlace lleva a registro.html', () => $('a').getAttribute('href') === 'registro.html'], ['Tiene un texto de más de cinco letras', () => $('a').textContent.trim().length > 5], ['El texto no dice clic aquí', () => !/cl?ic aqu/i.test($('a').textContent)]] }])],
    ['Reto final', 'Marcado firme', 'Seis preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué es un elemento HTML?', 'Apertura, contenido y cierre', 'Solo la etiqueta de apertura', 'Un archivo de imagen', 'Un programa', 'La etiqueta es la marca. El elemento es el conjunto.'],
      [['En este código, ¿qué es alt?', '<img src="robot.jpg" alt="Robot azul">'], 'Un atributo', 'Una etiqueta', 'Un elemento', 'El contenido', 'Los atributos van dentro de la etiqueta con la forma nombre="valor".'],
      ['¿Cuál es un elemento vacío?', 'input', 'p', 'ul', 'strong', 'No tiene contenido ni etiqueta de cierre.'],
      ['¿Cuál está bien anidado?', '<p><em>Hola</em></p>', '<p><em>Hola</p></em>', '<em><p>Hola</em></p>', '<p><em>Hola</p>', 'Se cierra primero lo último que se abrió.'],
      ['¿Para qué se usa h2?', 'Para un título de segundo nivel', 'Para letra mediana', 'Para dos columnas', 'Para un segundo párrafo', 'Indica jerarquía. El tamaño se cambia con CSS.'],
      ['¿Qué pasa si falta un cierre?', 'El navegador intenta adivinar y puede equivocarse', 'La computadora se detiene', 'La página se borra', 'Siempre aparece un aviso de error', 'Por eso conviene pasar el validador del W3C.']])]] });
})();
