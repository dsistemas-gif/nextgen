(() => {
const { actividad, clasificar, cuestionario, simular, encontrar, lineas, seguido } = DIN;
const PAR = [['m', 'μ', 'Un promedio'], ['p', 'p', 'Un porcentaje'], ['v', 'σ^2', 'La variación']], SIG = [['d', '≠', 'Cambió'], ['g', '>', 'Aumentó'], ['l', '<', 'Disminuyó']], nom = (l, k) => l.find(x => x[0] === k)[1];
const trad = (t, par, sig, val, e) => ({ t, g: [['a', '¿De qué parámetro habla?', PAR], ['b', '¿Qué signo lleva H_1?', SIG], ['c', '¿Cuántas colas?', [['1', 'Una', ''], ['2', 'Dos', '']]]], ver: s => ({ filas: [['H_0', `${nom(PAR, s.a)} = ${val}`, s.a === par, 'Piensa si la frase habla de un promedio, un porcentaje o la variación.'], ['H_1', `${nom(PAR, s.a)} ${nom(SIG, s.b)} ${val}`, s.b === sig, 'H_1 debe decir lo que se quiere demostrar.'], ['Colas', s.c === '1' ? 'Una' : 'Dos', (s.c === '2') === (s.b === 'd'), 'El signo ≠ pide dos colas. Los signos > y < piden una.']] }), sol: { a: par, b: sig, c: sig === 'd' ? '2' : '1' }, e });
actividad({ id: '3.5', unidad: 'Unidad III. Pruebas de hipótesis', tema: 'Formulación de hipótesis estadísticas', titulo: 'Traductor de hipótesis',
  intro: 'Una pregunta mal traducida da una respuesta inútil.',
  logro: 'Conviertes frases en hipótesis bien escritas.',
  niveles: [
    ['De la frase al símbolo', 'Primera traducción', 'Traduce cuatro frases.', 'Elige parámetro, signo y número de colas.', simular([
      trad('Un cliente reclama: el tiempo medio de entrega ya no es de 30 minutos', 'm', 'd', '30', 'No dice si subió o bajó. Por eso son dos colas.'),
      trad('El gerente sospecha que más de 10% de los pedidos llega tarde', 'p', 'g', '0.10', 'Es un porcentaje y se busca demostrar que es mayor.'),
      trad('El proveedor asegura que su máquina nueva varía menos que la anterior, cuya varianza es 4', 'v', 'l', '4', 'Varía menos significa una varianza menor.'),
      trad('Una dieta promete que el peso medio bajará de 80 kg', 'm', 'l', '80', 'Se quiere demostrar que el promedio es menor que 80.')])],
    ['¿Cuántas colas?', 'Colas ordenadas', 'Clasifica diez frases.', 'Busca la palabra que indica el sentido.', clasificar(['Cola izquierda|H_1 con <', 'Dos colas|H_1 con ≠', 'Cola derecha|H_1 con >'], [
      ['El gasto medio cambió', 1, 'No indica hacia dónde.'], ['Las pilas duran más de lo que dice la caja', 2, 'Más de lo anunciado.'], ['Menos de 3% de las piezas sale defectuosa', 0, 'Se busca un valor menor.'], ['La llenadora está desajustada', 1, 'Puede llenar de más o de menos.'], ['El curso redujo los errores', 0, 'Reducir es bajar.'],
      ['La app nueva aumentó las ventas', 2, 'Aumentar es subir.'], ['Los dos turnos rinden distinto', 1, 'No se dice cuál es mejor.'], ['La espera supera los 10 minutos', 2, 'Superar es ser mayor.'], ['El refresco contiene menos de 600 ml', 0, 'Se sospecha que falta producto.'], ['La temperatura media ya no es de 4 °C', 1, 'Puede haber subido o bajado.']])],
    ['Taller de corrección', 'Editor de hipótesis', 'Encuentra seis planteamientos mal hechos y responde seis preguntas.', 'Toca los renglones con error.', seguido(encontrar([
      { t: 'Hipótesis sobre un promedio', html: lineas(['H_0: μ = 25', 'a:H_0: x̄ = 25', 'H_1: μ > 25', 'b:H_1: μ = 25', 'H_1: μ ≠ 25', 'c:H_0: μ > 25']), fallas: { a: { n: 'Usa un estadístico', e: 'x̄ ya se conoce. Las hipótesis hablan de μ.' }, b: { n: 'Igual en H_1', e: 'El igual va en H_0.' }, c: { n: 'H_0 sin igual', e: 'H_0 debe incluir el valor de referencia con un igual.' } }, bien: 'Está bien escrita: usa un parámetro y el signo correcto.' },
      { t: 'Bitácora de un estudio de proporciones', html: lineas(['Pregunta: ¿más de 20% usa la app?', 'a:H_1: p < 0.20, porque se quiere probar que son más.', 'H_0: p = 0.20', 'α = 0.05, fijado antes de encuestar.', 'b:Vimos los datos y entonces elegimos la cola derecha.', 'c:H_0: p̂ = 0.23, que fue lo que salió en la muestra.']), fallas: { a: { n: 'Signo al revés', e: 'Para probar que son más, H_1 debe ser p > 0.20.' }, b: { n: 'Cola elegida al final', e: 'Elegirla después de ver los datos aumenta las falsas alarmas.' }, c: { n: 'Dato en lugar de referencia', e: 'La hipótesis usa p y un valor fijado antes, no el resultado de la muestra.' } }, bien: 'Este renglón es correcto.' }]), cuestionario([
      ['Las hipótesis se escriben con', 'Parámetros', 'Estadísticos', 'Datos', 'Valores p', 'Hablan de la población.'],
      ['Lo que el investigador quiere demostrar va en', 'H_1', 'H_0', 'α', 'El valor p', 'H_0 es lo que se pone a prueba.'],
      ['¿Cuál frase no se puede probar así?', 'El servicio es bonito', 'La espera pasa de 10 minutos', 'Menos de 5% reclama', 'La varianza aumentó', 'Falta un parámetro que se pueda medir.'],
      ['Si no sabes hacia dónde será el cambio, usa', 'Dos colas', 'Cola derecha', 'Cola izquierda', 'La que rechace', 'Así vigilas los dos lados.'],
      ['H_0: μ_1 = μ_2 también se escribe', 'μ_1 - μ_2 = 0', 'μ_1 - μ_2 = 1', 'x̄_1 = x̄_2', 'μ_1 · μ_2 = 0', 'La diferencia es cero.'],
      ['H_0 y H_1 deben ser', 'Contrarias', 'Iguales', 'Las dos ciertas', 'Las dos falsas', 'Si una es cierta, la otra no.']]))]] });
})();
