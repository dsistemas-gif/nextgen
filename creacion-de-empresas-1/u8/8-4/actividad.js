(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '8.4', unidad: 'Unidad VIII. Contabilidad y costos', tema: 'Rentabilidad y análisis financiero', titulo: 'Salud financiera',
  intro: 'Las razones financieras son los signos vitales del negocio. Diagnostica a tres empresas.',
  logro: 'Calculas e interpretas liquidez, deuda y rentabilidad en conjunto.',
  niveles: [
  ['¿Qué responde cada razón?', 'Signos vitales', 'Clasifica nueve preguntas o datos.', '¿Qué grupo de razones lo responde?', clasificar(['Liquidez|Pagos cercanos', 'Endeudamiento|Quién lo financia', 'Rentabilidad|Cuánto deja'], [
    ['¿Alcanza para pagar a proveedores este mes?', 0, 'Compara activo y pasivo circulantes.'], ['¿Cuánto queda de cada peso vendido?', 2, 'Es el margen neto.'], ['¿Qué parte del negocio está financiada con deuda?', 1, 'Pasivo total entre activo total.'], ['Activo circulante ÷ pasivo circulante', 0, 'Es la razón circulante.'], ['Utilidad neta ÷ ventas', 2, 'Es el margen neto.'], ['Pasivo total ÷ activo total', 1, 'Mientras más alto, más riesgo.'], ['Utilidad anual ÷ inversión', 2, 'Es el rendimiento sobre la inversión.'], ['¿Conviene más que otra inversión?', 2, 'Se comparan rendimientos.'], ['Razón de 0.7 y nómina el viernes', 0, 'Es una alerta de pago.']])],
  ['Consultorio de empresas', 'Diagnóstico acertado', 'Diagnostica tres empresas.', 'Calcula las dos razones y elige el tratamiento.', simular([
    ['Ferretería Roble', 70, 100, 24, 200, 'liq', 'Es rentable, pero no cubre sus pagos cercanos.'], ['Mueblería Encino', 180, 60, 4, 200, 'mar', 'Tiene dinero y casi no gana en cada venta.'], ['Clínica Alma', 90, 45, 30, 150, 'ok', 'Paga sus deudas cercanas y conserva un buen margen.']].map(([t, ac, pc, u, v, d, por]) => {
      const r = Math.round(ac / pc * 10) / 10, m = Math.round(u / v * 100), D = { liq: ['Cobrar antes y negociar plazos', 'Mejora la liquidez'], mar: ['Revisar precios y costos', 'Mejora el margen'], ok: ['Crecer con medida', 'Está sana'] };
      return { t, nota: `En miles: activo circulante ${ac}, pasivo circulante ${pc}, utilidad neta ${u}, ventas ${v}. Referencia del caso: circulante mínimo de 1 y margen mínimo de 5%.`, e: `${ac} ÷ ${pc} = ${r}. ${u} ÷ ${v} = ${m}%. ${por}`, sol: { r: String(r), m: String(m), d },
        g: [['r', 'Razón circulante', [r, Math.round(pc / ac * 10) / 10, r + 1.2].map(x => { x = Math.round(x * 10) / 10; return [String(x), String(x), '']; })], ['m', 'Margen neto', [m, u, m * 2 + 5].map(x => [String(x), x + '%', ''])], ['d', 'Tratamiento', Object.keys(D).map(k => [k, ...D[k]])]],
        ver: s => ({ html: barra('Circulante', Math.min(+s.r, 3), 3, s.r, +s.r < 1) + barra('Margen', Math.min(+s.m, 50), 50, s.m + '%', +s.m < 5), filas: [['Circulante', s.r, +s.r === r, 'Divide el activo circulante entre el pasivo circulante.'], ['Margen', s.m + '%', +s.m === m, 'Divide la utilidad neta entre las ventas.'], ['Tratamiento', D[s.d][0], s.d === d, 'Busca cuál de las dos razones está por debajo de la referencia.']] }) }; }))],
  ['Reto final', 'Empresa sana', 'Seis preguntas del subtema.', 'Interpreta en conjunto.', cuestionario([
    ['Activo 500 000 y pasivo 200 000. ¿Endeudamiento?', '40%', '250%', '60%', '25%', '200 ÷ 500 = 40%.'],
    ['Utilidad anual 50 000 e inversión 200 000. ¿Rendimiento?', '25%', '4%', '50%', '15%', '50 ÷ 200 = 25%.'],
    ['Ambos ganan 50 000. Uno invirtió 200 000 y otro 2 millones. ¿Cuál rinde más?', 'El de 200 000', 'El de 2 millones', 'Rinden igual', 'No se puede saber', '25% contra 2.5%.'],
    ['Una liquidez muy alta puede indicar:', 'Dinero detenido', 'Quiebra segura', 'Pérdidas', 'Fraude', 'Conviene ponerlo a trabajar.'],
    ['Un margen bajo puede compensarse con:', 'Mucho volumen', 'Más deuda', 'Menos clientes', 'Más inventario', 'Así trabajan los supermercados.'],
    ['¿Con qué se comparan tus razones?', 'Con tu pasado y con tu giro', 'Con cualquier empresa', 'Con el clima', 'Con nada', 'Cada giro tiene cifras normales distintas.']])]] });
})();
