(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '1.6', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Medidas de rendimiento', titulo: 'Juez de velocidad',
  intro: 'Los anuncios presumen gigahercios. Tú vas a comparar tiempos y a descubrir quién termina primero.',
  logro: 'Calculas el tiempo de CPU, aplicas la ley de Amdahl y no te dejas llevar por un solo número.',
  niveles: [
    ['¿Qué parte cambia?', 'Causa y efecto', 'Clasifica nueve cambios.', 'Tiempo = instrucciones × CPI ÷ frecuencia. ¿Qué término modifica directamente cada cambio?', clasificar(['Instrucciones|Cuántas se ejecutan', 'CPI|Ciclos por instrucción', 'Frecuencia|Ciclos por segundo', 'Ninguno|El tiempo de CPU no cambia'], [
      ['Un algoritmo que hace la mitad de los pasos', 0, 'Se ejecutan menos instrucciones.'], ['Una caché con menos fallos', 1, 'Hay menos ciclos de espera.'], ['Pasar de 3 a 4 GHz', 2, 'Hay más ciclos por segundo.'], ['Un monitor más grande', 3, 'No participa en el cálculo.'], ['Un compilador que elimina código inútil', 0, 'Genera menos instrucciones.'],
      ['Mejor predicción de saltos', 1, 'Se pierden menos ciclos.'], ['Bajar el reloj para ahorrar batería', 2, 'Cada ciclo dura más.'], ['Cambiar el color del gabinete', 3, 'No afecta al procesador.'], ['Iniciar dos instrucciones por ciclo', 1, 'El promedio de ciclos por instrucción baja.']])],
    ['¿Quién termina primero?', 'Cronómetro justo', 'Elige el mejor equipo en tres casos.', 'Mira el tiempo de cada opción y decide con el requisito del cliente.', (() => {
      const f = x => x.toFixed(2) + ' s', eq = (t, nota, E, max, bien, e) => ({ t, nota, e, sol: { q: bien }, g: [['q', 'Equipo', E.map(([k, n, i, c, h, p]) => [k, n, `${i} mil millones de instrucciones, CPI ${c}, ${h} GHz, ${p.toLocaleString('es-MX').replace(/,/g, ' ')} pesos`])]], ver: ({ q }) => { const [, , i, c, h, p] = E.find(x => x[0] === q), T = i * c / h, mejor = Math.min(...E.filter(x => x[5] <= max).map(x => x[2] * x[3] / x[4])); return { filas: [['Tiempo de CPU', f(T), T <= mejor + 1e-9 || p > max, 'Hay una opción más rápida dentro del presupuesto.'], ['Precio', p.toLocaleString('es-MX').replace(/,/g, ' ') + ' pesos', p <= max, 'Se pasa del presupuesto.']] }; } });
      return simular([
        eq('El programa de nómina', 'Gana el que termine antes. Presupuesto: 10 000 pesos.', [['a', 'Equipo A', 2, 1.5, 3, 8000], ['b', 'Equipo B', 2.4, 1, 3, 8500], ['c', 'Equipo C', 2, 2, 4, 9000]], 10000, 'b', 'B ejecuta más instrucciones, pero su CPI es menor: 0.80 s contra 1.00 s.'),
        eq('El anuncio de 5 GHz', 'Un vendedor insiste en el de mayor frecuencia. Presupuesto: 15 000 pesos.', [['a', 'Turbo 5', 6, 2, 5, 14000], ['b', 'Sereno 3', 6, 1, 3, 12000], ['c', 'Medio 4', 6, 1.6, 4, 11000]], 15000, 'b', 'Con 3 GHz tarda 2.00 s y con 5 GHz tarda 2.40 s. El CPI hizo la diferencia.'),
        eq('El más rápido no siempre cabe', 'Hay que respetar 9 000 pesos.', [['a', 'Pro', 4, 0.8, 4, 16000], ['b', 'Plus', 4, 1.2, 4, 8800], ['c', 'Base', 4, 1.5, 3, 6000]], 9000, 'b', 'Pro es el más veloz y cuesta casi el doble. Dentro del presupuesto gana Plus.')]); })()],
    ['Reto final', 'Contra el engaño', 'Seis preguntas del subtema.', 'Detecta la trampa de cada afirmación.', cuestionario([
      ['Un anuncio dice: el doble de GHz es el doble de rápido. ¿Qué falta considerar?', 'El CPI y las instrucciones', 'El peso', 'La marca', 'El color', 'La frecuencia es solo un término de la ecuación.'],
      ['Una tarea baja de 20 s a 5 s. ¿Cuál es la aceleración?', '4', '15', '0.25', '25', '20 ÷ 5 = 4.'],
      ['Si solo se mejora el 50% de un programa, ¿cuál es la aceleración máxima?', '2', '50', '5', 'Infinita', 'La otra mitad tarda lo mismo.'],
      ['80% del programa se acelera 4 veces. ¿Cuál es la aceleración total?', '2.5', '4', '3.2', '0.8', '1 ÷ (0.2 + 0.2) = 2.5.'],
      ['Un banco abre más cajas. ¿Qué mejora?', 'La productividad', 'La frecuencia', 'El CPI', 'La duración de cada trámite', 'Se atiende a más personas por hora.'],
      ['¿Cuál es la mejor prueba antes de comprar?', 'Medir tus propios programas', 'Leer solo los GHz', 'Ver la caja', 'Contar las luces', 'El benchmark debe parecerse a tu trabajo.']])]] });
})();
