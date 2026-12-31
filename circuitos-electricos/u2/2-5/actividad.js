(() => {
const { actividad, cuestionario, simular, N, azar, capturar, esq } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Técnicas de análisis', tema: 'Ley de voltajes de Kirchhoff', titulo: 'La vuelta completa',
  intro: 'Sales de una esquina, recorres el lazo y regresas. Las subidas y las bajadas deben cancelarse.',
  logro: 'Escribes la LVK con signos correctos y obtienes la corriente del lazo.',
  niveles: [
    ['Signos en el camino', 'Buen caminante', 'Cierra tres lazos.', 'Empieza en la esquina inferior izquierda y recorre el lazo como las manecillas del reloj. La corriente se supone en el mismo sentido.', (() => {
      const caso = (E, a, F, op, b, I, e) => { const f = op ? -F : F, S = v => (v > 0 ? '+ ' : '− ') + Math.abs(v); return { t: op ? `Dos fuentes que se oponen: ${E} V y ${F} V` : `Dos fuentes que se ayudan: ${E} V y ${F} V`, e, sol: { v: String(E), a: '-', f: String(f), b: '-', i: String(I) },
        g: [['v', `Fuente de ${E} V`, [[String(E), `+${E}`, 'Sube'], [String(-E), `−${E}`, 'Baja']]], ['a', `Resistor de ${a} Ω`, [['+', `+${a}I`, 'Sube'], ['-', `−${a}I`, 'Baja']]], ['f', `Fuente de ${F} V`, [[String(F), `+${F}`, 'Sube'], [String(-F), `−${F}`, 'Baja']]], ['b', `Resistor de ${b} Ω`, [['+', `+${b}I`, 'Sube'], ['-', `−${b}I`, 'Baja']]], ['i', 'Corriente', [I - 1, I, I + 1, I + 2].map(x => [String(x), x + ' A', ''])]],
        ver: s => { const sa = s.a === '+' ? 1 : -1, sb = s.b === '+' ? 1 : -1, T = +s.v + sa * a * s.i + +s.f + sb * b * s.i; return { html: esq(10, 5.4, [['V', 1.7, 1, 1.7, 4.4, E + ' V', 'iz'], ['R', 1.7, 1, 8, 1, a + ' Ω'], op ? ['V', 8, 1, 8, 4.4, F + ' V', 'de'] : ['V', 8, 4.4, 8, 1, F + ' V', 'de'], ['R', 8, 4.4, 1.7, 4.4, b + ' Ω', 'ab'], ['F', 3.7, 2.3, 6, 2.3, 'Recorrido', 'ab'], ['N', 1.7, 4.4]]) + `<p class="etq" style="text-align:center">${S(+s.v)} ${sa > 0 ? '+' : '−'} ${a}(${s.i}) ${S(+s.f)} ${sb > 0 ? '+' : '−'} ${b}(${s.i}) = ${N(T)}</p>`, filas: [[`Fuente de ${E} V`, s.v > 0 ? 'Sube' : 'Baja', +s.v === E, 'Entras por el negativo y sales por el positivo.'], [`Resistor de ${a} Ω`, sa > 0 ? 'Sube' : 'Baja', sa < 0, 'Lo recorres a favor de la corriente.'], [`Fuente de ${F} V`, s.f > 0 ? 'Sube' : 'Baja', +s.f === f, op ? 'Entras por el positivo de esa fuente.' : 'Entras por el negativo de esa fuente.'], [`Resistor de ${b} Ω`, sb > 0 ? 'Sube' : 'Baja', sb < 0, 'Lo recorres a favor de la corriente.'], ['Suma del lazo', N(T) + ' V', Math.abs(T) < 1e-9, 'Los signos son correctos. Falta la corriente que hace cero la suma.']] }; } }; };
      return simular([
        caso(15, 2, 5, true, 3, 2, '15 − 2I − 5 − 3I = 0. Entonces 5I = 10 e I = 2 A.'),
        caso(9, 1, 3, false, 3, 3, '9 − I + 3 − 3I = 0. Entonces 4I = 12 e I = 3 A.'),
        caso(24, 4, 6, true, 5, 2, '24 − 4I − 6 − 5I = 0. Entonces 9I = 18 e I = 2 A.')]); })()],
    ['Lazos y puntos', 'Lazo cerrado', 'Resuelve seis cálculos.', 'Escribe la suma antes de despejar.', capturar([
      () => { const a = azar(2, 7), b = azar(2, 7), c = azar(1, 6); return { t: `Un lazo tiene una fuente de ${a + b + c} V y caídas de ${a} V y ${b} V`, c: [['Tercera caída (V)', c]], pista: 'La suma del lazo es cero.', e: `${a + b + c} − ${a} − ${b} = ${c} V.` }; },
      () => { const i = azar(1, 4), r = azar(2, 5), f = azar(2, 9); return { t: `Fuentes de ${f + i * r} V y ${f} V en oposición, con ${r} Ω en total`, c: [['Corriente (A)', i]], pista: 'Resta los voltajes.', e: `${i * r}/${r} = ${i} A.` }; },
      () => { const E = azar(4, 9) * 3, F = azar(1, 3); return { t: `Sube por una fuente de ${E} V y baja por un resistor con ${F} V`, nota: 'A es el punto de partida y B, el de llegada.', c: [['V_B − V_A (V)', E - F]], pista: 'Suma los cambios en orden.', e: `+${E} − ${F} = ${E - F} V.` }; },
      { t: 'Fuente: 24 V. Equipo: 21 V. Cable de ida: 0.4 V. Cable de regreso: 0.4 V', c: [['Voltaje perdido en el contacto (V)', 2.2]], pista: 'Lo que falta para completar 24 V.', e: '24 − 21 − 0.8 = 2.2 V en un contacto defectuoso.' },
      { t: 'Fuentes de 12 V y 3 V en oposición con 9 Ω en total', c: [['Corriente (A)', 1], ['Potencia que absorbe la de 3 V (W)', 3]], pista: 'La corriente entra por el positivo de la fuente de 3 V.', e: '9/9 = 1 A. La fuente menor se carga con 3 W.' },
      { t: 'Una fuente de 10 V, un resistor de 5 Ω y un interruptor abierto en serie', c: [['Voltaje en el resistor (V)', 0], ['Voltaje en el interruptor (V)', 10]], pista: 'No circula corriente.', e: 'Todo el voltaje aparece en el punto abierto.' }])],
    ['Reto final', 'Circuito cerrado', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La LVK expresa la conservación de', 'La energía', 'La carga', 'La corriente', 'La masa', 'Es energía por unidad de carga.'],
      ['Recorres una fuente del negativo al positivo. El cambio es', '+V', '−V', 'Cero', '−IR', 'Subes de potencial.'],
      ['Recorres un resistor contra la corriente. El cambio es', '+IR', '−IR', 'Cero', '+V de la fuente', 'Vas hacia mayor potencial.'],
      ['El voltaje entre dos puntos', 'No depende del camino elegido', 'Depende del camino más corto', 'Siempre es cero', 'Solo existe si hay un cable directo', 'Todos los caminos dan lo mismo.'],
      ['Dos baterías de 12 V y 3 V se oponen en un lazo.', 'La de 3 V se carga', 'La de 12 V se carga', 'Las dos entregan energía', 'No hay corriente', 'La corriente entra por su positivo.'],
      ['En una conexión floja se mide', 'Una caída que no debería existir', 'Siempre 0 V', 'Más voltaje que en la fuente', 'Una corriente infinita', 'Se detecta con el circuito trabajando.']])]] });
})();
