(() => {
const { actividad, cuestionario, ordenar, simular, barra } = DIN;
actividad({ id: '5.1', unidad: 'Unidad V. Gerencia y procesos', tema: 'Planificación y toma de decisiones', titulo: 'Decide con método',
  intro: 'Decidir bien es un método, no un don. Ordena el proceso y califica opciones con criterios que pesan distinto.',
  logro: 'Comparas opciones con una matriz ponderada y puedes explicar por qué elegiste.',
  niveles: [
  ['Del problema a la revisión', 'Decisión en orden', 'Ordena dos procesos de decisión.', 'Elige siempre el paso que sigue.', ordenar([
    ['Un hotel con pocos huéspedes', 'La ocupación es de 45%', 'La empresa aprende de la decisión', 'Nadie elige una opción antes de comparar varias.', [['Definir el problema con datos', 'Falla la ocupación de lunes a jueves.'], ['Reunir información de huéspedes y competencia', 'Los datos orientan las opciones.'], ['Generar tres alternativas', 'Con una sola no hay decisión.'], ['Compararlas con criterios y pesos', 'El razonamiento queda a la vista.'], ['Elegir y poner en marcha un paquete ejecutivo', 'Se actúa con responsable y fecha.'], ['Revisar el resultado a los 60 días', 'Así se corrige a tiempo.']]],
    ['Del rumbo a la semana', 'Los socios se reúnen a planear', 'El equipo sabe qué hacer el lunes', 'Va del plazo más largo al más corto.', [['Fijar el objetivo a tres años', 'Es el plan estratégico.'], ['Elegir la meta de este año por área', 'Es el plan táctico.'], ['Repartir la meta en meses', 'El año se vuelve manejable.'], ['Escribir las tareas de la semana', 'Es el plan operativo.']]]])],
  ['Criterios que pesan', 'Matriz bien leída', 'Resuelve tres matrices ponderadas.', 'Calcula cada total: calificación por peso y suma. Elige el total más alto.', simular([
    ['¿Moto o camioneta?', [['Costo', .5], ['Capacidad', .3], ['Seguridad', .2]], { a: ['Moto', [9, 3, 4]], b: ['Camioneta', [4, 9, 9]], c: ['Bicicleta de carga', [10, 4, 5]] }, 'c'], ['¿Qué local rentar?', [['Paso de clientes', .5], ['Renta', .3], ['Estado', .2]], { a: ['Centro', [9, 4, 6]], b: ['Barrio', [6, 8, 9]], c: ['Plaza nueva', [7, 5, 10]] }, 'b'], ['¿Con qué proveedor?', [['Calidad', .4], ['Puntualidad', .4], ['Precio', .2]], { a: ['El más barato', [5, 6, 10]], b: ['El más cercano', [7, 9, 7]], c: ['El más famoso', [9, 6, 4]] }, 'b']].map(([t, cr, op, ok]) => {
      const tot = k => Math.round(op[k][1].reduce((a, v, i) => a + v * cr[i][1], 0) * 10) / 10;
      const vals = [...new Set([tot('a'), tot('b'), tot('c'), 9.1])].map(String);
      return { t, nota: 'Pesos: ' + cr.map(([n, p]) => `${n} ${Math.round(p * 100)}%`).join(', ') + '. Escala de 1 a 10.', e: `${op[ok][0]}: ` + op[ok][1].map((v, i) => `${v} × ${cr[i][1]}`).join(' + ') + ` = ${tot(ok)}. Es el total más alto.`, sol: { o: ok, v: String(tot(ok)) },
        g: [['o', 'Tu elección', Object.keys(op).map(k => [k, op[k][0], cr.map(([n], i) => `${n} ${op[k][1][i]}`).join(', ')])], ['v', 'Total de la opción elegida', vals.map(x => [x, x, ''])]],
        ver: s => ({ html: '<p class="etq">Calificación × peso</p>' + cr.map(([n, p], i) => barra(n, op[s.o][1][i] * p, 5, `${op[s.o][1][i]} × ${p}`)).join(''), filas: [['Total', s.v, +s.v === tot(s.o), 'Multiplica cada calificación por su peso y suma los tres productos.'], ['Elección', op[s.o][0], s.o === ok, 'Otra opción obtiene un total más alto. Calcula las tres.']] }) }; }))],
  ['Reto final', 'Buen criterio', 'Seis preguntas del subtema.', 'Piensa en plazos y consecuencias.', cuestionario([
    ['¿Qué plan abarca varios años?', 'Estratégico', 'Operativo', 'Táctico', 'Semanal', 'Fija el rumbo general.'],
    ['Calificaciones 8 y 6 con pesos de 70% y 30%. ¿Total?', '7.4', '7.0', '14', '6.6', '5.6 + 1.8 = 7.4.'],
    ['¿Cuál es una decisión reversible?', 'Probar un sabor una semana', 'Vender el único local', 'Firmar cinco años de renta', 'Cambiar de socios', 'Si falla, se vuelve atrás con poco costo.'],
    ['¿Qué error es el más común al decidir?', 'Saltar a la primera opción', 'Comparar demasiado', 'Anotar las razones', 'Revisar el resultado', 'Sin alternativas no hay comparación.'],
    ['¿Para qué sirve registrar una decisión?', 'Para aprender al comparar con el resultado', 'Para buscar culpables', 'Para no revisarla', 'Para alargar la junta', 'La memoria se acomoda. El registro no.'],
    ['Un plan de contingencia se prepara:', 'Antes de que ocurra el problema', 'Durante el problema', 'Después', 'Nunca', 'Se decide mejor con calma.']])]] });
})();
