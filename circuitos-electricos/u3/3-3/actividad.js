(() => {
const { actividad, cuestionario, simular, N, azar, capturar, esq } = DIN;
const supo = (E1, a, b, c, E2, p, q, V) => esq(11, 5.4, [p ? ['V', 1.6, 1, 1.6, 4.4, E1 + ' V', 'iz'] : ['W', [1.6, 1], [1.6, 4.4]], ['R', 1.6, 1, 5.5, 1, a + ' Ω'], ['R', 5.5, 1, 5.5, 4.4, b + ' Ω', 'de'], ['R', 5.5, 1, 9.4, 1, c + ' Ω'], q ? ['V', 9.4, 1, 9.4, 4.4, E2 + ' V', 'de'] : ['W', [9.4, 1], [9.4, 4.4]], ['W', [1.6, 4.4], [9.4, 4.4]], ['T', 3.6, 2.7, V === undefined ? 'V = ?' : `V = ${N(V)} V`, '#e30613'], ['N', 5.5, 1], ['G', 5.5, 4.4]]);
const SU = [[12, 2, 6, 3, 6, 6, 2], [18, 6, 6, 3, 12, 4.5, 6], [30, 3, 6, 6, 12, 15, 3]];
const vS = ([E1, a, b, c, E2], p, q) => ((p ? E1 : 0) / a + (q ? E2 : 0) / c) / (1 / a + 1 / b + 1 / c);
actividad({ id: '3.3', unidad: 'Unidad III. Teoremas y potencia', tema: 'Superposición', titulo: 'Una a la vez',
  intro: 'Apaga todas las fuentes menos una y mide. Repite con la siguiente y al final suma.',
  logro: 'Separas el efecto de cada fuente y sabes por qué las potencias no se suman.',
  niveles: [
    ['Interruptores de fuentes', 'Control de fuentes', 'Consigue tres lecturas encendiendo y apagando fuentes.', 'Una fuente de voltaje apagada se convierte en cable. Los resistores no se tocan.', (() => {
      const op = [['1', 'Encendida', ''], ['0', 'Apagada: cable', ''], ['x', 'Retirada: hueco', '']], C = [12, 2, 6, 3, 6];
      const ver = obj => ({ p, q }) => { const h = [p, q].includes('x'), on = (p === '1') + (q === '1'), V = h ? null : vS(C, p === '1', q === '1'); return { html: h ? '<p class="nota">Al dejar un hueco también desconectas el resistor de esa rama. Ya es otro circuito.</p>' + supo(...C, p !== '0', q !== '0') : supo(...C, p === '1', q === '1', V), filas: [['Circuito', h ? 'Alterado' : 'Conservado', !h, 'Una fuente de voltaje apagada vale 0 V: se dibuja como cable, no como hueco.'], ['Fuentes encendidas', String(on)], ['Voltaje en 6 Ω', h ? 'No es válido' : N(V) + ' V', !h && Math.abs(V - obj) < 1e-9, `Se busca ${N(obj)} V. Cambia qué fuente está encendida.`]] }; };
      const g = [['p', 'Fuente de 12 V', op], ['q', 'Fuente de 6 V', op]];
      return simular([
        { t: 'Mide solo lo que aporta la fuente de 12 V', nota: 'La lectura debe ser de 6 V.', g, ver: ver(6), sol: { p: '1', q: '0' }, e: '6 y 3 Ω en paralelo son 2 Ω. Entonces 12 × 2/4 = 6 V.' },
        { t: 'Mide solo lo que aporta la fuente de 6 V', nota: 'La lectura debe ser de 2 V.', g, ver: ver(2), sol: { p: '0', q: '1' }, e: '2 y 6 Ω en paralelo son 1.5 Ω. Entonces 6 × 1.5/4.5 = 2 V.' },
        { t: 'Comprueba la suma con las dos encendidas', nota: 'Deben resultar 8 V.', g, ver: ver(8), sol: { p: '1', q: '1' }, e: '6 + 2 = 8 V: los efectos se suman.' }]); })()],
    ['Suma de efectos', 'Efectos sumados', 'Resuelve siete ejercicios.', 'Calcula cada contribución con su signo. La potencia va al final.', capturar([
      ...SU.slice(1).flatMap(C => { const [E1, a, b, c, E2, x, y] = C, pq = (m, n) => m * n / (m + n), r1 = pq(b, c), r2 = pq(a, b); return [
        { t: `Solo la fuente de ${E1} V`, html: supo(E1, a, b, c, E2, true, false), c: [['V′ (V)', x]], pista: `${b} y ${c} Ω quedan en paralelo: ${N(r1)} Ω.`, e: `${E1} × ${N(r1)}/${N(a + r1)} = ${N(x)} V.` },
        { t: `Solo la fuente de ${E2} V. Después suma`, html: supo(E1, a, b, c, E2, false, true), nota: `La otra fuente aportó ${N(x)} V.`, c: [['V″ (V)', y], ['V total (V)', x + y]], pista: `${a} y ${b} Ω quedan en paralelo: ${N(r2)} Ω.`, e: `${E2} × ${N(r2)}/${N(c + r2)} = ${N(y)} V. En total, ${N(x + y)} V.` }]; }),
      () => { const a = azar(3, 9), b = azar(1, 2); return { t: `Una fuente produce ${a} A en un resistor y otra, −${b} A`, c: [['Corriente total (A)', a - b]], pista: 'Suma con signo.', e: `${a} − ${b} = ${a - b} A.` }; },
      { t: 'Una fuente produce 3 A en un resistor de 2 Ω y otra, 1 A en el mismo sentido', c: [['Corriente total (A)', 4], ['Potencia real (W)', 32]], pista: 'Primero la corriente. Después I²·R.', e: '16 × 2 = 32 W. Sumar 18 + 2 = 20 W sería falso.' },
      { t: 'Con la fuente A sola hay 5 V en un resistor. La fuente A se duplica y la B no cambia', nota: 'B sola produce 3 V.', c: [['Voltaje total (V)', 13]], pista: 'Al duplicar la fuente se duplica su contribución.', e: '10 + 3 = 13 V.' }])],
    ['Reto final', 'Todas juntas', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Una fuente de voltaje apagada se dibuja como', 'Un cable', 'Un hueco', 'Un resistor', 'Una fuente de corriente', '0 V entre sus terminales.'],
      ['Una fuente de corriente apagada se dibuja como', 'Un circuito abierto', 'Un cable', 'Un resistor de 1 Ω', 'Una fuente de voltaje', '0 A por la rama.'],
      ['¿Qué no se puede sumar por partes?', 'La potencia', 'El voltaje', 'La corriente', 'Las contribuciones con signo', 'Depende del cuadrado.'],
      ['La superposición funciona porque el circuito es', 'Lineal', 'Simétrico', 'Pequeño', 'De corriente continua', 'Los efectos son proporcionales a las fuentes.'],
      ['Conviene usarla cuando', 'Se quiere saber cuánto aporta cada fuente', 'Hay seis fuentes y se pide un voltaje', 'Hay un LED', 'No hay fuentes', 'Es su especialidad.'],
      ['Contribuciones de 7 V y −2 V dan', '5 V', '9 V', '−5 V', '14 V', 'Se respeta el signo.']])]] });
})();
