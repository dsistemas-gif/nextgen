/* Dibujo 4.5. Explosión controlada */
const { nivel, quiz, orden, modelo } = INSUCO;
const logro = 'Ya puedes separar un producto de forma que cualquiera pueda armarlo.';
const c = (k, n, max) => ({ k, n, min: 0, max, paso: 5, u: 'mm' });
const ctrl = [c('torn', 'Tornillos', 120), c('tapa', 'Tapa', 90), c('pcb', 'Placa', 60)];
const f = v => PZ.ensamble(v), ver = { zoom: 1 }, meta = { torn: 90, tapa: 60, pcb: 25 };
const orden1 = v => v.torn < v.tapa ? 'Los tornillos atraviesan la tapa en sentido contrario.' : v.tapa + 22 < v.pcb + 15 ? 'La placa atraviesa la tapa.' : '';
const niveles = [
  nivel('Separa los componentes', 'Explorador de capas', 'Ajusta los pasos de explosión.', 'Todos se mueven hacia arriba. Busca huecos parejos y ninguna pieza encimada.', modelo([
    { t: 'Haz visible la placa: levanta solo lo necesario', guia: 'Tapa a 45 mm o más. Los tornillos deben ir por encima de la tapa, con 20 mm de diferencia.', ctrl, ini: { torn: 0, tapa: 0, pcb: 0 }, sol: { torn: 70, tapa: 50, pcb: 0 }, forma: f, ver, ok: v => orden1(v) || (v.pcb ? 'La placa no necesita moverse en este paso.' : v.tapa < 45 ? 'La tapa todavía estorba.' : v.torn - v.tapa >= 20 || 'Los tornillos aún están dentro de la tapa.'), e: 'Primero salen los tornillos y después la tapa, como en el taller.' },
    { t: 'Vista explosionada completa y legible', guia: 'Tornillos a más de 20 mm sobre la tapa, y tapa a más de 30 mm sobre la placa. Eleva la placa al menos 20 mm. Nadie debe pasar de 100 mm.', ctrl, ini: { torn: 120, tapa: 20, pcb: 40 }, sol: meta, forma: f, ver, ok: v => orden1(v) || (v.pcb < 20 ? 'La placa sigue dentro de la base.' : v.tapa - v.pcb < 30 ? 'La tapa está muy cerca de la placa.' : v.torn - v.tapa < 20 ? 'Los tornillos están muy cerca de la tapa.' : v.torn <= 100 || 'Con tanta distancia habría que reducir la imagen.'), e: 'Un solo eje y separaciones parejas: el ojo entiende sin leer.' },
    { t: 'Contrae el conjunto', guia: 'Regresa cada pieza a su lugar.', ctrl, ini: meta, sol: { torn: 0, tapa: 0, pcb: 0 }, forma: f, ver, ok: v => v.torn + v.tapa + v.pcb === 0 || 'Hay piezas fuera de su posición.', e: 'La explosión nunca cambió las relaciones de posición.' }])),
  nivel('Secuencia de servicio', 'Técnico', 'Ordena un desmontaje y un montaje.', 'Ninguna pieza puede atravesar a otra.', orden([
    ['Cambiar la placa del gabinete', 'Inicio: producto cerrado y desconectado', 'Final: placa fuera', 'Lo que sujeta sale primero.', [['Retirar los cuatro tornillos', 'Son los que sujetan la tapa.'], ['Levantar la tapa', 'Ya nada la detiene.'], ['Desconectar los cables internos', 'Antes de jalar la placa.'], ['Retirar la placa', 'Sale hacia arriba.']]],
    ['Armar una rueda en su eje', 'Inicio: piezas en la mesa', 'Final: rueda lista', 'La arandela queda entre la rueda y la tuerca.', [['Colocar el eje en la horquilla', 'Es la pieza base.'], ['Montar la rueda', 'Entra por el eje.'], ['Poner la arandela', 'Protege la cara de la rueda.'], ['Apretar la tuerca', 'Cierra el conjunto.']]]])),
  nivel('Reto final', 'Autor de instructivos', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Dónde se guarda una vista explosionada?', ['En una configuración', 'En el origen', 'En la plantilla de pieza', 'En el material'], 'Se activa desde el ConfigurationManager.'],
    ['¿Qué paso conviene para separar balines de un rodamiento?', ['Radial', 'Regular', 'De ensamblaje', 'De texto'], 'Se alejan del eje en todas direcciones.'],
    ['¿Cómo obtienes una animación de montaje?', ['Animando contraer', 'Borrando relaciones', 'Con una BOM', 'Con un vaciado'], 'Es el desmontaje al revés.'],
    ['¿Qué hace confusa una vista explosionada?', ['Muchas direcciones y distancias desiguales', 'Un solo eje', 'La vista isométrica', 'Pocas piezas'], 'Mantén una dirección principal.'],
    ['¿Cambian las medidas de las piezas al explosionar?', ['No', 'Sí, crecen', 'Solo la tapa', 'Solo en dibujos'], 'Es una representación.']]))];
INSUCO.iniciar({ id: "4.5", unidad: "Unidad IV. Ensamblaje de piezas", tema: "Creación de vistas explosionadas de ensamblajes", titulo: "Explosión controlada", intro: "Separa componentes en 3D, acomoda los pasos y encuentra la secuencia que no choca.", logro, niveles });
