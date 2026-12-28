(() => {
const { actividad, clasificar, cuestionario, elige, capturar } = DIN;
actividad({ id: '5.4', unidad: 'Unidad V. Aplicaciones del Álgebra Lineal', tema: 'Modelos lineales', titulo: 'Pronóstico con cuidado',
  intro: 'Predecir es fácil. Saber cuándo no creerle a la predicción es lo importante.',
  logro: 'Interpretas modelos lineales y reconoces sus límites.',
  niveles: [
    ['Lee y predice', 'Pronosticador', 'Calcula siete resultados.', 'Usa el modelo de la heladería, y = 2.75x - 24, cuando se indique.', capturar([
      { t: 'Heladería: ¿cuántos litros se esperan a 32 grados?', c: [['Litros', 64]], pista: '2.75 · 32 - 24.', e: '88 - 24 = 64.' },
      { t: 'Heladería: ¿cuánto aumentan las ventas si sube 4 grados?', c: [['Litros', 11]], pista: 'La pendiente es el aumento por grado.', e: '4 · 2.75 = 11.' },
      { t: 'Heladería: a 28 grados se vendieron 51 litros. ¿Cuál es el residuo?', c: [['=', -2]], pista: 'El modelo estima 2.75 · 28 - 24 = 53.', e: '51 - 53 = -2. Se vendió menos de lo esperado.' },
      () => { const e = elige([10, 20, 30]), t = elige([100, 200]); return { t: `Residuos: suma de cuadrados ${e}. Variación total: ${t}. Calcula R^2`, c: [['R^2 =', 1 - e / t]], pista: '1 menos el cociente.', e: `1 - ${e}/${t} = ${1 - e / t}.` }; },
      { t: 'Datos (1, 4), (2, 6), (3, 11). ¿Cuál es la pendiente del ajuste?', c: [['m =', 3.5]], pista: 'Medias: 2 y 7. Suma de productos: (-1)(-3) + 0 + (1)(4) = 7.', e: '7/2 = 3.5.' },
      { t: 'Con esos datos, ¿cuál es la ordenada b?', nota: 'Media de x: 2. Media de y: 7. Pendiente: 3.5.', c: [['b =', 0]], pista: 'b = 7 - 3.5 · 2.', e: 'La recta pasa por el punto de las medias.' },
      { t: 'Casa: precio = 14x + 90y + 160, con x en m² y y recámaras. Estima 100 m² y 3 recámaras', nota: 'El resultado está en miles de pesos.', c: [['Miles', 1830]], pista: '1400 + 270 + 160.', e: 'Cerca de 1.83 millones.' }])],
    ['¿Le creo?', 'Ojo crítico', 'Juzga ocho conclusiones.', 'El modelo de la heladería se hizo con días de 20 a 36 grados.', clasificar(['Confiable', 'Extrapolación|Fuera del rango de los datos', 'Causa no demostrada|Solo cambian juntas'], [
      ['A 30 grados se venderán cerca de 58 litros', 0, 'Está dentro del rango y el ajuste es muy bueno.'], ['A 5 grados se venderán -10 litros', 1, 'El modelo no sirve lejos de sus datos.'], ['Vender helado hace subir la temperatura', 2, 'Que cambien juntas no indica qué causa qué.'], ['En 2090 la población será el triple, según diez años de datos', 1, 'Es demasiado lejos del rango.'], ['Quienes usan más paraguas tienen más choques: el paraguas causa choques', 2, 'La lluvia explica las dos cosas.'], ['A 25 grados se venderán unos 45 litros', 0, '2.75 · 25 - 24 = 44.75, dentro del rango.'], ['Con casas de 60 a 140 m², se valúa un hotel de 5000 m²', 1, 'También es otro tipo de inmueble.'], ['Las ciudades con más hospitales tienen más enfermos: los hospitales enferman', 2, 'Las ciudades más grandes tienen más de ambos.']])],
    ['Reto final', 'Analista prudente', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La pendiente de un modelo indica', 'El cambio promedio de y por unidad de x', 'El valor de y en cero', 'El error total', 'El número de datos', 'Siempre se interpreta con unidades.'],
      ['Un R^2 de 0.95 significa que', 'El modelo explica 95% de la variación', 'Acierta 95% de las veces', 'x causa y', 'Hay 95 datos', 'No demuestra causa ni garantiza predicciones.'],
      ['Los residuos forman una curva. ¿Qué haces?', 'Probar un modelo que no sea una recta', 'Nada', 'Borrar datos', 'Aumentar R^2 a mano', 'La relación no es lineal.'],
      ['Encuentras un dato muy alejado. Primero', 'Investigas de dónde salió', 'Lo borras', 'Lo duplicas', 'Cambias de tema', 'Puede ser un error o un caso valioso.'],
      ['El cuarteto de Anscombe enseña que', 'Hay que graficar los datos', 'R^2 basta', 'Los modelos no sirven', 'Los datos siempre son lineales', 'Cuatro gráficas muy distintas comparten casi los mismos números.'],
      ['Agregar una variable al modelo', 'Agrega una columna a la matriz A', 'Agrega una fila', 'Quita un dato', 'Cambia las y', 'Cada dato es una fila y cada variable, una columna.']])]] });
})();
