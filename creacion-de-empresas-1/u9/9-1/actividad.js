(() => {
const { actividad, cuestionario, simular, encontrar, ficha, barra } = DIN;
actividad({ id: '9.1', unidad: 'Unidad IX. Estudio económico-financiero', tema: 'Análisis de costos e ingresos', titulo: 'Mes a mes',
  intro: 'Ganar en papel y tener dinero en el banco son cosas distintas. Proyecta tres negocios y revisa un flujo.',
  logro: 'Conviertes supuestos en cifras y distingues resultado de efectivo.',
  niveles: [
  ['Del supuesto al efectivo', 'Proyección clara', 'Proyecta un mes de tres negocios.', 'Resultado = unidades × (precio − variable) − fijos. Efectivo = resultado + depreciación − ventas por cobrar.', simular([['Aguas La Huerta', 2000, 25, 10, 24000, 1000, 5000], ['Impresos Delta', 300, 150, 90, 20000, 2000, 9000], ['Clases de guitarra', 80, 250, 50, 13000, 500, 1500]].map(([t, q, p, v, f, d, c]) => {
    const r = q * (p - v) - f, e = r + d - c, $ = x => (x < 0 ? '−' : '') + Math.abs(x).toLocaleString('es-MX').replace(/,/g, ' ');
    return { t, nota: `${$(q)} unidades a ${p} pesos, variable de ${v} y fijos de ${$(f)}, que incluyen ${$(d)} de depreciación. Por cobrar: ${$(c)}.`, e: `${$(q)} × ${p - v} − ${$(f)} = ${$(r)}. Más ${$(d)} y menos ${$(c)} = ${$(e)}.`, sol: { r: String(r), e: String(e) },
      g: [['r', 'Resultado del mes', [r, q * (p - v), r - 4000].map(x => [String(x), $(x) + ' pesos', ''])], ['e', 'Flujo de efectivo', [e, r + c + d, r - d - c - 700].map(x => [String(x), $(x) + ' pesos', ''])]],
      ver: s => { const M = Math.max(Math.abs(+s.r), Math.abs(+s.e), 1); return { html: barra('Resultado', Math.abs(+s.r), M, $(+s.r), +s.r < 0) + barra('Efectivo', Math.abs(+s.e), M, $(+s.e), +s.e < 0), filas: [['Resultado', $(+s.r), +s.r === r, 'Calcula la contribución total y resta los fijos.'], ['Efectivo', $(+s.e), +s.e === e, 'Suma la depreciación, que no se paga, y resta lo que aún no cobras.']] }; } }; }))],
  ['Flujo con errores', 'Flujo confiable', 'Encuentra seis errores en dos proyecciones.', 'Toca los datos que harían fallar el plan.', encontrar([
    { t: 'Flujo de efectivo de Disfraces Luna', bien: 'Este renglón está bien planteado.', html: ficha([['Renglón', 'Dato'], ['Ventas de octubre', '70% del año, según tres años de registros'], ['Ventas de marzo', 'a:Iguales a las de octubre'], ['Ventas a crédito', 'b:Anotadas como cobradas el mismo día'], ['Renta', 'Cada mes, el día 5'], ['Depreciación', 'c:Salida de dinero de 2 000 pesos'], ['Reserva', 'Tres meses de costos fijos']]),
      fallas: { a: { n: 'Sin estacionalidad', e: 'Los disfraces se venden sobre todo en octubre.' }, b: { n: 'Cobro adelantado', e: 'El dinero se anota cuando entra.' }, c: { n: 'No es efectivo', e: 'La depreciación no sale del banco.' } } },
    { t: 'Egresos previstos de Café Alba', bien: 'Es un egreso razonable.', html: ficha([['Concepto', 'Previsión'], ['Café y leche', 'Según las tazas esperadas'], ['Sueldo de la dueña', 'a:Cero, ella no cobra'], ['Aguinaldo', 'b:Se verá en diciembre'], ['Mantenimiento', 'Una revisión cada seis meses'], ['Comisión de la terminal', '3.5% de lo cobrado con tarjeta'], ['Impuestos', 'c:No los pusimos para que se vea mejor']]),
      fallas: { a: { n: 'Trabajo sin costo', e: 'Si hubiera que contratar a alguien, el plan fallaría.' }, b: { n: 'Pago sin apartado', e: 'Se reparte entre los doce meses.' }, c: { n: 'Impuestos omitidos', e: 'Ocultarlos infla la utilidad.' } } }])],
  ['Reto final', 'Pronóstico honesto', 'Seis preguntas del subtema.', 'Calcula y explica.', cuestionario([
    ['¿De dónde salen las unidades proyectadas?', 'De visitas, conversión y recompra', 'De un deseo', 'Del precio', 'Del logotipo', 'Cada cifra necesita un supuesto.'],
    ['Resultado de 5 000, depreciación de 2 000 y 9 000 por cobrar. ¿Flujo?', '−2 000', '16 000', '7 000', '−6 000', '5 000 + 2 000 − 9 000 = −2 000.'],
    ['El saldo más bajo del flujo indica:', 'El capital de trabajo necesario', 'La utilidad anual', 'El precio ideal', 'El impuesto', 'Es el dinero mínimo para no detenerse.'],
    ['Un negocio de temporada debe:', 'Guardar reservas en los meses altos', 'Repartir todo en octubre', 'Cerrar sus cuentas', 'Subir la renta', 'Los meses bajos llegan cada año.'],
    ['Pérdida de 8 000 en el mes 1 y ganancia de 3 000 en el mes 2. ¿Acumulado?', '−5 000', '3 000', '−11 000', '11 000', '−8 000 + 3 000 = −5 000.'],
    ['Aumentar 10% cada mes sin explicación es:', 'Un supuesto débil', 'Una ley', 'Un dato', 'Una garantía', 'Hay que decir qué causará el aumento.']])]] });
})();
