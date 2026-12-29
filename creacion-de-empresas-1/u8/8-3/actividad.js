(() => {
const { actividad, cuestionario, simular, encontrar, ficha, barra } = DIN;
actividad({ id: '8.3', unidad: 'Unidad VIII. Contabilidad y costos', tema: 'Estados financieros básicos', titulo: 'Lee los números',
  intro: 'Un estado financiero cuenta una historia. Encuentra dónde alguien se equivocó y completa lo que falta.',
  logro: 'Lees resultados y situación financiera, y compruebas que las cifras cuadren.',
  niveles: [
  ['Cifras sospechosas', 'Ojo contable', 'Encuentra seis errores en dos estados.', 'Rehaz las sumas y revisa el lugar de cada cuenta.', encontrar([
    { t: 'Estado de resultados de Papelería Trazo', bien: 'Este renglón es correcto.', html: ficha([['Concepto', 'Pesos'], ['Encabezado', 'a:Al 31 de marzo, sin periodo'], ['Ventas', '80 000'], ['Costo de ventas', '50 000'], ['Utilidad bruta', 'b:35 000'], ['Gastos de operación', '18 000'], ['Préstamo recibido', 'c:20 000 sumados como ingreso']]),
      fallas: { a: { n: 'Falta el periodo', e: 'Debe decir del 1 al 31 de marzo.' }, b: { n: 'Resta equivocada', e: '80 000 − 50 000 = 30 000.' }, c: { n: 'Un préstamo no es venta', e: 'Es un pasivo. Hay que devolverlo.' } } },
    { t: 'Situación financiera de Café Alba', bien: 'Este renglón está en su lugar.', html: ficha([['Cuenta', 'Importe'], ['Activo: bancos', '30 000'], ['Activo: proveedores', 'a:12 000'], ['Activo: equipo neto', '45 000'], ['Pasivo: préstamo', '25 000'], ['Capital: renta del mes', 'b:8 000'], ['Comprobación', 'c:Activo 90 000, pasivo más capital 82 000']]),
      fallas: { a: { n: 'Cuenta en otro grupo', e: 'Lo que se debe a proveedores es pasivo.' }, b: { n: 'Gasto en el capital', e: 'La renta va en el estado de resultados.' }, c: { n: 'No cuadra', e: 'Las dos sumas deben ser iguales.' } } }])],
  ['Cifras que faltan', 'Estado completo', 'Completa tres estados de resultados.', 'Baja renglón por renglón. Impuesto estimado de 30%.', simular([['Taller Cobre', 100, 55, 25], ['Florería Nardo', 60, 24, 26], ['Imprenta Clara', 200, 130, 40]].map(([t, v, c, g]) => {
    const b = v - c, o = b - g, n = o * .7, m = x => (x * 1000).toLocaleString('es-MX').replace(/,/g, ' ');
    return { t, nota: `Ventas ${m(v)}, costo de ventas ${m(c)}, gastos de operación ${m(g)}. No tiene intereses.`, e: `${m(v)} − ${m(c)} = ${m(b)}. Menos ${m(g)} = ${m(o)}. Menos 30% = ${m(n)}.`, sol: { b: String(b), o: String(o), n: String(n) },
      g: [['b', 'Utilidad bruta', [b, v - g, v + c].map(x => [String(x), m(x), ''])], ['o', 'Utilidad de operación', [b, o, o + 5].map(x => [String(x), m(x), ''])], ['n', 'Utilidad neta', [o, n, o * .3].map(x => [String(x), m(x), ''])]],
      ver: s => ({ html: barra('Ventas', v, v, m(v)) + barra('Bruta', +s.b, v, m(+s.b), +s.b !== b) + barra('Operación', +s.o, v, m(+s.o), +s.o !== o) + barra('Neta', +s.n, v, m(+s.n), +s.n !== n), filas: [['Bruta', m(+s.b), +s.b === b, 'Resta a las ventas solo el costo de ventas.'], ['Operación', m(+s.o), +s.o === o, 'A la bruta se le restan los gastos de operación.'], ['Neta', m(+s.n), +s.n === n, 'Quita 30% de impuesto y conserva el 70%.']] }) }; }))],
  ['Reto final', 'Lectura experta', 'Seis preguntas del subtema.', 'Distingue periodo y fecha, utilidad y efectivo.', cuestionario([
    ['El estado de situación financiera muestra:', 'Una fecha', 'Un año completo', 'Solo ventas', 'Un pronóstico', 'Es una fotografía.'],
    ['Vendiste 40 000 a crédito. El efectivo de hoy:', 'No aumenta todavía', 'Sube 40 000', 'Baja 40 000', 'Se duplica', 'La utilidad se reconoce y el dinero llega después.'],
    ['La depreciación:', 'Reparte el costo del equipo', 'Es un pago mensual al banco', 'Es una multa', 'Es una venta', 'No implica salida de dinero en el mes.'],
    ['Ventas 900, costo 700 y gastos 230. El resultado es:', 'Pérdida de 30', 'Utilidad de 200', 'Utilidad de 30', 'Cero', '900 − 700 − 230 = −30.'],
    ['Pagar la deuda principal de un préstamo:', 'Baja el efectivo y no es gasto', 'Aumenta las ventas', 'Es una utilidad', 'No afecta al banco', 'Solo los intereses son gasto.'],
    ['¿Por qué un banco compara varios periodos?', 'Para ver la tendencia', 'Para tardar más', 'Por costumbre', 'Para subir la renta', 'Un mes bueno puede ser casualidad.']])]] });
})();
