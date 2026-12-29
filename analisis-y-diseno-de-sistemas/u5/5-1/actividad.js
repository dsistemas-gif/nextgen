(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Desarrollo e implementación', tema: 'Selección de tecnologías', titulo: 'Matriz de decisión',
  intro: 'La mejor tecnología depende de lo que más importa. Reparte los pesos y mira cómo cambia la ganadora.',
  logro: 'Decides con criterios y pesos, y sabes explicar por qué.',
  niveles: [
    ['Cada cosa en su capa', 'Vista por capas', 'Clasifica diez tareas.', '¿Quién debe hacer cada tarea: la pantalla, el servidor o la base?', clasificar(['Presentación|Lo que se ve', 'Lógica|Reglas en el servidor', 'Datos|Lo que se conserva'], [
      ['Mostrar el menú en el teléfono', 0, 'Ocurre en el dispositivo.'], ['Decidir si el cupón sigue vigente', 1, 'Es una regla y no debe quedar en manos del navegador.'], ['Impedir dos contactos con el mismo correo', 2, 'La restricción UNIQUE lo garantiza.'], ['Animar un botón', 0, 'Es apariencia.'], ['Calcular el total que se cobrará', 1, 'Si lo calcula el navegador, alguien puede alterarlo.'],
      ['Guardar el historial de pedidos', 2, 'Debe conservarse aunque el servidor reinicie.'], ['Avisar que falta el arroba mientras escribes', 0, 'Ayuda rápido, aunque el servidor vuelve a revisar.'], ['Enviar la orden al proveedor de pagos', 1, 'Usa claves que no deben llegar al navegador.'], ['Recuperar la información de un respaldo', 2, 'Es tarea del gestor.'], ['Elegir quién puede ver un informe', 1, 'El permiso se comprueba en el servidor.']])],
    ['Mueve los pesos', 'Decisión razonada', 'Resuelve tres proyectos.', 'Elige qué perfil de pesos corresponde al proyecto y qué opción recomiendas. Las calificaciones van de 1 a 5.', (() => {
      const K = ['Cubre', 'Costo', 'Mantener', 'Rapidez'], O = { c: ['Contratar', [3, 3, 5, 5]], a: ['Adaptar', [4, 4, 3, 4]], d: ['Desarrollar', [5, 2, 2, 2]] };
      const W = { r: ['Urge empezar', [15, 20, 25, 40]], u: ['Función única', [70, 10, 10, 10]], b: ['Presupuesto corto', [25, 50, 10, 15]] }, tot = (o, w) => O[o][1].reduce((a, v, i) => a + v * W[w][1][i] / 100, 0);
      const caso = (t, nota, w, por, e) => { const best = Object.keys(O).sort((x, y) => tot(y, w) - tot(x, w))[0]; return { t, nota, e, sol: { w, o: best }, g: [['w', 'Perfil de pesos', Object.entries(W).map(([k, v]) => [k, v[0], K.map((n, i) => n + ' ' + v[1][i] + '%').join(', ')])], ['o', 'Recomiendas', Object.entries(O).map(([k, v]) => [k, v[0], K.map((n, i) => n + ' ' + v[1][i]).join(', ')])]], ver: s => {
        const g = Object.keys(O).sort((x, y) => tot(y, s.w) - tot(x, s.w))[0];
        return { html: Object.keys(O).map(k => barra(O[k][0], tot(k, s.w), 5, tot(k, s.w).toFixed(2))).join(''), filas: [['Los pesos reflejan el proyecto', s.w === w ? 'Sí' : 'No', s.w === w, por], ['Tu recomendación gana', s.o === g ? 'Sí' : 'No', s.o === g, 'Con esos pesos, otra opción tiene un total mayor.']] }; } }; };
      return simular([
        caso('Envío de correos para diciembre', 'Faltan tres semanas y nadie podrá dedicarse a mantenerlo.', 'r', 'La fecha manda en este proyecto.', 'Contratar gana cuando importan la rapidez y el mantenimiento.'),
        caso('Mezclador de cafés en línea', 'Es lo que distingue a Café Lumbre: nadie más lo ofrece y no hay prisa.', 'u', 'Lo que importa es que haga exactamente algo que no existe.', 'Desarrollar se justifica en lo que te hace diferente.'),
        caso('CRM de una asociación civil', 'Reciben donativos, tienen dos voluntarios que saben programar y seis meses.', 'b', 'El dinero es la limitación principal.', 'Adaptar un sistema abierto equilibra costo y control.')]); })()],
    ['Reto final', 'Elección defendida', 'Seis preguntas del subtema.', 'Desconfía de las modas.', cuestionario([
      ['¿Cuándo se elige la tecnología?', 'Después de entender el problema', 'Antes de hablar con el cliente', 'El primer día', 'Al final de las pruebas', 'Primero qué, luego con qué.'],
      ['Los totales son 3.80 y 3.70. ¿Qué concluyes?', 'Están casi empatadas y conviene probarlas', 'Gana la primera sin duda', 'La matriz está mal', 'Hay que desarrollar', 'Una décima no decide sola.'],
      ['¿Qué preguntas antes de contratar un SaaS?', 'Si puedo exportar mis datos', 'El color del logotipo', 'Cuántos empleados tiene', 'Si es famoso', 'Reduce la dependencia del proveedor.'],
      ['¿Qué es la deuda técnica?', 'El costo futuro de una solución rápida', 'Un préstamo', 'La factura del servidor', 'Un impuesto', 'Tarde o temprano hay que corregirla.'],
      ['Con pesos de 35, 30, 20 y 15 y calificaciones de 4, 4, 3 y 4, ¿cuál es el total?', '3.80', '15', '3.75', '4.00', '1.40 + 1.20 + 0.60 + 0.60.'],
      ['¿Qué riesgo tiene una tecnología que solo conoce una persona?', 'Nadie podrá mantenerla si se va', 'Ninguno', 'Será más lenta', 'Costará menos', 'El sistema debe sobrevivir a su autor.']])]] });
})();
