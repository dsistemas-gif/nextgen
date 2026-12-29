(() => {
const { actividad, clasificar, cuestionario, ordenar, azar, elige, seguido, capturar } = DIN;
actividad({ id: '1.4', unidad: 'Unidad I. Introducción a las Ecuaciones Diferenciales', tema: 'Modelado', titulo: 'De la frase a la ecuación',
  intro: 'Entra menos sale. Con esa idea puedes traducir casi cualquier historia.',
  logro: 'Traduces situaciones a ecuaciones y calculas sus equilibrios.',
  niveles: [
    ['Traductor', 'Políglota', 'Une ocho frases con su ecuación.', 'P es la cantidad que cambia. Busca de qué depende la velocidad.', clasificar(['P′ = kP|Proporcional a lo que hay', 'P′ = a - bP|Entrada fija y salida proporcional', 'P′ = k(M - P)|Proporcional a lo que falta', 'P′ = kP(M - P)|Por contacto'], [
      ['Una cuenta crece 3% cada día', 0, 'La velocidad es 0.03P.'], ['Llegan 200 usuarios al día y se va el 5%', 1, 'P′ = 200 - 0.05P.'], ['Un rumor pasa de quien lo sabe a quien no lo sabe', 3, 'Depende del encuentro entre los dos grupos.'], ['Un anuncio alcanza cada día al 10% de quienes no lo han visto', 2, 'Depende de lo que falta, M - P.'],
      ['El interés por una noticia cae 20% por hora', 0, 'P′ = -0.2P, con k negativa.'], ['Una bodega recibe 40 cajas diarias y envía el 8% de lo que tiene', 1, 'P′ = 40 - 0.08P.'], ['Un café se enfría según la diferencia con la temperatura del cuarto', 2, 'M es la temperatura del cuarto.'], ['Una moda se extiende por imitación en una escuela de 900 personas', 3, 'P′ = kP(900 - P).']])],
    ['Construye y calcula', 'Modelador', 'Ordena el ciclo y calcula cinco resultados.', 'Primero el orden del trabajo. Después, los números.', seguido(ordenar([['Modela una situación nueva', 'Tienes una historia', 'Listo para decidir', 'Sin variables definidas no puedes escribir términos.', [['Definir la variable, su unidad y el tiempo', 'Por ejemplo, usuarios y días.'], ['Hacer la lista de entradas, salidas y supuestos', 'Cada una será un término.'], ['Escribir la ecuación y la condición inicial', 'Entradas menos salidas.'], ['Comprobar que las unidades coincidan', 'Todos los términos llevan la misma.'], ['Resolver y analizar el equilibrio', 'Ahora sí, matemáticas.'], ['Comparar con datos y corregir', 'El modelo se ajusta a la realidad.']]]]), capturar([
      { t: 'Llegan 2000 usuarios al día y se va el 8%. ¿Cuál es el equilibrio?', c: [['Usuarios', 25000]], pista: '2000 = 0.08U.', e: '2000/0.08 = 25 000.' },
      { t: 'Con la misma pérdida de 8%, ¿cuántas llegadas diarias sostienen 40 000 usuarios?', c: [['Llegadas', 3200]], pista: 'Multiplica 0.08 por 40 000.', e: 'Entradas y salidas deben ser iguales.' },
      () => { const a = azar(2, 9) * 50, b = elige([2, 4, 5, 10]); return { t: `S′ = ${a} - ${b / 100}S. ¿Dónde se estabiliza?`, c: [['S =', a * 100 / b]], pista: 'Iguala a cero y despeja S.', e: `${a}/${b / 100} = ${a * 100 / b}.` }; },
      { t: 'U′ = 300 - 0.02U y hoy U = 5000. ¿A qué velocidad crece hoy?', c: [['U′ =', 200]], pista: 'Sustituye U = 5000.', e: '300 - 100 = 200 usuarios por día.' },
      { t: 'La distancia al equilibrio se reduce como e^{-0.02t}. ¿En cuántos días queda a la mitad? Redondea a dos decimales', c: [['Días', 34.66]], pista: 'ln 2 = 0.6931. Divide entre 0.02.', e: '0.6931/0.02 = 34.66.' }]))],
    ['Reto final', 'Arquitecto de modelos', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La idea central de un modelo de balance es', 'Entradas menos salidas', 'Entradas por salidas', 'Total entre tiempo', 'Máximo menos mínimo', 'La velocidad de cambio es esa diferencia.'],
      ['Si S está arriba de su equilibrio en S′ = 500 - 0.04S, entonces', 'S disminuye', 'S aumenta', 'S no cambia', 'S se vuelve cero', 'La salida supera a la entrada.'],
      ['En P′ = kP con t en horas, k se mide en', '1/hora', 'Horas', 'Personas', 'Personas por hora', 'Así kP queda en personas por hora.'],
      ['El término P(M - P) representa', 'Encuentros entre dos grupos', 'Pérdidas constantes', 'El equilibrio', 'La publicidad pagada', 'Es grande cuando los dos grupos lo son.'],
      ['Un supuesto es', 'Una condición que se acepta para simplificar', 'Un dato medido', 'Un error', 'El resultado final', 'Debe escribirse para poder discutirlo.'],
      ['Si un modelo no coincide con los datos, conviene', 'Revisar supuestos y corregirlo', 'Cambiar los datos', 'Ocultar la diferencia', 'Abandonar las matemáticas', 'El modelado es un ciclo.']])]] });
})();
