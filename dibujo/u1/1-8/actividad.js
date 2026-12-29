/* Dibujo 1.8. Quirófano de croquis */
const { nivel, quiz, modelo, encontrar } = INSUCO;
const logro = 'Ya puedes reparar un croquis sin volver a dibujarlo.';
const svg = c => `<svg viewBox="0 0 300 200">${c}</svg>`, L = (d, c = '#2b2b2e', x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" ${x}/>`;
const H = [['rec', 'Recortar'], ['ext', 'Extender'], ['equ', 'Equidistanciar'], ['con', 'Convertir entidades'], ['sim', 'Simetría']];
const herr = (t, sol, ini, dib, msg, e) => ({ t, ctrl: [{ k: 'h', n: 'Herramienta', ops: H }], ini: { h: ini }, sol: { h: sol }, dib: v => svg(dib(v.h)), ok: v => v.h === sol || msg, e });
const fig = {
  cruz: h => L('M40 150H150V40') + (h === 'rec' ? '' : L('M150 150H250', '#e30613')) + (h === 'rec' ? '' : L('M150 150V185', '#e30613')) + (h === 'ext' ? L('M250 150H290', '#1f4e9e') : ''),
  corta: h => L('M40 50V170H260V50') + L(h === 'ext' ? 'M40 50H260' : 'M40 50H180', h === 'ext' ? '#176b3a' : '#1f4e9e') + (h === 'rec' ? L('M120 50H180', '#fff', 'stroke-width="7"') : ''),
  marco: h => L('M90 60H210V140H90Z') + (h === 'equ' ? L('M70 40H230V160H70Z', '#176b3a') : h === 'con' ? L('M90 60H210V140H90Z', '#176b3a') : h === 'sim' ? L('M90 60H210V140H90Z', '#1f4e9e', 'transform="translate(20 0)"') : ''),
  mitad: h => L('M150 40H80L50 100L80 160H150') + L('M150 20V180', '#8b8d92', 'stroke-dasharray="10 7"') + (h === 'sim' ? L('M150 40H220L250 100L220 160H150', '#176b3a') : h === 'equ' ? L('M150 55H88L66 100L88 145H150', '#1f4e9e') : '')
};
const li = (id, t, e = '') => `<li data-h="${id}" ${e ? `data-e="${e}"` : ''}>${t}</li>`;
const niveles = [
  nivel('Elige el instrumento', 'Cirujano', 'Resuelve cuatro casos y mira el resultado.', 'Prueba las herramientas. El dibujo muestra lo que haría cada una.', modelo([
    herr('Sobran dos tramos en rojo', 'rec', 'ext', fig.cruz, 'Los tramos rojos siguen ahí.', 'Recortar elimina hasta la intersección más cercana.'),
    herr('A la línea azul le falta llegar a la pared', 'ext', 'rec', fig.corta, 'El contorno sigue abierto.', 'Extender prolonga hasta la siguiente entidad y cierra el contorno.'),
    herr('Necesitas un marco a distancia constante de la ventana', 'equ', 'sim', fig.marco, 'La copia debe rodear a la ventana con la misma separación.', 'La copia queda ligada: si crece la ventana, crece el marco.'),
    herr('Tienes media pieza y un eje', 'sim', 'equ', fig.mitad, 'Falta la mitad derecha, reflejada.', 'La simetría crea la otra mitad y mantiene ambas iguales.')], { valor: 10 })),
  nivel('Croquis enfermos', 'Diagnosticador', 'Encuentra las causas de error.', 'Toca las líneas del informe que impiden usar el croquis.', encontrar([
    { t: 'La extrusión no funciona', html: `<h3>Informe de revisión</h3><ul class="arbolito">${li('', 'Contorno exterior con seis líneas', 'La cantidad de líneas no es un problema.')}${li('a', 'Separación de 0.02 mm entre dos extremos')}${li('b', 'Dos líneas idénticas, una sobre otra')}${li('', 'Eje en línea constructiva', 'No genera material.')}${li('c', 'Un tramo de 3 mm sobresale después del cruce')}</ul>`, fallas: { a: { n: 'Contorno abierto', e: 'Une los extremos con la relación Coincidente.' }, b: { n: 'Entidad duplicada', e: 'Borra una. No se nota a simple vista.' }, c: { n: 'Tramo sobrante', e: 'Se elimina con Recortar.' } } },
    { t: 'El croquis se llenó de avisos al borrar una operación', html: `<h3>Relaciones del croquis</h3><ul class="arbolito">${li('a', 'Coincidente con una arista que ya no existe')}${li('', 'Horizontal', 'No depende de nada externo.')}${li('b', 'Cota colgante en color ocre')}${li('', 'Igual entre dos círculos', 'Ambos pertenecen al croquis.')}</ul>`, fallas: { a: { n: 'Referencia perdida', e: 'Se arrastra a la nueva arista o se elimina.' }, b: { n: 'Cota colgante', e: 'Mostrar/Eliminar relaciones permite reasignarla.' } } }])),
  nivel('Reto final', 'Croquis sano', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué opción edita el dibujo y no la profundidad?', ['Editar croquis', 'Editar operación', 'Suprimir', 'Ocultar'], 'Editar operación cambia profundidad y opciones.'],
    ['¿Qué herramienta copia el borde de una cara al croquis activo?', ['Convertir entidades', 'Recortar', 'Simetría', 'Matriz'], 'Además crea una relación con el borde original.'],
    ['Repites seis barrenos en círculo. ¿Dónde conviene la matriz?', ['En la operación', 'En el croquis', 'En el dibujo', 'En la plantilla'], 'Se calcula más rápido y el croquis queda simple.'],
    ['¿Qué hace SketchXpert?', ['Propone soluciones a un croquis en conflicto', 'Dibuja sin ayuda', 'Calcula el peso', 'Imprime el plano'], 'Muestra combinaciones de relaciones para eliminar.'],
    ['¿Por qué no conviene borrar y redibujar?', ['Se pierden las relaciones de las que dependen otras operaciones', 'Se gasta tinta', 'Cambian las unidades', 'Aumenta el peso'], 'Editar conserva el árbol.']]))];
INSUCO.iniciar({ id: "1.8", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Edición de bocetos", titulo: "Quirófano de croquis", intro: "Encuentra las fallas en croquis enfermos y elige la herramienta que los cura.", logro, niveles });
