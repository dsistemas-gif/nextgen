(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '8.2', unidad: 'Unidad VIII. Contabilidad y costos', tema: 'Cálculo y control de costos', titulo: '¿Cuánto cuesta?',
  intro: 'Vender mucho no salva a un producto que pierde. Separa costos y encuentra cuánto hay que vender.',
  logro: 'Calculas contribución y punto de equilibrio en distintos negocios.',
  niveles: [
  ['Fijo o variable', 'Costos separados', 'Clasifica diez costos.', '¿Aumenta con cada unidad vendida?', clasificar(['Fijo|Se paga aunque no vendas', 'Variable|Cambia con cada unidad'], [
    ['Renta del local', 0, 'No depende de las ventas del mes.'], ['Harina', 1, 'Cada pieza usa más.'], ['Sueldo mensual', 0, 'Se paga completo.'], ['Comisión de la plataforma por venta', 1, 'Aparece con cada pedido.'], ['Bolsa y etiqueta', 1, 'Una por pieza.'], ['Honorarios fijos del contador', 0, 'Es una cuota mensual.'], ['Depreciación del horno por mes', 0, 'Se reparte en el tiempo.'], ['Envío pagado por el negocio', 1, 'Uno por pedido.'], ['Plan de internet', 0, 'Es el mismo cada mes.'], ['Leche para cada café', 1, 'Se consume al vender.']])],
  ['Punto de equilibrio', 'Ni pierde ni gana', 'Calcula tres negocios.', 'Contribución = precio − variable. Equilibrio = fijos entre contribución.', simular([['Cafetería', 40, 15, 30000, 1500], ['Lavado de autos', 120, 45, 27000, 400], ['Clases en línea', 300, 60, 12000, 40]].map(([t, p, v, f, q]) => {
    const c = p - v, e = f / c, u = q * c - f, $ = x => x.toLocaleString('es-MX').replace(/,/g, ' ');
    return { t, nota: `Precio ${p}, costo variable ${v} y costos fijos de ${$(f)} pesos al mes. Vende ${$(q)} unidades.`, e: `${p} − ${v} = ${c}. ${$(f)} ÷ ${c} = ${$(e)} unidades. ${$(q)} × ${c} − ${$(f)} = ${$(u)} pesos.`, sol: { c: String(c), e: String(e), u: String(u) },
      g: [['c', 'Contribución por unidad', [p + v, c, p].map(x => [String(x), x + ' pesos', ''])], ['e', 'Equilibrio mensual', [e, Math.round(f / p), Math.round(f / v)].map(x => [String(x), $(x) + ' unidades', ''])], ['u', 'Resultado del mes', [q * p - f, u, q * c].map(x => [String(x), $(x) + ' pesos', ''])]],
      ver: s => ({ html: barra('Equilibrio', +s.e, Math.max(+s.e, q), $(+s.e)) + barra('Ventas', q, Math.max(+s.e, q), $(q), q < +s.e), filas: [['Contribución', s.c, +s.c === c, 'Resta el costo variable al precio.'], ['Equilibrio', $(+s.e), +s.e === e, 'Divide los costos fijos entre la contribución y no entre el precio.'], ['Resultado', $(+s.u), +s.u === u, 'Multiplica unidades por contribución y resta los fijos.']] }) }; }))],
  ['Reto final', 'Costo controlado', 'Seis preguntas del subtema.', 'Haz las cuentas antes de elegir.', cuestionario([
    ['Precio 90 y costo variable 95. Vender más:', 'Aumenta la pérdida', 'La elimina', 'No cambia nada', 'Baja la renta', 'Cada unidad resta 5 pesos.'],
    ['Fijos 24 000 y contribución 40. ¿Equilibrio?', '600 unidades', '960 unidades', '60 unidades', '240 unidades', '24 000 ÷ 40 = 600.'],
    ['Vende 1 000 y su equilibrio es 800. ¿Margen de seguridad?', '20%', '25%', '80%', '200%', '200 ÷ 1 000 = 20%.'],
    ['Si suben los costos fijos, el equilibrio:', 'Sube', 'Baja', 'Queda igual', 'Desaparece', 'Hay más que cubrir con la misma contribución.'],
    ['¿Qué costos se revisan primero?', 'Los más grandes que el cliente no valora', 'Los más pequeños', 'Todos parejo', 'La calidad', 'Ahí hay más ahorro con menos daño.'],
    ['Después del equilibrio, cada unidad aporta:', 'Utilidad igual a su contribución', 'El precio completo', 'Nada', 'Pérdida', 'Los costos fijos ya están cubiertos.']])]] });
})();
