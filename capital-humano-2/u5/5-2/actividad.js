(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '5.2', unidad: 'Unidad V. Remuneración', tema: 'Remuneración directa', titulo: 'Recibo de nómina',
  intro: 'Muchas personas firman su recibo sin entenderlo. Tú vas a comprobarlo renglón por renglón.',
  logro: 'Clasificas percepciones y calculas tiempo extra, aguinaldo y prima vacacional.',
  niveles: [
    ['Lee el recibo', 'Recibo claro', 'Clasifica nueve conceptos.', '¿Es fijo, depende de un resultado, lo ordena la ley o se descuenta?', clasificar(['Salario fijo', 'Variable|Depende de resultados', 'Prestación de ley', 'Deducción|Se resta'], [
      ['Sueldo base quincenal', 0, 'No cambia con los resultados.'], ['Comisión de 3% por venta', 1, 'Depende de lo vendido.'], ['Aguinaldo', 2, 'Son al menos 15 días.'], ['Impuesto sobre la renta', 3, 'Lo retiene la empresa.'], ['Prima vacacional', 2, 'Es al menos 25%.'],
      ['Bono por meta trimestral', 1, 'Se paga si se cumple.'], ['Cuota del IMSS del trabajador', 3, 'Se descuenta del salario.'], ['Prima dominical', 2, 'Es 25% por trabajar en domingo.'], ['Bono por proyecto aprobado', 1, 'Depende de un resultado.']])],
    ['Tres recibos', 'Cálculo exacto', 'Calcula con los mínimos de la ley.', 'Salario diario = mensual ÷ 30. Las primeras 9 horas extra se pagan dobles y el excedente, triple.', (() => {
      const m = x => x.toLocaleString('es-MX', { maximumFractionDigits: 2 }).replace(/,/g, ' ');
      const caso = (t, nota, pasos, bien, ops, e) => ({ t, nota, e, sol: { r: String(bien) }, g: [['r', 'Importe bruto', ops.map(([v]) => [String(v), m(v) + ' pesos', ''])]], ver: s => ({ filas: [...pasos, ['Tu respuesta', m(+s.r), +s.r === bien, ops.find(o => String(o[0]) === s.r)[1]]] }) });
      return simular([
        caso('Seis horas extra de Hugo', 'Gana 15 000 pesos al mes y su jornada es de 8 horas.', [['Salario diario', '15 000 ÷ 30 = 500'], ['Por hora', '500 ÷ 8 = 62.50']], 750, [[375, 'Pagaste las horas sencillas.'], [750, ''], [1125, 'El triple solo aplica después de 9 horas.']], '6 × 62.50 × 2 = 750. Está dentro de las 9 horas.'),
        caso('Aguinaldo de Paola', 'Gana 12 000 pesos al mes. Trabajó solo medio año y recibe el mínimo de ley.', [['Salario diario', '12 000 ÷ 30 = 400'], ['Año completo', '400 × 15 = 6 000']], 3000, [[6000, 'Ese es el importe del año completo.'], [3000, ''], [12000, 'El mínimo es de 15 días y no de un mes.']], 'Se paga la parte proporcional: 6 000 ÷ 2 = 3 000.'),
        caso('Once horas extra de Tere', 'Gana 18 000 pesos al mes, con jornada de 8 horas. En una semana trabajó 11 horas extra.', [['Por hora', '18 000 ÷ 30 ÷ 8 = 75'], ['Primeras 9 horas', '9 × 75 × 2 = 1 350']], 1800, [[1650, 'Pagaste dobles las once horas.'], [2475, 'Pagaste triples las once horas.'], [1800, '']], '1 350 + 2 × 75 × 3 = 1 800. Pagar el triple no hace recomendable una jornada excesiva.')]);
    })()],
    ['Reto final', 'Nadie te engaña', 'Cinco preguntas del subtema.', 'Usa los mínimos de la ley.', cuestionario([
      ['Salario diario 400 y primer año. ¿Prima vacacional mínima?', '1 200', '4 800', '400', '1 500', '400 × 12 × 0.25 = 1 200.'],
      ['¿Qué incluye el salario diario integrado?', 'Diario más parte de aguinaldo y otras prestaciones', 'Solo el diario', 'Las deducciones', 'El sueldo del jefe', 'Se usa para cuotas e indemnizaciones.'],
      ['El contrato ofrece 30 días de aguinaldo. ¿Cuántos se usan?', '30', '15', '12', '45', 'Lo pactado supera al mínimo.'],
      ['¿Puede un menor de 18 años trabajar tiempo extra?', 'No', 'Sí, al doble', 'Sí, al triple', 'Solo en domingo', 'La ley lo prohíbe.'],
      ['¿Cuál es el salario mínimo general diario de 2027?', '348.12 pesos', '200.00 pesos', '462.91 pesos', '500.00 pesos', '462.91 corresponde a la Zona Libre de la Frontera Norte.']])]] });
})();
