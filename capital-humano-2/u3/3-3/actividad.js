(() => {
const { actividad, clasificar, cuestionario, simular, barra } = DIN;
actividad({ id: '3.3', unidad: 'Unidad III. Dotación de personal', tema: 'Reclutamiento', titulo: 'Mapa de candidatos',
  intro: 'Tres vacantes, tres presupuestos y muchos lugares donde buscar. Encuentra a la gente adecuada sin gastar de más.',
  logro: 'Eliges fuentes de reclutamiento según el puesto, el tiempo y el dinero.',
  niveles: [
    ['¿Dentro o fuera?', 'Explorador', 'Clasifica ocho fuentes.', 'Piensa si la persona ya trabaja en la empresa.', clasificar(['Interna|Ya trabaja aquí', 'Externa|Viene de fuera'], [
      ['Publicación de la vacante en el tablero de la empresa', 0, 'Se dirige al personal actual.'], ['Feria de empleo universitaria', 1, 'Atrae a recién egresados.'], ['Ascenso de una analista', 0, 'Es rápido y motiva.'], ['Servicio Nacional de Empleo', 1, 'Es un servicio público gratuito.'],
      ['Agencia especializada', 1, 'Busca perfiles difíciles y cobra por ello.'], ['Traslado desde otra sucursal', 0, 'La persona ya conoce la empresa.'], ['Conocido que recomienda un empleado', 1, 'El recomendado viene de fuera.'], ['Red profesional en línea', 1, 'Alcanza a personas de otras empresas.']])],
    ['Campaña con presupuesto', 'Dinero bien usado', 'Arma tres campañas.', 'Puedes elegir varias fuentes. Llega al número de candidatos aptos sin pasarte.', (() => {
      const F = { int: ['Publicación interna', 0, 1], ref: ['Recomendados', 4000, 3], uni: ['Universidad', 6000, 8], bol: ['Bolsa en línea', 8000, 10], age: ['Agencia especializada', 30000, 4] };
      const caso = (t, nota, meta, pres, util, sol, e) => ({ t, nota: `${nota} Presupuesto: ${pres.toLocaleString('es-MX').replace(/,/g, ' ')} pesos. Meta: ${meta} candidatos aptos.`, e, sol: { f: sol },
        g: [['f', 'Fuentes de la campaña', Object.entries(F).map(([k, [n, c]]) => [k, n, `${c.toLocaleString('es-MX').replace(/,/g, ' ')} pesos`]), true]],
        ver: s => { const c = s.f.reduce((a, k) => a + F[k][1], 0), n = s.f.reduce((a, k) => a + (util.includes(k) ? F[k][2] : 0), 0), no = s.f.filter(k => !util.includes(k)); return { html: barra('Candidatos aptos', n, Math.max(12, meta), String(n), n < meta), filas: [['Costo', c.toLocaleString('es-MX').replace(/,/g, ' '), c <= pres, 'Te pasaste del presupuesto.'], ['Candidatos aptos', `${n} de ${meta}`, n >= meta, 'No alcanzan los candidatos aptos.'], ['Fuentes que sirven', no.length ? 'No todas' : 'Todas', !no.length, `${no.map(k => F[k][0]).join(' y ')} no aporta gente para este puesto.`]] }; } });
      return simular([
        caso('Cinco practicantes de programación', 'Son puestos de entrada.', 15, 15000, ['uni', 'bol'], ['uni', 'bol'], 'Universidad y bolsa en línea suman 18 candidatos por 14 000 pesos. Una agencia no se justifica para puestos de entrada.'),
        caso('Líder de soporte', 'Debe conocer bien a los clientes actuales y empezar pronto.', 4, 5000, ['int', 'ref'], ['int', 'ref'], 'La fuente interna y los recomendados son rápidos y cuestan poco.'),
        caso('Especialista en ciberseguridad', 'Hay muy pocos en el país.', 7, 35000, ['ref', 'age'], ['ref', 'age'], 'Un perfil escaso puede justificar una agencia, porque está en contacto con quienes no buscan empleo.')]);
    })()],
    ['Reto final', 'Buen anuncio', 'Cinco preguntas del subtema.', 'Lee los números del embudo.', cuestionario([
      ['De 120 solicitudes cumplen 30. ¿Qué porcentaje pasa?', '25%', '30%', '40%', '12%', '30 ÷ 120 × 100 = 25.'],
      ['¿Qué riesgo tiene usar solo recomendados?', 'El equipo termina muy parecido', 'Son siempre malos', 'Es ilegal', 'Cuesta demasiado', 'Conviene combinar fuentes.'],
      ['¿Qué dato no puede faltar en un anuncio?', 'Tareas, sueldo o rango y horario', 'La edad máxima', 'El estado civil', 'El signo zodiacal', 'La información clara atrae a quien sí encaja.'],
      ['Desventaja de la promoción interna', 'Abre otra vacante y trae pocas ideas nuevas', 'Es muy cara', 'Es lenta', 'Desmotiva a todos', 'Ventajas: rapidez, costo y motivación.'],
      ['Se hacen 2 ofertas y se acepta 1. ¿Tasa de aceptación?', '50%', '1%', '200%', '20%', '1 ÷ 2 × 100 = 50.']])]] });
})();
