(() => {
const { decidir, actividad, clasificar, cuestionario } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'Elementos de la empresa', titulo: 'Arma la empresa',
  intro: 'Una empresa es más que un local. Reconoce sus piezas y descubre cuál detiene a tres negocios.',
  logro: 'Identificas los elementos de una empresa y el que limita su avance.',
  niveles: [
  ['Las piezas', 'Armador', 'Clasifica nueve elementos.', '¿Qué tipo de elemento es?', clasificar(['Humano|Personas', 'Material|Se puede tocar', 'Financiero|Dinero', 'Intangible|Sin forma física'], [
    ['La receta y la marca', 3, 'Tienen valor aunque no se toquen.'], ['La persona que empaca', 0, 'Aporta trabajo y conocimiento.'], ['El horno', 1, 'Es equipo.'], ['50 000 pesos para operar', 2, 'Es capital de trabajo.'], ['La reputación entre clientes', 3, 'Se construye con el tiempo.'], ['Una camioneta de reparto', 1, 'Es un bien material.'], ['El programa de inventarios', 3, 'Un programa es un intangible.'], ['Quien dirige las ventas', 0, 'Es parte del equipo.'], ['Una línea de crédito', 2, 'Es una fuente de dinero.']])],
  ['¿Qué lo frena?', 'Detector', 'Diagnostica tres negocios.', 'Encuentra el elemento limitante y la inversión útil.', decidir([
    ['Tortillería El Comal', 'Puede producir 800 kilos al día, repartir 500 y le piden 700.', [['¿Qué la limita?', [['El reparto', 'Con 500 kilos no llega a lo que piden.'], ['La producción', 'Sobra capacidad: 800 contra 700.'], ['La demanda', 'Piden más de lo que entrega.']], 0], ['¿En qué invierte?', [['Otro reparto', 'Puede entregar los 200 kilos que faltan.'], ['Otra máquina', 'Tendría más producto sin entregar.']], 0]], 'El límite es el reparto: 500 es menor que 700 y que 800.'],
    ['Taller Bravo', 'Compró un escáner de 60 000 pesos que se usa dos veces al mes.', [['¿Qué falta?', [['Otro escáner', 'Habría dos equipos sin usar.'], ['Capacitación', 'El equipo ya está y nadie sabe usarlo.']], 1], ['¿Qué lección queda?', [['No comprar tecnología nunca', 'La tecnología sirve si alguien la domina.'], ['Planear a la persona junto con el equipo', 'El recurso material necesita al humano.']], 1]], 'Un equipo sin quien lo use es dinero inmóvil.'],
    ['Diseño Lila', 'Tiene talento, computadoras y clientes. Dos personas hicieron el mismo trabajo y nadie facturó.', [['¿Qué falta?', [['Organización', 'Hay recursos sin coordinación.'], ['Dinero', 'Hay clientes que pagarían.'], ['Personal', 'Hay dos personas en una tarea.']], 0], ['¿Qué hace?', [['Asignar responsables por cliente', 'Cada tarea tiene dueño.'], ['Contratar a tres personas', 'Aumenta la confusión.']], 0]], 'La organización une a los demás elementos.']])],
  ['Reto final', 'Empresa completa', 'Seis preguntas del subtema.', 'Piensa en cómo se combinan los recursos.', cuestionario([
    ['¿Qué es una empresa?', 'Una unidad que organiza recursos para ofrecer bienes o servicios', 'Un edificio', 'Un registro fiscal', 'Un grupo de amigos', 'Lo esencial es organizar recursos con un fin.'],
    ['¿Cuál es un activo intangible?', 'Una marca', 'Una mesa', 'El efectivo', 'Un camión', 'No tiene forma física.'],
    ['Produce 100, empaca 70 y vende 90. ¿Cuánto entrega?', '70', '100', '90', '260', 'El menor de los tres manda.'],
    ['¿Dónde conviene invertir primero?', 'En el elemento limitante', 'En lo más bonito', 'En lo más caro', 'En lo que ya sobra', 'Lo demás no aumenta el resultado.'],
    ['¿Qué convierte recursos en empresa?', 'Un objetivo y una organización', 'La publicidad', 'Un logotipo', 'La renta', 'Coordinan todo lo demás.'],
    ['¿Por qué documentar procesos y marcas?', 'Porque son parte del valor de la empresa', 'Porque lo pide el cliente', 'Porque ocupa espacio', 'Porque baja el salario', 'Los intangibles también valen.']])]] });
})();
