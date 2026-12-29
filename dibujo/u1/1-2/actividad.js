/* Dibujo 1.2. Viaje en el árbol */
const { nivel, quiz, modelo, encontrar } = INSUCO;
const logro = 'Ya puedes leer la historia de una pieza y mover sus operaciones sin romperla.';
const pasos = ['Al inicio', 'Tras Base', 'Tras Respaldo', 'Tras Nervio', 'Tras Barrenos', 'Al final'];
const ctrl = [{ k: 'p', n: 'Barra de retroceder', min: 0, max: 5, paso: 1 }];
const forma = v => v.p ? PZ.soporte({ paso: v.p }) : V3.color(V3.caja(80, .3, 50), '#1f4e9e', .25);
const datos = v => [['Posición', pasos[v.p]], ['Operaciones activas', v.p], ['Volumen', v.p ? Math.round(V3.volumen(PZ.soporte({ paso: v.p }))).toLocaleString('es-MX') + ' mm³' : '0 mm³']];
const pide = (t, p, ini, m, e) => ({ t, ctrl, ini: { p: ini }, sol: { p }, forma, datos, ok: v => v.p === p || m, e });
const li = (id, t, e = '') => `<li data-h="${id}" ${e ? `data-e="${e}"` : ''}>${t}</li>`;
const niveles = [
  nivel('Viaja en el tiempo', 'Viajero', 'Mueve la barra de retroceder y observa la pieza.', 'Las operaciones debajo de la barra dejan de calcularse, pero no se borran.', modelo([
    pide('Detén la pieza justo antes de que existan los barrenos', 3, 5, 'Los barrenos no deben verse, pero el nervio sí.', 'Aquí insertarías una operación que los barrenos deban atravesar.'),
    pide('Quieres dibujar algo en la base antes de crear el respaldo', 1, 4, 'Solo debe existir la base.', 'Con la barra tras Base, lo que agregues quedará antes del respaldo.'),
    pide('Encuentra el momento en que las esquinas se redondean', 5, 0, 'Compara las esquinas en cada posición.', 'Los redondeos son la última operación, como recomienda la buena práctica.')])),
  nivel('Diagnóstico del árbol', 'Médico de árboles', 'Encuentra las malas prácticas.', 'Toca las líneas del árbol que causarían problemas a otra persona.', encontrar([
    { t: 'Un compañero te hereda esta pieza', bien: 'Esta línea es correcta.', html: `<h3>Pieza1.sldprt</h3><ul class="arbolito">${li('', 'Alzado, Planta, Vista lateral', 'Los planos predeterminados siempre están.')}${li('', 'Base', 'Tiene un nombre claro.')}${li('red', 'Redondeo1 (antes de todo lo demás)')}${li('def', '(-) Croquis2')}${li('', 'Barreno tornillo M5', 'El nombre dice para qué sirve.')}${li('nom', 'Cortar-Extruir14')}${li('err', 'Nervio1 con cruz roja')}</ul>`, fallas: {
      red: { n: 'Redondeo demasiado pronto', e: 'Lo que se apoye en esa arista fallará si cambia el radio.' }, def: { n: 'Croquis sin definir', e: 'El signo (-) avisa que puede moverse.' }, nom: { n: 'Nombre sin significado', e: 'Con F2 puede llamarse «Ranura de cable».' }, err: { n: 'Operación con error', e: 'Clic derecho y ¿Qué errores hay? explica la causa.' } } },
    { t: 'Antes de borrar, revisa quién depende de quién', html: `<h3>Relaciones padre-hijo</h3><ul class="arbolito">${li('a', 'Borrar «Base» para limpiar el árbol')}${li('', 'Suprimir «Rosca visible» para ganar velocidad', 'Suprimir es reversible.')}${li('b', 'Mover «Barrenos» arriba de la placa que perforan')}${li('', 'Renombrar «Croquis5» como «Perfil del asa»', 'Mejora la lectura.')}${li('', 'Mover «Redondeos» al final', 'Es una buena práctica.')}</ul>`, fallas: {
      a: { n: 'Es el padre de todo', e: 'Al borrar la base se pierden las operaciones hijas.' }, b: { n: 'Un hijo no va antes que su padre', e: 'Los barrenos necesitan la cara de la placa.' } } }])),
  nivel('Reto final', 'Historiador 3D', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué ocurre al suprimir una operación?', ['Deja de calcularse, pero puede recuperarse', 'Se borra para siempre', 'Cambia de color', 'Se convierte en croquis'], 'Suprimir también desactiva a sus hijos.'],
    ['¿Qué indica el signo (-) antes de un croquis?', ['Que le falta definición', 'Que está oculto', 'Que tiene medidas negativas', 'Que está completo'], 'Aún hay entidades que pueden moverse.'],
    ['Un corte se dibujó en la cara de un saliente. ¿Quién es el padre?', ['El saliente', 'El corte', 'El origen', 'Ninguno'], 'El corte necesita esa cara para existir.'],
    ['¿Para qué sirve ponerle nombre a las operaciones?', ['Para que cualquiera entienda y edite la pieza', 'Para que pese menos', 'Para definir el croquis', 'Para exportar a PDF'], 'El árbol también es documentación.'],
    ['¿Dónde pondrás un nervio que los barrenos deben atravesar?', ['Antes de los barrenos', 'Después de los barrenos', 'En otro archivo', 'En el origen'], 'El corte solo afecta al material que ya existe.']]))];
INSUCO.iniciar({ id: "1.2", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Árbol de diseño FeatureManager", titulo: "Viaje en el árbol", intro: "Enciende y apaga operaciones, observa a los hijos que dependen de ellas y ordena la receta de una pieza.", logro, niveles });
