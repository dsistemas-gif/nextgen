/* Dibujo 5.3. Inspector de cotas */
const { nivel, quiz, encontrar, calcular } = INSUCO;
const logro = 'Ya puedes revisar un plano y pedir la precisión justa.';
const cota = (id, x, y, w, t, e = '') => `<g data-h="${id}" ${e ? `data-e="${e}"` : ''}><rect x="${x}" y="${y}" width="${w}" height="34" rx="5" fill="#fff" stroke="#d9dadd"/><text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" font-size="20" font-weight="700" fill="#2b2b2e">${t}</text></g>`;
const lin = d => `<path d="${d}" stroke="#6b6d72" stroke-width="2" fill="none"/>`;
const plano = `<svg viewBox="0 0 520 430"><path d="M120 110H400V290H120z" fill="#f4f4f5" stroke="#2b2b2e" stroke-width="4"/><circle cx="180" cy="230" r="20" fill="#fff" stroke="#2b2b2e" stroke-width="3"/><circle cx="340" cy="230" r="20" fill="#fff" stroke="#2b2b2e" stroke-width="3"/><path d="M155 230h50M180 205v50M315 230h50M340 205v50" stroke="#6b6d72" stroke-dasharray="10 4 2 4"/>
${lin('M120 100V30M400 100V30M120 48H200M320 48H400')}${cota('', 210, 30, 100, '140', 'El largo total va fuera de la pieza.')}
${lin('M120 300V400M400 300V400M120 382H205M315 382H400')}${cota('rep', 210, 364, 100, '140')}
${lin('M180 300V345M120 330H128M172 330H180')}${cota('', 106, 312, 60, '30', 'Ubica el barreno desde el borde izquierdo.')}
${lin('M180 330H222M298 330H340M340 300V345')}${cota('', 222, 312, 76, '80', 'Distancia entre barrenos.')}
${lin('M194 216L225 172')}${cota('sin', 200, 138, 60, '20')}
${cota('den', 310, 138, 80, '15 mm')}
${lin('M410 110H480M410 290H480M462 110V180M462 226V290')}${cota('', 425, 185, 74, '90', 'La altura total está bien colocada.')}
${cota('raya', 10, 185, 92, '37.4999')}</svg>`;
const niveles = [
  nivel('Plano con trampa', 'Inspector', 'Encuentra cuatro errores de acotación.', 'La placa mide 140 × 90 mm y tiene dos barrenos de Ø20.', encontrar([
    { t: 'Toca las cotas que incumplen las reglas', html: plano, bien: 'Esta cota es correcta.', fallas: { rep: { n: 'Cota repetida', e: 'El largo ya aparece arriba. Cada medida se escribe una vez.' }, sin: { n: 'Falta el símbolo Ø', e: 'Un círculo se acota como 2 × Ø20.' }, den: { n: 'Mal ubicada y con unidades', e: 'No va dentro de la pieza y las unidades se indican en el cuadro de datos.' }, raya: { n: 'Precisión imposible', e: 'Cuatro decimales piden una exactitud que nadie necesita. Bastaría 37.5.' } } }], { valor: 8 })),
  nivel('Tolerancias', 'Metrólogo', 'Resuelve cuatro cálculos.', 'En cadena, los errores se suman. Desde una referencia común, no.', calcular([
    { t: 'La cota dice 45 ±0.2', vista: '<p class="total">45 ±0.2</p>', pide: 'Medida máxima aceptada', r: 45.2, tol: .001, pista: 'Suma la tolerancia.', e: '45.2 mm.' },
    { t: 'Seis tramos en cadena de 20 ±0.1', vista: '<p class="total">6 × 0.1</p>', pide: 'Error acumulado máximo (±)', r: .6, tol: .001, pista: 'Multiplica por el número de tramos.', e: '±0.6 mm en el último barreno.' },
    { t: 'Barreno de 12.0 a 12.1 y eje de 11.8 a 11.9', vista: '<p class="total">12.0 − 11.9</p>', pide: 'Holgura mínima en mm', r: .1, tol: .001, pista: 'Barreno más chico con eje más grande.', e: '0.1 mm.' },
    { t: 'Convierte 2.953 pulgadas', vista: '<p class="total">2.953 × 25.4</p>', pide: 'Milímetros', r: 75, tol: .05, pista: 'Multiplica por 25.4.', e: '75.0 mm: es la placa de la figura del libro.' }])),
  nivel('Reto final', 'Normalizador', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['En ASME, el texto de una cota suele ir:', ['Horizontal, en una interrupción de la línea', 'Sobre la línea y girado', 'Dentro de la pieza', 'En el cuadro de datos'], 'En ISO suele ir sobre la línea y alineado con ella.'],
    ['¿Qué tolera 30 ±0.05 que rechaza a 30.08?', ['Una variación de hasta 0.05 mm', 'Cualquier valor', 'Una variación de 0.08 mm', 'Solo 30 exacto'], '30.08 rebasa el máximo de 30.05.'],
    ['¿Por qué no pedir ±0.01 en todas las cotas?', ['Aumenta el costo sin mejorar la función', 'Es ilegal', 'No cabe en la hoja', 'Pesa más'], 'La precisión se paga con máquinas, tiempo e inspección.'],
    ['¿Desde dónde conviene acotar varios barrenos?', ['Desde una referencia común', 'Cada uno desde el anterior', 'Desde el margen de la hoja', 'Desde el título'], 'Así no se acumulan errores.'],
    ['El plano obliga al operario a sumar tres cotas para cortar. ¿Qué falta?', ['La cota total', 'Más color', 'Otra escala', 'Un globo'], 'Nadie debería calcular para fabricar.']]))];
INSUCO.iniciar({ id: "5.3", unidad: "Unidad V. Creación de dibujos de ingeniería", tema: "Acotación de dibujos según normas (ISO, ANSI)", titulo: "Inspector de cotas", intro: "Encuentra los errores de un plano, calcula tolerancias y reconoce las reglas de cada norma.", logro, niveles });
