(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Desarrollo de recursos humanos', tema: 'Capacitación y desarrollo', titulo: 'Hoy o mañana',
  intro: 'El mismo curso puede servir para el puesto de hoy o para el de mañana. Descubre qué necesita cada persona.',
  logro: 'Distingues capacitación de desarrollo por su propósito y no por el tema.',
  niveles: [
    ['¿Para cuándo?', 'Buen reloj', 'Clasifica ocho acciones.', 'Fíjate en el propósito.', clasificar(['Capacitación|Para el puesto actual', 'Desarrollo|Para una responsabilidad futura', 'Ninguna|El problema es otro'], [
      ['Enseñar el nuevo sistema a quien factura hoy', 0, 'Lo usará de inmediato.'], ['Programa de liderazgo para una analista', 1, 'La prepara para dirigir.'], ['Cambiar una computadora que falla', 2, 'Falta una herramienta.'], ['Inglés para quien atenderá clientes el próximo año', 1, 'Lo usará después.'],
      ['Inglés para quien ya atiende a clientes extranjeros', 0, 'Es el mismo curso con otro propósito.'], ['Práctica de evacuación', 0, 'Es una capacidad necesaria hoy.'], ['Rotar por tres áreas para ser gerente', 1, 'Amplía la visión.'], ['Pagar un bono atrasado', 2, 'Falta cumplir un acuerdo.']])],
    ['Tres personas', 'Traje a la medida', 'Elige la acción correcta.', 'Lee la situación, decide el tipo y la acción.', decidir([
      ['Luis se equivoca al facturar', 'El sistema cambió hace dos semanas.', [['Necesita', [['Capacitación', '', 'Resuelve su trabajo actual', 1], ['Desarrollo', '', 'Prepara para otro puesto', 0]]], ['Acción', [['Práctica guiada con facturas reales', '', 'Aprende lo que usará mañana', 1], ['Diplomado de alta dirección', '', 'No corrige los errores', 0]]]], 'El cambio de sistema creó una necesidad inmediata.'],
      ['Clara quiere dirigir', 'Domina su puesto y nunca ha tenido gente a cargo.', [['Necesita', [['Desarrollo', '', 'Construye una capacidad futura', 1], ['Capacitación en su puesto', '', 'Ya lo domina', 0]]], ['Acción', [['Coordinar un proyecto pequeño con mentoría', '', 'Practica con apoyo', 1], ['Ascenderla mañana sin apoyo', '', 'Aprende a costa del equipo', 0]]]], 'El desarrollo combina retos reales y acompañamiento.'],
      ['Marta no registra ventas', 'Conoce el sistema, pero su equipo se apaga cada hora.', [['Necesita', [['Equipo que funcione', '', 'Elimina la causa', 1], ['Curso de ventas', '', 'La computadora seguirá apagándose', 0]]], ['Acción', [['Reparar o cambiar la computadora', '', 'Vuelve a registrar', 1], ['Repetir el curso del sistema', '', 'Pierde otro día', 0]]]], 'No todo problema se arregla con un curso.']])],
    ['Reto final', 'Aprendizaje útil', 'Cinco preguntas del subtema.', 'Recuerda la ley y cómo aprenden los adultos.', cuestionario([
      ['¿Quién debe capacitar según la LFT?', 'El patrón', 'El sindicato', 'El cliente', 'La universidad', 'Lo establece el artículo 153-A.'],
      ['¿Qué empresas integran la comisión mixta de capacitación?', 'Las de más de 50 trabajadores', 'Todas las de 5', 'Solo las públicas', 'Las de más de 1 000', 'Lo indica el artículo 153-E.'],
      ['¿Cómo aprende mejor un adulto?', 'Con problemas reales y utilidad clara', 'Memorizando sin contexto', 'Con castigos', 'Sin practicar', 'También aprovecha su experiencia.'],
      ['¿Qué decide si un curso es capacitación o desarrollo?', 'El uso que se le dará', 'El precio', 'La duración', 'El tema', 'El mismo tema puede ser cualquiera de los dos.'],
      ['¿Cuál es de largo plazo?', 'El desarrollo', 'La capacitación', 'La nómina', 'El aviso', 'La capacitación atiende el corto plazo.']])]] });
})();
