(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '6.3', unidad: 'Unidad VI. Recursos humanos', tema: 'Capacitación y desarrollo', titulo: 'Plan de formación',
  intro: 'Un curso no arregla una máquina rota. Diagnostica primero y después calcula si capacitar se paga solo.',
  logro: 'Distingues cuándo capacitar y calculas en cuánto tiempo se recupera un curso.',
  niveles: [
  ['¿Saber, poder o querer?', 'Diagnóstico fino', 'Clasifica nueve situaciones.', '¿Qué le falta a la persona o al puesto?', clasificar(['Saber|Conocimiento o habilidad', 'Poder|Equipo, tiempo o condiciones', 'Querer|Motivación o claridad'], [
    ['No sabe usar el programa de facturación', 0, 'Un curso ayuda.'], ['La báscula está descompuesta', 1, 'Hay que reparar el equipo.'], ['Dejó de proponer ideas porque nadie las lee', 2, 'Falta reconocimiento.'], ['Confunde los códigos de producto', 0, 'Necesita práctica y una guía.'], ['Atiende sola a 40 clientes por hora', 1, 'La carga supera lo posible.'], ['Tiene la habilidad y no ve futuro en el puesto', 2, 'Conviene hablar de desarrollo.'], ['Nunca le explicaron cómo cerrar la caja', 0, 'Faltó inducción.'], ['El sistema se cae cada tarde', 1, 'Ningún curso lo arregla.'], ['Le deben dos semanas de sueldo', 2, 'Primero se cumple con lo básico.']])],
  ['¿Se paga el curso?', 'Inversión en personas', 'Calcula tres casos.', 'Ahorro mensual = piezas salvadas por su costo. Recuperación = costo del curso entre ahorro.', simular([['Pastelería', 1000, 8, 5, 40, 3600], ['Imprenta', 5000, 6, 4, 9, 2700], ['Vivero', 800, 10, 5, 30, 6000]].map(([t, n, a, b, c, k]) => {
    const p = n * (a - b) / 100, h = p * c, m = k / h;
    return { t, nota: `Producción: ${n} piezas al mes. La merma baja de ${a}% a ${b}%. Cada pieza cuesta ${c} pesos y el curso, ${k}.`, e: `${n} × ${a - b}% = ${p} piezas. ${p} × ${c} = ${h} pesos al mes. ${k} ÷ ${h} = ${m} meses.`, sol: { p: String(p), h: String(h), m: String(m) },
      g: [['p', 'Piezas salvadas al mes', [n * a / 100, p, n * b / 100 + 5].map(x => [String(x), String(x), ''])], ['h', 'Ahorro mensual', [h, h * 2, h / 2].map(x => [String(x), x + ' pesos', ''])], ['m', 'Se recupera en', [m + 3, m, m * 3].map(x => [String(x), x + ' meses', ''])]],
      ver: s => ({ html: barra('Merma antes', a, 10, a + '%', true) + barra('Merma después', b, 10, b + '%'), filas: [['Piezas salvadas', s.p, +s.p === p, 'Resta los porcentajes y aplica la diferencia a la producción.'], ['Ahorro', s.h, +s.h === h, 'Multiplica las piezas salvadas por su costo.'], ['Recuperación', s.m, +s.m === m, 'Divide el costo del curso entre el ahorro mensual.']] }) }; }))],
  ['Reto final', 'Quien enseña crece', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
    ['La encuesta de satisfacción mide el nivel de:', 'Reacción', 'Aprendizaje', 'Conducta', 'Resultados', 'Que guste no prueba que sirva.'],
    ['Observar a la persona en su puesto a los 15 días mide:', 'Conducta', 'Reacción', 'Resultados', 'Selección', 'Muestra si aplica lo aprendido.'],
    ['¿Cuál es la secuencia para enseñar una tarea?', 'Explicar, mostrar, practicar con guía, practicar sin ella', 'Practicar, regañar, explicar', 'Mostrar y evaluar de inmediato', 'Leer un manual', 'La ayuda se retira poco a poco.'],
    ['La inducción se realiza:', 'Al ingresar', 'Al renunciar', 'Cada diez años', 'Antes de publicar la vacante', 'Cuida la primera semana.'],
    ['Un curso de 6 000 que ahorra 1 500 al mes se recupera en:', '4 meses', '6 meses', '15 meses', '2 meses', '6 000 ÷ 1 500 = 4.'],
    ['Capacitar al personal en México es:', 'Una obligación legal', 'Un lujo', 'Opcional siempre', 'Un impuesto', 'Conviene guardar temas, listas y constancias.']])]] });
})();
