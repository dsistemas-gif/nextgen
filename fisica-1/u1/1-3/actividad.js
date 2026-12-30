(() => {
const { actividad, clasificar, cuestionario, rejilla, azar, plano, tramo, punto, seguido, explorar, capturar } = DIN;
const dist = [['Grosor de un cabello', 7e-5], ['Radio de la Tierra', 6.37e6]];
actividad({ id: '1.3', unidad: 'Unidad I. Antecedentes Históricos', tema: 'SI y notación científica', titulo: 'Laboratorio de prefijos',
  intro: 'De un cabello a un planeta sin contar ceros. Pon cada cantidad en su unidad y en su potencia.',
  logro: 'Escribes medidas en el SI, con notación científica y con el prefijo adecuado.',
  niveles: [
    ['¿En qué se mide?', 'Buena medida', 'Clasifica nueve cantidades.', 'Elige la unidad del SI que corresponde.', clasificar(['newton (N)|Fuerza', 'pascal (Pa)|Presión y esfuerzo', 'kilogramo (kg)|Masa', 'newton metro (N·m)|Momento'], [
      ['El peso de una maleta', 0, 'El peso es una fuerza.'], ['La cantidad de materia de una maleta', 2, 'Es su masa.'], ['El apriete de un tornillo', 3, 'Fuerza por distancia.'], ['El aire dentro de una llanta', 1, 'Fuerza por unidad de área.'], ['La tensión de un cable', 0, 'También es una fuerza.'], ['El esfuerzo en una columna', 1, 'Se usa mucho el megapascal.'], ['El giro que produce un motor', 3, 'También se llama torque.'], ['La inercia de una piedra', 2, 'La mide su masa.'], ['El empuje de un cohete', 0, 'Es una fuerza.']])],
    ['Mueve el exponente', 'Sin contar ceros', 'Ajusta dos exponentes y resuelve seis ejercicios.', 'Primero encuentra la potencia correcta. Después escribe tus resultados.', seguido(explorar([
      { t: 'Escribe 0.00007 m como 7 × 10^n', c: [['n', 'Exponente n', -9, 9, 1, 0]], ver: v => plano([-9.9, 9.9, -2, 2], [tramo([-9.5, 0], [9.5, 0], '#8b8d92', { w: 5 }), ...[-9, -6, -3, 0, 3, 6, 9].map(k => punto([k, 0], '#2b2b2e', { r: 5 })), punto([v.n, 0], '#e30613', { r: 10 })], { paso: 3 }) + rejilla(['Tu número', 'Meta'], [[`${v.n >= 0 ? '7' + '0'.repeat(v.n) : '0.' + '0'.repeat(-v.n - 1) + '7'} m`, '0.00007 m']]), meta: v => v.n === -5 ? '' : v.n > -5 ? 'Tu número es más grande. Baja el exponente.' : 'Tu número es más pequeño. Sube el exponente.', sol: { n: -5 }, e: 'El punto se recorre cinco lugares: 7 × 10^{-5} m.' },
      { t: 'El radio de la Tierra es de 6 370 000 m. Escríbelo como a × 10^6', nota: 'El coeficiente debe estar entre 1 y 10.', c: [['a', 'Coeficiente a', 0, 10, .01, 5]], ver: v => plano([0, 10, -1, 1], [tramo([0, 0], [10, 0], '#8b8d92', { w: 5 }), punto([v.a, 0], '#e30613', { r: 10 })]) + rejilla(['Tu número'], [[Math.round(v.a * 1e6).toLocaleString('es-MX') + ' m']]), meta: v => Math.abs(v.a - 6.37) < 1e-6 ? '' : v.a < 6.37 ? 'Falta. Usa los botones para afinar.' : 'Te pasaste. Usa los botones para afinar.', sol: { a: 6.37 }, e: '6.37 × 10^6 m, es decir, 6.37 Mm o 6370 km.' }]), capturar([
      { t: '(3 × 10^4)(2 × 10^3) = a × 10^n', c: [['a =', 6], ['n =', 7]], pista: 'Multiplica los coeficientes y suma los exponentes.', e: '6 × 10^7.' },
      { t: '{8 × 10^5/2 × 10^2} = a × 10^n', c: [['a =', 4], ['n =', 3]], pista: 'Divide y resta exponentes.', e: '4 × 10^3.' },
      () => { const k = azar(12, 95); return { t: `Convierte ${k} 000 N a kilonewtons`, c: [['kN =', k]], pista: 'Divide entre 1000.', e: `${k} kN.` }; },
      () => { const k = azar(2, 9); return { t: `Convierte 0.00${k} m a milímetros`, c: [['mm =', k]], pista: 'Multiplica por 1000.', e: `${k} mm.` }; },
      { t: '¿Cuántos mm² hay en 1 cm²?', c: [['mm² =', 100]], pista: '10 × 10.', e: 'El factor se eleva al cuadrado.' },
      { t: '3 × 10^4 + 5 × 10^3 = a × 10^4', c: [['a =', 3.5, .001]], pista: '5 × 10^3 = 0.5 × 10^4.', e: 'Antes de sumar se igualan los exponentes.' }]))],
    ['Reto final', 'Maestro del SI', 'Seis preguntas del subtema.', 'Cuida las mayúsculas.', cuestionario([
      ['¿Cuántas unidades básicas tiene el SI?', 'Siete', 'Tres', 'Diez', 'Veinte', 'En mecánica se usan tres de ellas.'],
      ['¿Cómo se escribe quince kilonewtons?', '15 kN', '15 KN', '15 Kn', '15 kn', 'La k va en minúscula y la N en mayúscula.'],
      ['1 MPa equivale a', '1 N/mm²', '1 N/m²', '1 kN/mm²', '100 Pa', 'Son 10^6 Pa.'],
      ['¿Qué número está en notación científica?', '4.2 × 10^5', '42 × 10^4', '0.42 × 10^6', '420 × 10^3', 'El coeficiente va de 1 a menos de 10.'],
      ['Desde 2019 las unidades básicas se definen con', 'Constantes de la naturaleza', 'Un cilindro de metal', 'El tamaño del pie', 'La temperatura del agua', 'Por ejemplo, la velocidad de la luz.'],
      ['¿Qué significa Mm?', 'Megametro', 'Milímetro', 'Micrómetro', 'Metro cuadrado', 'El milímetro se escribe mm.']])]] });
})();
