(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. La unidad central de procesamiento', tema: 'Segmentación y paralelismo', titulo: 'Línea de ensamble',
  intro: 'Cinco estaciones, muchas instrucciones y ningún tiempo que perder. Detecta lo que frena la línea y calcula la ganancia.',
  logro: 'Calculas ciclos con segmentación y reconoces los riesgos que la frenan.',
  niveles: [
    ['Detecta el riesgo', 'Inspector de línea', 'Clasifica ocho situaciones.', '¿Qué tipo de riesgo aparece?', clasificar(['Estructural|Dos quieren el mismo circuito', 'De datos|Una espera un resultado', 'De control|Un salto cambia el camino', 'Sin riesgo|Avanzan sin problema'], [
      ['CARGA R0, [40] y después SUMA R1, R0', 1, 'La suma necesita el R0 recién cargado.'], ['SALTACERO fin y la instrucción que sigue', 2, 'No se sabe cuál buscar.'], ['Dos instrucciones usan la única memoria en el mismo ciclo', 0, 'Se resuelve con cachés separadas.'], ['SUMA R0, #1 y después SUMA R1, #2', 3, 'Usan registros distintos.'],
      ['SUMA R2, R3 y después GUARDA R2, [50]', 1, 'Se guarda un valor recién calculado.'], ['Un ciclo que regresa mil veces', 2, 'Cada vuelta incluye un salto.'], ['Dos multiplicaciones y un solo multiplicador', 0, 'Falta un circuito.'], ['CARGA R1, #5 y después CARGA R2, #6', 3, 'Son independientes.']])],
    ['Simulador de línea', 'Ingeniero de flujo', 'Ajusta tres procesadores.', 'Elige etapas y técnica. Observa los ciclos y la ganancia.', (() => {
      const caso = (t, nota, n, dep, sal, meta, sol, e) => ({ t, nota, e, sol, g: [['k', 'Etapas', [['1', 'Sin segmentar', 'Cada instrucción usa 5 ciclos'], ['5', '5 etapas', 'Segmentación clásica']]], ['x', 'Mejora', [['no', 'Ninguna', ''], ['ad', 'Adelantamiento', 'Evita esperas por datos'], ['pr', 'Predicción de saltos', 'Evita 9 de cada 10 esperas por saltos']]]], ver: ({ k, x }) => { const b = k === '1' ? 0 : (x === 'ad' ? 0 : dep * 2) + Math.round((x === 'pr' ? .1 : 1) * sal * 2), c = k === '1' ? 5 * n : 5 + n - 1 + b; return { html: barra('Ciclos', c, 5 * n, c.toLocaleString('es-MX').replace(/,/g, ' '), c > meta), filas: [['Burbujas', b], ['Aceleración', (5 * n / c).toFixed(2) + ' veces'], ['Meta: ' + meta + ' ciclos', c <= meta ? 'Cumplida' : 'Falta', c <= meta, k === '1' ? 'Sin segmentación, cada instrucción espera a la anterior.' : 'Todavía hay demasiadas burbujas. Prueba otra técnica.']] }; } });
      return simular([
        caso('100 instrucciones independientes', 'No hay dependencias ni saltos. Meta: 110 ciclos o menos.', 100, 0, 0, 110, { k: '5', x: 'no' }, 'Son 5 + 99 = 104 ciclos. Sin riesgos no hace falta nada más.'),
        caso('Cálculo con 30 dependencias', 'Treinta instrucciones esperan 2 ciclos un resultado. Meta: 110 ciclos.', 100, 30, 0, 110, { k: '5', x: 'ad' }, 'El adelantamiento entrega el dato antes de guardarlo y elimina las 60 burbujas.'),
        caso('Programa con 20 saltos', 'Cada salto cuesta 2 ciclos. Meta: 110 ciclos.', 100, 0, 20, 110, { k: '5', x: 'pr' }, 'La predicción acierta casi siempre y deja solo 4 burbujas.')]); })()],
    ['Reto final', 'Maestro de línea', 'Seis preguntas del subtema.', 'Recuerda: k + (n − 1).', cuestionario([
      ['20 instrucciones en 5 etapas ideales. ¿Cuántos ciclos?', '24', '100', '25', '20', '5 + 19 = 24.'],
      ['¿Qué mejora la segmentación?', 'La cantidad de instrucciones terminadas por segundo', 'El tiempo de cada instrucción', 'La memoria', 'La pantalla', 'Mejora la productividad, no la duración individual.'],
      ['¿Qué es una burbuja?', 'Un ciclo vacío por una espera', 'Un error de disco', 'Un tipo de registro', 'Un salto correcto', 'Se inserta cuando una instrucción no puede avanzar.'],
      ['¿Qué hace un procesador superescalar?', 'Inicia varias instrucciones por ciclo', 'Usa una pantalla mayor', 'Baja la frecuencia', 'Ejecuta una instrucción por minuto', 'Tiene varias unidades de ejecución.'],
      ['Un programa de un solo hilo corre en 32 núcleos. ¿Qué ocurre?', 'Usa uno y los demás esperan', 'Va 32 veces más rápido', 'No funciona', 'Usa los 32 a la mitad', 'Hay que dividir el trabajo en hilos.'],
      ['¿Qué aprovechaban Spectre y Meltdown?', 'Rastros de la ejecución anticipada', 'Contraseñas cortas', 'Cables sueltos', 'Pantallas rotas', 'Se publicaron en 2018.']])]] });
})();
