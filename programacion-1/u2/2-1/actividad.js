(() => {
const { actividad, cuestionario, simular, web, esc } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Estilos con CSS3', tema: 'Selectores y cascada', titulo: 'Duelo de selectores',
  intro: 'Dos reglas quieren el mismo elemento. Calcula cuál gana y escribe selectores que den justo en el blanco.',
  logro: 'Calculas especificidad y escribes selectores precisos sin recurrir a important.',
  niveles: [
    ['¿Quién gana?', 'Árbitro', 'Predice el color en cuatro duelos.', 'Elige el color final y el motivo. La vista muestra el conteo de cada regla.', (() => {
      const C = { azul: '#1f5fbf', verde: '#1c6e3d', rojo: '#b5040f', gris: '#5f6166' };
      const duelo = (t, html, reglas, gana, por, e) => ({ t, nota: 'HTML: ' + html, e, sol: { c: gana, m: por }, g: [['c', '¿De qué color queda?', reglas.map(r => [r[1], r[1][0].toUpperCase() + r[1].slice(1), r[0]])], ['m', '¿Por qué?', [['id', 'Tiene un id'], ['clase', 'Tiene más clases'], ['elem', 'Tiene más elementos'], ['orden', 'Empatan y va después']]]],
        ver: ({ c, m }) => ({ html: `<div class="mesa"><b style="font-size:22px;color:${C[c]}">Texto de prueba</b></div>`, filas: [...reglas.map(r => [`<code>${esc(r[0])}</code>`, r[2]]), ['Tu color', c === gana ? 'Coincide con el navegador' : 'El navegador muestra otro', c === gana, 'Compara las cifras de izquierda a derecha.'], ['Tu motivo', m === por ? 'Correcto' : 'No es ese', m === por, 'El color es correcto, pero el motivo no. Busca la primera cifra distinta.']] }) });
      return simular([
        duelo('Id contra clase', '<p id="aviso" class="nota">', [['#aviso', 'verde', '1-0-0'], ['.nota', 'gris', '0-1-0']], 'verde', 'id', 'Un id pesa más que cualquier número de clases. El orden no importó.'),
        duelo('Dos clases contra una', '<nav class="menu"><a class="activo">', [['.menu .activo', 'rojo', '0-2-0'], ['nav a.activo', 'azul', '0-1-2']], 'rojo', 'clase', 'La cifra de las clases se compara antes que la de los elementos.'),
        duelo('Empate', '<p class="alerta nota">', [['.alerta', 'rojo', '0-1-0'], ['.nota', 'gris', '0-1-0']], 'gris', 'orden', 'Con la misma especificidad gana la que aparece después. El orden de las clases en el HTML no cuenta.'),
        duelo('Elementos', '<ul><li><a>', [['ul li a', 'azul', '0-0-3'], ['li a', 'verde', '0-0-2']], 'azul', 'elem', 'Sin ids ni clases, decide el número de elementos.')]); })()],
    ['Da en el blanco', 'Buena puntería', 'Tres retos de CSS.', 'Escribe solo CSS. El HTML ya está en la página.', web([
      { t: 'Solo los enlaces del menú', len: 'css', html: '<nav><a href="#">Inicio</a> <a href="#">Proyectos</a></nav>\n<p>Lee las <a href="#">bases</a>.</p>', guia: 'Pinta de blanco (white) los enlaces que están dentro de nav y dale a nav un fondo negro (black). El enlace del párrafo no debe cambiar.', pista: 'Un selector descendiente se escribe con un espacio: nav a.', sol: 'nav { background: black; }\nnav a { color: white; }', e: 'nav a elige solo los enlaces que están dentro del menú.',
        pruebas: [['Los enlaces del menú son blancos', () => $$('nav a').every(a => est(a, 'color') === 'rgb(255, 255, 255)')], ['El menú tiene fondo negro', () => est('nav', 'backgroundColor') === 'rgb(0, 0, 0)'], ['El enlace del párrafo no cambió', () => est('p a', 'color') !== 'rgb(255, 255, 255)']] },
      { t: 'Vence sin important', len: 'css', css: '.lista li { color: gray; }', verCss: true, html: '<ul class="lista">\n  <li>Huerto</li>\n  <li class="ganador">Ruta segura</li>\n</ul>', guia: 'La página ya tiene la regla .lista li { color: gray; }. Escribe otra que ponga verde (green) solo al ganador, sin usar !important ni ids.', pista: '.ganador vale 0-1-0 y pierde contra 0-1-1. Suma la clase de la lista.', sol: '.lista .ganador { color: green; }', e: '.lista .ganador vale 0-2-0 y supera a .lista li, que vale 0-1-1.',
        pruebas: [['El ganador es verde', () => est('.ganador', 'color') === 'rgb(0, 128, 0)'], ['Los demás siguen grises', () => est('li', 'color') === 'rgb(128, 128, 128)'], ['No usa !important', () => !/!important/.test(codigo)]] },
      { t: 'Una variable para la marca', len: 'css', html: '<h1>Feria</h1>\n<button class="boton">Votar</button>', guia: 'Declara en :root la variable --marca con el valor #b5040f. Úsala como color del h1 y como fondo de .boton.', pista: 'Se lee con var(--marca).', sol: ':root { --marca: #b5040f; }\nh1 { color: var(--marca); }\n.boton { background: var(--marca); color: white; }', e: 'Si cambia la marca, cambia una línea.',
        pruebas: [['Existe --marca en :root', () => getComputedStyle(document.documentElement).getPropertyValue('--marca').trim() === '#b5040f'], ['El título usa la marca', () => est('h1', 'color') === 'rgb(181, 4, 15)'], ['El botón usa la marca de fondo', () => est('.boton', 'backgroundColor') === 'rgb(181, 4, 15)'], ['Los dos la leen con var()', () => (codigo.match(/var\(\s*--marca/g) || []).length >= 2]] }])],
    ['Reto final', 'Maestría en cascada', 'Seis preguntas del subtema.', 'Cuenta ids, clases y elementos.', cuestionario([
      ['¿Qué especificidad tiene nav a.activo?', '0-1-2', '0-2-1', '1-0-2', '0-0-3', 'Una clase y dos elementos.'],
      ['¿Qué elige ul > li?', 'Los li hijos directos de ul', 'Todos los li', 'El primer li', 'Los ul vacíos', 'El signo > limita al primer nivel.'],
      ['¿Qué selector responde al foco del teclado?', ':focus-visible', ':first-child', '::before', '#foco', 'Las pseudoclases describen estados.'],
      ['¿Por qué se evita !important?', 'Obliga a usar otro para vencerlo', 'No funciona', 'Es más lento', 'Solo sirve en Firefox', 'Rompe el orden normal de la cascada.'],
      ['¿Cuál de estas propiedades se hereda?', 'color', 'border', 'margin', 'width', 'Las de texto suelen heredarse. Las de caja, no.'],
      ['¿Respecto a qué se mide rem?', 'Al tamaño de letra de la raíz', 'Al ancho de la ventana', 'Al elemento padre', 'A la resolución', 'Por omisión, 1rem son 16 píxeles.']])]] });
})();
