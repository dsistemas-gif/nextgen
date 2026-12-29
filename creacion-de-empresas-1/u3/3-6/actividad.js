(() => {
const { decidir, actividad, cuestionario, simular, barra } = DIN;
actividad({ id: '3.6', unidad: 'Unidad III. Ideas de negocio', tema: 'Creación experimental del producto/servicio', titulo: 'Prueba mínima',
  intro: 'Construye lo mínimo, mídelo y aprende. Elige la prueba adecuada y lee los resultados sin engañarte.',
  logro: 'Diseñas experimentos pequeños con métrica y meta.',
  niveles: [
  ['La prueba más barata', 'Prototipo listo', 'Elige pruebas para tres proyectos.', 'Decide cómo probar y qué medir.', decidir([
    ['App para pedir comida en la escuela', 'El equipo quiere saber si la usarían.', [['¿Qué construye?', [['La app completa', 'Tarda meses antes de aprender algo.'], ['Pedidos por mensaje durante dos semanas', 'Aprende sin programar.']], 1], ['¿Qué mide?', [['Pedidos pagados por día', 'Es conducta real.'], ['Cuántos dicen que está padre', 'Es opinión.']], 0]], 'Un servicio manual prueba la demanda.'],
    ['Silla plegable para salas de espera', 'La duda es si la gente entiende cómo se abre.', [['¿Qué construye?', [['Un molde industrial', 'Es caro y difícil de cambiar.'], ['Una maqueta de cartón a tamaño real', 'Muestra si se entiende.']], 1], ['¿Qué mide?', [['Segundos que tardan en abrirla', 'Responde la duda.'], ['Color favorito', 'No responde la duda.']], 0]], 'Una maqueta responde si algo se entiende.'],
    ['Curso de repostería', 'La duda es si hay interés suficiente para abrir grupo.', [['¿Qué construye?', [['Una página con fecha y anticipo', 'Mide compromiso antes de rentar cocina.'], ['La cocina equipada', 'Invierte antes de saber.']], 0], ['¿Qué meta fija?', [['Ocho anticipos en diez días', 'Se decide con un número.'], ['La que resulte', 'Cualquier resultado parecerá bueno.']], 0]], 'La página de espera mide el interés con dinero.']])],
  ['Lee el resultado', 'Aprendizaje', 'Interpreta tres pruebas.', 'Calcula la conversión y decide.', simular([
    ['Lote piloto de Nopalia', 80, 36, 40, [45, 36, 40], 'La conversión supera la meta. La hipótesis se sostiene.'], ['Bebida de tamarindo', 60, 9, 30, [30, 15, 9], 'Queda en la mitad de la meta. Hay que cambiar algo.'], ['Curso en línea', 50, 15, 30, [15, 30, 35], 'Alcanza justo la meta. Se sigue y se mide otra vez.']].map(([t, a, b, m, op, e]) => {
      const p = Math.round(b / a * 100), D = { si: 'La hipótesis se sostiene', no: 'La hipótesis se rechaza' };
      return { t, nota: `${a} personas la probaron y ${b} compraron. La meta fijada antes era ${m}%.`, e, sol: { p: String(p), d: p >= m ? 'si' : 'no' }, g: [['p', 'Conversión', op.map(x => [String(x), x + '%', ''])], ['d', 'Lectura', Object.keys(D).map(k => [k, D[k], ''])]],
        ver: s => ({ html: barra('Tu resultado', +s.p, 100, s.p + '%') + barra('Meta', m, 100, m + '%'), filas: [['Cálculo', `${b} ÷ ${a}`, +s.p === p, 'Divide compras entre personas y multiplica por 100.'], ['Lectura', D[s.d], (s.d === 'si') === (p >= m), 'Compara con la meta que se fijó antes.']] }) }; }))],
  ['Reto final', 'Mínimo y viable', 'Seis preguntas del subtema.', 'Recuerda: crear, medir y aprender.', cuestionario([
    ['¿Para qué sirve un PMV?', 'Para aprender de clientes reales', 'Para impresionar', 'Para ganar premios', 'Para ahorrar impuestos', 'Es la versión más sencilla que enseña algo.'],
    ['¿Un PMV puede funcionar mal?', 'No, resuelve bien una sola cosa', 'Sí, no importa', 'Siempre falla', 'Solo si es caro', 'Mínimo no significa mal hecho.'],
    ['¿Cuándo se fija la meta?', 'Antes del experimento', 'Después de ver el resultado', 'Nunca', 'Al cierre del año', 'Evita acomodarla.'],
    ['¿Por dónde se planea el ciclo?', 'Por lo que quieres aprender', 'Por el logotipo', 'Por el precio de la máquina', 'Por la renta', 'Después se decide qué medir y qué crear.'],
    ['¿Qué mostró Dropbox antes de terminar su programa?', 'Un video', 'Una fábrica', 'Un libro', 'Una tienda', 'Con él comprobó el interés.'],
    ['20 personas prueban y 5 compran. ¿Conversión?', '25%', '5%', '20%', '40%', '5 ÷ 20 = 0.25.']])]] });
})();
