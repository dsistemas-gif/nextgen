(() => {
const { actividad, cuestionario, simular, capturar } = DIN;
actividad({ id: '2.5', unidad: 'Unidad II. Matrices y Sistemas de Ecuaciones Lineales', tema: 'Aplicaciones de sistemas', titulo: 'De la calle a la matriz',
  intro: 'Traduce una red de calles, una reacción y una mezcla. Después resuelve.',
  logro: 'Planteas sistemas a partir de principios de conservación e interpretas la solución.',
  niveles: [
    ['Arma el sistema', 'Traductor de problemas', 'Elige las ecuaciones de tres problemas.', 'Elige una ecuación por grupo. La tabla revisa si representa la situación.', (() => {
      const caso = (t, nota, gs, e) => ({ t, nota, e, sol: Object.fromEntries(gs.map((g, i) => ['g' + i, '0'])), g: gs.map(([n, bien, ...mal], i) => ['g' + i, n, barajado([[bien, '0'], ...mal.map((m, k) => [m, String(k + 1)])], i).map(([x, k]) => [k, x])]), ver: s => ({ filas: gs.map(([n, , ...mal], i) => [n, s['g' + i] === '0' ? 'Correcta' : 'No corresponde', s['g' + i] === '0', gs[i].msj]) }) });
      const barajado = (l, i) => l.map((x, k) => l[(k + i + 1) % l.length]);
      const g = (msj, ...x) => Object.assign(x, { msj });
      return simular([
        caso('Red de calles', 'Al crucero A entran 300 autos y salen x y y. Al crucero B entran x y 100, y salen 250.', [g('Todo lo que entra a A debe salir de A.', 'Crucero A', 'x + y = 300', 'x - y = 300', 'x + y + 300 = 0'), g('A B entran x y 100. Salen 250.', 'Crucero B', 'x + 100 = 250', 'x + 250 = 100', 'x = 350')], 'x = 150 y y = 150.'),
        caso('Reacción a N_2 + b H_2 → c NH_3', 'El número de átomos de cada elemento es igual antes y después.', [g('N_2 aporta 2 átomos y NH_3 contiene 1.', 'Nitrógeno', '2a = c', 'a = 2c', '2a = 3c'), g('H_2 aporta 2 átomos y NH_3 contiene 3.', 'Hidrógeno', '2b = 3c', '3b = 2c', 'b = c')], 'Con a = 1: c = 2 y b = 3.'),
        caso('Mezcla de 50 litros al 30%', 'Se combinan x litros al 20% y y litros al 45%.', [g('Los litros se suman.', 'Volumen total', 'x + y = 50', 'x + y = 30', '20x + 45y = 50'), g('La sustancia pura es 30% de 50 litros.', 'Sustancia pura', '0.20x + 0.45y = 15', '0.20x + 0.45y = 30', '0.65(x + y) = 50')], 'x = 30 litros y y = 20 litros.')]); })()],
    ['Resuelve y revisa', 'Solución con sentido', 'Calcula las soluciones de cinco problemas.', 'Escribe números con sentido en el contexto.', capturar([
      { t: 'Red: x + y = 300 ; x + 100 = 250', c: [['x =', 150], ['y =', 150]], pista: 'La segunda ecuación da x directamente.', e: 'Se reparten por igual.' },
      { t: 'Balancea a Al + b O_2 → c Al_2O_3 con los enteros más pequeños', c: [['a =', 4], ['b =', 3], ['c =', 2]], pista: 'a = 2c y 2b = 3c. Prueba con c = 2.', e: '4 Al + 3 O_2 → 2 Al_2O_3.' },
      { t: 'Mezcla: x + y = 50 ; 0.20x + 0.45y = 15', c: [['x =', 30], ['y =', 20]], pista: 'Sustituye x = 50 - y.', e: '10 + 0.25y = 15, entonces y = 20.' },
      { t: 'En un nodo entran 12 A. Salen i_1 e i_2, y i_1 es el triple de i_2', c: [['i_1 =', 9], ['i_2 =', 3]], pista: '3 i_2 + i_2 = 12.', e: 'La suma de lo que sale es 12 A.' },
      { t: 'Hay 35 vehículos entre autos y motos, con 110 ruedas', c: [['Autos', 20], ['Motos', 15]], pista: 'x + y = 35 ; 4x + 2y = 110.', e: '2x = 110 - 70 = 40.' }])],
    ['Reto final', 'Modelador', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['¿Qué se hace primero al plantear?', 'Definir las incógnitas y sus unidades', 'Calcular el determinante', 'Dibujar una parábola', 'Usar una calculadora', 'Sin eso, las ecuaciones no significan nada.'],
      ['¿Qué principio usa la ley de corrientes de Kirchhoff?', 'Lo que entra es igual a lo que sale', 'Todo se duplica', 'La corriente se pierde', 'Las corrientes son iguales', 'Es conservación de la carga.'],
      ['Un sistema da -4 camiones. Significa que', 'Hay que revisar datos o planteamiento', 'Se usan 4', 'Se usan 0', 'Es correcto', 'Una cantidad de camiones no puede ser negativa.'],
      ['¿Qué se conserva en una reacción química?', 'El número de átomos de cada elemento', 'El número de moléculas', 'El volumen', 'El color', 'Las moléculas cambian y los átomos no.'],
      ['Una red con una variable libre necesita', 'Medir un tramo más', 'Quitar una calle', 'Otro método', 'Nada, no tiene solución', 'Con ese dato se conocen todos los demás.'],
      ['Mezclar 1 litro al 10% con 1 litro al 30% da', '2 litros al 20%', '2 litros al 40%', '1 litro al 40%', '2 litros al 30%', 'Hay 0.4 litros de sustancia en 2 litros.']])]] });
})();
