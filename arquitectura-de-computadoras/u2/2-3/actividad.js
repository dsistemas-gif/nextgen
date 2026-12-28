(() => {
const { actividad, clasificar, cuestionario, predecir, rejilla } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. La unidad central de procesamiento', tema: 'Modos de direccionamiento', titulo: '¿Dónde está el dato?',
  intro: 'El mismo número puede ser un dato, un cajón o una nota que dice en qué cajón buscar. Sigue la pista.',
  logro: 'Identificas los modos de direccionamiento y calculas el dato que se obtiene.',
  niveles: [
    ['Reconoce el modo', 'Buen rastreador', 'Clasifica nueve operandos.', 'Fíjate en los signos # y corchetes.', clasificar(['Inmediato|El dato viene escrito', 'Directo|Dirección escrita', 'Por registro|El dato está en R', 'Indirecto|R guarda la dirección'], [
      ['SUMA R0, #8', 0, 'El signo # indica una constante.'], ['CARGA R1, [60]', 1, 'Los corchetes con número son una dirección.'], ['SUMA R2, R3', 2, 'No hay corchetes: se usa el registro.'], ['CARGA R0, [R2]', 3, 'R2 dice dónde buscar.'], ['GUARDA R0, [R1]', 3, 'Escribe donde apunta R1.'],
      ['RESTA R1, #1', 0, 'El 1 está en la instrucción.'], ['GUARDA R3, [42]', 1, 'La dirección 42 está escrita.'], ['Y R0, R1', 2, 'Los dos datos están en registros.'], ['Recorrer un arreglo con un apuntador', 3, 'Basta cambiar el registro.']])],
    ['Sigue las flechas', 'Lector de memoria', 'Calcula diez resultados.', 'Consulta los registros y la memoria antes de responder.', (() => {
      const v = (r, m, x) => rejilla(['R0', 'R1', 'R2'], [r], () => x === 'r') + '<p class="nota" style="margin:8px 0 4px">Memoria</p>' + rejilla(['40', '41', '42', '43'], [m], () => x === 'm');
      return predecir([
        { t: 'Cuatro cargas', nota: 'La primera fila son los registros.', ini: v([0, 41, 2], [7, 12, 40, 5]), pasos: [
          { q: 'CARGA R0, #40. ¿Qué queda en R0?', ops: ['7', '12', '40', '41'], k: 2, e: 'Es inmediato: el dato es 40.', vista: v([40, 41, 2], [7, 12, 40, 5], 'r') },
          { q: 'CARGA R0, [40]. ¿Qué queda en R0?', ops: ['7', '12', '40', '41'], k: 0, e: 'Se lee la dirección 40.', vista: v([7, 41, 2], [7, 12, 40, 5], 'r') },
          { q: 'CARGA R0, R1. ¿Qué queda en R0?', ops: ['7', '12', '40', '41'], k: 3, e: 'Se copia el registro.', vista: v([41, 41, 2], [7, 12, 40, 5], 'r') },
          { q: 'CARGA R0, [R1]. ¿Qué queda en R0?', ops: ['7', '12', '40', '41'], k: 1, e: 'R1 vale 41 y la dirección 41 contiene 12.', vista: v([12, 41, 2], [7, 12, 40, 5], 'r') }] },
        { t: 'Recorrido con apuntador', nota: 'R1 apunta al primer dato y R0 acumula.', ini: v([0, 40, 3], [7, 12, 40, 5]), pasos: [
          { q: 'SUMA R0, [R1]. ¿Cuánto vale R0?', ops: ['40', '7', '47', '0'], k: 1, e: 'R1 = 40 y ahí hay un 7.', vista: v([7, 40, 3], [7, 12, 40, 5], 'r') },
          { q: 'SUMA R1, #1. ¿A qué dirección apunta R1?', ops: ['8', '40', '41', '12'], k: 2, e: 'El apuntador avanza una posición.', vista: v([7, 41, 3], [7, 12, 40, 5], 'r') },
          { q: 'SUMA R0, [R1]. ¿Cuánto vale R0?', ops: ['19', '48', '12', '8'], k: 0, e: '7 + 12 = 19.', vista: v([19, 41, 3], [7, 12, 40, 5], 'r') },
          { q: 'GUARDA R0, [43]. ¿Qué cambia?', ops: ['R0 pasa a 43', 'La dirección 43 pasa a 19', 'La dirección 19 pasa a 43'], k: 1, e: 'Se copia el registro en la memoria.', vista: v([19, 41, 3], [7, 12, 40, 19], 'm') },
          { q: 'GUARDA R2, [R1]. ¿Qué dirección cambia?', ops: ['40', '41', '42', '3'], k: 1, e: 'R1 apunta a 41, que ahora contiene 3.', vista: v([19, 41, 3], [7, 3, 40, 19], 'm') },
          { q: 'CARGA R0, [42]. ¿Qué queda en R0?', ops: ['40', '42', '7', '3'], k: 0, e: 'La dirección 42 contiene el número 40. No se sigue buscando.', vista: v([40, 41, 3], [7, 3, 40, 19], 'r') }] }]); })()],
    ['Reto final', 'Buen apuntador', 'Seis preguntas del subtema.', 'Elige el modo correcto para cada programa.', cuestionario([
      ['Vas a sumar mil datos seguidos. ¿Qué modo conviene?', 'Indirecto por registro', 'Inmediato', 'Directo', 'Ninguno', 'Una sola instrucción sirve para todas las direcciones.'],
      ['Quieres restar siempre 1. ¿Qué modo usas?', 'Inmediato', 'Directo', 'Indirecto', 'Relativo', 'La constante va dentro de la instrucción.'],
      ['Un arreglo empieza en 100 y cada dato mide 4 bytes. ¿Dónde está el elemento 5, contando desde 0?', '120', '105', '500', '104', '100 + 5 × 4 = 120.'],
      ['¿Qué es la dirección efectiva?', 'La que finalmente se consulta en memoria', 'La primera del programa', 'La del disco', 'El número de serie', 'En modo indirecto se lee del registro.'],
      ['Un apuntador rebasa el final de una lista. ¿Qué puede pasar?', 'Dañar otros datos', 'Acelerar el programa', 'Ampliar la memoria', 'Nada', 'Es lo que le ocurrió al registrador de temperaturas.'],
      ['¿Qué modo no necesita ir a memoria por el dato?', 'Por registro', 'Directo', 'Indirecto', 'Indexado', 'El dato ya está dentro de la CPU.']])]] });
})();
