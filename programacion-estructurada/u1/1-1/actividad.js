(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Algoritmo y programa', titulo: 'Receta exacta',
  intro: 'Una computadora sigue tus pasos al pie de la letra. Ordénalos bien y elimina toda ambigüedad.',
  logro: 'Reconoces un algoritmo preciso, definido y finito, y distingues entrada, proceso y salida.',
  niveles: [
    ['Paso a paso', 'Mente ordenada', 'Ordena dos algoritmos.', 'Elige en orden cada paso.', ordenar([
      ['Promedio de tres notas', 'Tienes tres calificaciones.', 'La persona conoce su promedio.', 'Piensa qué dato necesita ese paso para poder hacerse.', [['Leer las tres notas', 'Primero entran los datos.'], ['Sumar las tres notas', 'La suma necesita los datos ya leídos.'], ['Dividir la suma entre 3', 'El promedio necesita la suma.'], ['Escribir el promedio', 'La salida va al final.']]],
      ['Retirar dinero de un cajero', 'Estás frente al cajero.', 'Tienes el dinero y la tarjeta.', 'El cajero no puede entregar dinero sin saber quién eres ni cuánto quieres.', [['Insertar la tarjeta', 'Identifica la cuenta.'], ['Escribir el NIP', 'Comprueba que eres tú.'], ['Indicar la cantidad', 'Es otro dato de entrada.'], ['Comprobar que haya saldo', 'Es parte del proceso.'], ['Entregar el dinero y la tarjeta', 'Es la salida.']]]])],
    ['¿Se entiende o no?', 'Cero ambigüedad', 'Revisa ocho instrucciones.', '¿Podría seguirla una computadora sin preguntar nada?', clasificar(['Precisa|Tiene una sola interpretación', 'Ambigua|Cada quien la entendería distinto', 'Infinita|Nunca termina'], [
      ['Hornear 18 minutos a 200 °C', 0, 'Tiempo y temperatura son exactos.'], ['Agregar sal al gusto', 1, 'El gusto cambia con cada persona.'], ['Sumar 1 una y otra vez', 2, 'Falta la condición para detenerse.'], ['Multiplicar base por altura', 0, 'Es una operación definida.'],
      ['Esperar un rato', 1, 'No dice cuánto tiempo.'], ['Repetir: escribir «hola»', 2, 'No indica cuántas veces.'], ['Escribir el mayor de A y B', 0, 'Con los mismos datos da el mismo resultado.'], ['Poner música adecuada', 1, 'Adecuada no es un criterio exacto.']])],
    ['Reto final', 'Pensamiento algorítmico', 'Cinco preguntas del subtema.', 'Lee con calma. No hay límite de tiempo.', cuestionario([
      ['¿Qué es un algoritmo?', 'Una secuencia finita de pasos precisos', 'Un lenguaje de programación', 'Una computadora muy rápida', 'Un dibujo decorativo', 'Puede escribirse en español, en un diagrama o en C.'],
      ['¿Qué relación hay entre algoritmo y programa?', 'El programa es el algoritmo escrito en un lenguaje', 'Son exactamente lo mismo', 'El algoritmo se compila', 'El programa siempre va primero', 'La idea es la misma y cambia la escritura.'],
      ['Con los mismos datos, un algoritmo da siempre el mismo resultado. ¿Qué propiedad es?', 'Definido', 'Finito', 'Rápido', 'Ambiguo', 'Definido quiere decir que no depende de la suerte ni de quién lo siga.'],
      ['Para calcular el área de un rectángulo, ¿cuáles son las entradas?', 'Base y altura', 'El área', 'La multiplicación', 'La pantalla', 'El área es la salida y multiplicar es el proceso.'],
      ['¿Qué conviene hacer antes de programar?', 'Anotar entradas, proceso y salidas', 'Elegir los colores', 'Compilar', 'Copiar otro programa', 'Con esas tres listas el código sale casi solo.']])]] });
})();
