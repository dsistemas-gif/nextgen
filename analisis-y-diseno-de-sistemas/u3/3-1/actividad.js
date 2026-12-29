(() => {
const { actividad, clasificar, cuestionario, simular, esc } = DIN;
actividad({ id: '3.1', unidad: 'Unidad III. Diseño de interfaces', tema: 'Principios de diseño de UI', titulo: 'Ojo de diseñador',
  intro: 'Descubre qué principio se rompió en cada pantalla y ajusta un botón hasta que todos puedan leerlo.',
  logro: 'Explicas un problema de interfaz con principios y con medidas.',
  niveles: [
    ['¿Qué se rompió?', 'Crítico constructivo', 'Clasifica diez problemas.', 'Relaciona cada problema con la heurística que ayuda a resolverlo.', clasificar(['Estado visible|El sistema informa qué pasa', 'Idioma del usuario|Palabras conocidas', 'Control y prevención|Evitar y deshacer', 'Consistencia|Lo mismo se ve igual'], [
      ['Oprimes Pagar y no cambia nada', 0, 'Muestra que el pago está en proceso.'], ['El mensaje dice Error 0x4F2', 1, 'Explica qué pasó y qué hacer.'], ['Borras un contacto y no hay forma de recuperarlo', 2, 'Ofrece deshacer o pide confirmar.'], ['A veces dice carrito y a veces canasta', 3, 'Usa un solo nombre.'], ['No sabes en qué paso del registro vas', 0, 'Muestra Paso 2 de 3.'],
      ['El formulario acepta el 31 de febrero', 2, 'Un calendario evita el error.'], ['El botón principal es verde aquí y azul allá', 3, 'Un mismo papel, una misma apariencia.'], ['Pide el identificador SKU del artículo', 1, 'La persona conoce el nombre, no el código interno.'], ['No existe un botón para quitar un producto', 2, 'La persona debe poder corregir.'], ['El archivo se sube sin mostrar avance', 0, 'Una barra tranquiliza y evita repetir.']])],
    ['Botón legible', 'Contraste perfecto', 'Ajusta tres botones.', 'El contraste se calcula con la fórmula de WCAG. El mínimo AA para texto normal es 4.5 a 1.', (() => {
      const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
      const con = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
      const caso = (t, nota, fondos, textos, rot, sol, e) => ({ t, nota, e, sol, g: [['f', 'Fondo', fondos], ['c', 'Texto', textos], ['z', 'Altura', [['18px', '18 px'], ['48px', '48 px']]], ['r', 'Palabras', rot.map(x => x.slice(0, 2))]], ver: s => {
        const k = con(s.f, s.c), r = rot.find(x => x[0] === s.r), h = parseInt(s.z);
        return { html: `<div style="padding:22px;border:1px solid #d9dadd;border-radius:10px;text-align:center"><span style="display:inline-flex;align-items:center;justify-content:center;height:${h}px;padding:0 18px;border-radius:8px;background:${s.f};color:${s.c};font-size:16px;line-height:1">${esc(r[1])}</span></div>`, filas: [['Contraste', k.toFixed(1) + ' a 1', k >= 4.5, 'El texto se confunde con el fondo.'], ['Tamaño para tocar', h + ' px', h >= 24, 'WCAG AA pide al menos 24 px, y para el dedo conviene más.'], ['Dice qué va a pasar', r[2] ? 'No' : 'Sí', !r[2], r[2]]] }; } });
      const B = [['#FFFFFF', 'Blanco'], ['#2B2B2E', 'Casi negro']];
      return simular([
        caso('Botón para comprar', 'La marca permite dos rojos.', [['#FF8A80', 'Rojo claro'], ['#B3261E', 'Rojo oscuro']], [['#FFFFFF', 'Blanco'], ['#FFD6D3', 'Rosa']], [['a', 'Comprar'], ['b', 'Clic aquí', 'Clic aquí no dice qué ocurrirá.']], { f: '#B3261E', c: '#FFFFFF', z: '48px', r: 'a' }, 'Blanco sobre rojo oscuro se lee incluso con sol.'),
        caso('Botón sobre amarillo', 'La campaña de verano usa amarillo.', [['#FFD54F', 'Amarillo']], B, [['a', 'Enviar', 'Enviar es ambiguo. ¿Qué recibe la persona?'], ['b', 'Recibir mi cupón']], { f: '#FFD54F', c: '#2B2B2E', z: '48px', r: 'b' }, 'El blanco sobre amarillo casi no se distingue.'),
        caso('Botón para borrar una lista', 'Una acción delicada necesita palabras exactas.', [['#9E9E9E', 'Gris medio'], ['#424242', 'Gris oscuro']], [['#FFFFFF', 'Blanco'], ['#BDBDBD', 'Gris claro']], [['a', 'Aceptar', 'Aceptar no advierte que se va a borrar.'], ['b', 'Borrar 240 contactos']], { f: '#424242', c: '#FFFFFF', z: '48px', r: 'b' }, 'El blanco sobre gris medio no llega a 4.5.')]); })()],
    ['Reto final', 'Diseño con razones', 'Seis preguntas del subtema.', 'Responde con principios y no con gustos.', cuestionario([
      ['¿Qué diferencia hay entre UI y UX?', 'UI es la interfaz y UX toda la experiencia', 'Son lo mismo', 'UX es solo el color', 'UI es el servidor', 'La experiencia empieza antes de abrir la pantalla.'],
      ['Seis botones iguales confunden. ¿Qué falta?', 'Jerarquía', 'Más botones', 'Más texto', 'Un fondo', 'La acción principal debe destacar.'],
      ['Un campo con error solo cambia a rojo. ¿Qué agregas?', 'Un texto que explique el error', 'Otro tono de rojo', 'Un sonido fuerte', 'Nada', 'El color no debe ser la única señal.'],
      ['¿Qué es una llamada a la acción?', 'El elemento que invita al paso principal', 'Un número de teléfono', 'Un aviso legal', 'Un error', 'Por ejemplo, Recibir mi cupón.'],
      ['Esconder el enlace de baja es…', 'Un patrón engañoso', 'Buena jerarquía', 'Accesibilidad', 'Consistencia', 'Daña la confianza y la decisión de la persona.'],
      ['¿Para qué sirve el espacio vacío?', 'Para separar grupos y facilitar la lectura', 'Para nada', 'Para poner anuncios', 'Para gastar pantalla', 'Ayuda a encontrar lo importante.']])]] });
})();
