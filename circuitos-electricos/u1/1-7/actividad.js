(() => {
const { actividad, cuestionario, simular, barra, N, azar, elige, capturar } = DIN;
const AWG = { 24: [84.2, 2], 22: [52.7, 3], 18: [20.9, 7], 14: [8.28, 15], 12: [5.21, 20] };
actividad({ id: '1.7', unidad: 'Unidad I. Conceptos básicos', tema: 'Conductores', titulo: 'El cable correcto',
  intro: 'El equipo está lejos y el cable cuesta. Elige el más delgado que cumpla los dos límites.',
  logro: 'Eliges un calibre por caída de voltaje y por corriente permitida.',
  niveles: [
    ['Cuatro instalaciones', 'Instalador', 'Elige el calibre más delgado que cumple.', 'La longitud cuenta de ida y vuelta. Los límites de corriente de esta actividad son ilustrativos: en una instalación real se consulta la norma.', (() => {
      const pr = { 24: 1, 22: 2, 18: 4, 14: 9, 12: 13 }, K = [24, 22, 18, 14, 12];
      const caso = (t, V, I, d, pc, e) => { const c = k => I * 2 * d * AWG[k][0] / 1000, ok = k => c(k) / V * 100 <= pc && I <= AWG[k][1], sol = K.find(ok); return { t, nota: `Fuente de ${V} V, ${I} A, a ${d} m. Caída máxima de ${pc}%.`, e, sol: { k: String(sol) }, g: [['k', 'Calibre', K.map(k => [String(k), 'AWG ' + k, `${AWG[k][0]} Ω por 1000 m, hasta ${AWG[k][1]} A, ${pr[k]} pesos por metro`])]], ver: ({ k }) => { k = +k; const x = c(k); return { html: barra('Voltaje que llega', V - x, V, N(V - x) + ' V', x / V * 100 > pc), filas: [['Caída', `${N(x)} V (${N(x / V * 100)}%)`, x / V * 100 <= pc, 'La caída es excesiva. Usa un cable más grueso.'], ['Corriente permitida', `${I} de ${AWG[k][1]} A`, I <= AWG[k][1], 'El cable se sobrecalentaría.'], ['Costo del par', `${2 * d * pr[k]} pesos`, !(ok(k) && k !== sol), 'Funciona, pero hay un calibre más delgado y barato que también cumple.']] }; } }; };
      return simular([
        caso('Sensor cercano', 12, .5, 5, 3, 'Con 0.5 A y 10 m de cable basta calibre 22. El 24 pierde 3.5%.'),
        caso('Cámara a 30 m', 12, 1, 30, 5, 'El calibre 14 pierde 0.5 V.'),
        caso('Motor junto a la fuente', 24, 10, 1, 5, 'La caída es mínima con cualquiera. Aquí manda la corriente.'),
        caso('La misma cámara a 24 V', 24, .5, 30, 5, 'Con el doble de voltaje circula la mitad de la corriente. Basta un calibre 18 en lugar del 14.')]); })()],
    ['Cuentas de caída', 'Metro por metro', 'Calcula seis caídas.', 'Usa la resistencia por cada 1000 m y el doble de la distancia.', capturar([
      () => { const d = elige([5, 10, 20, 25, 50]), i = azar(1, 4); return { t: `Par de cobre AWG 18 a ${d} m con ${i} A`, nota: '20.9 Ω por 1000 m.', c: [['Caída (V)', i * 2 * d * .0209]], pista: `La longitud total es de ${2 * d} m.`, e: `${i} × ${2 * d} × 0.0209 = ${N(i * 2 * d * .0209)} V.` }; },
      () => { const d = elige([10, 20, 50]), i = elige([.2, .5, 1]); return { t: `Par AWG 22 a ${d} m con ${i} A desde 24 V`, nota: '52.7 Ω por 1000 m.', c: [['Voltaje que llega (V)', 24 - i * 2 * d * .0527]], pista: 'Calcula la caída y réstala.', e: `Se pierden ${N(i * 2 * d * .0527)} V.` }; },
      { t: 'Un cable de 0.5 Ω en total lleva 4 A', c: [['Caída (V)', 2], ['Calor en el cable (W)', 8]], pista: 'V = I·R y P = I²·R.', e: 'El calor crece con el cuadrado de la corriente.' },
      { t: 'De 12 V se permite una caída de 5%', c: [['Caída máxima (V)', .6]], pista: '12 × 0.05.', e: 'Deben llegar al menos 11.4 V.' },
      { t: 'Un equipo de 24 W se alimenta con 12 V o con 48 V', c: [['Corriente a 12 V (A)', 2], ['Corriente a 48 V (A)', .5]], pista: 'I = P/V.', e: 'Con la cuarta parte de la corriente, el calor del cable baja a una dieciseisava parte.' },
      { t: 'La fuente da 12.0 V y llegan 11.2 V con 2 A', c: [['Resistencia del cable (Ω)', .4]], pista: 'Divide la caída entre la corriente.', e: '0.8/2 = 0.4 Ω.' }])],
    ['Reto final', 'Bien conectado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué calibre es más grueso?', 'AWG 12', 'AWG 14', 'AWG 18', 'AWG 24', 'La escala va al revés.'],
      ['La caída se calcula con', 'La ida y la vuelta', 'Solo la ida', 'La mitad de la distancia', 'El grosor del forro', 'La corriente recorre los dos alambres.'],
      ['La ampacidad cuida que', 'El cable no se sobrecaliente', 'El equipo reciba su voltaje', 'El cable sea barato', 'La fuente no se apague', 'La caída cuida el voltaje del equipo.'],
      ['¿Por qué se transporta energía a mayor voltaje?', 'Baja la corriente y con ella las pérdidas', 'Sube la corriente', 'El cable se enfría con volts', 'Los electrones son más ligeros', 'A igual potencia, I = P/V.'],
      ['El silicio es un', 'Semiconductor', 'Conductor', 'Aislante', 'Metal', 'Su conducción se puede controlar.'],
      ['¿Quién debe hacer una instalación de 127 V?', 'Personal calificado, según la norma', 'Cualquier estudiante', 'Quien tenga multímetro', 'Nadie', 'La NOM-001-SEDE establece los requisitos.']])]] });
})();
