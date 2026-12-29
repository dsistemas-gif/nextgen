(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '7.1', unidad: 'Unidad VII. Relaciones laborales y relaciones con los empleados', tema: 'Sindicatos y negociación', titulo: 'Mesa de negociación',
  intro: 'Siéntate entre el sindicato y la empresa. Encuentra un acuerdo que ambos puedan firmar y pagar.',
  logro: 'Reconoces las figuras colectivas y negocias dentro de una zona de acuerdo.',
  niveles: [
    ['¿Quién es quién?', 'Voz colectiva', 'Distingue ocho descripciones.', 'Relaciona cada una con su figura.', clasificar(['Sindicato', 'Contrato colectivo', 'Reglamento interior', 'Huelga'], [
      ['Se forma con al menos 20 trabajadores', 0, 'Es el mínimo de ley.'], ['Fija condiciones para todos los cubiertos', 1, 'Se negocia entre sindicato y patrón.'], ['Establece horarios, permisos y disciplina', 2, 'Lo elabora una comisión de trabajadores y patrón.'], ['Suspensión temporal y legal del trabajo por una coalición', 3, 'Es un derecho con requisitos.'],
      ['Su autoridad máxima es la asamblea', 0, 'Ahí se elige a la directiva.'], ['La mayoría debe aprobarlo con su voto', 1, 'Lo exige la reforma laboral.'], ['Revisa los salarios cada año', 1, 'El contrato completo se revisa cada dos.'], ['Indica las sanciones posibles', 2, 'Una sanción debe estar escrita ahí.']])],
    ['Tres contratos', 'Trato cerrado', 'Negocia tres acuerdos.', 'El aumento debe caer entre el mínimo del sindicato y el máximo de la empresa. Elige además una prestación.', (() => {
      const caso = (t, min, max, nom, ops, sol, P, ps, e) => ({ t, nota: `El sindicato acepta desde ${min}%. La empresa puede llegar a ${max}%. Nómina mensual: ${nom.toLocaleString('es-MX').replace(/,/g, ' ')} pesos.`, e, sol: { a: String(sol), p: ps }, g: [['a', 'Aumento', ops.map(o => [String(o), o + '%', ''])], ['p', 'Además', Object.entries(P).map(([k, [n]]) => [k, n, ''])]],
        ver: s => ({ html: barra('Aumento', +s.a, 12, s.a + '%', +s.a < min || +s.a > max), filas: [['Costo mensual', (nom * s.a / 100).toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos'], ['Aumento', +s.a < min ? 'El sindicato no firma' : +s.a > max ? 'La empresa no puede pagarlo' : 'Ambos aceptan', +s.a >= min && +s.a <= max, 'Busca un valor dentro de la zona de acuerdo.'], ['Prestación', P[s.p][1], s.p === ps, P[s.p][1]]] }) });
      return simular([
        caso('Hotel Costa', 6, 7, 3000000, [4, 6.5, 10], 6.5, { d: ['Dos días de permiso familiar', 'Vale mucho y cuesta poco'], v: ['Quitar vacaciones', 'Viola un mínimo legal'] }, 'd', 'Un 6.5% cuesta 195 000 pesos al mes y el permiso ayudó a cerrar.'),
        caso('Fábrica de muebles', 5, 8, 2000000, [3, 6, 9], 6, { s: ['Pagar solo a los dirigentes', 'Rompe la confianza y la ley'], c: ['Capacitación pagada', 'Beneficia a las dos partes'] }, 'c', 'La capacitación mejora la producción y el ingreso futuro.'),
        caso('Transportes', 4, 5, 5000000, [4.5, 7, 2], 4.5, { r: ['Calendario de rutas con descansos', 'Reduce el cansancio y los accidentes'], h: ['Horas extra sin pago', 'Es ilegal'] }, 'r', 'Con poco margen en el sueldo se puede negociar el tiempo.')]);
    })()],
    ['Reto final', 'Representación', 'Cinco preguntas del subtema.', 'Recuerda la reforma laboral.', cuestionario([
      ['El sindicato acepta desde 6% y la empresa llega a 7%. ¿Zona de acuerdo?', 'De 6% a 7%', 'De 0% a 6%', 'De 7% a 10%', 'No existe', 'Es donde coinciden ambos límites.'],
      ['¿Qué respaldo se necesita para iniciar la negociación de un contrato colectivo?', '30% de los trabajadores', '5%', '100%', 'Ninguno', 'Después la mayoría vota el contrato.'],
      ['¿Pueden obligarte a afiliarte?', 'No', 'Sí, siempre', 'Sí, el primer año', 'Solo el patrón', 'La afiliación es libre.'],
      ['¿Dónde se registra el contrato colectivo?', 'En el Centro Federal de Conciliación y Registro Laboral', 'En el SAT', 'En el INE', 'En la escuela', 'El registro viene después del voto.'],
      ['Suma 1% de una nómina de 3 000 000. ¿Costo mensual?', '30 000 pesos', '3 000 pesos', '300 000 pesos', '13 000 pesos', '3 000 000 × 0.01.']])]] });
})();
