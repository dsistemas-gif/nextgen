(() => {
const { actividad, clasificar, cuestionario, bits } = DIN;
actividad({ id: '2.2', unidad: 'Unidad II. La unidad central de procesamiento', tema: 'Conjunto de instrucciones', titulo: 'Traductor de máquina',
  intro: 'La CPU no lee palabras. Convierte instrucciones de MINI en ceros y unos, bit por bit.',
  logro: 'Clasificas instrucciones y puedes codificarlas en lenguaje de máquina.',
  niveles: [
    ['Familias de instrucciones', 'Ordenador', 'Clasifica nueve instrucciones.', '¿Qué hace cada una?', clasificar(['Transferencia|Copia datos', 'Aritmética o lógica|Calcula', 'Control de flujo|Cambia el orden'], [
      ['CARGA R1, [40]', 0, 'Copia de memoria a registro.'], ['SUMA R0, #3', 1, 'Usa la ALU.'], ['SALTACERO fin', 2, 'Salta solo si Z = 1.'], ['GUARDA R2, [50]', 0, 'Copia de registro a memoria.'], ['Y R0, R1', 1, 'Es una operación lógica.'],
      ['SALTA ciclo', 2, 'Cambia el valor de PC.'], ['lw t0, 0(a0) en RISC-V', 0, 'Carga una palabra de memoria.'], ['RESTA R2, #1', 1, 'También actualiza las banderas.'], ['ALTO', 2, 'Detiene la ejecución.']])],
    ['Arma la instrucción', 'Ensamblador humano', 'Codifica cinco instrucciones en 16 bits.', 'Usa la tabla: CARGA 0001, GUARDA 0010, SUMA 0011, RESTA 0100, Y 0101, SALTA 0111. Modos: #5 es 00, [40] es 01, R1 es 10 y [R1] es 11.', (() => {
      const N = ['ALTO', 'CARGA', 'GUARDA', 'SUMA', 'RESTA', 'Y', 'O', 'SALTA', 'SALTACERO'], G = [['Operación', 4], ['Registro', 2], ['Modo', 2], ['Operando', 8]];
      const lee = b => { const o = parseInt(b.slice(0, 4), 2), r = parseInt(b.slice(4, 6), 2), m = b.slice(6, 8), v = parseInt(b.slice(8), 2); if (o > 8) return 'Esa operación no existe en MINI.'; if (!o) return 'La operación 0000 es ALTO.'; if (o > 6) return `Escribiste ${N[o]} ${v}.`; return `Escribiste ${N[o]} R${r}, ${{ '00': '#' + v, '01': `[${v}]`, '10': v < 4 ? 'R' + v : 'un registro que no existe', '11': v < 4 ? `[R${v}]` : 'un registro que no existe' }[m]}.`; };
      const x = (t, sol, e) => ({ t, sol: sol.replace(/ /g, ''), grupos: G, lee, pista: 'Ve en orden: operación, registro destino, modo y operando en binario.', e });
      return bits([x('CARGA R0, #5', '0001 00 00 00000101', 'En hexadecimal es 10 05.'), x('SUMA R0, [40]', '0011 00 01 00101000', 'Es 31 28, el ejemplo de la Figura 2.2.'), x('RESTA R1, #1', '0100 01 00 00000001', 'Es 44 01. Aparece en casi todos los ciclos.'), x('SUMA R0, R1', '0011 00 10 00000001', 'Es 32 01. El operando es el número del registro.'), x('CARGA R3, [R2]', '0001 11 11 00000010', 'Es 1F 02, en modo indirecto.')]); })()],
    ['Reto final', 'Lenguaje de máquina', 'Seis preguntas del subtema.', 'Ten a la mano la tabla de instrucciones.', cuestionario([
      ['¿Qué indica el opcode?', 'La operación que se realizará', 'La dirección del dato', 'El precio', 'La frecuencia', 'Es el primer campo de la instrucción.'],
      ['¿Cuántas operaciones caben en 4 bits?', '16', '4', '8', '32', '2 elevado a la 4.'],
      ['Decodifica 0011 1000 0000 0111.', 'SUMA R2, #7', 'RESTA R2, #7', 'SUMA R0, [7]', 'CARGA R1, R7', '0011 es SUMA, 10 es R2, 00 es inmediato y el operando vale 7.'],
      ['¿Cuánto miden las instrucciones de x86-64?', 'De 1 a 15 bytes', 'Siempre 2 bytes', 'Siempre 4 bytes', '1 bit', 'Su longitud es variable.'],
      ['¿Qué hace un desensamblador?', 'Convierte bytes en instrucciones legibles', 'Desarma la computadora', 'Borra programas', 'Acelera la CPU', 'Se usa para analizar programas sin su código fuente.'],
      ['¿Cómo sabe la CPU que 31 28 es una orden y no un dato?', 'Porque PC apunta a esa dirección', 'Porque tiene otro color', 'Porque es impar', 'Porque está en el disco', 'Los bits son iguales. Importa quién los lee.']])]] });
})();
