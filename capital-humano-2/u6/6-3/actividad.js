(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '6.3', unidad: 'Unidad VI. Seguridad y salud', tema: 'Manejo de riesgos', titulo: 'Matriz de riesgos',
  intro: 'No todos los riesgos se atienden igual. Calcula cuáles urgen y elige el control que de verdad protege.',
  logro: 'Calificas riesgos y aplicas la jerarquía de controles.',
  niveles: [
    ['Del mejor al último', 'Jerarquía', 'Ordena los controles y una investigación.', 'Empieza por lo que quita el peligro.', ordenar([
      ['Jerarquía de controles', 'Se identifica un peligro', 'Se comprueba el riesgo que queda', 'Lo mejor es que el peligro ya no exista.', [['Eliminar el peligro', 'Es lo más eficaz.'], ['Sustituirlo por algo menos dañino', 'Por ejemplo, un producto menos tóxico.'], ['Aislarlo con ingeniería', 'Barandales y guardas.'], ['Organizar el trabajo', 'Señales, turnos y procedimientos.'], ['Usar equipo de protección personal', 'Es la última barrera.']]],
      ['Cinco porqués de una caída', 'Una persona se cayó', 'Se programa el mantenimiento del techo', 'Cada respuesta explica la anterior.', [['Porque el piso estaba mojado', 'Es la causa inmediata.'], ['Porque hay una gotera', 'Explica el agua.'], ['Porque el techo no se reparó', 'Explica la gotera.'], ['Porque nadie tiene a su cargo el mantenimiento', 'Es la causa de fondo.']]]])],
    ['Calcula y reduce', 'Control de riesgos', 'Trata tres riesgos.', 'Riesgo = probabilidad × gravedad. De 15 a 25 es alto, de 8 a 12 es medio y de 1 a 6 es bajo.', (() => {
      const caso = (t, nota, p, g, C, sol, e) => { const n = p * g, cl = x => x >= 15 ? 'Alto' : x >= 8 ? 'Medio' : 'Bajo'; return { t, nota: `${nota} Probabilidad ${p} y gravedad ${g}.`, e, sol: { n: cl(n), c: sol }, g: [['n', 'Nivel inicial', ['Bajo', 'Medio', 'Alto'].map(x => [x, x, ''])], ['c', 'Control', Object.entries(C).map(([k, [x]]) => [k, x, ''])]],
        ver: s => { const [x, p2, g2] = C[s.c], m = p2 * g2; return { html: barra('Antes', n, 25, String(n), n >= 15) + barra('Después', m, 25, String(m), m > 6), filas: [['Riesgo inicial', `${p} × ${g} = ${n}`], ['Nivel elegido', s.n, s.n === cl(n), 'Compara el resultado con los tres intervalos.'], ['Riesgo final', m ? `${p2} × ${g2} = ${m}` : 'El peligro desaparece', m <= 6, 'El riesgo sigue alto. Busca un control más arriba en la jerarquía.']] }; } }; };
      return simular([
        caso('Limpiar paneles en un techo', 'La persona sube cada semana.', 4, 5, { e: ['Dar un casco', 4, 5], l: ['Limpiar desde el piso con una extensión', 0, 0], c: ['Poner un cartel', 4, 5] }, 'l', 'Eliminar el trabajo en altura es mejor que protegerse de la caída.'),
        caso('Pegamento con vapores', 'Se usa en un cuarto cerrado dos veces al mes.', 3, 3, { s: ['Cambiarlo por uno a base de agua', 1, 2], m: ['Pedir que respiren poco', 3, 3], r: ['Rotar a la persona', 3, 3] }, 's', 'La sustitución baja la probabilidad y la gravedad.'),
        caso('Prensa que atrapa las manos', 'Se usa toda la jornada.', 5, 4, { g: ['Guarda con sensor que detiene la prensa', 1, 4], t: ['Guantes', 5, 4], a: ['Pedir más atención', 5, 4] }, 'g', 'La ingeniería protege aunque la persona se distraiga.')]);
    })()],
    ['Reto final', 'Riesgo bajo control', 'Cinco preguntas del subtema.', 'Multiplica y decide.', cuestionario([
      ['Probabilidad 3 y gravedad 4. ¿Nivel?', '12, medio', '7, bajo', '12, alto', '34, alto', 'De 8 a 12 es medio.'],
      ['¿Cuál es la última barrera?', 'El equipo de protección personal', 'Eliminar', 'Sustituir', 'La ingeniería', 'Depende de que se use bien siempre.'],
      ['Riesgo raro y fatal: 1 × 5. ¿Qué haces?', 'Controlarlo de todos modos', 'Ignorarlo', 'Esperar', 'Borrarlo de la matriz', 'Los peligros mortales se controlan siempre.'],
      ['¿Cuál es una causa de fondo?', 'Nadie tiene a su cargo el mantenimiento', 'Fue descuidado', 'Mala suerte', 'Era lunes', 'Explica por qué existía el peligro.'],
      ['¿Qué control es de ingeniería?', 'Un barandal', 'Un curso', 'Un casco', 'Un cartel', 'Separa a la persona del peligro.']])]] });
})();
