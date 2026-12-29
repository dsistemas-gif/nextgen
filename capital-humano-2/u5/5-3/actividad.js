(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.3', unidad: 'Unidad V. Remuneración', tema: 'Remuneración no financiera', titulo: 'El valor de lo que no es sueldo',
  intro: 'Dos ofertas con el mismo sueldo pueden valer muy distinto. Aprende a ver lo que no aparece en el recibo.',
  logro: 'Reconoces beneficios y armas paquetes según lo que cada persona necesita.',
  niveles: [
    ['¿Qué tipo es?', 'Paquete completo', 'Clasifica nueve beneficios.', 'Distingue lo obligatorio, lo adicional y lo que da el propio trabajo.', clasificar(['Obligatorio|Lo ordena la ley', 'Adicional|La empresa lo ofrece', 'No financiero|Satisfacción y entorno'], [
      ['Seguro social', 0, 'Todo empleado debe estar inscrito.'], ['Vales de despensa', 1, 'Tienen valor económico.'], ['Autonomía para organizar el día', 2, 'Hace más satisfactorio el trabajo.'], ['Vacaciones', 0, 'Hay un mínimo legal.'], ['Seguro de gastos médicos mayores', 1, 'Va más allá de la ley.'],
      ['Reconocimiento sincero', 2, 'No cuesta dinero y se valora.'], ['Aportación al INFONAVIT', 0, 'Es obligatoria.'], ['Beca para estudiar', 1, 'Es un beneficio adicional.'], ['Buen trato del jefe', 2, 'Es parte del entorno.']])],
    ['Arma tres paquetes', 'A cada quien lo suyo', 'Elige beneficios con 3 000 pesos por persona.', 'Puedes elegir varios. Cubre las dos necesidades sin pasarte.', (() => {
      const B = { g: ['Apoyo de guardería', 1800], c: ['Curso y certificación', 1500], m: ['Seguro médico', 1600], h: ['Horario flexible', 0], v: ['Vales de gasolina', 1200], t: ['Trabajo en casa con internet', 500] };
      const caso = (t, nota, need, e) => ({ t, nota, e, sol: { b: need }, g: [['b', 'Beneficios', Object.entries(B).map(([k, [n, c]]) => [k, n, c ? c.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos' : 'Sin costo directo']), true]],
        ver: s => { const c = s.b.reduce((a, k) => a + B[k][1], 0), si = need.filter(k => s.b.includes(k)).length; return { html: barra('Presupuesto usado', c, 3000, c.toLocaleString('es-MX').replace(/,/g, ' '), c > 3000), filas: [['Costo', c.toLocaleString('es-MX').replace(/,/g, ' '), c <= 3000, 'Rebasa los 3 000 pesos.'], ['Necesidades cubiertas', `${si} de 2`, si === 2, 'Vuelve a leer lo que pide la persona.']] }; } });
      return simular([
        caso('Andrés tiene un bebé', 'No encuentra quien lo cuide y entra a la hora en que abre la guardería.', ['g', 'h'], 'La guardería y el horario flexible resuelven el problema de cada mañana.'),
        caso('Julia acaba de egresar', 'Quiere especializarse y pierde tres horas diarias en transporte.', ['c', 't'], 'Aprender y evitar traslados vale para ella más que unos vales.'),
        caso('Don Ernesto tiene 58 años', 'Le preocupa un gasto médico grande y necesita salir temprano a sus terapias.', ['m', 'h'], 'Un seguro y un horario flexible le dan tranquilidad.')]);
    })()],
    ['Reto final', 'Remuneración total', 'Cinco preguntas del subtema.', 'Suma antes de contestar.', cuestionario([
      ['Sueldo anual 240 000, aguinaldo 20 000, prima 2 000, vales 18 000 y curso 10 000. ¿Total?', '290 000', '240 000', '260 000', '300 000', 'La diferencia es de 50 000.'],
      ['¿Qué es un plan flexible?', 'Cada persona elige dentro de un presupuesto', 'El sueldo cambia cada día', 'No hay reglas', 'Solo es para jefes', 'Las necesidades son distintas.'],
      ['¿Qué es la remuneración indirecta?', 'Prestaciones y beneficios', 'Comisiones', 'Sueldo base', 'Multas', 'Tiene valor, aunque no llegue como sueldo.'],
      ['¿Para qué sirve el estado de remuneración total?', 'Para mostrar el valor completo del paquete', 'Para cobrar impuestos', 'Para despedir', 'Para fijar precios', 'Lo que no se ve, no se valora.'],
      ['¿Un buen ambiente sustituye un sueldo injusto?', 'No, lo complementa', 'Sí, siempre', 'Sí, en empresas nuevas', 'Solo en verano', 'Primero se paga con justicia.']])]] });
})();
