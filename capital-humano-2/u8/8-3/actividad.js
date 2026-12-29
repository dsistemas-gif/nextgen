(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '8.3', unidad: 'Unidad VIII. La operación en un ambiente global', tema: 'Legislaciones y culturas', titulo: 'Pasaporte legal',
  intro: 'Copiar el contrato de México en otro país puede salir muy caro. Decide qué viaja igual y qué se adapta.',
  logro: 'Separas principios globales de reglas locales y verificas antes de contratar.',
  niveles: [
    ['¿Igual o adaptado?', 'Buen viajero', 'Decide sobre nueve prácticas.', 'Los principios se mantienen. Las reglas y costumbres se adaptan.', clasificar(['Igual en todas partes|Principio', 'Se adapta|Ley o costumbre local'], [
      ['No al trabajo infantil', 0, 'Es un principio de la OIT.'], ['Días festivos', 1, 'Cada país tiene los suyos.'], ['No discriminar', 0, 'Es un principio fundamental.'], ['Duración de la jornada', 1, 'La fija la ley local.'], ['Código contra sobornos', 0, 'La ética no cambia de frontera.'],
      ['Pagos al terminar el contrato', 1, 'Dependen de la ley.'], ['Trabajo seguro y saludable', 0, 'Es un principio de la OIT desde 2022.'], ['Días de vacaciones', 1, 'Cambia el mínimo legal.'], ['Forma de dar retroalimentación', 1, 'Se ajusta a la cultura.']])],
    ['Tres contrataciones', 'Papeles en regla', 'Resuelve cada caso.', 'Primero la ley y después la comodidad.', decidir([
      ['Una diseñadora en otro país', 'Vivirá y trabajará allá para Nube Norte.', [['Contrato', [['Revisado por un especialista de ese país', '', 'Cumple la ley local', 1], ['Copia del contrato mexicano', '', 'Puede ser inválido', 0]]], ['Antes de su primer día', [['Definir impuestos, seguridad social y permiso', '', 'No hay sorpresas', 1], ['Pagarle sin registro', '', 'Se expone a sanciones', 0]]]], 'El lugar donde se trabaja suele determinar la ley que se aplica.'],
      ['Un ingeniero mexicano irá a Perú', 'Se contrata en México para trabajar fuera.', [['Regreso', [['Repatriación pagada por la empresa', '', 'Cumple el artículo 28', 1], ['Lo paga él', '', 'La ley lo asigna al patrón', 0]]], ['Condiciones por escrito', [['Vivienda digna y atención médica', '', 'Quedan garantizadas', 1], ['Verlo cuando llegue', '', 'Llega sin protección', 0]]]], 'La LFT protege a quien es contratado aquí para trabajar en el extranjero.'],
      ['Una especialista extranjera en Puebla', 'La empresa tiene 40 personas y tres son extranjeras.', [['Requisito', [['Permiso para trabajar', '', 'Su situación es regular', 1], ['Ninguno', '', 'Se incumple la ley', 0]]], ['Proporción', [['Con ella serían 4 de 41: cumple', '', 'Hay 90.2% de personal mexicano', 1], ['No cumple el 90%', '', 'La cuenta indica lo contrario', 0]]]], '37 ÷ 41 × 100 = 90.2%. La ley pide al menos 90%, sin contar direcciones generales.']])],
    ['Reto final', 'Sin fronteras, con reglas', 'Cinco preguntas del subtema.', 'Recuerda los números de la ley.', cuestionario([
      ['¿Qué es localizar una práctica?', 'Adaptarla a la ley y cultura del lugar', 'Buscarla en un mapa', 'Prohibirla', 'Traducir el logotipo', 'Lo contrario es estandarizar.'],
      ['País A exige 12 días y B exige 15. ¿Qué cumple en ambos?', '15 días para todos', '12 para todos', '10 para todos', 'Ninguno', 'Cubre los dos mínimos y es más equitativo.'],
      ['Dar 3 días más a 40 personas. ¿Cuántos días al año?', '120', '43', '12', '400', '40 × 3 = 120.'],
      ['¿Qué porcentaje mínimo de personal mexicano pide la LFT?', '90%', '50%', '100%', '10%', 'Lo indica el artículo 7.'],
      ['Un proveedor extranjero usa trabajo infantil y allá nadie lo castiga. ¿Qué haces?', 'Exigir que termine o dejar de comprarle', 'Seguir comprando', 'Pedir descuento', 'No preguntar', 'Es un principio que no se adapta.']])]] });
})();
