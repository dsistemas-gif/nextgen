/* Dibujo 5.5. Auditor de la BOM */
const { nivel, quiz, encontrar, calcular } = INSUCO;
const logro = 'Ya puedes auditar una lista de materiales y calcular una compra.';
const fila = (c, id, e) => `<tr>${c.map((t, i) => id && i === id[0] ? `<td data-h="${id[1]}">${t}</td>` : `<td data-h="" data-e="${e || 'Este dato es correcto.'}">${t}</td>`).join('')}</tr>`;
const tab = f => `<div class="hoja-xl" style="border:0"><table class="bom" style="min-width:0"><tr><th>N.º</th><th>Descripción</th><th>Material</th><th>Cant.</th></tr>${f.join('')}</table></div>`;
const niveles = [
  nivel('Audita la lista', 'Auditor', 'Compara la imagen con la BOM.', 'Toca las celdas que no coinciden con el ensamblaje.', encontrar([
    { t: 'Lista del gabinete para placa', html: `<img src="../../recursos/explosion.png" alt="Gabinete explosionado: base, placa, tapa y cuatro tornillos">${tab([fila(['1', 'Base', 'ABS', '2'], [3, 'a']), fila(['2', 'Tapa ventilada', 'Cobre', '1'], [2, 'b']), fila(['3', 'Placa electrónica', 'Comercial', '1']), fila(['4', 'Tornillo M3', 'Acero', '1'], [3, 'c']), fila(['5', 'Ventilador', 'Comercial', '1'], [1, 'd'])])}`, fallas: { a: { n: 'Cantidad incorrecta', e: 'Solo hay una base.' }, b: { n: 'Material incorrecto', e: 'La tapa es de plástico ABS, igual que la base.' }, c: { n: 'Cantidad incorrecta', e: 'Se ven cuatro tornillos.' }, d: { n: 'Componente que no existe', e: 'No hay ventilador en el ensamblaje.' } } }], { valor: 8 })),
  nivel('Calcula el pedido', 'Comprador', 'Resuelve cuatro compras.', 'Cantidad por producto × lote, más merma. Redondea hacia arriba.', calcular([
    { t: '50 gabinetes con 4 tornillos y 5% de merma', vista: '<p class="total">50 × 4 × 1.05</p>', pide: 'Tornillos', r: 210, pista: '200 más 5%.', e: '210 tornillos.' },
    { t: '75 repisas con 6 tornillos y 4% de merma', vista: '<p class="total">75 × 6 × 1.04</p>', pide: 'Tornillos', r: 468, pista: '450 más 4%.', e: '468 tornillos.' },
    { t: 'Se venden en bolsas de 100', vista: '<p class="total">468 tornillos</p>', pide: 'Bolsas que compras', r: 5, pista: 'Con cuatro bolsas no alcanza.', e: '5 bolsas: siempre se redondea hacia arriba.' },
    { t: 'Costo de materiales de un gabinete', vista: '<table class="datos"><tr><td>Base</td><td>$38</td></tr><tr><td>Tapa</td><td>$19</td></tr><tr><td>4 tornillos a $1.50</td><td>?</td></tr></table>', pide: 'Total en pesos, sin la placa', r: 63, pista: 'Los tornillos suman $6.', e: '38 + 19 + 6 = $63. Los precios son ficticios.' }])),
  nivel('Reto final', 'Analista de materiales', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['La descripción de una pieza está mal en la tabla. ¿Dónde la corriges?', ['En las propiedades de la pieza', 'Encima de la celda', 'En el PDF', 'Con un globo'], 'Así se corrige en todos los dibujos.'],
    ['¿Qué BOM muestra la estructura completa por niveles?', ['Con sangría', 'Solo piezas', 'Solo nivel superior', 'Sin cantidades'], 'Se lee como un esquema.'],
    ['¿Qué BOM le conviene a compras?', ['Solo piezas', 'Con sangría sin cantidades', 'Una captura', 'Solo nivel superior'], 'Reúne el total de cada pieza.'],
    ['Escribiste la cantidad a mano y luego cambió el diseño. ¿Qué ocurre?', ['La celda no se actualiza', 'Se corrige sola', 'Se borra la pieza', 'Cambia el material'], 'El vínculo se perdió.'],
    ['¿Para qué sirve un número de pieza único?', ['Para no confundir componentes parecidos', 'Para decorar', 'Para medir', 'Para calcular el centro de masa'], 'Une diseño, compras y almacén.']]))];
INSUCO.iniciar({ id: "5.5", unidad: "Unidad V. Creación de dibujos de ingeniería", tema: "Generación de listas de materiales (BOM)", titulo: "Auditor de la BOM", intro: "Compara un ensamblaje 3D con su lista, encuentra los errores y calcula un pedido.", logro, niveles });
