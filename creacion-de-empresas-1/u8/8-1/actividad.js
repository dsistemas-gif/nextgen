(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '8.1', unidad: 'Unidad VIII. Contabilidad y costos', tema: 'Fundamentos de contabilidad', titulo: 'Todo cuadra',
  intro: 'La contabilidad tiene una regla de oro: siempre cuadra. Clasifica cuentas y comprueba la igualdad.',
  logro: 'Reconoces activo, pasivo y capital, y registras el doble efecto de una operación.',
  niveles: [
  ['Cada cuenta en su grupo', 'Cuentas claras', 'Clasifica once cuentas.', '¿Es algo que tienes, que debes, de los dueños o del periodo?', clasificar(['Activo|Lo que tiene', 'Pasivo|Lo que debe', 'Capital|De los dueños', 'Resultados|Del periodo'], [
    ['Dinero en el banco', 0, 'Es activo circulante.'], ['Deuda con el proveedor de harina', 1, 'Se paga a corto plazo.'], ['Aportación de una socia', 2, 'Pertenece a los dueños.'], ['Renta del mes', 3, 'Es un gasto del periodo.'], ['Horno', 0, 'Se usa por varios años.'], ['Clientes por cobrar', 0, 'Es un derecho de cobro.'], ['Préstamo bancario', 1, 'Se devuelve con intereses.'], ['Ventas de marzo', 3, 'Es un ingreso del periodo.'], ['Utilidades acumuladas', 2, 'Son ganancias no repartidas.'], ['Inventario de empaques', 0, 'Es un bien de la empresa.'], ['Comisiones a tiendas', 3, 'Es un gasto por vender.']])],
  ['La balanza', 'Todo cuadra', 'Registra tres operaciones.', 'Elige cómo queda cada parte. El activo debe ser igual a pasivo más capital.', simular([
    ['Comprar una mesa a crédito por 8 000', [50, 10, 40], [58, 18, 40], 'Sube el equipo y sube la deuda.'], ['Pagar 6 000 a un proveedor', [70, 26, 44], [64, 20, 44], 'Baja el banco y baja la deuda.'], ['Una socia aporta 15 000', [40, 12, 28], [55, 12, 43], 'Sube el banco y sube el capital.']].map(([t, a, b, por]) => {
      const N = ['Activo', 'Pasivo', 'Capital'], m = x => x + ' 000', dif = [8, 6, 15][[8, 6, 15].findIndex(d => N.some((_, i) => Math.abs(a[i] - b[i]) === d))];
      return { t, nota: `Antes: activo ${m(a[0])} = pasivo ${m(a[1])} + capital ${m(a[2])}.`, e: `${por} ${m(b[0])} = ${m(b[1])} + ${m(b[2])}.`, sol: { x0: String(b[0]), x1: String(b[1]), x2: String(b[2]) },
        g: N.map((n, i) => ['x' + i, n + ' después', [a[i] - dif, a[i], a[i] + dif].map(v => [String(v), m(v), v === a[i] ? 'Sin cambio' : v > a[i] ? 'Sube' : 'Baja'])]),
        ver: s => { const [x, y, z] = [+s.x0, +s.x1, +s.x2]; return { html: barra('Activo', x, 80, m(x)) + barra('Pasivo + capital', y + z, 80, m(y + z), x !== y + z), filas: [['Igualdad', `${m(x)} y ${m(y + z)}`, x === y + z, 'La balanza no cuadra. Cada operación mueve al menos dos cuentas.'], ['Operación', 'Registrada', x === b[0] && y === b[1] && z === b[2], 'La balanza cuadra, pero no describe esta operación.']] }; } }; }))],
  ['Reto final', 'Libros en orden', 'Seis preguntas del subtema.', 'Usa la ecuación contable.', cuestionario([
    ['Activo 150 000 y capital 90 000. ¿Cuánto se debe?', '60 000', '240 000', '90 000', '50 000', '150 000 − 90 000 = 60 000.'],
    ['Comprar de contado una computadora:', 'Cambia un activo por otro', 'Aumenta la deuda', 'Baja el capital', 'No se registra', 'Sube el equipo y baja el banco.'],
    ['La partida doble dice que cada operación:', 'Afecta al menos dos cuentas', 'Se anota dos veces igual', 'Vale el doble', 'Se paga dos veces', 'Por eso la igualdad se conserva.'],
    ['¿Qué hace la dueña que toma dinero de la caja sin anotar?', 'Mezcla sus bolsillos con los del negocio', 'Ahorra impuestos', 'Aumenta el capital', 'Paga a proveedores', 'Después no sabrá si el negocio gana.'],
    ['Un pasivo mayor que el activo significa:', 'Capital negativo', 'Mucha utilidad', 'Buen inventario', 'Más clientes', 'El negocio debe más de lo que tiene.'],
    ['¿Quién debe entender la contabilidad?', 'También quien dirige', 'Solo el contador', 'Solo el SAT', 'Nadie', 'Las decisiones son de quien dirige.']])]] });
})();
