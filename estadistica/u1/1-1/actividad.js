(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Distribuciones fundamentales para el muestreo', tema: 'Introducción a la estadística inferencial', titulo: 'Todo o parte',
  intro: 'Antes de calcular hay que saber de quién hablan los datos.',
  logro: 'Distingues población, muestra, parámetro y estadístico.',
  niveles: [
    ['¿Qué es cada cosa?', 'Buen ojo', 'Clasifica doce elementos de un estudio.', 'Una empresa quiere saber cuánto duran sus 8 000 lámparas y prueba 50.', clasificar(['Población|El conjunto completo', 'Muestra|La parte observada', 'Parámetro|Medida de la población', 'Estadístico|Medida de la muestra'], [
      ['Las 8 000 lámparas producidas', 0, 'Es todo lo que interesa.'], ['Las 50 lámparas probadas', 1, 'Es la parte que se observa.'], ['La duración media de las 8 000', 2, 'Describe a todas y no se conoce.'], ['El promedio de las 50: 1 180 horas', 3, 'Se calculó con la muestra.'],
      ['Todos los votantes de un estado', 0, 'Es el conjunto completo.'], ['Los 900 votantes entrevistados', 1, 'Solo son una parte.'], ['El 43% de los 900 que apoya una ley', 3, 'Es una proporción de la muestra.'], ['El porcentaje real de todos los votantes que la apoya', 2, 'Es fijo y desconocido.'],
      ['μ', 2, 'Las letras griegas son para parámetros.'], ['s', 3, 'Es la desviación estándar de la muestra.'], ['p̂', 3, 'Es la proporción de la muestra.'], ['σ^2', 2, 'Es la varianza de la población.']])],
    ['Ordena el estudio', 'Paso a paso', 'Ordena dos estudios completos.', 'Toca los pasos en el orden correcto.', ordenar([
      ['De la pregunta a la conclusión', 'Empieza', 'Termina', 'Primero se define a quién se estudia. Al final se informa con un margen.', [['Plantear la pregunta', 'Sin pregunta no se sabe qué medir.'], ['Definir la población', 'Aclara de quién se quiere hablar.'], ['Elegir la muestra al azar', 'Así representa a la población.'], ['Medir y registrar los datos', 'Solo a los elegidos.'], ['Calcular el estadístico', 'Resume la muestra.'], ['Inferir el parámetro con un margen', 'Reconoce el error de muestreo.']]],
      ['Control de un lote de tornillos', 'Llega el lote', 'Se decide', 'No se puede decidir sin medir ni medir sin elegir.', [['Numerar las cajas del lote', 'Es el marco de donde se elige.'], ['Sortear las cajas que se revisan', 'El azar evita favorecer a unas.'], ['Medir los tornillos sorteados', 'Son la muestra.'], ['Comparar el resultado con la norma', 'Se decide con el margen de error en mente.'], ['Aceptar o devolver el lote', 'La conclusión es sobre todo el lote.']]]])],
    ['Reto final', 'Mirada inferencial', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La estadística inferencial sirve para', 'Concluir sobre una población con datos de una muestra', 'Dibujar gráficas bonitas', 'Ordenar datos', 'Medir a toda la población', 'Va más allá de los datos observados.'],
      ['¿Qué cambia de una muestra a otra?', 'El estadístico', 'El parámetro', 'La población', 'La pregunta', 'El parámetro es fijo.'],
      ['¿Por qué no se prueban todos los focos?', 'Porque se destruirían', 'Porque son iguales', 'Porque está prohibido', 'Porque no tienen media', 'La prueba consume el producto.'],
      ['El error de muestreo', 'Aparece aunque todo se haga bien', 'Es culpa del encuestador', 'Solo ocurre con personas', 'Se elimina con una buena calculadora', 'Se debe a observar solo una parte.'],
      ['¿Cuál frase es descriptiva?', 'Los 30 alumnos medidos promedian 1.68 m', 'Los jóvenes del país miden cerca de 1.68 m', 'La población promedia entre 1.66 y 1.70 m', 'Todos los grupos miden lo mismo', 'Solo habla de los datos que se tienen.'],
      ['Un hospital revisa 80 de sus 4 000 expedientes. La población es', 'Los 4 000 expedientes', 'Los 80 expedientes', 'Los médicos', 'Los pacientes del país', 'Es el conjunto del que se quiere hablar.']])]] });
})();
