(() => {
const { actividad, cuestionario, azar, capturar, gauss } = DIN;
actividad({ id: '2.1', unidad: 'Unidad II. Sistemas de Ecuaciones Lineales', tema: 'Eliminación gaussiana', titulo: 'Escalera con pivote',
  intro: 'Construye una escalera de ceros, con el mejor pivote en cada escalón.',
  logro: 'Resuelves sistemas con eliminación, pivoteo y sustitución hacia atrás.',
  niveles: [
    ['Construye la escalera', 'Albañil de matrices', 'Escalona dos matrices.', 'Antes de eliminar, sube al pivote el número de mayor valor absoluto.', gauss([
      { t: 'Lleva el sistema a forma escalonada', nota: 'El mayor de la primera columna es 4.', m: [[1, 2, 1, 8], [2, 2, 3, 15], [4, 4, 2, 18]], meta: 'escalonada', sol: [['s', 1, 3], ['a', 2, 1, '-1/2'], ['a', 3, 1, '-1/4'], ['s', 2, 3]], pista: 'F1 ↔ F3. Después resta 1/2 y 1/4 del primer renglón.', e: 'De abajo hacia arriba: z = 3, y = 2, x = 1.' },
      { t: 'Aquí el primer pivote es cero', nota: 'Sin un intercambio no se puede empezar.', m: [[0, 2, 1, 7], [1, 1, 1, 6], [2, 4, -1, 7]], meta: 'escalonada', sol: [['s', 1, 3], ['a', 2, 1, '-1/2'], ['s', 2, 3], ['a', 3, 2, '1/2']], pista: 'F1 ↔ F3, luego F2 - 1/2·F1.', e: 'z = 3, y = 2, x = 1.' }])],
    ['Sube y comprueba', 'Sin residuo', 'Resuelve seis ejercicios.', 'Sustituye de abajo hacia arriba y revisa el residuo.', capturar([
      { t: '⟦4 4 2 | 18; 0 1 0.5 | 3.5; 0 0 2 | 6⟧', nota: 'Escribe la solución.', c: [['x =', 1], ['y =', 2], ['z =', 3]], pista: 'Empieza por 2z = 6.', e: 'y = 3.5 - 1.5 = 2 y x = (18 - 8 - 6)/4 = 1.' },
      { t: '⟦3 1 2; 6 5 1; -9 2 4⟧ ¿Qué número debe ser el primer pivote con pivoteo parcial?', c: [['Pivote', -9]], pista: 'Compara valores absolutos.', e: '|-9| es el mayor de la columna.' },
      () => { const p = azar(2, 5), m = azar(2, 4); return { t: `El pivote es ${p} y debajo hay un ${p * m}. ¿Cuál es el multiplicador?`, c: [['m =', m]], pista: 'Divide el elemento entre el pivote.', e: `${p * m}/${p} = ${m}.` }; },
      { t: '2x + y = 7, 4x - y = 5', c: [['x =', 2], ['y =', 3]], pista: 'Al sumar las ecuaciones se va y.', e: '6x = 12.' },
      { t: 'Residuo de x = 1, y = 1 en 3x + 2y = 6, x - y = 0', nota: 'Residuo: término independiente menos lo que se obtiene.', c: [['Ecuación 1', 1], ['Ecuación 2', 0]], pista: '6 - 5 y 0 - 0.', e: 'La primera ecuación todavía no se cumple.' },
      { t: 'Un sistema tarda 2 segundos. ¿Cuánto tarda uno con 10 veces más incógnitas?', c: [['Segundos', 2000]], pista: 'El costo crece con n^3.', e: '10^3 = 1000 veces más: unos 33 minutos.' }])],
    ['Reto final', 'Último escalón', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['La eliminación crea ceros', 'Debajo de la diagonal', 'En la diagonal', 'En la última columna', 'En todo el renglón', 'Después se sustituye hacia atrás.'],
      ['El pivoteo parcial intercambia', 'Renglones', 'Columnas', 'Signos', 'Incógnitas por números', 'Sube el de mayor valor absoluto.'],
      ['¿Por qué se evita un pivote muy pequeño?', 'Agranda el redondeo', 'Es más lento', 'Cambia la solución exacta', 'No tiene signo', 'Los multiplicadores se vuelven enormes.'],
      ['⟦0 0 0 | 5⟧ indica que el sistema', 'No tiene solución', 'Tiene solución única', 'Tiene infinitas soluciones', 'Está resuelto', 'Diría que 0 = 5.'],
      ['El residuo de la solución exacta es', 'Cero', 'Uno', 'El pivote', 'El determinante', 'b - Ax = 0.'],
      ['Si n se duplica, el trabajo se multiplica por', '8', '2', '4', '16', 'El costo es proporcional a n^3.']])]] });
})();
