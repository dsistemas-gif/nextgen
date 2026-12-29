(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '6.2', unidad: 'Unidad VI. Seguridad y salud', tema: 'Salud ocupacional', titulo: 'Cuidar antes de curar',
  intro: 'Rehabilitar una espalda cuesta mucho más que comprar un carrito. Elige en qué momento actuar.',
  logro: 'Diferencias los niveles de prevención y diseñas programas según la exposición.',
  niveles: [
    ['Tres momentos', 'Prevención', 'Clasifica nueve acciones.', '¿Evita, detecta pronto o rehabilita?', clasificar(['Primaria|Evita el daño', 'Secundaria|Lo detecta pronto', 'Terciaria|Reduce consecuencias'], [
      ['Encerrar una máquina ruidosa', 0, 'Actúa en el origen.'], ['Audiometría anual', 1, 'Descubre la pérdida a tiempo.'], ['Terapia después de una lesión', 2, 'Ayuda a recuperarse.'], ['Vacunación', 0, 'Evita la enfermedad.'], ['Revisión de la espalda a cargadores', 1, 'Encuentra señales tempranas.'],
      ['Tareas adaptadas al regresar', 2, 'Facilita la reincorporación.'], ['Comprar un carro hidráulico', 0, 'Quita la carga.'], ['Examen de la vista a quien usa pantalla', 1, 'Detecta el cansancio visual.'], ['Prótesis y cambio de puesto', 2, 'Reduce el efecto del daño.']])],
    ['Programa a la medida', 'Buen programa', 'Diseña para tres empresas.', 'Elige la acción que reduce la exposición y el examen que corresponde.', decidir([
      ['Carpintería', 'Trabajan entre polvo de madera y sierras muy ruidosas.', [['Prevención primaria', [['Extracción de polvo y sierras silenciosas', '', 'Baja la exposición de todos', 1], ['Cartel de cuidado', '', 'El polvo sigue en el aire', 0]]], ['Vigilancia', [['Audiometría y prueba de función pulmonar', '', 'Vigila lo que está expuesto', 1], ['Prueba de embarazo', '', 'Está prohibida y no se relaciona', 0]]]], 'El examen debe corresponder al riesgo del puesto.'],
      ['Call center', 'Pasan ocho horas sentados y con diadema.', [['Prevención primaria', [['Pausas, sillas ajustables y límite de volumen', '', 'Reduce la fatiga', 1], ['Solo fruta los lunes', '', 'Es agradable, pero no atiende la causa', 0]]], ['Vigilancia', [['Oído, voz y molestias musculares', '', 'Detecta a tiempo', 1], ['Ninguna', '', 'El daño aparecerá tarde', 0]]]], 'También hay riesgos en una oficina.'],
      ['Bodega con 7.5% de ausentismo', 'La mitad de las ausencias es por espalda.', [['Prevención primaria', [['Carro hidráulico y cajas más ligeras', '', 'Baja la carga', 1], ['Bono por no faltar', '', 'Trabajarán lesionados', 0]]], ['Seguimiento', [['Medir el ausentismo a los tres meses', '', 'Se sabe si funcionó', 1], ['No medir', '', 'No habrá evidencia', 0]]]], 'Primero se quita la causa y después se comprueba el efecto.']])],
    ['Reto final', 'Salud primero', 'Cinco preguntas del subtema.', 'Calcula el ausentismo.', cuestionario([
      ['36 días perdidos de 480. ¿Ausentismo?', '7.5%', '36%', '13.3%', '4.8%', '36 ÷ 480 × 100.'],
      ['¿Cómo aparece una enfermedad de trabajo?', 'Por una causa que actúa de forma continua', 'De repente', 'Solo en hospitales', 'Por edad', 'El accidente es repentino.'],
      ['¿Qué diferencia a la política del programa?', 'El programa tiene actividades, fechas y responsables', 'Son iguales', 'La política tiene presupuesto', 'El programa es secreto', 'La política declara el compromiso.'],
      ['¿Por dónde empieza el programa?', 'Por el diagnóstico', 'Por la fiesta', 'Por los mismos exámenes para todos', 'Por la sanción', 'Se necesita saber quién está expuesto a qué.'],
      ['¿Quién puede conocer un diagnóstico médico?', 'Solo quien lo necesita, con confidencialidad', 'Todo el equipo', 'Los clientes', 'Cualquier jefe', 'Es un dato personal sensible.']])]] });
})();
