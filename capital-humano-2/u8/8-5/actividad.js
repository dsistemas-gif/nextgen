(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '8.5', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'Remuneración internacional', titulo: 'Sueldo en otra moneda',
  intro: 'El doble de sueldo suena increíble hasta que pagas la renta. Haz las cuentas antes de decir que sí.',
  logro: 'Identificas los componentes de un paquete internacional y lo equilibras con números.',
  niveles: [
    ['¿Qué componente es?', 'Paquete claro', 'Clasifica ocho conceptos.', '¿Para qué sirve cada pago?', clasificar(['Sueldo base', 'Ajuste por costo de vida', 'Apoyo temporal|Termina al volver', 'Protección'], [
      ['Pago según un puesto equivalente en su país', 0, 'Es la referencia del paquete.'], ['Diferencia por alimentos más caros', 1, 'Conserva el poder de compra.'], ['Renta con tope mensual', 2, 'Cubre la vivienda durante la asignación.'], ['Seguro médico internacional', 3, 'Cubre a la familia fuera de su país.'],
      ['Colegiatura de los hijos', 2, 'Apoya mientras dure la estancia.'], ['Pago adicional porque el transporte cuesta más', 1, 'Compensa precios.'], ['Asesoría para no pagar dos veces impuestos', 3, 'Evita un perjuicio fiscal.'], ['Boletos anuales para ver a la familia', 2, 'Mantienen el vínculo.']])],
    ['Tres paquetes', 'Balance global', 'Elige el paquete correcto.', 'Ajuste = gasto en su país × diferencia de costo. Prima = 10% del sueldo.', (() => {
      const m = x => x.toLocaleString('es-MX').replace(/,/g, ' ');
      const caso = (t, nota, S, G, d, V, ops, e) => { const a = G * d, tot = S + a + V + S * .1; return { t, nota: `${nota} Sueldo: ${m(S)}. Gasto para vivir en México: ${m(G)}. El destino cuesta ${d * 100}% más. Apoyo de vivienda: ${m(V)}.`, e, sol: { a: String(a), t: String(tot) }, g: [['a', 'Ajuste por costo de vida', ops[0].map(x => [String(x), m(x) + ' pesos', ''])], ['t', 'Total mensual', ops[1].map(x => [String(x), m(x) + ' pesos', ''])]],
        ver: s => ({ html: [['Sueldo', S], ['Ajuste', a], ['Vivienda', V], ['Prima', S * .1]].map(([n, v]) => barra(n, v, S, m(v))).join(''), filas: [['Tu ajuste', m(+s.a), +s.a === a, 'Aplica el porcentaje al gasto y no al sueldo completo.'], ['Tu total', m(+s.t), +s.t === tot, 'Suma sueldo, ajuste, vivienda y prima.']] }) }; };
      return simular([
        caso('Clara', 'Va dos años con un contrato mexicano.', 40000, 24000, .5, 15000, [[20000, 12000, 36000], [71000, 67000, 80000]], '40 000 + 12 000 + 15 000 + 4 000 = 71 000 pesos.'),
        caso('Iván', 'Va seis meses a instalar un sistema.', 30000, 20000, .25, 10000, [[5000, 7500, 25000], [45000, 50500, 48000]], '30 000 + 5 000 + 10 000 + 3 000 = 48 000 pesos.'),
        caso('Sofía', 'Dirigirá una oficina por tres años.', 60000, 30000, .4, 20000, [[24000, 42000, 12000], [92000, 98000, 110000]], '60 000 + 12 000 + 20 000 + 6 000 = 98 000 pesos.')]);
    })()],
    ['Reto final', 'Cuentas sin frontera', 'Cinco preguntas del subtema.', 'Compara poder de compra.', cuestionario([
      ['¿Qué busca la hoja de balance?', 'Conservar el poder de compra', 'Pagar lo mínimo', 'Duplicar el sueldo', 'Evitar contratos', 'Agrega apoyos al sueldo de origen.'],
      ['Contratas a alguien que ya vive en el otro país. ¿Qué enfoque es más simple?', 'Tarifa local', 'Hoja de balance', 'Prima de movilidad', 'Viaje anual', 'Recibe lo mismo que otros del lugar.'],
      ['¿Qué pasa con los apoyos al regresar?', 'Terminan', 'Se duplican', 'Se vuelven sueldo', 'Los paga la familia', 'Se avisa desde el principio.'],
      ['Gasta 24 000 y el destino cuesta 50% más. ¿Cuánto gastará?', '36 000', '24 050', '12 000', '48 000', '24 000 × 1.5.'],
      ['¿Qué suele olvidarse al comparar ofertas?', 'Impuestos, seguro médico y renta', 'El nombre del puesto', 'El saludo', 'El color de la oficina', 'Un sueldo mayor puede rendir menos.']])]] });
})();
