(() => {
const { actividad, cuestionario, ordenar, simular } = DIN;
actividad({ id: '3.2', unidad: 'Unidad III. Dotación de personal', tema: 'Planeación de RH', titulo: '¿Cuántos hacen falta?',
  intro: 'Contratar de menos agota y contratar de más quiebra. Calcula la plantilla justa.',
  logro: 'Calculas la necesidad neta de personal y decides cuándo empezar a contratar.',
  niveles: [
    ['El plan paso a paso', 'Planificador', 'Ordena dos planes.', 'Elige lo que sigue.', ordenar([
      ['Plan de personal', 'La empresa define su estrategia', 'Se revisa cada año', 'Primero se calcula lo que se requerirá.', [['Pronosticar la demanda', 'Cuántas personas pedirá el plan.'], ['Calcular la oferta interna', 'Quién quedará después de las salidas.'], ['Restar para obtener la brecha', 'Es la necesidad neta.'], ['Contratar, promover o capacitar', 'Es la acción que cierra la brecha.']]],
      ['Oferta interna de soporte', 'Hoy trabajan 10 personas', 'Quedan 7 y se comparan con la demanda', 'Empieza por calcular cuántas renuncias se esperan.', [['Multiplicar 10 por la rotación de 20%', 'Son 2 salidas.'], ['Restar las 2 salidas', 'Quedan 8.'], ['Restar un ascenso', 'Quedan 7.']]]])],
    ['Tres escenarios', 'Plantilla justa', 'Calcula la necesidad neta.', 'Necesidad neta = demanda − oferta interna. Oferta interna = plantilla − salidas − ascensos.', (() => {
      const caso = (t, carga, razon, pl, rot, asc, sel, sol, act, e) => ({ t, nota: `Carga: ${carga}. Una persona atiende ${razon}. Plantilla: ${pl}. Rotación: ${rot * 100}%. Ascensos a otra área: ${asc}.`, e,
        g: [['n', 'Necesidad neta', sel.map(x => [String(x), x < 0 ? `Sobran ${-x}` : x === 0 ? 'Nadie' : `Faltan ${x}`, ''])], ['a', 'Acción', act.map(([k, n, d]) => [k, n, d])]], sol,
        ver: s => { const d = carga / razon, o = pl - pl * rot - asc; return { filas: [['Demanda', `${carga} ÷ ${razon} = ${d}`], ['Oferta interna', `${pl} − ${pl * rot} − ${asc} = ${o}`], ['Tu resultado', s.n, s.n === sol.n, 'Resta la oferta interna a la demanda.'], ['Tu acción', act.find(a => a[0] === s.a)[1], s.a === sol.a, act.find(a => a[0] === s.a)[3]]] }; } });
      return simular([
        caso('Mesa de ayuda', 900, 60, 12, .25, 1, [3, 7, 4], { n: '7', a: 'c' }, [['e', 'Esperar', 'Contratar cuando falten', 'Contratar tarda y el servicio caerá.'], ['c', 'Contratar y capacitar con anticipación', 'Empezar antes de las salidas', '']], 'La demanda es 15 y la oferta interna 8. Faltan 7 y no 3, como parecía al mirar la plantilla de hoy.'),
        caso('Cobranza', 400, 50, 10, .2, 0, [-2, 0, 2], { n: '0', a: 'r' }, [['d', 'Despedir a dos ahora', 'Hoy hay diez personas', 'Las dos salidas previstas ya ajustan la plantilla.'], ['r', 'No cubrir las bajas previstas', 'La plantilla llega sola a 8', '']], 'La demanda es 8 y quedarán 8. Basta con no cubrir las bajas.'),
        caso('Captura de datos', 300, 100, 6, 0, 1, [-2, 2, 3], { n: '-2', a: 'r' }, [['r', 'Reubicar y capacitar', 'Llevarlas a áreas con vacantes', ''], ['d', 'Despedir de inmediato', 'Reducir hoy la nómina', 'El despido es la última opción.']], 'La demanda es 3 y la oferta 5. Sobran 2 personas que pueden ocupar vacantes de otra área.')]);
    })()],
    ['Reto final', 'Cuentas claras', 'Cinco preguntas del subtema.', 'Usa papel si lo necesitas.', cuestionario([
      ['400 cuentas y 50 por persona. ¿Cuántas personas?', '8', '10', '50', '6', '400 ÷ 50 = 8.'],
      ['Contratar tarda 45 días y capacitar 30. ¿Con cuánta anticipación empiezas?', '75 días', '45 días', '30 días', '15 días', 'Se suman los dos plazos.'],
      ['¿Qué es la necesidad neta?', 'Demanda menos oferta interna', 'Plantilla más rotación', 'Total de solicitudes', 'Número de ascensos', 'Puede ser positiva, cero o negativa.'],
      ['Hay suficientes personas, pero no saben usar el nuevo sistema. ¿Qué haces?', 'Capacitar', 'Contratar el doble', 'Despedir a todos', 'Nada', 'Falta habilidad y no cantidad.'],
      ['¿Qué error comete quien compara la demanda con la plantilla de hoy?', 'Contrata de menos', 'Contrata de más', 'Paga impuestos', 'Ninguno', 'Olvida las salidas previstas.']])]] });
})();
