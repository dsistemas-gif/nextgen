(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '2.3', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'Clasificación de las empresas', titulo: '¿Qué empresa es?',
  intro: 'Pon cada empresa en su lugar. Usa la regla oficial de México para calcular su tamaño.',
  logro: 'Clasificas empresas por sector y calculas su tamaño oficial.',
  niveles: [
  ['Tres sectores', 'Buen ojo', 'Clasifica nueve negocios.', '¿A qué sector pertenece?', clasificar(['Primario|Obtiene recursos', 'Secundario|Transforma', 'Terciario|Comercia o sirve'], [
    ['Cultivo de aguacate', 0, 'Obtiene un recurso natural.'], ['Fábrica de muebles', 1, 'Transforma madera.'], ['Clínica dental', 2, 'Presta un servicio.'], ['Tienda de abarrotes', 2, 'Comercia.'], ['Granja de pollos', 0, 'Es producción pecuaria.'], ['Taller que cose uniformes', 1, 'Transforma tela.'], ['Empresa de software', 2, 'Presta servicios.'], ['Pesca de camarón', 0, 'Extrae un recurso.'], ['Planta que embotella agua', 1, 'Procesa y envasa.']])],
  ['Regla oficial', 'Medidor', 'Calcula el tamaño de tres empresas.', 'Puntaje = trabajadores × 0.10 + ventas en millones × 0.90. Elige puntaje y tamaño.', simular([
    ['Papelería Trazo, comercio', 6, 3, 'com', [3.3, 9, 5.7], 'micro'], ['Despacho Lumbre, servicios', 8, 60, 'ser', [68, 54.8, 6.8], 'peq'], ['Fábrica Norte, industria', 180, 200, 'ind', [198, 380, 38], 'med']].map(([t, w, v, s, op, r]) => {
      const p = Math.round((w * .1 + v * .9) * 10) / 10, tope = { micro: 4.6, peq: s === 'com' ? 93 : 95, med: s === 'ind' ? 250 : 235 }, N = { micro: 'Micro', peq: 'Pequeña', med: 'Mediana' };
      return { t, nota: `${w} trabajadores y ventas anuales de ${v} millones de pesos.`, sol: { p: String(p), z: r }, e: `${w} × 0.10 + ${v} × 0.90 = ${p}. El tope de ${N[r].toLowerCase()} en su sector es ${tope[r]}.`,
        g: [['p', 'Puntaje', op.map(x => [String(x), String(x), ''])], ['z', 'Tamaño', Object.keys(N).map(k => [k, N[k], 'Tope de ' + tope[k]])]],
        ver: x => ({ filas: [['Por personal', `${w} × 0.10 = ${Math.round(w) / 10}`], ['Por ventas', `${v} × 0.90 = ${Math.round(v * 9) / 10}`], ['Tu puntaje', x.p, +x.p === p, 'Suma los dos renglones de arriba.'], ['Tamaño elegido', N[x.z], x.z === r, 'Busca el tope más pequeño que contenga el puntaje.']] }) }; }))],
  ['Reto final', 'Clasificador', 'Seis preguntas del subtema.', 'Haz las cuentas cuando haga falta.', cuestionario([
    ['¿Qué combina la regla oficial de tamaño?', 'Personal y ventas', 'Edad y ubicación', 'Utilidad y deuda', 'Clientes y marca', 'Pesa 10% el personal y 90% las ventas.'],
    ['¿Cuál es el tope de una microempresa?', '4.6', '10', '93', '250', 'Vale para todos los sectores.'],
    ['¿Qué porcentaje de establecimientos era micro en 2023?', '95.5%', '50%', '41.5%', '3.7%', 'Dato del INEGI con los Censos Económicos 2024.'],
    ['Comercio con 20 personas y 30 millones. ¿Qué tamaño tiene?', 'Pequeña', 'Micro', 'Mediana', 'Grande', '2 + 27 = 29, entre 4.6 y 93.'],
    ['Una empresa con capital del gobierno y de particulares es:', 'Mixta', 'Privada', 'Pública', 'Social', 'Combina los dos orígenes.'],
    ['¿Para qué sirve conocer el tamaño?', 'Para saber qué apoyos y comparaciones aplican', 'Para poner el precio', 'Para elegir el nombre', 'Para no pagar impuestos', 'Bancos y programas la piden.']])]] });
})();
