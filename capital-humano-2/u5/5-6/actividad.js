(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.6', unidad: 'Unidad V. Remuneración', tema: 'Remuneración ejecutiva', titulo: 'El sueldo de la directora',
  intro: 'El consejo te pide revisar tres paquetes. Una mala combinación puede hundir a la empresa dentro de dos años.',
  logro: 'Equilibras el pago fijo, el bono anual y los incentivos a largo plazo.',
  niveles: [
    ['Las piezas del paquete', 'Paquete en orden', 'Ubica ocho componentes.', '¿Qué horizonte tiene cada pago?', clasificar(['Fijo|Cada mes', 'Corto plazo|Un año', 'Largo plazo|Tres años o más', 'Prestación superior'], [
      ['Sueldo base', 0, 'Da estabilidad.'], ['Bono por utilidades del año', 1, 'Mira la meta inmediata.'], ['Acciones que se entregan en tres años', 2, 'Une su futuro con el de la empresa.'], ['Automóvil de la empresa', 3, 'Es un beneficio del cargo.'],
      ['Bono anual por retener al personal', 1, 'También se mide en un año.'], ['Bono a tres años si permanecen los clientes', 2, 'Fomenta el crecimiento sostenido.'], ['Seguro médico amplio', 3, 'Supera lo que marca la ley.'], ['Pago quincenal garantizado', 0, 'No depende de resultados.']])],
    ['Tres paquetes', 'Consejo prudente', 'Equilibra el pago de tres personas.', 'La mezcla depende de cuánto influye la persona en los resultados.', (() => {
      const Z = { a: ['Fijo 85%, anual 15%, largo plazo 0%', [85, 15, 0]], b: ['Fijo 60%, anual 20%, largo plazo 20%', [60, 20, 20]], c: ['Fijo 20%, anual 80%, largo plazo 0%', [20, 80, 0]] };
      const I = { u: ['Solo utilidades del año', 'Recortará mantenimiento y gente'], m: ['Utilidades, personas y seguridad', 'Cuida el hoy y el mañana'], p: ['Calidad y proyectos propios', 'Mide lo que controla'] };
      const caso = (t, nota, z, i, mz, e) => ({ t, nota, e, sol: { z, i }, g: [['z', 'Mezcla', Object.entries(Z).map(([k, [n]]) => [k, n, ''])], ['i', 'Indicadores', Object.entries(I).map(([k, [n]]) => [k, n, ''])]],
        ver: s => ({ html: ['Fijo', 'Anual', 'Largo plazo'].map((n, j) => barra(n, Z[s.z][1][j], 100, Z[s.z][1][j] + '%')).join(''), filas: [['Mezcla', s.z === z ? 'Adecuada' : 'Desequilibrada', s.z === z, mz], ['Efecto', I[s.i][1], s.i === i, 'Los indicadores deben corresponder a lo que la persona controla.']] }) });
      return simular([
        caso('Directora general', 'Decide inversiones que tardan años en dar resultados.', 'b', 'm', 'Necesita una parte importante ligada al largo plazo.', 'Quien decide el futuro debe ganar también cuando ese futuro llega.'),
        caso('Analista de datos', 'Prepara informes y no decide precios ni inversiones.', 'a', 'p', 'Controla poco del resultado global. Su pago debe ser casi todo estable.', 'Poner en riesgo un sueldo por algo que no controla es injusto.'),
        caso('Director de planta', 'Con un bono de 80% por utilidades dejó de dar mantenimiento.', 'b', 'm', 'El bono anual tan alto premia sacrificar el futuro.', 'Equilibrar plazos e incluir seguridad evita ahorros peligrosos.')]);
    })()],
    ['Reto final', 'Buen gobierno', 'Cinco preguntas del subtema.', 'Lee los porcentajes con cuidado.', cuestionario([
      ['Base de 1 200 000 y bono máximo de 30%. ¿Cuánto es el bono?', '360 000', '36 000', '1 560 000', '400 000', '1 200 000 × 0.30.'],
      ['Solo cumple la mitad que depende de utilidades. ¿Cuánto recibe de un bono de 360 000?', '180 000', '360 000', '0', '90 000', 'La otra mitad dependía de personas y seguridad.'],
      ['¿Qué es el problema de agencia?', 'Directivos con intereses distintos a los de los dueños', 'Una mudanza', 'Falta de clientes', 'Un error de nómina', 'El pago intenta alinear los intereses.'],
      ['¿Quién debe aprobar el sueldo de la directora?', 'Un consejo o comité independiente', 'Ella misma', 'Su asistente', 'Un cliente', 'Evita un conflicto de interés.'],
      ['¿Qué valora mucho el personal profesional además del sueldo?', 'Autonomía, proyectos y ruta técnica', 'Checar tarjeta', 'Juntas largas', 'Uniforme', 'Permite crecer sin tener que dirigir.']])]] });
})();
