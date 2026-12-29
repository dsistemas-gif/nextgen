(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '2.6', unidad: 'Unidad II. Entorno económico y empresarial', tema: 'El ciclo de funcionamiento de una empresa', titulo: 'El dinero da la vuelta',
  intro: 'Sigue a un billete por toda la empresa y descubre por qué un negocio que vende puede quedarse sin efectivo.',
  logro: 'Calculas el ciclo de efectivo y sabes cómo acortarlo.',
  niveles: [
  ['La vuelta completa', 'Ciclo claro', 'Ordena dos ciclos.', 'Elige lo que ocurre después.', ordenar([
    ['Una tienda que vende a crédito', 'La empresa tiene dinero para operar', 'El ciclo vuelve a empezar', 'No se puede cobrar lo que no se ha vendido.', [['Compra insumos al proveedor', 'Aquí se compromete el dinero.'], ['Produce las piezas', 'Los insumos se transforman.'], ['Guarda el producto en almacén', 'Son los días de inventario.'], ['Vende y entrega', 'Todavía no hay efectivo.'], ['Cobra al cliente', 'El dinero regresa.']]],
    ['Pasteles con anticipo', 'La clienta pide un pastel', 'La pastelería conserva la ganancia', 'Aquí el dinero entra antes.', [['Cobra 50% de anticipo', 'El cliente financia los ingredientes.'], ['Compra los ingredientes', 'Paga con el anticipo.'], ['Hornea y decora', 'No usa dinero propio.'], ['Entrega y cobra el resto', 'El ciclo termina el mismo día.']]]])],
  ['Días que cuestan', 'Ciclo corto', 'Mejora tres negocios.', 'Elige una acción y logra el ciclo que pide el caso.', simular([
    ['Nopalia con tiendas', 12, 30, 15, 15, 'cobro', 'Vender la mitad en línea baja el cobro promedio de 30 a 15 días.'], ['Ferretería El Clavo', 60, 5, 20, 20, 'inv', 'El problema es el inventario: 60 días en almacén.'], ['Imprenta Rápida', 5, 10, 0, 0, 'pago', 'Su inventario y su cobro ya son cortos. Falta que el proveedor le dé plazo.']].map(([t, i, c, p, meta, r, e]) => {
      const F = { cobro: ['Cobrar en la mitad del tiempo', () => [i, c / 2, p]], inv: ['Comprar menos y más seguido', () => [i * .5, c, p]], pago: ['Negociar 15 días más con el proveedor', () => [i, c, p + 15]] };
      return { t, nota: `Inventario ${i} días, cobro ${c} y pago ${p}. Ciclo actual: ${i + c - p}. Meta: ${meta} días o menos.`, e, sol: { a: r }, g: [['a', 'Una sola acción', Object.keys(F).map(k => [k, F[k][0], ''])]],
        ver: s => { const [x, y, z] = F[s.a][1](), n = x + y - z; return { html: barra('Inventario', x, 60, x + ' días') + barra('Cobro', y, 60, y + ' días') + barra('Pago', z, 60, z + ' días'), filas: [['Ciclo nuevo', `${x} + ${y} − ${z} = ${n} días`, n <= meta, `Quedan ${n} días y la meta es ${meta}. Actúa sobre el tramo más pesado.`]] }; } }; }))],
  ['Reto final', 'Efectivo en marcha', 'Seis preguntas del subtema.', 'Recuerda: inventario + cobro − pago.', cuestionario([
    ['Inventario 25, cobro 20 y pago 30. ¿Cuál es el ciclo?', '15 días', '75 días', '35 días', '−15 días', '25 + 20 − 30 = 15.'],
    ['¿Qué significa un ciclo negativo?', 'Cobra antes de pagar', 'Pierde dinero', 'No vende', 'Debe impuestos', 'Trabaja con dinero de sus proveedores.'],
    ['¿Qué es el capital de trabajo?', 'Recursos para operar en el corto plazo', 'El sueldo del dueño', 'El valor del local', 'La marca', 'Mantiene en marcha el ciclo.'],
    ['Uniformes Rivera ganó un contrato y no pudo pagar la nómina. ¿Por qué?', 'Cobraría 60 días después', 'Vendió poco', 'Subió el impuesto', 'Cambió de giro', 'Era rentable, pero no tenía efectivo.'],
    ['¿Qué ayuda más en un pedido grande?', 'Pedir un anticipo', 'Dar más crédito', 'Comprar de contado', 'Esperar', 'El cliente financia parte del ciclo.'],
    ['¿Por qué crecer consume efectivo?', 'Hay que producir antes de cobrar', 'Porque bajan las ventas', 'Porque sube el precio', 'Porque se cierra el banco', 'Más ventas a crédito requieren más capital de trabajo.']])]] });
})();
