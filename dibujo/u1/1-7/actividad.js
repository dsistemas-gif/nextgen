/* Dibujo 1.7. Croquis en negro */
const { nivel, quiz, clas, simulador } = INSUCO;
const logro = 'Ya puedes definir un croquis por completo sin repetir información.';
const G = { h: 'Horizontal y vertical', o: 'Esquina en el origen', w: 'Cota de ancho', a: 'Cota de alto', d: 'Diámetro del círculo', x: 'Posición X del círculo', y: 'Posición Y del círculo', s: 'Círculo centrado (Simetría)', r: 'Cota del lado opuesto' };
/* rectángulo de 4 líneas: con H/V quedan 4 grados (posición 2, ancho, alto). círculo: 3 */
const caso = (t, nota, ops, ini, sol, e, circulo, prohibe) => ({ t, nota, sol: { g: sol }, ini: { g: ini }, e, grupos: [{ id: 'g', n: 'Relaciones y cotas', multi: 1, opcional: 1, ops: ops.map(k => ({ k, n: G[k] })) }],
  evaluar({ g }) {
    const q = { h: 4, o: 2, w: 1, a: 1, d: 1, x: 1, y: 1, s: 2, r: 0 }; let libre = 8 + (circulo ? 3 : 0) - g.reduce((a, k) => a + q[k], 0);
    const dem = (g.includes('w') && g.includes('r')) || (g.includes('s') && (g.includes('x') || g.includes('y'))), mal = prohibe && g.includes(prohibe);
    const c = dem ? '#c98a00' : libre > 0 ? '#1f4e9e' : '#2b2b2e', cota = (k, d) => g.includes(k) ? d : '';
    const cx = g.includes('s') ? 160 : 130, incl = g.includes('h') ? 0 : 14;
    return { ok: !dem && libre === 0 && !mal, msg: dem ? 'Hay dos datos que dicen lo mismo. Quita uno.' : libre > 0 ? `Todavía hay ${libre} ${libre === 1 ? 'movimiento posible' : 'movimientos posibles'}.` : 'Está definido, pero no conserva la intención que pide el reto.',
      vista: `<svg viewBox="0 0 340 240" style="width:100%"><path d="M60 ${190}L260 ${190 - incl}L${260 - incl} 70L${60 + incl} ${70 + incl}Z" fill="#fff" stroke="${c}" stroke-width="4"/>${circulo ? `<circle cx="${cx}" cy="130" r="24" fill="none" stroke="${c}" stroke-width="4"/>` : ''}${g.includes('o') ? '<path d="M60 190h26M60 190v-26" stroke="#e30613" stroke-width="6"/>' : ''}${cota('w', '<path d="M60 218h200M60 210v16M260 210v16" stroke="#6b6d72" stroke-width="2"/><text x="160" y="214" text-anchor="middle" font-size="18" font-weight="700">50</text>')}${cota('a', '<path d="M288 70v120M280 70h16M280 190h16" stroke="#6b6d72" stroke-width="2"/><text x="296" y="136" font-size="18" font-weight="700">30</text>')}${cota('r', '<path d="M60 48h200M60 40v16M260 40v16" stroke="#c98a00" stroke-width="2"/><text x="160" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="#c98a00">50</text>')}${cota('d', `<text x="${cx}" y="136" text-anchor="middle" font-size="17" font-weight="700">Ø12</text>`)}${cota('s', '<path d="M60 190L260 70" stroke="#8b8d92" stroke-width="2" stroke-dasharray="8 6"/>')}${cota('x', `<path d="M60 172h${cx - 60}" stroke="#6b6d72" stroke-width="2"/><text x="96" y="167" font-size="16" font-weight="700">25</text>`)}${cota('y', `<path d="M${cx + 34} 190v-60" stroke="#6b6d72" stroke-width="2"/><text x="${cx + 40}" y="165" font-size="16" font-weight="700">15</text>`)}</svg>${INSUCO.tabla([['Grados de libertad', dem ? 'Sobredefinido' : Math.max(0, libre), !dem && libre === 0], ['Color del croquis', dem ? 'Amarillo' : libre > 0 ? 'Azul' : 'Negro']])}` }; } });
const niveles = [
  nivel('Llega a cero', 'Definidor', 'Elimina los grados de libertad de tres croquis.', 'Cada relación o cota quita movimientos. Azul: se mueve. Negro: definido. Amarillo: sobra algo.', simulador([
    caso('Define el rectángulo', 'Cuatro líneas sueltas pueden moverse de ocho formas.', ['h', 'o', 'w', 'a', 'r'], [], ['h', 'o', 'w', 'a'], 'Las relaciones quitaron 6 grados y solo dos cotas quitaron el resto.'),
    caso('Repara el croquis amarillo', 'Alguien acotó el ancho dos veces.', ['h', 'o', 'w', 'a', 'r'], ['h', 'o', 'w', 'a', 'r'], ['h', 'o', 'w', 'a'], 'Los lados opuestos de un rectángulo ya son iguales.'),
    caso('El círculo debe seguir centrado si cambia el ancho', 'Con posición fija, el círculo quedaría descentrado al ampliar la placa.', ['h', 'o', 'w', 'a', 'd', 'x', 'y', 's'], ['h', 'o'], ['h', 'o', 'w', 'a', 'd', 's'], 'La relación guarda la intención de diseño; dos cotas no.', true, 'x')])),
  nivel('¿Relación o cota?', 'Intérprete', 'Decide qué guarda mejor la intención.', 'Una relación describe cómo se comporta. Una cota describe cuánto mide.', clas(
    [['Relación geométrica', 'Un comportamiento'], ['Cota conductora', 'Un valor que controlas'], ['Cota conducida', 'Un dato de consulta']], [
      ['Dos barrenos siempre deben tener el mismo tamaño', 0, 'Igual: cambias uno y cambia el otro.'],
      ['El catálogo indica que el eje mide 25 mm', 1, 'Es un dato que define la pieza.'],
      ['Quieres ver la diagonal sin que controle nada', 2, 'Aparece en gris y se actualiza sola.'],
      ['El borde debe ser continuo entre recta y arco', 0, 'Tangente evita quiebres.'],
      ['La distancia entre tornillos la fija la placa: 58 mm', 1, 'Es un requisito externo.'],
      ['La ranura permanece al centro', 0, 'Simétrica o punto medio.']])),
  nivel('Reto final', 'Croquis en negro', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué significa un croquis en azul?', ['Que aún puede moverse', 'Que está definido', 'Que tiene errores graves', 'Que es constructivo'], 'Le faltan relaciones o cotas.'],
    ['¿Qué conviene agregar primero?', ['Las relaciones', 'Las cotas', 'Los redondeos', 'Los colores'], 'Después hacen falta menos cotas.'],
    ['Un punto libre en el plano tiene:', ['2 grados de libertad', '1 grado', '3 grados', '6 grados'], 'Se mueve en X y en Y.'],
    ['Aparece un aviso de sobredefinido. ¿Qué haces?', ['Quitar un dato repetido', 'Agregar otra cota', 'Borrar todo', 'Cambiar el color'], 'También puedes convertir la cota en conducida.'],
    ['¿Cómo reconoces la intención de diseño?', ['Cambias una medida y la pieza se comporta como esperabas', 'Por el color del material', 'Por el número de archivos', 'Por el tamaño de la pantalla'], 'Es la prueba más sencilla y más reveladora.']]))];
INSUCO.iniciar({ id: "1.7", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Relaciones geométricas y cotas", titulo: "Croquis en negro", intro: "Aplica relaciones y cotas en un simulador que cuenta los grados de libertad hasta llegar a cero.", logro, niveles });
