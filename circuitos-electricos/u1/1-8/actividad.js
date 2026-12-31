(() => {
const { actividad, cuestionario, rejilla, N, azar, plano, curva, tramo, punto, explorar, capturar } = DIN;
const verO = (extra = []) => v => plano([0, 12, 0, 120], [...extra, curva(x => x / v.R * 1000), tramo([v.V, 0], [v.V, v.V / v.R * 1000], '#8b8d92', { guion: '5 4', w: 2 }), tramo([0, v.V / v.R * 1000], [v.V, v.V / v.R * 1000], '#8b8d92', { guion: '5 4', w: 2 }), punto([v.V, v.V / v.R * 1000], '#2b2b2e')], { igual: false, paso: [2, 20], alto: 260 }) + rejilla(['V (V)', 'R (Ω)', 'I (mA)'], [[N(v.V), v.R, N(v.V / v.R * 1000)]]);
const ctrO = (V, R) => [['V', 'Voltaje (V)', 0, 12, .5, V], ['R', 'Resistencia (Ω)', 100, 1000, 20, R]];
actividad({ id: '1.8', unidad: 'Unidad I. Conceptos básicos', tema: 'Voltaje, corriente y resistencia', titulo: 'Rectas de Ohm',
  intro: 'Dos controles y una recta. Descubre qué la inclina y qué solo mueve el punto.',
  logro: 'Predices la corriente con la ley de Ohm y con proporciones.',
  niveles: [
    ['Mueve la recta', 'Pendiente exacta', 'Logra tres corrientes.', 'El eje horizontal es el voltaje en volts y el vertical, la corriente en miliamperes.', explorar([
      { t: 'Lleva el punto a 40 mA con 8 V', c: ctrO(4, 500), ver: verO(), meta: v => v.V !== 8 ? 'El voltaje debe ser de 8 V.' : Math.abs(8000 / v.R - 40) > .01 ? 8000 / v.R > 40 ? 'Hay más de 40 mA. Aumenta la resistencia.' : 'Hay menos de 40 mA. Reduce la resistencia.' : '', sol: { V: 8, R: 200 }, e: '8/200 = 0.04 A.' },
      { t: 'Con 240 Ω, consigue 25 mA', nota: 'Deja la resistencia en 240 Ω.', c: ctrO(2, 1000), ver: verO(), meta: v => v.R !== 240 ? 'La resistencia debe ser de 240 Ω.' : v.V < 6 ? 'Falta corriente. Sube el voltaje.' : v.V > 6 ? 'Sobra corriente. Baja el voltaje.' : '', sol: { V: 6, R: 240 }, e: '0.025 × 240 = 6 V. La recta no cambió: solo se movió el punto.' },
      { t: 'Iguala la recta gris', nota: 'Encuentra su resistencia y coloca el voltaje en 9 V.', c: ctrO(9, 700), ver: verO([curva(x => x / 300 * 1000, '#8b8d92', { w: 6 })]), meta: v => v.V !== 9 ? 'Coloca el voltaje en 9 V.' : v.R > 300 ? 'Tu recta está menos inclinada. Reduce la resistencia.' : v.R < 300 ? 'Tu recta está más inclinada. Aumenta la resistencia.' : '', sol: { V: 9, R: 300 }, e: '9 V entre 30 mA son 300 Ω.' }])],
    ['Proporciones al vuelo', 'Cálculo mental', 'Resuelve seis ejercicios sin calculadora.', 'Pregúntate cuántas veces cambió cada magnitud.', capturar([
      () => { const i = azar(2, 9), k = azar(2, 5); return { t: `Un resistor lleva ${i} mA. El voltaje se multiplica por ${k}`, c: [['Corriente (mA)', i * k]], pista: 'Es proporción directa.', e: `${i} × ${k} = ${i * k} mA.` }; },
      () => { const i = azar(2, 9), k = azar(2, 5); return { t: `Un circuito lleva ${i * k} mA. La resistencia se multiplica por ${k}`, c: [['Corriente (mA)', i]], pista: 'Es proporción inversa.', e: `${i * k}/${k} = ${i} mA.` }; },
      () => { const i = azar(2, 20); return { t: `Un circuito lleva ${i} mA. Se duplican el voltaje y la resistencia`, c: [['Corriente (mA)', i]], pista: 'Los dos cambios se cancelan.', e: 'La corriente no cambia.' }; },
      { t: 'La recta pasa por (4 V, 20 mA)', c: [['Resistencia (Ω)', 200], ['Corriente a 10 V (mA)', 50]], pista: '4 V entre 0.020 A.', e: 'A 10 V: 10/200 = 50 mA.' },
      { t: 'Un resistor lleva 12 mA a 3 V. ¿Y a 7.5 V?', c: [['Corriente (mA)', 30]], pista: '7.5 es 2.5 veces 3.', e: '12 × 2.5 = 30 mA.' },
      { t: 'La corriente debe bajar de 30 a 10 mA con el mismo voltaje. Hoy hay 400 Ω', c: [['Nueva resistencia (Ω)', 1200]], pista: 'La corriente debe reducirse a la tercera parte.', e: 'La resistencia se triplica.' }])],
    ['Reto final', 'Ley en mano', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['En la gráfica de I contra V, la pendiente es', '1/R', 'R', 'V·I', 'P', 'Es la conductancia.'],
      ['¿Qué recta tiene menor resistencia?', 'La más inclinada', 'La menos inclinada', 'La más larga', 'Todas igual', 'Con el mismo voltaje deja pasar más corriente.'],
      ['La V de la ley de Ohm es el voltaje', 'Entre los extremos del resistor', 'De la fuente, siempre', 'Respecto a tierra, siempre', 'De la pared', 'En un circuito con varios elementos no es el de la fuente.'],
      ['Si R tiende a cero con V fijo,', 'La corriente crece sin límite', 'La corriente se anula', 'El voltaje se duplica', 'No pasa nada', 'Es un cortocircuito.'],
      ['Un resistor de 0.1 Ω reemplazó a uno de 0.05 Ω. El programa que mide corriente reporta', 'El doble de la real', 'La mitad de la real', 'Lo correcto', 'Cero', 'El voltaje es el doble y el programa divide entre el valor viejo.'],
      ['Al invertir el voltaje de un resistor, la corriente', 'Se invierte con el mismo tamaño', 'Se anula', 'Se duplica', 'No cambia', 'La recta sigue por el origen hacia el otro lado.']])]] });
})();
