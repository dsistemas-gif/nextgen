(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
const T12 = [['s', 'Aleatorio simple', 'Sorteo de una lista'], ['k', 'Sistemático', 'Uno de cada k'], ['e', 'Estratificado', 'Algunos de cada grupo'], ['c', 'Por conglomerados', 'Todos de algunos grupos']];
const plan = (t, nota, tipo, ok, n, sol, tam, e, malo) => ({ t, nota, g: [['m', 'Tipo de muestreo', T12], ['n', n, tam]], ver: s => ({ filas: [['Tipo elegido', T12.find(x => x[0] === s.m)[1], s.m === tipo, malo], [n, tam.find(x => x[0] === s.n)[1], s.n === ok, 'Revisa la división.']] }), sol: { m: tipo, n: ok }, e });
actividad({ id: '1.2', unidad: 'Unidad I. Distribuciones fundamentales para el muestreo', tema: 'Muestreo y tipos de muestreo', titulo: 'Elige a tu muestra',
  intro: 'Una muestra pequeña y bien elegida vale más que una enorme y sesgada.',
  logro: 'Eliges el muestreo adecuado y reconoces el sesgo.',
  niveles: [
    ['Tres planes', 'Planeación', 'Arma el plan de tres estudios.', 'Elige el tipo de muestreo y el número correcto.', simular([
      plan('Una tienda recibe 2 400 facturas al mes, en orden. Se revisarán 80 a intervalos iguales', 'Las facturas llegan en fila.', 'k', '30', 'Una de cada', 0, [['20', '20'], ['30', '30'], ['80', '80']], 'k = 2 400/80 = 30. Se sortea el inicio entre 1 y 30.', 'Si se toman a intervalos iguales, no es ese tipo.'),
      plan('Una empresa tiene 700 empleados de planta y 300 de oficina, con sueldos muy distintos. Muestra de 50', 'Los dos grupos deben estar representados.', 'e', '35', 'Empleados de planta en la muestra', 0, [['25', '25'], ['35', '35'], ['45', '45']], '50 · 700/1 000 = 35 de planta y 15 de oficina.', 'Hay dos grupos muy distintos y ambos deben aparecer.'),
      plan('Una cadena tiene 60 tiendas parecidas en todo el país. Se visitarán pocas ciudades y se encuestará a los 20 empleados de cada tienda elegida. Muestra de 120', 'Viajar es caro.', 'c', '6', 'Tiendas que se sortean', 0, [['3', '3'], ['6', '6'], ['12', '12']], '120/20 = 6 tiendas completas.', 'Se estudian grupos completos para no viajar tanto.')])],
    ['Caza sesgos', 'Detector', 'Clasifica diez formas de elegir.', '¿La muestra permite inferir o está sesgada?', clasificar(['Permite inferir|Usa el azar', 'Sesgada o por comodidad|Favorece a unos'], [
      ['Encuesta en internet que contesta quien quiere', 1, 'Participan los más interesados.'], ['Sorteo de 100 matrículas de toda la escuela', 0, 'Todas tienen la misma probabilidad.'], ['Preguntar por el transporte público en un estacionamiento', 1, 'Ahí están quienes usan automóvil.'], ['Sortear 5 grupos y encuestar a todos sus alumnos', 0, 'Es un muestreo por conglomerados.'], ['Revisar solo las piezas de arriba de la caja', 1, 'Las de abajo pueden estar golpeadas.'],
      ['Tomar 10 botellas al azar de cada máquina', 0, 'Es un muestreo estratificado.'], ['Llamar a casas solo a las 11 de la mañana', 1, 'Deja fuera a quienes trabajan a esa hora.'], ['Inicio sorteado y después una pieza de cada 25', 0, 'Es sistemático, si no hay ciclos de 25.'], ['Entrevistar a tus contactos', 1, 'Se parecen a ti.'], ['Medir la satisfacción solo con clientes que regresaron', 1, 'Los inconformes ya no están.']])],
    ['Reto final', 'Muestra confiable', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué distingue al muestreo probabilístico?', 'Cada elemento tiene una probabilidad conocida de ser elegido', 'La muestra es grande', 'Se hace en computadora', 'Todos contestan', 'Eso permite medir el error.'],
      ['En el estratificado se toman', 'Algunos elementos de todos los grupos', 'Todos los elementos de algunos grupos', 'Los primeros de la lista', 'Solo voluntarios', 'Cada estrato queda representado.'],
      ['N = 600 y n = 40. ¿Cuánto vale k?', '15', '24', '40', '560', '600/40 = 15.'],
      ['Si la muestra está sesgada, tomar más datos', 'No corrige el sesgo', 'Lo elimina', 'Lo reduce a la mitad', 'Lo vuelve azar', 'Solo repite el mismo defecto.'],
      ['El marco muestral es', 'La lista de donde se elige', 'El margen de error', 'La muestra final', 'El cuestionario', 'Si está incompleto, también hay sesgo.'],
      ['El sistemático falla cuando', 'El proceso tiene un ciclo igual a k', 'Hay muchos datos', 'Se sortea el inicio', 'k es un número entero', 'Siempre se revisaría lo mismo.']])]] });
})();
