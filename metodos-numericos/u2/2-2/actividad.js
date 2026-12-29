(() => {
const { actividad, clasificar, cuestionario, seguido, capturar } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. Sistemas de Ecuaciones Lineales', tema: 'Factorización LU', titulo: 'Divide en dos triángulos',
  intro: 'Trabaja una vez y aprovecha el resultado muchas veces.',
  logro: 'Factorizas matrices y sabes cuándo conviene hacerlo.',
  niveles: [
    ['Arma L y U', 'Dos triángulos', 'Completa tres factorizaciones.', 'L guarda los multiplicadores. U es lo que queda después de eliminar.', capturar([
      { t: '⟦3 1; 6 6⟧ = ⟦1 0; m 1⟧ ⟦3 1; 0 u⟧', c: [['m =', 2], ['u =', 4]], pista: 'm = 6/3. Luego u = 6 - m · 1.', e: 'Al multiplicar se recupera la matriz.' },
      { t: '⟦2 3; 8 7⟧. Escribe m y el último pivote u', c: [['m =', 4], ['u =', -5]], pista: 'm = 8/2 y u = 7 - 4 · 3.', e: 'El determinante es 2 · (-5) = -10.' },
      { t: 'Multiplicadores de A = ⟦2 1 1; 4 5 4; 6 9 12⟧', c: [['m_{21} =', 2], ['m_{31} =', 3], ['m_{32} =', 2]], pista: 'Después de la primera columna quedan ⟦3 2⟧ y ⟦6 9⟧.', e: '4/2, 6/2 y luego 6/3.' },
      { t: 'Diagonal de U para esa misma matriz', nota: 'A = ⟦2 1 1; 4 5 4; 6 9 12⟧', c: [['u_{11} =', 2], ['u_{22} =', 3], ['u_{33} =', 5]], pista: '9 - 2 · 2 = 5.', e: 'det A = 2 · 3 · 5 = 30.' }])],
    ['Resuelve y decide', 'Ahorrador', 'Resuelve en dos pasos y clasifica seis casos.', 'Primero Ly = b hacia adelante. Después Ux = y hacia atrás.', seguido(capturar([
      { t: 'Resuelve Ly = b', nota: 'L = ⟦1 0; 2 1⟧, b = (5, 14).', c: [['y_1 =', 5], ['y_2 =', 4]], pista: 'y_2 = 14 - 2 · 5.', e: 'Es la sustitución hacia adelante.' },
      { t: 'Ahora resuelve Ux = y', nota: 'U = ⟦3 1; 0 4⟧, y = (5, 4).', c: [['x_1 =', 4 / 3], ['x_2 =', 1]], pista: 'x_2 = 1. Luego 3x_1 + 1 = 5.', e: 'x_1 = 4/3. Puedes comprobar con la matriz original.' },
      { t: 'n = 100. Una sustitución doble cuesta 2n^2. ¿Cuántas operaciones son?', c: [['Operaciones', 20000]], pista: '100^2 = 10 000.', e: 'Eliminar otra vez costaría unas 667 000.' }]), clasificar(['Conviene LU', 'Basta eliminar una vez'], [
      ['La misma matriz con 12 demandas mensuales', 0, 'Se factoriza una vez y se sustituye 12.'], ['Un solo sistema que no se repetirá', 1, 'Cuesta lo mismo.'], ['Un circuito fijo con fuentes que cambian', 0, 'Solo cambia el término independiente.'], ['Una matriz distinta en cada cálculo', 1, 'No hay nada que reutilizar.'], ['Calcular la inversa columna por columna', 0, 'Son n sistemas con la misma matriz.'], ['Refinar una solución con su residuo', 0, 'Se resuelve de nuevo con la misma matriz.']]))],
    ['Reto final', 'Factor clave', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['L es una matriz', 'Triangular inferior', 'Triangular superior', 'Diagonal', 'Simétrica', 'Tiene ceros arriba de la diagonal.'],
      ['U es', 'El resultado de la eliminación', 'La inversa de A', 'La identidad', 'La matriz de multiplicadores', 'La matriz escalonada.'],
      ['Con intercambios de renglones se cumple', 'PA = LU', 'A = PL', 'LU = 0', 'A = L + U', 'P registra los intercambios.'],
      ['El determinante se obtiene', 'Multiplicando la diagonal de U', 'Sumando la diagonal de L', 'Restando L y U', 'Con la última columna', 'Con un cambio de signo por cada intercambio.'],
      ['Cholesky se usa con matrices', 'Simétricas definidas positivas', 'Con ceros en la diagonal', 'No cuadradas', 'De orden 1', 'Cuesta la mitad que LU.'],
      ['El primer sistema que se resuelve es', 'Ly = b', 'Ux = b', 'Lx = y', 'Uy = x', 'Después, Ux = y.']])]] });
})();
