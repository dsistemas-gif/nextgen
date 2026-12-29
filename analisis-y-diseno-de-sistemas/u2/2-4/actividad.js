(() => {
const { actividad, cuestionario, simular, barra } = DIN;
actividad({ id: '2.4', unidad: 'Unidad II. Modelado de procesos', tema: 'Procesos de marketing digital', titulo: 'Repara el embudo',
  intro: 'Miles entran y pocos compran. Encuentra dónde se van y prueba qué mejora rinde más.',
  logro: 'Calculas conversiones y eliges mejoras con datos.',
  niveles: [
    ['¿Dónde se van?', 'Detective del embudo', 'Diagnostica tres embudos.', 'Calcula cada tasa: personas de una etapa entre las de la anterior. Ubica la más baja y su causa probable.', (() => {
      const caso = (t, nota, et, causas, sol, e) => ({ t, nota, e, sol, g: [['p', 'Paso con la conversión más baja', et.slice(1).map(([n], i) => ['p' + i, `${et[i][0]} → ${n}`])], ['c', 'Causa que conviene investigar', causas]], ver: s => {
        const i = +s.p[1], tasa = et[i + 1][1] / et[i][1] * 100, min = Math.min(...et.slice(1).map((x, k) => x[1] / et[k][1])) * 100;
        return { html: et.map(([n, v]) => barra(n, v, et[0][1], v.toLocaleString('es-MX'))).join(''), filas: [['Conversión de ese paso', tasa.toFixed(0) + '%', Math.abs(tasa - min) < .01, 'Hay otro paso con una conversión menor.'], ['Conversión total', (et.at(-1)[1] / et[0][1] * 100).toFixed(1) + '%'], ['La causa corresponde a ese paso', s.c === sol.c ? 'Sí' : 'No', s.c === sol.c, 'Esa causa ocurre en otro momento del recorrido.']] }; } });
      return simular([
        caso('Tienda de playeras', 'Datos de una semana.', [['Visitas', 2000], ['Ven producto', 900], ['Carrito', 450], ['Pago', 45], ['Compra', 40]], [['foto', 'Fotos poco claras'], ['envio', 'El envío aparece hasta el final'], ['banco', 'El banco rechaza tarjetas']], { p: 'p2', c: 'envio' }, 'De 450 carritos solo 45 llegaron al pago: 10%.'),
        caso('Cursos en línea', 'Anuncio que lleva a una página de registro.', [['Clics', 1000], ['Leen la página', 800], ['Abren formulario', 400], ['Terminan formulario', 40]], [['largo', 'El formulario pide 14 datos'], ['anuncio', 'El anuncio no se entiende'], ['lento', 'La página tarda en abrir']], { p: 'p2', c: 'largo' }, 'Nueve de cada diez abandonan el formulario. Pide solo lo indispensable.'),
        caso('Correo de temporada', 'Una campaña a contactos con permiso.', [['Entregados', 3000], ['Abiertos', 1200], ['Hacen clic', 60], ['Compran', 15]], [['asunto', 'El asunto no llama la atención'], ['boton', 'El botón está al final y no dice qué ofrece'], ['precio', 'El precio cambió al pagar']], { p: 'p1', c: 'boton' }, 'Abren, pero solo 5% hace clic: el contenido del correo no lleva a la acción.')]); })()],
    ['Presupuesto limitado', 'Mejora rentable', 'Elige mejoras en tres casos.', 'Suma las mejoras que quieras sin pasar del presupuesto. Llega a la meta de compras.', (() => {
      const caso = (t, nota, base, ops, pres, meta, sol, e) => ({ t, nota: `${nota} Presupuesto: ${pres} pesos. Meta: ${meta} compras.`, e, sol: { m: sol }, g: [['m', 'Mejoras', ops.map(([k, n, c, i, v]) => [k, n, `${c} pesos. ${i ? 'Paso ' + i + ' sube a ' + v * 100 + '%' : 'Visitas suben a ' + v.toLocaleString('es-MX')}`]), true]], ver: s => {
        const x = [...base]; let g = 0; for (const k of s.m) { const o = ops.find(y => y[0] === k); g += o[2]; x[o[3]] = o[4]; }
        const c = [x[0]]; x.slice(1).forEach(r => c.push(c.at(-1) * r)); const f = Math.floor(c.at(-1) + 1e-6);
        return { html: ['Visitas', 'Carrito (paso 1)', 'Pago (paso 2)', 'Compra (paso 3)'].map((n, i) => barra(n, c[i], c[0], Math.floor(c[i] + 1e-6).toLocaleString('es-MX'))).join(''), filas: [['Gasto', g + ' pesos', g <= pres, 'Te pasaste del presupuesto.'], ['Compras estimadas', String(f), f >= meta, 'Todavía no llegas a la meta.']] }; } });
      return simular([
        caso('Café Lumbre', 'Hoy: 2 000 visitas, 15% agrega, 20% pasa al pago y 75% compra, es decir, 45 compras.', [2000, .15, .2, .75], [['ad', 'Más anuncios', 3000, 0, 2600], ['en', 'Mostrar el envío desde el producto', 800, 2, .3], ['bt', 'Animar el botón', 600, 1, .16]], 1500, 65, ['en'], 'Arreglar el paso roto rinde más que atraer gente a un camino roto.'),
        caso('Zapatería', 'Hoy: 1 000 visitas, 30% agrega, 50% pasa al pago y 40% compra, es decir, 60 compras.', [1000, .3, .5, .4], [['ad', 'Más anuncios', 2500, 0, 1400], ['pa', 'Agregar pago en tiendas', 1000, 3, .7], ['ft', 'Mejores fotos', 900, 1, .36]], 2000, 125, ['pa', 'ft'], 'Dos mejoras pequeñas se multiplican: 1 000 × 0.36 × 0.5 × 0.7 = 126.'),
        caso('Librería con buen sitio', 'Hoy: 500 visitas, 40% agrega, 70% pasa al pago y 90% compra, es decir, 126 compras.', [500, .4, .7, .9], [['ad', 'Más anuncios', 1500, 0, 900], ['re', 'Rediseño completo', 5000, 1, .45], ['pg', 'Otro botón de pago', 700, 3, .92]], 2000, 220, ['ad'], 'Cuando el embudo ya convierte bien, sí conviene traer más visitas.')]); })()],
    ['Reto final', 'Embudo reparado', 'Seis preguntas del subtema.', 'Haz las divisiones antes de contestar.', cuestionario([
      ['De 400 carritos se pagan 100. ¿Conversión?', '25%', '40%', '4%', '100%', '100 ÷ 400 = 0.25.'],
      ['¿Qué describe el modelo actual o as-is?', 'Lo que pasa hoy, con sus defectos', 'Lo que se desea', 'El presupuesto', 'El manual', 'Se dibuja antes del propuesto.'],
      ['¿Por qué se cambia una sola cosa a la vez?', 'Para saber qué produjo el resultado', 'Porque es más barato', 'Porque lo pide la ley', 'Para terminar antes', 'Si cambias tres, no sabrás cuál funcionó.'],
      ['¿Qué es una prueba A/B?', 'Comparar dos versiones con visitantes repartidos al azar', 'Un examen de dos partes', 'Probar dos servidores', 'Vender dos productos', 'Permite atribuir la diferencia a la versión.'],
      ['En BPMN, ¿cómo se representa una espera de 24 horas?', 'Con un evento de reloj', 'Con un rombo', 'Con un carril', 'Con una tarea roja', 'Los eventos se dibujan con círculos.'],
      ['Duplicas anuncios con un formulario roto. ¿Qué esperas?', 'Más gasto y casi las mismas ventas', 'El doble de ventas', 'Menos visitas', 'Que se repare solo', 'Se llena más un embudo que no convierte.']])]] });
})();
