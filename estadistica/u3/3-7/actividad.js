(() => {
const { actividad, clasificar, cuestionario, simular, seguido, capturar } = DIN;
const TIPO = [['i', 'Independientes', 'Dos grupos distintos'], ['p', 'Pareadas', 'Mismos casos dos veces']];
const duelo = (t, nota, tipo, dat, tv, cr, ops, ok, e, malo) => ({ t, nota, g: [['m', 'Tipo de muestras', TIPO], ['d', '¿Qué eliges?', ops]], ver: s => ({ filas: [['Muestras', nom2(TIPO, s.m), s.m === tipo, 'Pregúntate si cada dato de un grupo tiene su pareja en el otro.'], ...dat.map(x => [...x, true]), ['t calculada', String(tv), true], ['Valor crítico', '± ' + cr, true], ['Elección', nom2(ops, s.d), s.d === ok, malo]] }), sol: { m: tipo, d: ok }, e });
const nom2 = (l, k) => l.find(x => x[0] === k)[1];
actividad({ id: '3.7', unidad: 'Unidad III. Pruebas de hipótesis', tema: 'Prueba de hipótesis para la diferencia de medias', titulo: 'Duelo de promedios',
  intro: 'Dos promedios casi nunca son iguales. La pregunta es si la diferencia importa.',
  logro: 'Distingues muestras independientes de pareadas y comparas dos medias.',
  niveles: [
    ['¿Con pareja o sin pareja?', 'Buen emparejador', 'Clasifica diez estudios.', 'En las pareadas, cada dato tiene un compañero natural.', clasificar(['Independientes', 'Pareadas'], [
      ['Peso de 20 personas antes y después de una dieta', 1, 'Son las mismas personas.'], ['Ventas de 12 tiendas del norte y 12 del sur', 0, 'Son tiendas distintas.'], ['Tiempo de 8 empleados antes y después de un curso', 1, 'Cada empleado se compara consigo mismo.'], ['Calificaciones del grupo A y del grupo B', 0, 'Los alumnos son distintos.'], ['Desgaste de dos llantas puestas en el mismo auto', 1, 'Cada auto forma una pareja.'],
      ['Duración de focos de dos marcas', 0, 'No hay relación entre un foco y otro.'], ['Precio de 15 productos en dos supermercados', 1, 'Cada producto se compara en los dos lugares.'], ['Salarios de 30 hombres y 30 mujeres elegidos al azar', 0, 'Son personas sin relación.'], ['Vista del ojo izquierdo y del derecho de 25 pacientes', 1, 'Los dos ojos son de la misma persona.'], ['Usuarios que vieron la página A y otros que vieron la B', 0, 'Cada usuario vio solo una.']])],
    ['Calcula la diferencia', 'Diferencia medida', 'Resuelve seis ejercicios.', 'En las pareadas se trabaja con las diferencias.', capturar([
      { t: 'Diferencias: 1, 3, 5. Calcula el promedio y la desviación', c: [['d̄ =', 3], ['s_d =', 2]], pista: 'Los cuadrados de las desviaciones suman 8. Divide entre 2 y saca raíz.', e: '√(8/2) = 2.' },
      { t: 'd̄ = 4, s_d = 6, n = 9. Calcula t y los grados de libertad', c: [['t =', 2], ['Grados', 8]], pista: 'El error estándar es 6/3 = 2.', e: '4/2 = 2.' },
      { t: 'n_1 = 10 y n_2 = 14, independientes con varianzas iguales. Grados de libertad', c: [['Grados', 22]], pista: 'n_1 + n_2 - 2.', e: '24 - 2 = 22.' },
      { t: 's_1^2 = 10, s_2^2 = 20 y n_1 = n_2 = 11. Calcula la varianza combinada', c: [['s_p^2 =', 15]], pista: 'Con tamaños iguales es el promedio de las dos.', e: '(10 · 10 + 10 · 20)/20 = 15.' },
      { t: 's_p = 6 y n_1 = n_2 = 8. Calcula el error estándar', c: [['Error', 3]], pista: '6 · √(1/8 + 1/8) = 6 · √0.25.', e: '6(0.5) = 3.' },
      { t: 'x̄_1 = 71, x̄_2 = 62 y error estándar de 3. Calcula t', c: [['t =', 3]], pista: '(71 - 62)/3.', e: 'Con 14 grados de libertad el crítico es 2.145: se rechaza H_0.' }])],
    ['Tres comparaciones', 'Árbitro de datos', 'Elige la mejor opción en tres casos y responde seis preguntas.', 'Decide primero el tipo de muestras.', seguido(simular([
      duelo('Dos acomodos de mostrador, cada uno en 12 días distintos', 'α = 0.05, dos colas. Se prefiere vender más.', 'i', [['Promedio A', '82'], ['Promedio B', '76']], 2.25, 2.074, [['a', 'Acomodo A', ''], ['b', 'Acomodo B', ''], ['n', 'Sin evidencia', '']], 'a', '2.25 pasa de 2.074 y A tiene el promedio mayor.', 'La t pasa del valor crítico. Mira qué promedio es mayor.'),
      duelo('Diez choferes prueban dos rutas, una cada semana', 'α = 0.05, dos colas. Se prefiere tardar menos.', 'p', [['Ruta 1 menos ruta 2', '5 minutos en promedio']], 3.1, 2.262, [['a', 'Ruta 1', ''], ['b', 'Ruta 2', ''], ['n', 'Sin evidencia', '']], 'b', 'La ruta 1 tarda 5 minutos más, así que conviene la 2.', 'La diferencia es significativa. Cuidado: aquí un tiempo mayor es peor.'),
      duelo('Dos marcas de tóner, 9 cartuchos de cada una. La más barata es B', 'α = 0.05, dos colas. Se prefiere que rinda más.', 'i', [['Promedio A', '2 450 hojas'], ['Promedio B', '2 390 hojas']], .9, 2.12, [['a', 'A, porque rinde más', ''], ['b', 'B, porque no hay evidencia de diferencia y cuesta menos', '']], 'b', 'La diferencia de 60 hojas cabe en el azar. Decide el precio.', 'La t no llega al valor crítico. La diferencia puede ser azar.')]), cuestionario([
      ['Una prueba pareada es una prueba de', 'Una sola media, la de las diferencias', 'Dos varianzas', 'Dos proporciones', 'Cuatro medias', 'Cada pareja se convierte en un número.'],
      ['¿Qué ventaja tiene parear?', 'Quita la variación entre personas', 'Usa más personas', 'Evita calcular', 'Garantiza rechazar', 'Cada quien se compara consigo mismo.'],
      ['Con 12 parejas, los grados de libertad son', '11', '12', '22', '24', 'Es el número de parejas menos 1.'],
      ['Si las varianzas son muy distintas se usa', 'El método de Welch', 'La prueba pareada', 'La binomial', 'Nada', 'No supone varianzas iguales.'],
      ['Los clientes con tarjeta gastan más. Eso prueba que', 'Hay una asociación, no una causa', 'La tarjeta hace gastar', 'Todos gastan igual', 'La tarjeta es cara', 'Tal vez ya gastaban más desde antes.'],
      ['Para poder hablar de causa conviene', 'Asignar los grupos al azar', 'Tomar voluntarios', 'Usar α = 0.5', 'Quitar datos', 'El azar reparte las demás diferencias.']]))]] });
})();
