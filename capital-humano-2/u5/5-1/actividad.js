(() => {
const { actividad, decidir, clasificar, cuestionario } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Remuneración', tema: 'Remuneración y desempeño', titulo: 'Lo que se paga se repite',
  intro: 'Un bono mal pensado enseña a hacer trampa. Detecta los incentivos peligrosos y diseña mejores.',
  logro: 'Relacionas la remuneración con el desempeño sin provocar efectos no deseados.',
  niveles: [
    ['Bonos bajo sospecha', 'Ojo con el bono', 'Revisa ocho incentivos.', 'Pregúntate cómo podría alguien hacer trampa.', clasificar(['Bien diseñado|Mide lo importante', 'Mal diseñado|Invita a la trampa'], [
      ['Pagar por pieza, aunque salga defectuosa', 1, 'Baja la calidad.'], ['Pagar por pieza aprobada', 0, 'Une cantidad y calidad.'], ['Bono si no se reportan accidentes', 1, 'La gente los ocultará.'], ['Bono por reportar riesgos y resolverlos', 0, 'Premia la prevención.'],
      ['Premiar la llamada más corta', 1, 'Se cuelga sin resolver.'], ['Bono por ventas y por meta de equipo', 0, 'Se comparte la información.'], ['Bono según una meta que nadie conoce', 1, 'Nadie sabe qué hacer.'], ['Bono mensual con reglas y medición claras', 0, 'Se entiende y llega pronto.']])],
    ['Política a la medida', 'Pago con sentido', 'Elige la política de tres empresas.', 'Decide la posición frente al mercado y el premio.', decidir([
      ['Laboratorio que busca científicas escasas', 'Todas las empresas las quieren.', [['Frente al mercado', [['Pagar por encima', '', 'Atrae talento escaso', 1], ['Pagar por debajo', '', 'Nadie acepta la oferta', 0]]], ['Premio', [['Por resultados de proyecto y calidad', '', 'Reconoce lo que controlan', 1], ['Por horas en el edificio', '', 'Premia la presencia', 0]]]], 'El talento escaso exige una oferta competitiva.'],
      ['Empresa nueva con poco dinero', 'Ofrece horarios libres y mucho aprendizaje.', [['Frente al mercado', [['Un poco por debajo, con flexibilidad real', '', 'Compensa con otra ventaja', 1], ['Muy por encima', '', 'Se queda sin dinero en seis meses', 0]]], ['Premio', [['Bono si se alcanza la meta anual de todos', '', 'Paga cuando hay recursos', 1], ['Bono fijo sin condiciones', '', 'Es sueldo con otro nombre', 0]]]], 'Pagar menos obliga a ofrecer otra ventaja y decirlo con claridad.'],
      ['Supermercado con buenas ventas y muchos defectos', 'Cada área culpa a la otra.', [['Frente al mercado', [['Igual al mercado', '', 'Mantiene costos y personal', 1], ['Muy por debajo', '', 'Aumenta la rotación', 0]]], ['Premio', [['Meta compartida de ventas y merma', '', 'Todas las áreas cooperan', 1], ['Concurso entre áreas', '', 'La culpa crece', 0]]]], 'Una meta compartida corrige la pelea entre áreas.']])],
    ['Reto final', 'Equidad', 'Cinco preguntas del subtema.', 'Haz las divisiones con calma.', cuestionario([
      ['¿Qué compara la equidad externa?', 'El sueldo con el mercado', 'Dos puestos internos', 'Dos personas del mismo puesto', 'Dos años', 'La interna compara puestos y la individual, personas.'],
      ['Gana 18 000 y el punto medio es 20 000. ¿Su posición?', '0.90', '1.11', '0.18', '2 000%', '18 000 ÷ 20 000 = 0.90.'],
      ['Dos personas tienen alto desempeño. ¿Quién recibe mayor porcentaje?', 'La que está más abajo del punto medio', 'La que ya está en el máximo', 'La más alta', 'La más antigua siempre', 'Así se acerca a su valor sin rebasar el rango.'],
      ['¿Qué necesita un buen pago por desempeño?', 'Meta clara, influencia y medición confiable', 'Secreto', 'Azar', 'Simpatía', 'Además, el premio debe llegar pronto.'],
      ['Según Adams, ¿qué comparan las personas?', 'Lo que aportan y reciben con lo de otros', 'Su estatura', 'Solo su título', 'El precio del producto', 'De ahí nace la sensación de justicia.']])]] });
})();
