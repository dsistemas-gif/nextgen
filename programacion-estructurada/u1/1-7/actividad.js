(() => {
const { actividad, clasificar, cuestionario, ordenar } = DIN;
actividad({ id: '1.7', unidad: 'Unidad I. Fundamentos de la programación', tema: 'Diagramas y pseudocódigo', titulo: 'Símbolos en orden',
  intro: 'Lee y construye los planos de un programa antes de escribir una sola línea de C.',
  logro: 'Interpretas diagramas de flujo y escribes pseudocódigo ordenado.',
  niveles: [
    ['¿Qué símbolo uso?', 'Dibujante', 'Relaciona ocho pasos.', 'Elige el símbolo que corresponde.', clasificar(['Óvalo|Inicio o fin', 'Paralelogramo|Entrada o salida', 'Rectángulo|Proceso', 'Rombo|Decisión'], [
      ['Leer nota', 1, 'Es una entrada.'], ['¿nota ≥ 7?', 3, 'Es una pregunta con dos salidas.'], ['suma ← a + b', 2, 'Es un cálculo.'], ['Fin', 0, 'Todo diagrama termina en un óvalo.'],
      ['Escribir "Aprobado"', 1, 'Es una salida.'], ['¿Quedan boletos?', 3, 'Se responde con sí o no.'], ['total ← total * 0.9', 2, 'Es una asignación.'], ['Inicio', 0, 'Es el primer símbolo.']])],
    ['Arma el pseudocódigo', 'Arquitectura', 'Ordena dos pseudocódigos.', 'Elige en orden cada línea.', ordenar([
      ['¿Par o impar?', 'El problema: decir si un número es par.', 'El algoritmo está completo.', 'La decisión necesita el residuo, y el residuo necesita el número.', [['Leer n', 'Entrada.'], ['r ← n mod 2', 'Proceso.'], ['Si r = 0 entonces', 'Decisión.'], ['Escribir "Par"', 'Camino del sí.'], ['SiNo', 'Comienza el otro camino.'], ['Escribir "Impar"', 'Camino del no.'], ['FinSi', 'Se unen los caminos.']]],
      ['Precio con descuento', 'El problema: 10% de descuento desde 500 pesos.', 'El algoritmo está completo.', 'El total se muestra al final, haya o no descuento.', [['Leer precio', 'Entrada.'], ['Si precio >= 500 entonces', 'Decisión.'], ['precio ← precio * 0.9', 'Solo si cumple.'], ['FinSi', 'Aquí no hace falta SiNo.'], ['Escribir precio', 'Salida para todos.']]]])],
    ['Reto final', 'Prueba de escritorio', 'Cinco preguntas.', 'Sigue cada algoritmo en papel.', cuestionario([
      [['Con n = 4, ¿qué escribe?', 'Leer n\nx ← n * 2\nx ← x + 1\nEscribir x'], '9', '8', '5', '10', 'x vale 8 y después 9.'],
      [['Con edad = 18, ¿qué escribe?', 'Leer edad\nSi edad > 18 entonces\n  Escribir "Pasa"\nSiNo\n  Escribir "No pasa"\nFinSi'], 'No pasa', 'Pasa', 'Pasa No pasa', 'Nada', '18 > 18 es falso. El límite revela si faltaba el igual.'],
      ['¿Cuántas salidas tiene un rombo?', 'Dos', 'Una', 'Tres', 'Ninguna', 'Una para sí y otra para no.'],
      [['Al terminar, ¿cuánto valen a y b?', 'a ← 5\nb ← 8\na ← b\nb ← a'], 'a = 8, b = 8', 'a = 8, b = 5', 'a = 5, b = 8', 'a = 5, b = 5', 'El 5 se perdió en la tercera línea. Falta una variable auxiliar.'],
      ['¿Qué ventaja tiene el pseudocódigo?', 'Se corrige sin preocuparse por la sintaxis', 'Se ejecuta más rápido', 'No necesita orden', 'Sustituye al compilador', 'Permite concentrarse en la idea.']])]] });
})();
