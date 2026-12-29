(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '3.4', unidad: 'Unidad III. Dotación de personal', tema: 'Selección', titulo: 'Decisión con evidencia',
  intro: 'La buena espina no se puede calificar. La evidencia sí. Compara a tres finalistas y defiende tu elección.',
  logro: 'Aplicas una matriz ponderada y explicas por qué elegiste a alguien.',
  niveles: [
    ['El embudo', 'Proceso en orden', 'Ordena dos procesos.', 'Lo barato va primero y lo privado al final.', ordenar([
      ['Etapas de la selección', 'Llegan las solicitudes', 'La persona firma su contrato', 'El primer filtro es el más barato.', [['Revisar requisitos en el currículo', 'Filtro rápido.'], ['Aplicar la prueba técnica', 'Muestra el desempeño real.'], ['Hacer la entrevista estructurada', 'Compara conductas.'], ['Comprobar referencias', 'Con permiso del candidato.'], ['Presentar la oferta', 'Se confirma sueldo y fecha.']]],
      ['Preparar una entrevista estructurada', 'Tienes la descripción del puesto', 'Comparas calificaciones', 'Primero decide qué quieres medir.', [['Elegir las competencias clave', 'Salen de las tareas.'], ['Escribir las mismas preguntas para todos', 'Permite comparar.'], ['Definir la escala de calificación', 'Se hace antes de conocer a nadie.'], ['Entrevistar y anotar evidencia', 'Se registran hechos.']]]])],
    ['Matriz ponderada', 'Elección defendible', 'Elige en tres vacantes.', 'Reparte la importancia de los criterios según el puesto y elige a la persona con más puntos.', (() => {
      const P = { t: [['Técnica 60%, trato 20%, experiencia 20%', .6, .2, .2], 'Pesa más saber hacer'], c: [['Técnica 20%, trato 60%, experiencia 20%', .2, .6, .2], 'Pesa más tratar con gente'], e: [['Técnica 20%, trato 20%, experiencia 60%', .2, .2, .6], 'Pesan más los años'] };
      const N = { r: ['Rosa', 9, 6, 6], i: ['Iván', 6, 9, 7], m: ['Mar', 7, 6, 9] };
      const caso = (t, nota, p, quien, e) => ({ t, nota, e, sol: { p, q: quien }, g: [['p', 'Pesos', Object.entries(P).map(([k, [[n], d]]) => [k, n, d])], ['q', 'Finalista', Object.entries(N).map(([k, [n, a, b, c]]) => [k, n, `Técnica ${a}, trato ${b}, experiencia ${c}`])]],
        ver: s => { const w = P[s.p][0], tot = Object.entries(N).map(([k, n]) => [k, n[0], n[1] * w[1] + n[2] * w[2] + n[3] * w[3]]), mx = Math.max(...tot.map(x => x[2])); return { html: tot.map(([k, n, v]) => barra(n, v, 10, v.toFixed(1))).join(''), filas: [['Pesos', p === s.p ? 'Corresponden al puesto' : 'No corresponden', p === s.p, 'Vuelve a leer qué hará la persona casi todo el día.'], ['Elección', N[s.q][0], tot.find(x => x[0] === s.q)[2] === mx, 'Otra persona suma más puntos con esos pesos.']] }; } });
      return simular([
        caso('Programadora de sistemas críticos', 'Trabaja casi todo el día en código y sus errores son costosos.', 't', 'r', 'Rosa obtiene 5.4 + 1.2 + 1.2 = 7.8 con el criterio técnico al frente.'),
        caso('Responsable de atención a clientes', 'Atiende personas molestas y resuelve sus dudas.', 'c', 'i', 'Iván obtiene 1.2 + 5.4 + 1.4 = 8.0 porque el trato pesa más.'),
        caso('Supervisión de obra', 'Debe anticipar problemas que solo se aprenden con años de obra.', 'e', 'm', 'Mar obtiene 1.4 + 1.2 + 5.4 = 8.0. La misma persona no es la mejor para todos los puestos.')]);
    })()],
    ['Reto final', 'Selección justa', 'Cinco preguntas del subtema.', 'Piensa en qué se puede comprobar.', cuestionario([
      ['¿Qué método compara mejor a los candidatos?', 'La entrevista estructurada', 'La entrevista libre', 'La primera impresión', 'La foto', 'Todos responden lo mismo y se usa una sola escala.'],
      ['Prueba 50%, entrevista 30%, experiencia 20%. Notas 8, 9 y 6. ¿Total?', '7.9', '7.7', '8.5', '23', '4.0 + 2.7 + 1.2 = 7.9.'],
      ['¿Qué es validez?', 'Que la prueba mida lo que el puesto exige', 'Que sea larga', 'Que sea barata', 'Que la firme el director', 'La confiabilidad es que dé resultados consistentes.'],
      ['¿Qué prueba está prohibida?', 'La de embarazo', 'La técnica', 'La de idioma', 'La de manejo para un chofer', 'La Ley Federal del Trabajo la prohíbe.'],
      ['Pides una campaña completa para un cliente real. ¿Qué problema hay?', 'Es trabajo sin pago', 'Ninguno', 'Es muy corta', 'Es confiable', 'Usa un cliente ficticio y una prueba breve.']])]] });
})();
