(() => {
const { actividad, cuestionario, simular, bits, barra } = DIN;
actividad({ id: '3.6', unidad: 'Unidad III. Sistemas de memoria', tema: 'RAID', titulo: 'Disco caído',
  intro: 'Un disco dejó de responder. Si el arreglo está bien diseñado, nadie lo notará. Diséñalo y rescata los datos.',
  logro: 'Calculas la capacidad de un arreglo y recuperas datos con paridad.',
  niveles: [
    ['Diseña el arreglo', 'Arquitecto RAID', 'Configura arreglos para tres clientes.', 'Todos los discos son de 4 TB. Mira la capacidad útil y las fallas que resiste.', (() => {
      const D = [2, 3, 4, 6], R = { 0: [2, n => n, n => 0], 1: [2, n => 1, n => n - 1], 5: [3, n => n - 1, n => 1], 6: [4, n => n - 2, n => 2], 10: [4, n => n / 2, n => 1] };
      const caso = (t, nota, cap, fal, max, no, sol, e) => ({ t, nota, e, sol, g: [['r', 'Nivel', [['0', 'RAID 0', 'División'], ['1', 'RAID 1', 'Espejo'], ['5', 'RAID 5', 'Una paridad'], ['6', 'RAID 6', 'Dos paridades'], ['10', 'RAID 10', 'Espejo y división']]], ['n', 'Discos de 4 TB', D.map(n => [String(n), n + ' discos', ''])]], ver: ({ r, n }) => { n = +n; const [min, c, f] = R[r]; if (n < min) return { filas: [['Discos', n, false, `RAID ${r} necesita al menos ${min} discos.`]] }; const u = c(n) * 4; return { html: barra('Capacidad útil', u, 24, u + ' TB', u < cap), filas: [['Fallas que siempre resiste', f(n), f(n) >= fal, 'Con esa falla se perderían los datos.'], ['Capacidad', u + ' de ' + cap + ' TB', u >= cap, 'Falta espacio.'], ['Discos', n, n <= max, 'El gabinete solo admite ' + max + ' discos.'], ...(no ? [['Escritura aleatoria', '56'.includes(r) ? 'Lenta por la paridad' : 'Rápida', !'56'.includes(r), 'La base de datos escribe sin parar y la paridad la frena.']] : [])] }; } });
      return simular([
        caso('Archivos de una escuela', 'Pide 12 TB, resistir una falla y usar máximo 4 discos.', 12, 1, 4, false, { r: '5', n: '4' }, 'RAID 5 con cuatro discos da 12 TB útiles.'),
        caso('Expedientes de un hospital', 'Pide 16 TB y seguir a salvo aunque fallen dos discos. Máximo 6.', 16, 2, 6, false, { r: '6', n: '6' }, 'Seis discos con doble paridad dan 16 TB.'),
        caso('Base de datos de una tienda', 'Pide 8 TB, resistir una falla y escribir rápido. Máximo 4 discos.', 8, 1, 4, true, { r: '10', n: '4' }, 'RAID 10 no calcula paridad y escribe con rapidez.')]); })()],
    ['Rescate con paridad', 'Salvador de datos', 'Calcula cuatro bloques con XOR.', 'XOR da 1 cuando hay una cantidad impar de unos en la columna.', (() => {
      const x = (t, filas, sol, e) => ({ t, nota: filas, sol, grupos: [['Bloque que falta', 8]], lee: b => { const m = [...b].findIndex((v, i) => v !== sol[i]); return `Revisa la columna ${m + 1}, contando desde la izquierda.`; }, pista: 'Trabaja una columna a la vez y cuenta los unos.', e });
      return bits([
        x('Calcula la paridad de dos discos', 'Disco 1: 11001010. Disco 2: 10100110.', '01101100', 'Donde los bits son distintos hay un 1.'),
        x('Calcula la paridad de tres discos', 'Disco 1: 10100110. Disco 2: 01110001. Disco 3: 00011100.', '11001011', 'Es el ejemplo del libro.'),
        x('Falló el disco 2: recupéralo', 'Disco 1: 10100110. Disco 3: 00011100. Paridad: 11001011.', '01110001', 'El mismo cálculo devuelve el dato perdido.'),
        x('Falló el disco 1: recupéralo', 'Disco 2: 00001111. Disco 3: 01010101. Paridad: 11110000.', '10101010', 'El arreglo siguió trabajando sin él.')]); })()],
    ['Reto final', 'Continuidad', 'Seis preguntas del subtema.', 'Distingue continuidad y respaldo.', cuestionario([
      ['Seis discos de 2 TB en RAID 5. ¿Cuánto espacio útil hay?', '10 TB', '12 TB', '8 TB', '6 TB', '(6 − 1) × 2 = 10.'],
      ['¿Qué nivel pierde todo si falla un disco?', 'RAID 0', 'RAID 1', 'RAID 6', 'RAID 10', 'No guarda redundancia.'],
      ['Un virus cifró un RAID 1. ¿Qué ocurrió con el espejo?', 'También quedó cifrado', 'Se salvó', 'Eliminó el virus', 'Se desconectó', 'El cambio se copia de inmediato.'],
      ['¿Qué pide la regla 3-2-1?', 'Tres copias, dos medios y una fuera del lugar', 'Tres discos, dos cables y un usuario', 'Tres claves', 'Respaldar cada 321 días', 'Cubre fallas, robos y desastres.'],
      ['¿Qué riesgo hay al reconstruir un disco de 20 TB en RAID 5?', 'Que falle otro durante muchas horas', 'Que se duplique la capacidad', 'Que cambie de color', 'Ninguno', 'Tarda más de un día.'],
      ['¿Qué es un disco de reserva?', 'Uno en espera que sustituye al que falla', 'Uno para juegos', 'Un respaldo en la nube', 'Un disco dañado', 'La reconstrucción empieza sin esperar a nadie.']])]] });
})();
