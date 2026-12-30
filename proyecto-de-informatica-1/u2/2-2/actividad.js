(() => {
const { actividad, cuestionario, simular, barra } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Introducción a la electrónica', tema: 'Ley de Ohm', titulo: 'Laboratorio de Ohm',
  intro: 'Tres letras bastan para que un LED no se queme. Haz las cuentas y compruébalas sin gastar componentes.',
  logro: 'Aplicas la ley de Ohm y eliges la resistencia correcta para un LED.',
  niveles: [
    ['Despeja y calcula', 'Calculadora humana', 'Resuelve seis cuentas.', 'V = I × R. Usa volts, amperes y ohms.', cuestionario([
      ['12 V y 4 Ω. ¿Cuánta corriente circula?', '3 A', '48 A', '8 A', '0.33 A', '12 ÷ 4 = 3.'],
      ['0.02 A y 330 Ω. ¿Cuánto voltaje hay?', '6.6 V', '66 V', '16 500 V', '0.66 V', '0.02 × 330 = 6.6.'],
      ['5 V y 10 mA. ¿Cuánta resistencia hay?', '500 Ω', '0.5 Ω', '50 Ω', '5 000 Ω', '10 mA son 0.010 A y 5 ÷ 0.010 = 500.'],
      ['Dos resistencias de 100 Ω en serie', '200 Ω', '50 Ω', '100 Ω', '10 000 Ω', 'En serie se suman.'],
      ['Dos resistencias de 100 Ω en paralelo', '50 Ω', '200 Ω', '100 Ω', '0 Ω', 'Con dos iguales, la total es la mitad.'],
      ['5 V y 0.1 A. ¿Qué potencia se consume?', '0.5 W', '50 W', '5.1 W', '0.05 W', 'P = V × I.']])],
    ['Protege el LED', 'Cero quemados', 'Tres LED por salvar.', 'Elige la resistencia. Mira la corriente antes de comprobar.', (() => {
      const caso = (t, nota, Vf, vl, min, max, ops, sol, e) => ({ t, nota, e, sol: { r: sol }, g: [['r', 'Resistencia en serie', ops.map(o => [String(o), o ? o + ' Ω' : 'Sin resistencia'])]], ver: ({ r }) => {
        const i = +r ? (Vf - vl) / r * 1000 : 999, ok = i >= min && i <= max; return { html: barra('Corriente', Math.min(i, 40), 40, +r ? i.toFixed(1) + ' mA' : 'sin límite', !ok), filas: [['Corriente', +r ? i.toFixed(1) + ' mA' : 'Sin límite', i <= max, 'Pasa demasiada corriente. El LED o el pin se dañan.'], ['Brillo', i < min ? 'Casi no se ve' : 'Visible', i >= min, 'La resistencia es demasiado grande y el LED casi no enciende.']] }; } });
      return simular([
        caso('LED rojo de 2 V en una Uno R3', 'Fuente de 5 V. El pin admite 20 mA. Busca entre 5 y 20 mA.', 5, 2, 5, 20, [0, 47, 220, 10000], '220', '3 ÷ 220 = 13.6 mA.'),
        caso('LED rojo de 2 V en una Uno R4', 'El pin admite 8 mA. Busca entre 4 y 8 mA.', 5, 2, 4, 8, [150, 220, 470, 4700], '470', '3 ÷ 470 = 6.4 mA. Con 220 Ω pasaría el límite del pin.'),
        caso('LED blanco de 3 V con una batería de 9 V', 'Busca entre 10 y 20 mA.', 9, 3, 10, 20, [100, 220, 470, 2200], '470', '6 ÷ 470 = 12.8 mA.')]); })()],
    ['Reto final', 'Ley cumplida', 'Cinco preguntas del subtema.', 'Haz las cuentas en papel si lo necesitas.', cuestionario([
      ['Si sube la resistencia y el voltaje no cambia, la corriente', 'Baja', 'Sube', 'No cambia', 'Se invierte', 'I = V ÷ R.'],
      ['¿Qué le pasa a un LED sin resistencia a 5 V?', 'Recibe demasiada corriente y se quema', 'No enciende', 'Brilla normal', 'Cambia de color', 'Nada limita la corriente.'],
      ['El cálculo da 280 Ω. ¿Qué valor comercial eliges?', '330 Ω', '220 Ω', '100 Ω', '28 Ω', 'Se elige el siguiente hacia arriba.'],
      ['En un circuito en paralelo, ¿qué es igual en todas las ramas?', 'El voltaje', 'La corriente', 'La resistencia', 'La potencia', 'Todas tocan los mismos dos puntos.'],
      ['¿Cuántas resistencias necesitan cinco LED en paralelo?', 'Cinco, una por LED', 'Una para todos', 'Ninguna', 'Dos', 'Así la corriente se reparte de forma controlada.']])]] });
})();
