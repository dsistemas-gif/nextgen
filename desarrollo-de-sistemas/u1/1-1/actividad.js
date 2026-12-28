const { iniciar, cuestionario, clasificar, deslizador, tabla } = INSUCO;
/* Simula 20 días de ventas: se pide cuando la existencia baja al punto de reorden y el pedido llega días después. */
const almacen = ({ punto, lote }, venta, entrega) => {
  let hay = lote, camino = 0, llega = 0, faltan = 0, suma = 0; const dias = [];
  for (let d = 1; d <= 20; d++) {
    if (camino && d === llega) { hay += lote; camino = 0; }
    const v = venta[(d - 1) % venta.length]; if (v > hay) { faltan += v - hay; hay = 0; } else hay -= v;
    if (!camino && hay <= punto) { camino = 1; llega = d + entrega; }
    dias.push(hay); suma += hay;
  }
  return { dias, faltan, medio: suma / 20 };
};
const grafica = (dias, punto) => { const m = Math.max(...dias, punto, 1), y = v => 150 - v / m * 130; return `<svg viewBox="0 0 400 170" role="img" aria-label="Existencia diaria durante 20 días">${dias.map((v, i) => `<rect x="${i * 20 + 3}" y="${y(v)}" width="14" height="${150 - y(v)}" fill="${v ? '#5f6166' : '#e30613'}"/>`).join('')}<path d="M0 ${y(punto)}H400" stroke="#e30613" stroke-width="2" stroke-dasharray="6 5"/><text x="4" y="166" font-size="13" fill="#5f6166">Día 1</text><text x="396" y="166" font-size="13" text-anchor="end" fill="#5f6166">Día 20</text></svg>`; };
const tienda = (t, nota, venta, entrega, tope, ini, sol, e) => ({ t, nota, sol, e,
  ctr: [{ id: 'punto', n: 'Punto de reorden', min: 0, max: 120, paso: 5, ini: ini[0], u: v => v + ' piezas' }, { id: 'lote', n: 'Piezas por pedido', min: 20, max: 160, paso: 10, ini: ini[1], u: v => v + ' piezas' }],
  evaluar(v) { const r = almacen(v, venta, entrega), ok = !r.faltan && r.medio <= tope; return { ok, msg: r.faltan ? `Faltaron ${r.faltan} piezas. El pedido sale tarde o es pequeño.` : `Nunca faltó, pero el almacén promedia ${Math.round(r.medio)} piezas y el límite es ${tope}.`, vista: grafica(r.dias, v.punto) + tabla([['Ventas perdidas', r.faltan + ' piezas', !r.faltan], ['Existencia promedio', Math.round(r.medio) + ' piezas', r.medio <= tope], ['Límite del almacén', tope + ' piezas']]) }; } });
iniciar({
  id: '1.1', unidad: 'Unidad I. Conceptos introductorios', tema: 'Introducción a los sistemas', titulo: 'Radiografía de un sistema',
  intro: 'Traza una frontera, asigna el sistema correcto a cada puesto y mantén una tienda surtida gracias a la retroalimentación.',
  logro: 'Ya puedes describir un sistema y explicar cómo se controla a sí mismo.',
  niveles: [
    { nombre: 'Dentro o fuera', insignia: 'Guardián de la frontera', resumen: 'Ubica ocho elementos de un sistema de citas.', guia: 'La clínica controla lo que está dentro. Lo de fuera influye, pero no lo decide ella.', montar: clasificar([{ n: 'Dentro del sistema', d: 'La clínica lo controla' }, { n: 'En el entorno', d: 'Influye desde fuera' }], [
      { t: 'La agenda de cada dentista', g: 0, e: 'Es el corazón del sistema de citas.' }, { t: 'La persona que llama para pedir cita', g: 1, e: 'El paciente usa el sistema, pero no forma parte de él.' },
      { t: 'El procedimiento para cancelar', g: 0, e: 'Los procedimientos también son componentes.' }, { t: 'Los días festivos oficiales', g: 1, e: 'Afectan la agenda y nadie en la clínica los decide.' },
      { t: 'La base de datos de horarios', g: 0, e: 'Guarda los datos que el sistema administra.' }, { t: 'La compañía que envía los mensajes', g: 1, e: 'Es un sistema externo que presta un servicio.' },
      { t: 'La recepcionista que confirma citas', g: 0, e: 'Las personas que operan el sistema son parte de él.' }, { t: 'Una clínica competidora', g: 1, e: 'Influye en la demanda desde el entorno.' }]) },
    { nombre: 'A cada puesto, su sistema', insignia: 'Asesor de sistemas', resumen: 'Decide qué tipo de sistema necesita cada persona.', guia: 'Piensa en la decisión: registrar, resumir, comparar escenarios o vigilar el rumbo.', montar: clasificar([{ n: 'TPS', d: 'Registra operaciones' }, { n: 'MIS', d: 'Resume en informes' }, { n: 'DSS', d: 'Compara escenarios' }, { n: 'ESS', d: 'Vigila el rumbo' }], [
      { t: 'Quien cobra registra una venta', g: 0, e: 'Cada venta es una transacción.' }, { t: 'La gerente revisa el reporte semanal por sucursal', g: 1, e: 'Es un resumen de la operación.' },
      { t: 'Compras simula qué pasa si sube el precio 5%', g: 2, e: 'Comparar escenarios apoya una decisión sin respuesta única.' }, { t: 'La directora mira tendencias del mercado y de la empresa', g: 3, e: 'Une información interna y del entorno.' },
      { t: 'Un huésped registra su llegada', g: 0, e: 'La operación se guarda en el momento.' }, { t: 'Logística prueba tres rutas antes de elegir', g: 2, e: 'El sistema calcula; la persona decide.' }]) },
    { nombre: 'Que no falte ni sobre', insignia: 'Piloto automático', resumen: 'Controla dos inventarios con retroalimentación.', guia: 'La línea punteada es el punto de reorden. Mueve los controles y observa 20 días de operación.', montar: deslizador([
      tienda('Papelería: 10 cuadernos al día, entrega en 4 días', 'El sistema pide cuando la existencia toca el punto de reorden. Evita que falten sin llenar el almacén.', [10], 4, 45, [10, 40], { punto: 40, lote: 60 }, 'Durante los cuatro días de entrega se venden 40. Pedir al llegar a esa cantidad evita el faltante.'),
      tienda('Cafetería: ventas que suben y bajan, entrega en 3 días', 'Se venden 8, 12, 20 y 12 vasos en días sucesivos. Necesitas una reserva para el pico.', [8, 12, 20, 12], 3, 60, [20, 50], { punto: 50, lote: 70 }, 'Cuando la demanda varía, hace falta existencia de seguridad para el peor grupo de días.')], { valor: 15 }) },
    { nombre: 'Reto final', insignia: 'Mente sistémica', resumen: 'Ocho preguntas del tema.', guia: 'Lee con calma y elige la mejor respuesta.', montar: cuestionario([
      { q: '¿Qué convierte a un grupo de piezas en un sistema?', o: ['Sus relaciones y un objetivo común', 'Que sean muchas piezas', 'Que usen electricidad', 'Que cuesten dinero'], e: 'Las mismas piezas sin relación no logran el objetivo.' },
      { q: '¿Qué es la retroalimentación?', o: ['Información de la salida que ayuda a corregir', 'Un segundo teclado', 'Una copia de los datos', 'El manual de usuario'], e: 'Compara el resultado con la meta y permite ajustar.' },
      { caso: 'Una tienda compra un buen programa, pero nadie registra las devoluciones.', q: '¿Qué componente falla?', o: ['El procedimiento', 'El procesador', 'La red eléctrica', 'El monitor'], e: 'El software es solo uno de los cinco componentes.' },
      { caso: 'Demanda de 15 al día, entrega en 4 días y seguridad de 20.', q: '¿Cuál es el punto de reorden?', o: ['80', '60', '39', '95'], e: '15 × 4 + 20 = 80.' },
      { q: '¿Qué sistema conviene para simular el efecto de un descuento?', o: ['DSS', 'TPS', 'OAS', 'ERP de nómina'], e: 'El apoyo a decisiones compara escenarios.' },
      { q: '¿Qué hace un ERP?', o: ['Integra áreas sobre los mismos datos', 'Dibuja diagramas', 'Reemplaza a la dirección', 'Repara computadoras'], e: 'Compras, ventas, inventario y contabilidad comparten información.' },
      { q: 'Una calculadora que siempre da el mismo resultado es un sistema:', o: ['Determinista', 'Probabilístico', 'Natural', 'Cerrado y vivo'], e: 'Mismas entradas, misma salida.' },
      { q: '¿Qué conviene hacer antes de digitalizar un procedimiento?', o: ['Entenderlo y corregirlo', 'Comprar servidores', 'Diseñar el logotipo', 'Eliminar al personal'], e: 'Digitalizar un procedimiento malo solo lo vuelve más rápido.' }]) }]
});
