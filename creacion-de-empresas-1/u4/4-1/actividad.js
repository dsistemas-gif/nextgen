(() => {
const { actividad, cuestionario, simular, encontrar, ficha, lineas, barra } = DIN;
actividad({ id: '4.1', unidad: 'Unidad IV. Mercado', tema: 'Análisis inicial del mercado', titulo: 'Mide tu mercado',
  intro: 'Antes de vender hay que contar y preguntar bien. Corrige una encuesta y calcula el tamaño de tres mercados.',
  logro: 'Estimas un mercado paso a paso y detectas preguntas sesgadas.',
  niveles: [
  ['Encuesta bajo la lupa', 'Pregunta limpia', 'Encuentra seis errores en dos encuestas.', 'Toca cada parte que tenga un problema.', encontrar([
    { t: 'Encuesta de una panadería', bien: 'Esta parte está bien planteada.', html: lineas(['1. ¿Cada cuándo compras pan?', 'a:2. ¿Qué te parece nuestro delicioso pan?', '3. ¿Cuánto gastaste en pan la semana pasada?', 'b:4. ¿Te gusta el sabor y el precio?', '5. ¿Dónde lo compras normalmente?', 'c:6. Edad: 18 a 25, 25 a 35, 35 o más']),
      fallas: { a: { n: 'Pregunta sesgada', e: 'La palabra delicioso empuja la respuesta.' }, b: { n: 'Pregunta doble', e: 'El sabor puede gustar y el precio no.' }, c: { n: 'Rangos que se enciman', e: 'Quien tiene 25 años cabe en dos opciones.' } } },
    { t: 'Plan de aplicación', bien: 'Es una buena decisión.', html: ficha([['Decisión', 'Detalle'], ['Producto', 'Croquetas para perro'], ['Pregunta clave', '¿Qué marca compraste la última vez?'], ['Lugar', 'a:Solo en un parque para perros, para saber cuánta gente tiene mascota'], ['Muestra', 'b:Mis 15 amigos'], ['Prueba previa', 'Diez personas para detectar dudas'], ['Datos personales', 'c:Pedir nombre, dirección y sueldo']]),
      fallas: { a: { n: 'Lugar sesgado', e: 'Ahí casi todos tienen perro. No representa a la ciudad.' }, b: { n: 'Muestra a modo', e: 'Tus amistades no son el mercado y querrán apoyarte.' }, c: { n: 'Datos que no hacen falta', e: 'Incomodan y te obligan a protegerlos.' } } }])],
  ['Del total a la meta', 'Buen cálculo', 'Calcula tres mercados.', 'Elige cada cifra. El simulador muestra el recorrido.', simular([
    ['Nopalia en oficinas', 3000, .6, .25, 'personas', 2, 'bolsas al mes', [[1800, 600, 3000], [900, 450, 3600]]], ['Lavandería a domicilio', 5000, .4, .1, 'hogares', 1, 'hogares', [[500, 2000, 4000], [200, 500, 2000]]], ['Clases de natación', 8000, .15, .2, 'niños', 1, 'alumnos', [[1200, 1600, 800], [240, 1600, 120]]]].map(([t, tot, d, m, un, k, uf, op]) => {
      const disp = tot * d, meta = disp * k * m;
      return { t, nota: `Total: ${tot} ${un}. ${Math.round(d * 100)}% tiene la necesidad${k > 1 ? ` y cada quien compraría ${k} piezas al mes` : ''}. Esperas atender ${Math.round(m * 100)}% de esa demanda.`, e: `${tot} × ${d} = ${disp}${k > 1 ? ` × ${k}` : ''} y después × ${m} = ${meta} ${uf}.`, sol: { a: String(disp), b: String(meta) },
        g: [['a', 'Mercado disponible', op[0].map(x => [String(x), `${x} ${un}`, ''])], ['b', 'Mercado meta', op[1].map(x => [String(x), `${x} ${uf}`, ''])]],
        ver: s => ({ html: barra('Total', tot, tot, tot) + barra('Disponible', +s.a, tot, s.a) + barra('Meta', +s.b, tot, s.b), filas: [['Disponible', s.a, +s.a === disp, 'Multiplica el total por el porcentaje con la necesidad.'], ['Meta', s.b, +s.b === meta, 'Aplica tu porcentaje a la demanda disponible, no al total.']] }) }; }))],
  ['Reto final', 'Mercado medido', 'Seis preguntas del subtema.', 'Calcula y distingue.', cuestionario([
    ['¿Qué hace útil a un segmento?', 'Ser medible, alcanzable y suficiente', 'Ser secreto', 'Incluir a todos', 'Ser muy pequeño', 'Si no puedes alcanzarlo, no sirve.'],
    ['10 000 personas, 30% interesadas y 5% de meta. ¿Cuántas atiendes?', '150', '500', '3 000', '1 500', '10 000 × 0.30 × 0.05 = 150.'],
    ['Los censos del INEGI son una fuente:', 'Secundaria', 'Primaria', 'Interna', 'Dudosa', 'Ya existen antes de tu estudio.'],
    ['¿Quién compite con una botana de oficina?', 'También la fruta y no comer nada', 'Solo otra tostada', 'Nadie', 'El café molido', 'Los sustitutos resuelven la misma necesidad.'],
    ['¿Qué produce una muestra sesgada?', 'Decisiones equivocadas', 'Mejores precios', 'Más clientes', 'Menos costos', 'El error se traslada a la inversión.'],
    ['¿Por qué dudar de solo necesito 1% del mercado?', 'No explica cómo se consigue', 'Porque 1% es ilegal', 'Porque es mucho', 'Porque es exacto', 'Hay que llegar por canales y capacidad.']])]] });
})();
