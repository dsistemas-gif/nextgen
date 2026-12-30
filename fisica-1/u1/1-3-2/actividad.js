(() => {
const { arco, actividad, clasificar, cuestionario, rejilla, N, azar, plano, tramo, punto, vector, seguido, explorar, capturar } = DIN;
const pl2 = (x, y, extra = []) => plano([-8, 8, -7, 8], [...extra, tramo([0, 0], [x, 0], '#8b8d92', { w: 2, guion: '5 5' }), tramo([x, 0], [x, y], '#8b8d92', { w: 2, guion: '5 5' }), vector([x, y])]);
const ang = (x, y) => (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
actividad({ id: '1.3.2', unidad: 'Unidad I. Antecedentes Históricos', tema: 'Vectores y escalares', titulo: 'Cazador de vectores',
  intro: 'Un número dice cuánto. Un vector dice además hacia dónde. Aprende a dirigirlo.',
  logro: 'Distingues vectores de escalares y calculas magnitudes, ángulos y sumas.',
  niveles: [
    ['¿Con flecha o sin flecha?', 'Separador', 'Clasifica diez cantidades.', 'Pregúntate si hace falta decir hacia dónde.', clasificar(['Escalar|Basta un número con unidad', 'Vector|Necesita dirección'], [
      ['35 °C', 0, 'La temperatura no apunta a ningún lado.'], ['Viento de 20 km/h del norte', 1, 'Es una velocidad.'], ['Un empujón de 50 N hacia la derecha', 1, 'Toda fuerza es un vector.'], ['Una clase de 90 minutos', 0, 'El tiempo es escalar.'], ['5 km recorridos en total', 0, 'La distancia recorrida no tiene dirección.'], ['Quedar 3 km al este de tu casa', 1, 'Es un desplazamiento.'], ['Una masa de 70 kg', 0, 'La masa es escalar.'], ['El peso de un ladrillo', 1, 'Es una fuerza hacia abajo.'], ['200 joules de energía', 0, 'La energía es escalar.'], ['Aceleración de 9.81 m/s² hacia abajo', 1, 'Tiene dirección.']])],
    ['Dirige la flecha', 'Puntería', 'Cumple tres retos y calcula cinco resultados.', 'Mueve las componentes y observa la magnitud y el ángulo.', seguido(explorar([
      { t: 'Coloca la punta del vector en (3, 4)', nota: 'Observa cuánto mide.', c: [['x', 'Componente x', -6, 6, 1, 1], ['y', 'Componente y', -6, 6, 1, 1]], ver: v => pl2(v.x, v.y, [punto([3, 4], '#2b2b2e', { hueco: true, r: 9 })]) + rejilla(['Magnitud', 'Ángulo'], [[N(Math.hypot(v.x, v.y)), N(ang(v.x, v.y)) + '°']]), meta: v => v.x === 3 && v.y === 4 ? '' : 'La punta todavía no llega al círculo.', sol: { x: 3, y: 4 }, e: 'La magnitud es 5: es el triángulo 3, 4, 5.' },
      { t: 'Logra un vector de magnitud 5 en el segundo cuadrante', c: [['x', 'Componente x', -6, 6, 1, 2], ['y', 'Componente y', -6, 6, 1, 2]], ver: v => pl2(v.x, v.y, [arco([0, 0], 5, 0, 360)]) + rejilla(['Magnitud', 'Ángulo'], [[N(Math.hypot(v.x, v.y)), N(ang(v.x, v.y)) + '°']]), meta: v => !(v.x < 0 && v.y > 0) ? 'En el segundo cuadrante x es negativa y y es positiva.' : Math.hypot(v.x, v.y) === 5 ? '' : 'La punta debe quedar sobre el círculo.', sol: { x: -3, y: 4 }, e: '(-3, 4) y (-4, 3) cumplen.' },
      { t: 'Encuentra B para que A + B = (2, 5)', nota: 'A = (5, 1) es la flecha oscura. Tu vector empieza en su punta.', c: [['x', 'Componente x de B', -6, 6, 1, 0], ['y', 'Componente y de B', -6, 6, 1, 1]], ver: v => plano([-8, 12, -7, 8], [punto([2, 5], '#2b2b2e', { hueco: true, r: 9 }), vector([5, 1], '#2b2b2e'), vector([5 + v.x, 1 + v.y], '#e30613', [5, 1])], { paso: 2 }) + rejilla(['Suma'], [[`(${N(5 + v.x)}, ${N(1 + v.y)})`]]), meta: v => v.x === -3 && v.y === 4 ? '' : 'La suma debe terminar en el círculo. Resta A de la meta.', sol: { x: -3, y: 4 }, e: 'B = (2 - 5, 5 - 1) = (-3, 4).' }]), capturar([
      { t: 'Magnitud de (6, 8)', c: [['Magnitud', 10]], pista: '√(36 + 64).', e: '√100 = 10.' },
      { t: 'Un vector de 20 N forma 30° con el eje x', c: [['x =', 17.32], ['y =', 10]], pista: '20 cos 30° y 20 sen 30°.', e: 'cos 30° = 0.866 y sen 30° = 0.5.' },
      () => { const a = azar(-5, 5), b = azar(-5, 5), c = azar(1, 6), d = azar(1, 6); return { t: `(${a}, ${b}) + (${c}, ${d})`, c: [['x =', a + c], ['y =', b + d]], pista: 'Suma componente por componente.', e: `(${N(a + c)}, ${N(b + d)}).` }; },
      { t: 'Ángulo del vector (-1, 1), en grados', nota: 'Mídelo desde el eje x positivo.', c: [['θ =', 135]], pista: 'La calculadora da -45°. Suma 180°.', e: 'Está en el segundo cuadrante.' },
      { t: 'Caminas 5 m al este y 12 m al norte. ¿Cuánto mide tu desplazamiento?', c: [['Metros', 13]], pista: 'Es la hipotenusa.', e: '√(25 + 144) = 13 m. La distancia recorrida es de 17 m.' }]))],
    ['Reto final', 'Flecha certera', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un vector tiene', 'Magnitud, dirección y sentido', 'Solo magnitud', 'Solo dirección', 'Una unidad de tiempo', 'Un escalar solo tiene magnitud.'],
      ['Das una vuelta completa a una pista de 400 m. Tu desplazamiento es', '0 m', '400 m', '200 m', '800 m', 'Terminas donde empezaste.'],
      ['El vector -2A, comparado con A,', 'Mide el doble y apunta al revés', 'Mide la mitad', 'Es igual', 'Es perpendicular', 'El signo invierte el sentido.'],
      ['Dos vectores miden 6 y 8. La magnitud de su suma puede ser', 'Cualquier valor entre 2 y 14', 'Siempre 14', 'Siempre 10', 'Más de 20', 'Depende del ángulo entre ellos.'],
      ['Si θ se mide desde el eje x, la componente y es', 'A sen θ', 'A cos θ', 'A tan θ', 'A/θ', 'Es el cateto opuesto.'],
      ['¿Cuánto mide un vector unitario?', '1', '0', '10', 'Depende de la unidad', 'Solo indica dirección.']])]] });
})();
