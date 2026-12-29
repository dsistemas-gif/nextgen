(() => {
const { decidir, actividad, clasificar, cuestionario } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Ideas de negocio', tema: 'Visión e identificación de una oportunidad de negocio', titulo: 'Idea u oportunidad',
  intro: 'Muchas ideas suenan bien. Pocas son oportunidades. Usa cuatro criterios para separarlas.',
  logro: 'Evalúas oportunidades con datos y no con elogios.',
  niveles: [
  ['Señales fuertes y débiles', 'Oído fino', 'Clasifica ocho señales.', '¿Esta señal es fuerte o débil?', clasificar(['Señal fuerte|Muestra conducta', 'Señal débil|Solo es opinión'], [
    ['Suena interesante', 1, 'Decirlo no cuesta nada.'], ['Ya pagan 300 pesos al mes por algo parecido', 0, 'Gastan dinero en resolverlo.'], ['Mi mamá dice que es buenísima', 1, 'Es una opinión con cariño.'], ['Doce personas dejaron anticipo', 0, 'Se comprometieron con dinero.'], ['Tuvo mil me gusta', 1, 'Un clic no es una compra.'], ['Hay lista de espera con el competidor', 0, 'La demanda supera a la oferta.'], ['Seguro lo compraría', 1, 'Es una intención.'], ['Volvieron a comprar en dos semanas', 0, 'La recompra confirma el valor.']])],
  ['Cuatro criterios', 'Evaluador', 'Evalúa tres casos.', 'Decide qué criterio falla y qué conviene hacer.', decidir([
    ['Cubrebocas de diseño en 2023', 'Vendía 900 por semana en 2020. Ahora vende 40.', [['¿Qué falla?', [['El momento', 'La ventana se está cerrando.'], ['El margen', 'Cada pieza todavía deja ganancia.']], 0], ['¿Qué conviene?', [['Comprar más máquinas', 'Aumenta la capacidad para un mercado que baja.'], ['Usar el taller para otra prenda', 'Aprovecha lo que tiene en un mercado vigente.']], 1]], 'La ventana de tiempo también cuenta.'],
    ['Mermelada artesanal', 'La gente la compra y repite. Precio 60, costo variable 58.', [['¿Qué falla?', [['La necesidad', 'Las personas repiten la compra.'], ['El margen', 'Quedan 2 pesos por frasco para todo lo demás.']], 1], ['¿Qué conviene?', [['Vender más frascos igual', 'Con 2 pesos harían falta miles para pagar la renta.'], ['Rediseñar costo, tamaño o precio', 'Ataca el problema.']], 1]], 'Demanda sin margen no es oportunidad.'],
    ['Museo privado de timbres postales', 'A tres coleccionistas del pueblo les encanta.', [['¿Qué falla?', [['El mercado', 'Tres personas no sostienen un museo.'], ['El momento', 'El interés no depende de la fecha.']], 0], ['¿Qué conviene?', [['Abrirlo y esperar', 'La renta llega cada mes.'], ['Buscar coleccionistas en línea antes de invertir', 'Comprueba si el mercado es mayor.']], 1]], 'Un mercado se debe poder contar y alcanzar.']])],
  ['Reto final', 'Ventana abierta', 'Seis preguntas del subtema.', 'Aplica los cuatro criterios.', cuestionario([
    ['¿Cuáles son las cuatro condiciones?', 'Necesidad, mercado, margen y momento', 'Precio, plaza, producto y promoción', 'Fe, dinero, local y socios', 'Misión, visión, metas y valores', 'Si falta una, hay trabajo por hacer.'],
    ['Precio 45 y costo variable 25. ¿Cuánto queda por pieza?', '20 pesos', '70 pesos', '25 pesos', '1.8 pesos', '45 − 25 = 20.'],
    ['¿Qué responde la pregunta ¿por qué ahora?', 'La ventana de oportunidad', 'El costo fijo', 'La marca', 'El régimen fiscal', 'Explica el momento.'],
    ['Llegar demasiado pronto obliga a:', 'Educar al cliente', 'Bajar impuestos', 'Contratar menos', 'Vender más caro', 'El mercado aún no reconoce la necesidad.'],
    ['¿Qué describe la visión?', 'A dónde quiere llegar la empresa', 'Lo que vende hoy', 'El precio', 'El organigrama', 'Orienta decisiones a varios años.'],
    ['Entre 100 ideas, ¿cuántas suelen llegar al mercado?', 'Muy pocas', 'Todas', 'La mitad', '99', 'Los filtros descartan la mayoría.']])]] });
})();
