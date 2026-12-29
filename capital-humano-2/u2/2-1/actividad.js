(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Consideraciones éticas, sociales y legales', tema: 'Ética y RSC', titulo: 'La pirámide de la empresa',
  intro: 'Hoy eres directora. Ubica cada acción en la pirámide y decide cuando nadie está mirando.',
  logro: 'Distingues lo legal de lo ético y reconoces el lavado de imagen.',
  niveles: [
    ['Cuatro pisos', 'Pirámide firme', 'Ubica nueve acciones.', '¿A qué responsabilidad corresponde?', clasificar(['Económica|Ser rentable', 'Legal|Obedecer la ley', 'Ética|Hacer lo correcto', 'Filantrópica|Aportar a la comunidad'], [
      ['Vender a un precio que cubra los costos', 0, 'Sin ganancias la empresa desaparece.'], ['Inscribir al personal en el IMSS', 1, 'Es obligatorio.'], ['Avisar de un cobro indebido que nadie notó', 2, 'Es honesto aunque nadie lo exija todavía.'], ['Donar computadoras a una primaria', 3, 'Es una aportación voluntaria.'], ['Pagar las horas extra', 1, 'Lo ordena la ley.'],
      ['Dar becas a jóvenes de la colonia', 3, 'Beneficia a la comunidad.'], ['No vender un producto que confunde al cliente', 2, 'Evita aprovecharse de alguien.'], ['Reducir desperdicios para gastar menos', 0, 'Mejora la rentabilidad.'], ['Entregar el recibo de nómina', 1, 'Es una obligación.']])],
    ['La silla de la directora', 'Decisión íntegra', 'Decide en tres casos.', 'Elige qué hacer y cómo comunicarlo.', decidir([
      ['Cobraste de más a 200 clientes', 'Nadie se ha quejado.', [['Decisión', [['Devolver el dinero', '', 'Se corrige el daño', 1], ['Esperar a que reclamen', '', 'El daño continúa', 0]]], ['Comunicación', [['Avisar a los 200 y explicar el error', '', 'Se conserva la confianza', 1], ['Avisar solo a quien pregunte', '', 'Los demás se enterarán', 0]]]], 'Si no podrías explicarlo en público, probablemente no es correcto.'],
      ['Premio ecológico con deudas internas', 'Se debe tiempo extra a 30 costureras.', [['¿Qué va primero?', [['Pagar lo que se debe', '', 'Se cubre el nivel legal', 1], ['Recoger el premio', '', 'Parece lavado de imagen', 0]]], ['¿Y la reforestación?', [['Continuar cuando la nómina esté al día', '', 'Se sostienen los dos compromisos', 1], ['Usarla como respuesta a la protesta', '', 'Aumenta el enojo', 0]]]], 'La filantropía no compensa una falta legal.'],
      ['Un proveedor muy barato', 'Su precio es 40% menor y no explica cómo lo logra.', [['Acción', [['Pedir evidencia y visitar la planta', '', 'Se conocen las condiciones', 1], ['Firmar de inmediato', '', 'Se asume el riesgo', 0]]], ['Si emplea a niños', [['Terminar la relación y dar aviso', '', 'No se participa en el abuso', 1], ['Pedir más descuento', '', 'La empresa se vuelve cómplice', 0]]]], 'La responsabilidad alcanza a los proveedores.']])],
    ['Reto final', 'Brújula ética', 'Cinco preguntas del subtema.', 'Piensa en todos los afectados.', cuestionario([
      ['¿Cuál es la base de la pirámide de Carroll?', 'La responsabilidad económica', 'La filantrópica', 'La ética', 'La legal', 'Una empresa que quiebra no puede cumplir lo demás.'],
      ['¿Qué es lavado de imagen?', 'Presumir una causa para ocultar faltas', 'Limpiar la oficina', 'Cambiar el logotipo', 'Pagar impuestos', 'La acción buena tapa a la mala.'],
      ['¿Todo lo legal es ético?', 'No necesariamente', 'Siempre', 'Solo en México', 'Solo en empresas grandes', 'La ley fija un mínimo.'],
      ['¿Quién es un grupo de interés?', 'Cualquiera afectado por la empresa', 'Solo los dueños', 'Solo los clientes', 'Solo el gobierno', 'Incluye empleados, vecinos y proveedores.'],
      ['¿Dónde empieza la responsabilidad social?', 'Con los propios empleados', 'En la televisión', 'Con un premio', 'En otro país', 'Trato digno, pago puntual y seguridad.']])]] });
})();
