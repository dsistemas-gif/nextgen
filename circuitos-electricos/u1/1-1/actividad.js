(() => {
const { actividad, clasificar, cuestionario, N, azar, capturar } = DIN;
actividad({ id: '1.1', unidad: 'Unidad I. Conceptos básicos', tema: 'Corriente eléctrica', titulo: 'Cuenta cargas',
  intro: 'Carga entre tiempo. Con esa división sabrás cuánta corriente pasa y cuánto dura una batería.',
  logro: 'Calculas corrientes y estimas la duración de una batería.',
  niveles: [
    ['¿Continua o alterna?', 'Buen sentido', 'Clasifica ocho fuentes y aparatos.', 'Pregúntate si la corriente conserva su sentido o lo invierte muchas veces por segundo.', clasificar(['Continua|Un solo sentido', 'Alterna|El sentido se invierte'], [
      ['Una pila AA', 0, 'Su polaridad no cambia.'], ['El contacto de la pared', 1, 'En México se invierte 60 veces por segundo, ida y vuelta.'], ['La salida de un cargador USB', 0, 'Entrega 5 V o más de corriente continua.'], ['Un panel solar', 0, 'Produce corriente continua. Un inversor la convierte en alterna.'],
      ['Las líneas de distribución de la calle', 1, 'La red pública distribuye corriente alterna.'], ['La batería de un auto', 0, 'Es una fuente de 12 V continua.'], ['La entrada de una fuente de computadora de escritorio', 1, 'Se conecta a la pared. Adentro convierte a continua.'], ['El riel de 12 V de una tarjeta madre', 0, 'Es la salida ya convertida de la fuente.']])],
    ['Cuentas de carga', 'Contador de coulombs', 'Resuelve seis cálculos con datos que cambian.', 'Convierte primero las unidades de tiempo.', capturar([
      () => { const i = azar(2, 9), t = azar(3, 12); return { t: `Por un cable pasan ${i * t} C en ${t} s`, c: [['Corriente (A)', i]], pista: 'I = Q/t.', e: `${i * t}/${t} = ${i} A.` }; },
      () => { const i = azar(1, 5), m = azar(2, 5); return { t: `Pasan ${i * m * 60} C en ${m} minutos`, c: [['Corriente (A)', i]], pista: `Convierte: ${m} min = ${m * 60} s.`, e: `${i * m * 60}/${m * 60} = ${i} A.` }; },
      () => { const a = azar(3, 95) * 5; return { t: `Convierte ${N(a / 1000)} A a miliamperes`, c: [['mA', a]], pista: 'Multiplica por 1000.', e: `${N(a / 1000)} × 1000 = ${a} mA.` }; },
      () => { const h = azar(4, 24), m = azar(2, 12) * 50; return { t: `Una batería de ${h * m} mAh alimenta una carga de ${m} mA`, c: [['Duración (h)', h]], pista: 'Capacidad entre corriente.', e: `${h * m}/${m} = ${h} h, en teoría.` }; },
      { t: 'Un localizador debe durar 30 días con una batería de 7200 mAh', nota: '¿Cuál es el consumo promedio máximo?', c: [['Horas en 30 días', 720], ['Corriente (mA)', 10]], pista: '30 × 24 horas. Después divide la capacidad.', e: '7200/720 = 10 mA.' },
      { t: 'Un cargador entrega 2 A durante media hora', c: [['Carga (C)', 3600]], pista: 'Q = I·t, con t en segundos.', e: '2 × 1800 = 3600 C, es decir, 1 Ah.' }])],
    ['Reto final', 'Corriente dominada', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un ampere equivale a', 'Un coulomb por segundo', 'Un joule por coulomb', 'Un volt por segundo', 'Un coulomb por hora', 'Es carga entre tiempo.'],
      ['En un cable de cobre, los electrones se mueven', 'Al revés que la corriente convencional', 'Igual que la corriente convencional', 'Hacia tierra', 'A la velocidad de la luz', 'La corriente convencional se dibuja como carga positiva.'],
      ['¿Por qué un foco enciende al instante?', 'El campo eléctrico empuja a todos los electrones casi a la vez', 'Los electrones viajan muy rápido', 'El foco guarda carga', 'El cable es corto', 'Cada electrón avanza muy despacio.'],
      ['En México, la corriente alterna completa', '60 ciclos por segundo', '127 ciclos por segundo', '12 ciclos por segundo', '1 ciclo por minuto', 'Son 60 Hz.'],
      ['Una batería dura menos de lo calculado porque', 'El frío, la edad y el corte de protección reducen su capacidad', 'La corriente se gasta en el cable', 'La carga negativa se pierde', 'Los mAh no miden carga', 'El cálculo es un límite teórico.'],
      ['¿Cuál corriente es mayor?', '0.3 A', '250 mA', '90 000 µA', '0.029 A', '0.3 A son 300 mA.']])]] });
})();
