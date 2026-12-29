(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.3', unidad: 'Unidad I. Sensibilización y motivación', tema: 'Los motivos para dar el gran salto', titulo: 'El gran salto',
  intro: 'Un buen motivo sostiene los días difíciles. Un colchón de ahorro también. Descubre cuándo conviene saltar.',
  logro: 'Reconoces los motivos y sabes calcular si el momento es adecuado.',
  niveles: [
  ['¿Qué te mueve?', 'Brújula interna', 'Clasifica ocho motivos.', 'Decide de qué tipo es cada motivo.', clasificar(['Empuje|Quiere salir de una situación', 'Atracción interna|La actividad misma', 'Atracción externa|Una recompensa'], [
    ['Me despidieron el mes pasado', 0, 'La situación urge a actuar.'], ['Me encanta resolver problemas técnicos', 1, 'El gusto por la tarea es interno.'], ['Quiero ganar más que ahora', 2, 'El ingreso es una recompensa externa.'], ['No soporto a mi jefe', 0, 'Es salir de algo desagradable.'], ['Deseo aprender algo nuevo cada día', 1, 'Aprender es una motivación interna.'], ['Busco reconocimiento en mi ciudad', 2, 'El prestigio viene de afuera.'], ['Me satisface ayudar a personas mayores', 1, 'La actividad tiene sentido por sí misma.'], ['Mi empresa cerrará en marzo', 0, 'El cambio externo empuja.']])],
  ['¿Salta o se prepara?', 'Salto seguro', 'Calcula el colchón de tres personas.', 'Elige el colchón correcto y la recomendación.', simular([
    ['Omar', 54000, 9000, 8, 6], ['Lucía', 120000, 10000, 8, 12], ['Iván', 18000, 9000, 6, 2]].map(([n, a, g, m, c]) => ({
      t: `${n} tiene ${a / 1000} 000 pesos de ahorro`, nota: `Gasta ${g / 1000} 000 pesos al mes y su negocio tardará ${m} meses en pagarle un sueldo.`, sol: { c: String(c), d: c >= m ? 'ya' : 'no' }, e: c >= m ? `El colchón de ${c} meses cubre los ${m} que necesita.` : `Con ${c} meses de colchón le faltan ${m - c}. Conviene una transición.`,
      g: [['c', 'Meses de colchón', [2, 6, 12].map(x => [String(x), x + ' meses', ''])], ['d', 'Recomendación', [['ya', 'Puede saltar', 'Su ahorro alcanza'], ['no', 'Hacer una transición', 'Conservar un ingreso y ahorrar más']]]],
      ver: s => ({ filas: [['Tu cálculo', `${s.c} meses × ${g / 1000} 000 = ${s.c * g / 1000} 000 pesos`, +s.c === c, 'Divide el ahorro entre el gasto mensual.'], ['Meses que necesita', m], ['Decisión', s.d === 'ya' ? 'Saltar' : 'Transición', (s.d === 'ya') === (c >= m), 'Compara el colchón con los meses que el negocio tarda en pagar.']] }) })))],
  ['Reto final', 'Motivos firmes', 'Seis preguntas del subtema.', 'Piensa en el motivo y en los números.', cuestionario([
    ['Ahorro de 45 000 y gasto de 7 500 al mes. ¿Cuál es el colchón?', '6 meses', '5 meses', '7 meses', '9 meses', '45 000 ÷ 7 500 = 6.'],
    ['¿Qué suele sostener más el esfuerzo a largo plazo?', 'Los motivos de atracción', 'El enojo', 'La presión de otros', 'La suerte', 'Tienen sentido aun en días malos.'],
    ['¿Qué es el costo de oportunidad?', 'El valor de la mejor alternativa que dejas', 'El precio de una franquicia', 'El impuesto anual', 'La renta del local', 'Emprender también implica renunciar a algo.'],
    ['¿Para qué fijar una señal antes de dejar el empleo?', 'Para decidir con datos y no con emoción', 'Para presumir', 'Para pagar menos', 'Para evitar socios', 'Por ejemplo, vender 1 000 piezas al mes.'],
    ['Un proyecto con mucho propósito y sin ingresos, ¿qué necesita?', 'Un modelo que pague sus gastos', 'Más entusiasmo', 'Otro nombre', 'Menos clientes', 'El sentido y el dinero se complementan.'],
    ['¿Qué error cometió Iván con su barbería?', 'Saltó por enojo y sin colchón', 'Eligió mal color', 'Cobró de contado', 'Abrió de día', 'Tenía solo dos meses de gastos.']])]] });
})();
