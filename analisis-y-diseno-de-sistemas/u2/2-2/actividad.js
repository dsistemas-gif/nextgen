(() => {
const { actividad, clasificar, cuestionario, encontrar, lineas } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Modelado de procesos', tema: 'Diagramas de casos de uso', titulo: 'Actores y casos',
  intro: 'Un actor es un papel y un caso de uso es un objetivo. Con esa regla corregirás el diagrama de un CRM.',
  logro: 'Identificas actores, casos de uso e include y extend.',
  niveles: [
    ['¿Qué es cada cosa?', 'Reparto completo', 'Clasifica diez elementos.', 'Un paso forma parte de un caso, pero no es un caso.', clasificar(['Actor|Papel externo', 'Caso de uso|Objetivo completo', 'Solo un paso|Parte de un caso'], [
      ['Encargado de marketing', 0, 'Es un papel, no una persona concreta.'], ['Enviar campaña', 1, 'Al terminar, el actor logró algo con valor.'], ['Oprimir el botón Guardar', 2, 'Nadie entra al sistema solo para eso.'], ['Servicio de correo', 0, 'Un sistema externo también es actor.'], ['Consultar resultados', 1, 'Es un objetivo de la gerencia.'],
      ['Escribir la contraseña', 2, 'Es un paso para lograr otra cosa.'], ['Cliente', 0, 'Interactúa desde fuera.'], ['Darse de baja', 1, 'Es un objetivo completo del cliente.'], ['Elegir una fecha del calendario', 2, 'Es parte de programar una campaña.'], ['Segmentar contactos', 1, 'Entrega un grupo listo para usarse.']])],
    ['Relaciones y errores', 'Diagrama en regla', 'Resuelve dos revisiones.', 'Toca las líneas incorrectas. Include siempre ocurre y extend es opcional.', encontrar([
      { t: 'CRM de un gimnasio', bien: 'Esa línea es correcta.', html: lineas(['Actor: recepcionista', 'a:Actor: Laura Méndez', 'Caso: Renovar membresía', 'Renovar membresía incluye Calcular adeudo', 'b:Caso: Base de datos de socios', 'c:Renovar membresía incluye Aplicar promoción, solo si hay una', 'Actor: sistema de pagos']),
        fallas: { a: { n: 'Es una persona', e: 'El actor es el papel. Mañana puede ser otra persona.' }, b: { n: 'No es un objetivo', e: 'La base está dentro del sistema. No es algo que un actor logre.' }, c: { n: 'Debe ser extend', e: 'Si es opcional, extiende al caso base.' } } },
      { t: 'Ficha del caso Enviar campaña', bien: 'Esa parte está bien.', html: lineas(['Actor: encargado de marketing', 'a:Condición previa: el correo ya fue enviado', 'Paso 1: elige la campaña', 'Paso 2: el sistema verifica el consentimiento', 'b:Paso 3: el sistema envía sin pedir confirmación a 5 000 personas', 'c:Flujo alternativo: ninguno, nunca falla', 'Condición final: cada envío queda registrado']),
        fallas: { a: { n: 'Es el resultado', e: 'Antes del caso debe existir una campaña con mensaje y lista.' }, b: { n: 'Falta confirmar', e: 'Un envío masivo no se puede deshacer. Muestra cuántos lo recibirán.' }, c: { n: 'Siempre hay alternativas', e: '¿Qué pasa si nadie dio su consentimiento o falla el servicio de correo?' } } }])],
    ['Reto final', 'Todos en su papel', 'Seis preguntas del subtema.', 'Piensa en el sentido de cada relación.', cuestionario([
      ['¿Hacia dónde apunta la flecha de extend?', 'Hacia el caso base', 'Hacia el caso opcional', 'Hacia el actor', 'Hacia fuera del sistema', 'El caso opcional extiende al principal.'],
      ['Realizar pedido siempre calcula el total. ¿Qué relación usas?', 'Include', 'Extend', 'Ninguna', 'Una decisión', 'Es obligatorio.'],
      ['¿Dónde se dibujan los actores?', 'Fuera del rectángulo del sistema', 'Dentro del rectángulo', 'En una tabla', 'En la base', 'El rectángulo marca el límite.'],
      ['¿Para qué sirven los flujos alternativos al probar?', 'Cada uno se convierte en una prueba', 'Para decorar', 'Para borrar casos', 'No sirven', 'Describen lo que ocurre cuando algo sale mal.'],
      ['Omar es encargado y también compra café. ¿Cuántos actores son?', 'Dos papeles: encargado y cliente', 'Uno, porque es una persona', 'Ninguno', 'Tres', 'El actor es el papel, no la persona.'],
      ['¿Qué lenguaje incluye los casos de uso?', 'UML', 'SQL', 'HTML', 'CSS', 'Es el lenguaje unificado de modelado.']])]] });
})();
