(() => {
const { actividad, cuestionario, simular, encontrar, ficha, barra } = DIN;
actividad({ id: '10.3', unidad: 'Unidad X. Plan de negocio', tema: 'Proyecciones financieras', titulo: 'Tres años adelante',
  intro: 'Una curva que sube sola no convence a nadie. Proyecta desde la capacidad y revisa los supuestos.',
  logro: 'Proyectas ventas con límites reales y detectas cifras sin sustento.',
  niveles: [
  ['El siguiente año', 'Proyección realista', 'Proyecta el siguiente año de tres negocios.', 'Aplica el crecimiento, revisa la capacidad y calcula la utilidad.', simular([['Nopalia', 30000, .2, 36000, 20, 520], ['Peluquería Rizo', 4000, .25, 4500, 120, 400], ['Taller de cerámica', 1000, .1, 1500, 300, 250]].map(([t, q, g, cap, c, f]) => {
    const d = Math.round(q * (1 + g)), v = Math.min(d, cap), u = v * c / 1000 - f, $ = x => x.toLocaleString('es-MX').replace(/,/g, ' ');
    return { t, nota: `Este año vendió ${$(q)} unidades. La demanda crecería ${Math.round(g * 100)}%. Capacidad: ${$(cap)}. Contribución: ${c} pesos por unidad. Fijos: ${f} 000.`, e: `Demanda: ${$(q)} × ${1 + g} = ${$(d)}. ${d > cap ? `La capacidad solo permite ${$(cap)}.` : 'Cabe en la capacidad.'} ${$(v)} × ${c} − ${f} 000 = ${$(u)} 000 pesos.`, sol: { v: String(v), u: String(u) },
      g: [['v', 'Unidades que puede vender', [...new Set([d, cap, q])].map(x => [String(x), $(x), ''])], ['u', 'Utilidad de operación', [...new Set([u, d * c / 1000 - f + (d > cap ? 0 : 80), v * c / 1000])].map(x => [String(x), $(x) + ' 000', ''])]],
      ver: s => ({ html: barra('Vendes', +s.v, Math.max(d, cap), $(+s.v), +s.v > cap) + barra('Capacidad', cap, Math.max(d, cap), $(cap)), filas: [['Unidades', $(+s.v), +s.v === v, 'Calcula la demanda y compárala con la capacidad. Se vende la cifra menor.'], ['Utilidad', $(+s.u) + ' 000', +s.u === u, 'Multiplica las unidades por la contribución y resta los fijos.']] }) }; }))],
  ['Supuestos en duda', 'Ojo de inversionista', 'Encuentra seis supuestos irreales en dos planes.', 'Toca lo que un inversionista cuestionaría.', encontrar([
    { t: 'App Vecina, primer año', bien: 'Es un supuesto razonable y explicado.', html: ficha([['Supuesto', 'Valor'], ['Usuarios', 'a:200 000 con 10 000 pesos de publicidad'], ['Conversión a pago', '2%, según una prueba con 500 personas'], ['Equipo', 'b:Dos personas atienden a todos los usuarios'], ['Precio', '49 pesos, como apps similares'], ['Impuestos', 'c:Cero, los veremos después'], ['Servidor', 'Aumenta por escalones con los usuarios']]),
      fallas: { a: { n: 'Costo imposible', e: 'Son cinco centavos por usuario.' }, b: { n: 'Capacidad ignorada', e: 'Cada persona atendería a 100 000.' }, c: { n: 'Egreso omitido', e: 'La utilidad se ve mayor de lo que es.' } } },
    { t: 'Fábrica de velas, tres años', bien: 'Este dato tiene sustento.', html: ficha([['Supuesto', 'Valor'], ['Ventas del año 1', 'Pedidos firmados más 10%'], ['Crecimiento', 'a:Se duplica cada año sin invertir'], ['Costo de la cera', 'Tres cotizaciones de este mes'], ['Costos fijos', 'b:Iguales con diez veces más producción'], ['Mercado', 'c:Con 1% de México basta'], ['Sueldo de la dueña', 'Incluido desde el primer mes']]),
      fallas: { a: { n: 'Crecimiento sin causa', e: 'Falta decir con qué equipo y qué clientes.' }, b: { n: 'Sin escalones', e: 'Harían falta personal, local y equipo.' }, c: { n: 'De arriba hacia abajo', e: 'No explica cómo se consigue a cada cliente.' } } }])],
  ['Reto final', 'Futuro calculado', 'Seis preguntas del subtema.', 'Cuida los porcentajes.', cuestionario([
    ['Ventas de 800 000 a 1 000 000. ¿Crecimiento?', '25%', '20%', '80%', '200%', '200 ÷ 800 = 25%.'],
    ['Proyectar de abajo hacia arriba parte de:', 'La capacidad y los clientes reales', 'El tamaño del país', 'Un deseo', 'La competencia', 'Es más defendible.'],
    ['¿Qué ocurre en un costo escalonado?', 'Salta al pasar cierto volumen', 'Baja con cada pieza', 'Nunca cambia', 'Depende del clima', 'Otro turno u otra máquina son ejemplos.'],
    ['Capacidad de 3 000 y demanda de 3 600. ¿Cuánto vendes?', '3 000', '3 600', '6 600', '600', 'La capacidad limita la venta.'],
    ['Una prueba común de quien evalúa es:', 'Reducir las ventas a la mitad', 'Duplicarlas', 'Borrar los costos', 'Cambiar el logotipo', 'Muestra si el negocio sobrevive.'],
    ['¿Para qué se publica la tabla de supuestos?', 'Para que otros revisen y prueben cambios', 'Para llenar páginas', 'Para ocultar errores', 'Por adorno', 'La transparencia da confianza.']])]] });
})();
