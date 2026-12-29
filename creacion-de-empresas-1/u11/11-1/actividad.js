(() => {
const { negocio, actividad, clasificar, cuestionario } = DIN;
actividad({ id: '11.1', unidad: 'Unidad XI. Simulador empresarial', tema: 'Uso de herramientas para la simulación empresarial', titulo: 'Mi primer simulador',
  intro: 'Los pilotos entrenan en un simulador. Tú también. Dirige Nopalia durante cuatro meses sin arriesgar un peso.',
  logro: 'Pruebas decisiones en un modelo y distingues entradas, reglas y resultados.',
  niveles: [
  ['Cuatro meses al mando', 'Primer vuelo', 'Decide precio, producción y publicidad durante cuatro rondas.', 'Lee la noticia: indica si los clientes se fijan mucho en el precio. Todas las combinaciones tienen efecto.', negocio({ precios: [40, 45, 52], prods: [1600, 2200, 2600], pubs: [[0, 1, 'Sin publicidad extra'], [3000, 1.12, 'Degustaciones'], [8000, 1.25, 'Campaña completa']], cprod: 21, cventa: 4, fijos: 35000, caja: 40000, rondas: [
    { n: 'marzo', noticia: 'Un mes normal. Si subes el precio pierdes clientes y si lo bajas ganas algunos.', base: 2250, e: 2.6 }, { n: 'abril', noticia: 'Un reportaje habla de tus tostadas. La gente las busca por su origen y casi no compara precios.', base: 2400, e: 1 }, { n: 'mayo', noticia: 'Otra marca lanza un descuento. Los clientes comparan cada peso.', base: 1750, e: 4 }, { n: 'junio', noticia: 'Varias empresas piden botanas para sus juntas. Les importa la calidad y la demanda crece.', base: 2950, e: 1.6 }] })],
  ['Las tres partes', 'Modelo entendido', 'Clasifica diez elementos del simulador.', '¿Lo decides o supones, conecta datos o lo observas?', clasificar(['Entrada|Decides o supones', 'Regla|Fórmula que conecta', 'Resultado|Lo que observas'], [
    ['Precio de 45 pesos', 0, 'Lo decides.'], ['Utilidad del mes', 2, 'Aparece al final.'], ['Ingresos = precio × unidades', 1, 'Conecta dos datos.'], ['Bolsas que hornearás', 0, 'Es una decisión.'], ['Bolsas que sobraron', 2, 'Se observa después de vender.'], ['Si sube el precio, baja la demanda', 1, 'Es una relación entre variables.'], ['Costo por bolsa supuesto en 21 pesos', 0, 'Es un dato de entrada.'], ['Dinero en caja al cierre', 2, 'Es consecuencia de tus decisiones.'], ['=(B1-B2)*B3-B4', 1, 'Es la fórmula del ejemplo del libro.'], ['Gasto en publicidad', 0, 'Lo eliges en cada ronda.']])],
  ['Reto final', 'Piloto certificado', 'Seis preguntas del subtema.', 'Piensa como quien construye el modelo.', cuestionario([
    ['¿Qué es un modelo?', 'Una versión simplificada de la realidad', 'Una copia exacta', 'Una garantía', 'Una ley', 'Ayuda a decidir sin contener todo.'],
    ['Precio 50, variable 30, 800 unidades y fijos de 10 000. ¿Resultado?', '6 000', '16 000', '30 000', '−4 000', '20 × 800 − 10 000 = 6 000.'],
    ['El modelo dice que duplicarás ventas y creces 15%. ¿Qué hiciste mal?', 'No validar la regla de demanda', 'Usar fórmulas', 'Usar colores', 'Guardar el archivo', 'Una prueba pequeña la habría corregido.'],
    ['Producir más de lo que se vende provoca:', 'Dinero perdido en producto sobrante', 'Más clientes', 'Menos costos', 'Precio más alto', 'En este juego lo que sobra se pierde.'],
    ['Para estudiar filas y tiempos se usa:', 'Un simulador de procesos', 'Un logotipo', 'Un estado financiero', 'Un acta', 'Representa pasos y capacidades.'],
    ['¿Qué herramienta basta para empezar?', 'Una hoja de cálculo', 'Una supercomputadora', 'Un notario', 'Una cámara', 'Enseña a pensar en entradas y reglas.']])]] });
})();
