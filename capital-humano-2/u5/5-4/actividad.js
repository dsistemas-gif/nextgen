(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '5.4', unidad: 'Unidad V. Remuneración', tema: 'Evaluación de puestos', titulo: 'Balanza de puestos',
  intro: 'Siempre se ha pagado menos en ese puesto. ¿Es una razón o una costumbre? Compruébalo con puntos.',
  logro: 'Valúas puestos con factores justos y comparas los puntos con los sueldos.',
  niveles: [
    ['¿Pesa o no pesa?', 'Balanza limpia', 'Separa ocho factores.', 'Se evalúa el puesto y no a la persona.', clasificar(['Factor válido|Lo exige el puesto', 'Prejuicio o dato personal|No debe pesar'], [
      ['Conocimientos necesarios', 0, 'Es un factor compensable.'], ['Que lo ocupe un hombre o una mujer', 1, 'No cambia el valor del trabajo.'], ['Responsabilidad sobre dinero', 0, 'Importa la consecuencia del error.'], ['Esfuerzo físico o mental', 0, 'Los dos cuentan.'],
      ['Número de hijos', 1, 'Es vida privada.'], ['Exposición al calor o al ruido', 0, 'Son condiciones de trabajo.'], ['Amistad con la dirección', 1, 'No describe el puesto.'], ['Trabajo que siempre han hecho mujeres', 1, 'La costumbre no es un factor.']])],
    ['Valuación por puntos', 'Peso justo', 'Valúa tres puestos.', 'Multiplica cada nivel por su peso: conocimientos 40, responsabilidad 30, esfuerzo 20 y condiciones 10.', (() => {
      const W = [40, 30, 20, 10], X = ['Conocimientos', 'Responsabilidad', 'Esfuerzo', 'Condiciones'];
      const caso = (t, niv, sueldo, ref, ops, sol, d, e) => { const tot = niv.reduce((a, n, i) => a + n * W[i], 0); return { t, nota: `Niveles: ${X.map((x, i) => `${x.toLowerCase()} ${niv[i]}`).join(', ')}. ${sueldo}`, e, sol: { p: String(sol), d }, g: [['p', 'Puntos', ops.map(o => [String(o), o + ' puntos', ''])], ['d', 'Decisión sobre el sueldo', [['s', 'Aumentarlo', 'Vale más de lo que recibe'], ['i', 'Mantenerlo', 'Está en su lugar'], ['f', 'Detener sus aumentos', 'Está arriba de la línea']]]],
        ver: s => ({ html: X.map((x, i) => barra(x, niv[i] * W[i], 200, String(niv[i] * W[i]))).join(''), filas: [['Tu total', s.p, +s.p === tot, 'Suma los cuatro productos.'], ['Sueldo de referencia', ref], ['Decisión', { s: 'Aumentar', i: 'Mantener', f: 'Detener aumentos' }[s.d], s.d === d, 'Compara el sueldo actual con el de referencia.']] }) }; };
      return simular([
        caso('Recepción', [3, 3, 2, 1], 'Gana 9 000 pesos.', '11 000 para 260 puntos', [9, 260, 310], 260, 's', '120 + 90 + 40 + 10 = 260. Gana menos de lo que vale el puesto.'),
        caso('Almacén', [2, 3, 4, 3], 'Gana 12 000 pesos.', '12 000 para 280 puntos', [240, 280, 300], 280, 'i', '80 + 90 + 80 + 30 = 280. Se encuentra sobre la línea salarial.'),
        caso('Archivo', [2, 2, 1, 1], 'Gana 13 000 pesos.', '8 500 para 170 puntos', [170, 200, 6], 170, 'f', '80 + 60 + 20 + 10 = 170. El sueldo no se reduce: se detienen sus aumentos.')]);
    })()],
    ['Reto final', 'Juicio equilibrado', 'Cinco preguntas del subtema.', 'Recuerda los cuatro métodos.', cuestionario([
      ['¿Qué se evalúa?', 'El puesto', 'La persona', 'La antigüedad', 'El currículo', 'El desempeño se revisa por separado.'],
      ['¿Qué método ordena los puestos de mayor a menor?', 'Jerarquización', 'Puntos', 'Clasificación', 'Encuesta', 'Conviene con pocos puestos.'],
      ['¿Cuál es el método más fácil de justificar?', 'Puntos', 'Corazonada', 'Jerarquización', 'Sorteo', 'Muestra de dónde sale cada número.'],
      ['Un puesto está por debajo de la línea salarial. ¿Qué haces?', 'Corregir su sueldo', 'Bajarle más', 'Eliminarlo', 'Nada', 'Gana menos de lo que vale.'],
      ['Dos puestos difieren 8% en puntos y 30% en sueldo. ¿Qué indica?', 'Una brecha sin justificación', 'Todo correcto', 'Falta de personal', 'Un error del cliente', 'El sueldo no sigue el valor del puesto.']])]] });
})();
