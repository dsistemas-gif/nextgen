const { iniciar, cuestionario, simulador, deslizar, calcular, tabla, barra } = INSUCO;
const man = (t, nota, bits, e) => ({ t, nota, e, sol: Object.fromEntries(bits.map((b, i) => ['b' + i, b ? 's' : 'b'])), grupos: bits.map((b, i) => ({ id: 'b' + i, n: `Bit ${i + 1}: ${b}`, fila: 1, ops: [{ k: 's', n: 'Sube' }, { k: 'b', n: 'Baja' }] })),
  evaluar(s) {
    const w = 360 / bits.length; let d = '', nrz = ''; bits.forEach((b, i) => { const v = s['b' + i], x = 20 + i * w; nrz += `${i ? 'L' : 'M'}${x} ${b ? 35 : 65}H${x + w}`; if (v) { const [a, z] = v === 's' ? [135, 95] : [95, 135]; d += `${d && s['b' + (i - 1)] ? 'L' : 'M'}${x} ${a}H${x + w / 2}V${z}H${x + w}`; } });
    const mal = bits.findIndex((b, i) => s['b' + i] !== (b ? 's' : 'b'));
    return { ok: mal < 0, msg: `Revisa el bit ${mal + 1}. En Ethernet, el 1 sube y el 0 baja a la mitad.`, vista: `<svg class="red" viewBox="0 0 400 150" role="img" aria-label="Señal NRZ y Manchester">${bits.map((b, i) => `<path d="M${20 + i * w} 22V145" stroke="#d9dadd" stroke-dasharray="4 4"/><text x="${20 + i * w + w / 2}" y="16" font-size="16" font-weight="800" text-anchor="middle" fill="#e30613">${b}</text>`).join('')}<path d="${nrz}" fill="none" stroke="#8b8d92" stroke-width="3"/><path d="${d}" fill="none" stroke="#e30613" stroke-width="4"/></svg><p class="nota">Gris: NRZ, el bit es el nivel. Rojo: tu Manchester, el bit es el cambio.</p>` };
  } });
const Q = [[4, 2, 'QPSK'], [16, 4, '16-QAM'], [64, 6, '64-QAM'], [256, 8, '256-QAM'], [1024, 10, '1024-QAM'], [4096, 12, '4096-QAM']], NEC = [8, 15, 22, 29, 35, 41];
const puntos = (n, ruido) => { const k = Math.sqrt(n), kk = Math.min(k, 32), paso = 180 / kk; let c = '', sd = 3; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647 - .5; for (let i = 0; i < kk; i++) for (let j = 0; j < kk; j++) c += `<circle cx="${(110 + paso * (i + .5) + rnd() * ruido).toFixed(1)}" cy="${(10 + paso * (j + .5) + rnd() * ruido).toFixed(1)}" r="${Math.max(1.4, Math.min(6, paso / 4)).toFixed(1)}" fill="#e30613"/>`; return `<svg class="red" viewBox="0 0 400 200" role="img" aria-label="Constelación">${`<rect x="105" y="5" width="190" height="190" fill="#fff" stroke="#8b8d92"/>`}${c}</svg>`; };
const aire = (t, nota, C, ini, meta, sol, e) => ({ t, nota, ini, sol, e, controles: C,
  evaluar(v) {
    const x = { ...ini, ...v }, snr = Math.round(48 - 20 * Math.log10(x.d)), i = Q.findIndex(q => q[0] == x.m), ok1 = snr >= NEC[i], r = ok1 ? Q[i][1] * 12 : 0;
    return { ok: ok1 && r >= meta, msg: !ok1 ? `${Q[i][2]} necesita ${NEC[i]} dB y tienes ${snr}. Los puntos se confunden.` : `La señal alcanza para más: llegas a ${r} Mbps y la meta es ${meta}.`, vista: puntos(Q[i][0], 260 / 10 ** (snr / 20)) + tabla([['Señal a ruido', snr + ' dB'], [`${Q[i][2]} necesita`, NEC[i] + ' dB', ok1], ['Bits por símbolo', Q[i][1]], ['Velocidad útil', r + ' Mbps', r >= meta]]) };
  } });
const dist = { id: 'd', n: 'Distancia al punto de acceso', min: 1, max: 40, paso: 1, u: 'm' }, mod = { id: 'm', n: 'Modulación', ops: Q.map(q => [q[0] + '', q[2]]) };
iniciar({
  id: '2.3', unidad: 'Unidad II. Capa física y medios de transmisión', tema: 'Tecnologías de la capa física (modulación, codificación)', titulo: 'Laboratorio de señales',
  intro: 'Convierte bits en señales con tus propias manos y descubre por qué el Wi-Fi baja la velocidad cuando te alejas.',
  logro: 'Ya puedes leer una señal Manchester y explicar por qué más puntos exigen menos ruido.',
  niveles: [
    { nombre: 'Dibuja Manchester', insignia: 'Codificador', resumen: 'Decide si cada bit sube o baja.', guia: 'Elige el cambio a la mitad de cada bit y mira cómo se forma la onda roja.', montar: simulador([
      man('Codifica 1 0 1 1', 'Empieza con cuatro bits.', [1, 0, 1, 1], 'Entre los dos unos seguidos, la señal baja en el borde para poder subir otra vez.'),
      man('Codifica 0 0 0 1 0', 'Tres ceros seguidos: el caso difícil para NRZ.', [0, 0, 0, 1, 0], 'NRZ se queda quieta con ceros repetidos. Manchester cambia en cada bit y conserva el ritmo.')]) },
    { nombre: 'Aléjate del punto de acceso', insignia: 'Domador de ruido', resumen: 'Ajusta distancia y modulación.', guia: 'Cada punto representa un grupo de bits. Con ruido, los puntos se mueven y se confunden. Los valores son un modelo simplificado.', montar: deslizar([
      aire('Estás a 20 metros: elige la modulación más rápida que funcione', 'La distancia es fija.', [mod], { d: 20, m: '4096' }, 72, { m: '64' }, 'A 20 metros la relación baja a 22 dB, justo lo que necesita 64-QAM. 16-QAM también funciona, pero entrega menos.'),
      aire('Logra al menos 96 Mbps', 'Mueve el equipo y cambia la modulación.', [dist, mod], { d: 30, m: '16' }, 96, { d: 6, m: '256' }, 'Al acercarte, la señal limpia permite 256 puntos: 8 bits por símbolo.'),
      aire('Usa 4096-QAM, la de Wi-Fi 7', '¿A qué distancia funciona?', [dist, mod], { d: 12, m: '256' }, 144, { d: 2, m: '4096' }, 'Solo funciona muy cerca. Por eso la velocidad anunciada casi nunca se ve al otro lado de la casa.')], { valor: 15 }) },
    { nombre: 'Límites del canal', insignia: 'Discípulo de Shannon', resumen: 'Calcula bits por símbolo y capacidades.', guia: 'Baudio es un símbolo por segundo. Los decibeles se convierten con potencias de 10.', montar: calcular([
      { t: 'Bits por símbolo', vista: tabla([['Modulación', '64-QAM'], ['Pista visual', '2 × 2 × 2 × 2 × 2 × 2 = 64']]), pide: 'Bits que lleva cada símbolo', r: 6, pista: '¿A qué potencia de 2 equivale 64?', e: 'log₂ 64 = 6 bits.' },
      { t: 'De baudios a bits', vista: tabla([['Símbolos', '10 millones por segundo'], ['Bits por símbolo', '6']]), pide: 'Velocidad en Mbps', r: 60, pista: 'Multiplica.', e: '10 × 6 = 60 Mbps.' },
      { t: 'Nyquist, sin ruido', vista: tabla([['Ancho de canal', '3000 Hz'], ['Niveles', '4 (2 bits)'], ['Fórmula', 'C = 2 × B × bits']]), pide: 'Velocidad en bps', r: 12000, tol: 1, pista: '2 × 3000 × 2.', e: '2 × 3000 × 2 = 12 000 bps.' },
      { t: 'Shannon, con ruido', vista: tabla([['Ancho de canal', '20 MHz'], ['Señal a ruido', '1000 veces (30 dB)'], ['log₂(1001)', '9.97']]), pide: 'Capacidad en Mbps', r: 199.4, tol: 1, pista: 'Multiplica 20 por 9.97.', e: '20 × 9.97 = 199 Mbps. Ningún ingenio lo supera.' }]) },
    { nombre: 'Reto final', insignia: 'Ingeniero de señales', resumen: 'Ocho preguntas del subtema.', guia: 'ASK, FSK y PSK toman su nombre de lo que cambia: amplitud, frecuencia y fase.', montar: cuestionario([
      { q: '¿Qué problema de NRZ resuelve Manchester?', o: ['Perder el ritmo con muchos bits iguales', 'Gastar demasiada energía', 'No poder usar cobre', 'Enviar datos cifrados'], e: 'Manchester cambia en cada bit y lleva su propio reloj.' },
      { q: '¿Qué cambia en FSK?', o: ['La frecuencia', 'La amplitud', 'La fase', 'El color del cable'], e: 'La F viene de frecuencia.' },
      { q: '¿Qué combina QAM?', o: ['Amplitud y fase', 'Frecuencia y tiempo', 'Voltaje y temperatura', 'Dos cables distintos'], e: 'Cada punto de la constelación tiene su propia amplitud y fase.' },
      { q: '¿Cuántos bits lleva cada símbolo de 4096-QAM?', o: ['12', '8', '4096', '10'], e: '2 elevado a 12 es 4096.' },
      { q: '¿Por qué tu equipo reduce la modulación al alejarse?', o: ['Para cometer menos errores con una señal más débil', 'Para ahorrar datos del plan', 'Porque cambia de contraseña', 'Porque el router se apaga'], e: 'Con menos puntos, hay más distancia entre ellos.' },
      { q: '¿Qué técnica envía varios colores de luz por una fibra?', o: ['WDM', 'TDM', 'NRZ', 'ASK'], e: 'Multiplexa por longitud de onda.' },
      { q: '¿Qué hace OFDM?', o: ['Divide el canal en muchas portadoras pequeñas', 'Reserva un cable por usuario', 'Elimina todo el ruido', 'Convierte luz en sonido'], e: 'La usan Wi-Fi, 4G y 5G porque resiste mejor los rebotes.' },
      { caso: 'Un proveedor promete superar el límite de Shannon con un amplificador especial.', q: '¿Qué respondes?', o: ['No es posible: el límite depende del ancho de canal y del ruido', 'Es posible si el amplificador es caro', 'Solo funciona con cables rojos', 'Shannon solo aplica al sonido'], e: 'Se puede mejorar la señal o ampliar el canal, pero no rebasar el límite resultante.' }]) }]
});
