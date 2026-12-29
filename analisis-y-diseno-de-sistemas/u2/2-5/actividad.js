(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Modelado de procesos', tema: 'Herramientas de modelado', titulo: 'La herramienta correcta',
  intro: 'Tres equipos te piden consejo. Escucha qué necesitan antes de recomendar tu herramienta favorita.',
  logro: 'Eliges una herramienta con criterios y no por costumbre.',
  niveles: [
    ['¿Dibujar o modelar?', 'Buen criterio', 'Clasifica nueve necesidades.', 'Dibujar explica una idea. Modelar respeta una notación. El texto se guarda con el código.', clasificar(['Papel o dibujo|Rápido y libre', 'Herramienta de modelado|Conoce las reglas', 'Diagrama como texto|Vive con el código'], [
      ['Explicar una idea en una reunión de diez minutos', 0, 'La rapidez importa más que la forma.'], ['Avisar si una tarea quedó suelta', 1, 'Conoce la notación y la revisa.'], ['Comparar qué cambió entre dos versiones, línea por línea', 2, 'El texto se compara con facilidad.'], ['Simular cuánto tarda un proceso BPMN', 1, 'Necesita entender el modelo.'], ['Que cinco personas acomoden notas en una pared', 0, 'Es un trabajo de exploración.'],
      ['Que el diagrama se revise junto con cada cambio del programa', 2, 'Está en el mismo repositorio.'], ['Documentar un proceso que se va a automatizar', 1, 'Debe ser preciso y completo.'], ['Generar la imagen a partir de unas líneas escritas', 2, 'Así funcionan Mermaid y PlantUML.'], ['Esbozar tres opciones y tirar dos', 0, 'No conviene invertir tiempo en trazos perfectos.']])],
    ['Consultoría', 'Recomendación útil', 'Atiende a tres equipos.', 'Elige herramienta y forma de guardar.', (() => {
      const H = { biz: ['Bizagi Modeler', 'BPMN y simulación'], dio: ['draw.io', 'Gratuita, archivos propios'], luc: ['Lucidchart', 'Edición en equipo'], mer: ['Mermaid', 'Diagrama como texto'] };
      const g = [['h', 'Herramienta', Object.entries(H).map(([k, v]) => [k, ...v])], ['f', 'Qué se conserva', [['img', 'Solo la imagen'], ['edi', 'El archivo editable y un PDF'], ['cta', 'Nada: queda en la cuenta de un empleado']]]];
      const caso = (t, nota, malas, bien, e) => ({ t, nota, e, g, sol: { h: bien, f: 'edi' }, ver: s => ({ filas: [['Cubre la necesidad', malas[s.h] ? 'No' : 'Sí', !malas[s.h], malas[s.h]], ['Se podrá cambiar dentro de un año', s.f === 'edi' ? 'Sí' : 'No', s.f === 'edi', s.f === 'img' ? 'Una imagen no se edita: habría que dibujar de nuevo.' : 'Si esa persona se va, el diseño se va con ella.']] }) });
      return simular([
        caso('Oficina de procesos', 'Documenta 40 procesos en BPMN y quiere simular tiempos.', { dio: 'Dibuja BPMN, pero no simula.', luc: 'Su fuerte es la edición en equipo, no la simulación.', mer: 'No está pensada para simular procesos.' }, 'biz', 'La notación y la simulación deciden.'),
        caso('Equipo de programación', 'Quiere que el diagrama cambie en la misma revisión que el código y ver cada diferencia.', { biz: 'Sus archivos no se comparan línea por línea.', dio: 'Se puede guardar con el código, pero comparar sus cambios es difícil.', luc: 'Vive fuera del repositorio.' }, 'mer', 'Un texto se revisa igual que el código.'),
        caso('Itzel, sin presupuesto', 'Necesita DFD y casos de uso con acomodo libre, sin pagar y con archivos propios.', { biz: 'Está pensada para BPMN, no para DFD ni casos de uso.', luc: 'El plan gratuito tiene límites y los archivos quedan en el servicio.', mer: 'Ofrece poco control del acomodo.' }, 'dio', 'Es gratuita y guarda el archivo donde tú elijas.')]); })()],
    ['Reto final', 'Caja de herramientas', 'Seis preguntas del subtema.', 'Piensa en la vida del diagrama.', cuestionario([
      ['¿Qué es peor que no tener diagrama?', 'Tener uno desactualizado en el que se confía', 'Tener dos copias', 'Tenerlo en papel', 'Tenerlo en grises', 'Lleva a decisiones equivocadas.'],
      ['¿Qué pruebas antes de adoptar una herramienta?', 'Exportar un archivo editable', 'Cambiar el fondo', 'Imprimir el logotipo', 'Contar los íconos', 'Así sabrás si puedes llevarte tu trabajo.'],
      ['Un diagrama responde tres preguntas distintas. ¿Qué haces?', 'Lo divido', 'Reduzco la letra', 'Uso más colores', 'Lo dejo así', 'Un diagrama, una pregunta.'],
      ['¿Qué datos debe llevar siempre?', 'Título, autor, fecha y versión', 'Precio y color', 'Solo el título', 'La marca de la herramienta', 'Permiten saber si está vigente.'],
      ['En un diagrama dice Cliente y en otro Comprador, y son lo mismo. ¿Qué corriges?', 'Uso un solo nombre', 'Nada', 'Agrego un tercero', 'Borro ambos', 'La misma cosa lleva el mismo nombre.'],
      ['¿Qué pasa si se cancela un servicio y solo hay imágenes?', 'Cambiar un paso exige dibujar de nuevo', 'Nada', 'Se actualizan solas', 'Se vuelven editables', 'Conserva siempre el archivo editable.']])]] });
})();
