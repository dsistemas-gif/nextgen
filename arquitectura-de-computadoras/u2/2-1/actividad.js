(() => {
const { actividad, clasificar, cuestionario, predecir, rejilla } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. La unidad central de procesamiento', tema: 'Componentes de la CPU', titulo: 'Dentro del procesador',
  intro: 'Entra a MINI y conoce a su equipo: quien calcula, quien dirige y quien recuerda. Después anticipa sus banderas.',
  logro: 'Reconoces las partes de la CPU y predices las banderas Z y N.',
  niveles: [
    ['¿Quién lo hace?', 'Jefe de taller', 'Clasifica nueve tareas.', 'Asigna cada tarea a una parte de la CPU.', clasificar(['ALU|Calcula', 'Unidad de control|Dirige', 'Registros generales|R0 a R3', 'Registros especiales|PC, IR, MAR, MDR'], [
      ['Restar dos números', 0, 'Es una operación aritmética.'], ['Activar la señal de lectura de memoria', 1, 'Da órdenes, no calcula.'], ['Recordar la dirección de la siguiente instrucción', 3, 'Es tarea de PC.'], ['Guardar el subtotal de una suma', 2, 'Puede quedar en R0.'], ['Aplicar la operación lógica Y', 0, 'También la hace la ALU.'],
      ['Interpretar el código de operación', 1, 'Lee el IR y decide.'], ['Contener el dato que acaba de llegar de memoria', 3, 'Es MDR.'], ['Conservar un contador dentro de un ciclo', 2, 'Un registro general basta.'], ['Encender la bandera Z', 0, 'La ALU informa si el resultado fue cero.']])],
    ['Predice las banderas', 'Vigía de banderas', 'Anticipa ocho resultados.', 'Observa los registros y di qué ocurrirá.', (() => {
      const v = (r, x) => rejilla(['R0', 'R1', 'Z', 'N'], [r], () => x), B = ['Z = 1, N = 0', 'Z = 0, N = 1', 'Z = 0, N = 0'];
      return predecir([
        { t: 'Restas y sumas', nota: 'Las banderas describen el último resultado de la ALU.', ini: v([9, 4, 0, 0]), pasos: [
          { q: 'RESTA R0, #9. ¿Qué banderas quedan?', ops: B, k: 0, e: '9 − 9 = 0. El resultado es cero.', vista: v([0, 4, 1, 0], 1) },
          { q: 'SUMA R0, R1. ¿Cuánto vale R0?', ops: ['0', '4', '9', '13'], k: 1, e: '0 + 4 = 4 y Z vuelve a 0.', vista: v([4, 4, 0, 0], 1) },
          { q: 'RESTA R0, #5. ¿Qué banderas quedan?', ops: B, k: 1, e: '4 − 5 = −1, que es 11111111. El bit más alto es 1.', vista: v([255, 4, 0, 1], 1) },
          { q: 'SUMA R0, #1. ¿Qué banderas quedan?', ops: B, k: 0, e: '255 + 1 no cabe en 8 bits y queda 0.', vista: v([0, 4, 1, 0], 1) }] },
        { t: 'Lógica y copias', nota: 'CARGA copia un dato y no pasa por la ALU, así que no cambia las banderas.', ini: v([12, 10, 0, 0]), pasos: [
          { q: 'Y R0, R1, con 1100 y 1010. ¿Cuánto vale R0?', ops: ['8', '14', '6', '22'], k: 0, e: 'Solo el bit de peso 8 está en 1 en los dos: 1000.', vista: v([8, 10, 0, 0], 1) },
          { q: 'O R0, R1, con 1000 y 1010. ¿Cuánto vale R0?', ops: ['8', '10', '2', '18'], k: 1, e: '1000 o 1010 da 1010, que es 10.', vista: v([10, 10, 0, 0], 1) },
          { q: 'RESTA R0, R1. ¿Qué banderas quedan?', ops: B, k: 0, e: '10 − 10 = 0.', vista: v([0, 10, 1, 0], 1) },
          { q: 'CARGA R0, #7. ¿Cuánto vale Z?', ops: ['Sigue en 1', 'Cambia a 0', 'Vale 7'], k: 0, e: 'CARGA no modifica las banderas de MINI.', vista: v([7, 10, 1, 0], 1) }] }]); })()],
    ['Reto final', 'Ruta de datos', 'Seis preguntas del subtema.', 'Imagina el recorrido de cada dato.', cuestionario([
      ['¿Qué registro guarda la instrucción que se ejecuta?', 'IR', 'PC', 'MAR', 'R3', 'IR significa registro de instrucción.'],
      ['¿Qué forma la ruta de datos?', 'Registros, ALU y sus conexiones', 'El teclado y el ratón', 'Solo la memoria', 'El disco y la red', 'Es el camino por donde circulan los datos.'],
      ['¿Para qué sirve MAR?', 'Para indicar la dirección que se consulta', 'Para guardar el resultado', 'Para sumar', 'Para mostrar la hora', 'El contenido pasa por MDR.'],
      ['Una báscula de 16 bits sin signo cuenta gramos. ¿Cuál es su máximo?', '65 535', '32 000', '16 000', '100 000', 'Es 2 elevado a la 16, menos 1.'],
      ['¿Por qué no se hace toda la memoria con registros?', 'Sería enorme y muy cara', 'Porque son lentos', 'Porque no guardan números', 'Porque se dañan', 'Son rápidos, pero ocupan mucho espacio por bit.'],
      ['¿Quién decide que la ALU reste?', 'La unidad de control', 'La propia ALU', 'La bandera N', 'El monitor', 'Lo hace al interpretar el IR.']])]] });
})();
