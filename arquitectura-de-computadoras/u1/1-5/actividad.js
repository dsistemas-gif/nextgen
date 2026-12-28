(() => {
const { actividad, cuestionario, bits } = DIN;
actividad({ id: '1.5', unidad: 'Unidad I. Fundamentos de la arquitectura de computadoras', tema: 'Representación de datos', titulo: 'Interruptores',
  intro: 'Tienes ocho interruptores y una misión: formar números, colores y hasta valores negativos con ceros y unos.',
  logro: 'Conviertes entre decimal, binario y hexadecimal, y dominas el complemento a dos.',
  niveles: [
    ['Ocho interruptores', 'Mente binaria', 'Forma cinco números con bits.', 'El número de arriba es lo que vale cada interruptor cuando está en 1.', (() => {
      const P = [128, 64, 32, 16, 8, 4, 2, 1], r = (v, e) => ({ t: `Forma el número ${v}`, sol: v.toString(2).padStart(8, '0'), pesos: P, lee: b => `Tus interruptores suman ${parseInt(b, 2)}.`, pista: 'Empieza por el peso más grande que quepa y resta lo que ya cubriste.', e });
      return bits([r(5, '4 + 1 = 5.'), r(45, '32 + 8 + 4 + 1 = 45.'), r(100, '64 + 32 + 4 = 100.'), r(156, '128 + 16 + 8 + 4 = 156. Es el ejemplo del libro.'), r(255, 'Todos encendidos: el máximo de un byte sin signo.')]); })()],
    ['Hexadecimal y negativos', 'Traductor de bases', 'Escribe seis valores en binario.', 'Ahora sin la ayuda de los pesos. Cada dígito hexadecimal ocupa cuatro interruptores.', (() => {
      const H = [['Primer dígito', 4], ['Segundo dígito', 4]], h = b => parseInt(b, 2).toString(16).toUpperCase().padStart(2, '0'), s = b => { const v = parseInt(b, 2); return v > 127 ? v - 256 : v; };
      const x = (v, e) => ({ t: `Escribe ${v} hexadecimal`, sol: parseInt(v, 16).toString(2).padStart(8, '0'), grupos: H, lee: b => `Eso es ${h(b)}.`, pista: 'A vale 10, B 11, C 12, D 13, E 14 y F 15. Convierte cada dígito por separado.', e });
      const n = (v, e) => ({ t: `Escribe ${String(v).replace('-', '−')} en complemento a dos`, sol: (v & 255).toString(2).padStart(8, '0'), lee: b => `Eso representa ${String(s(b)).replace('-', '−')}.`, pista: 'Escribe el número positivo, invierte los bits y suma 1.', e });
      return bits([x('3F', '3 es 0011 y F es 1111.'), x('E3', 'E es 1110 y 3 es 0011. Es la parte roja de #E30613.'), x('9C', '9 es 1001 y C es 1100. En decimal es 156.'), n(-1, 'Todos los bits quedan en 1.'), n(-20, '00010100 se invierte en 11101011 y se suma 1.'), n(-128, 'Es el menor valor posible con 8 bits.')]); })()],
    ['Reto final', 'Código completo', 'Seis preguntas del subtema.', 'Usa papel para las conversiones.', cuestionario([
      ['¿Cuántos valores distintos caben en un byte?', '256', '8', '128', '255', 'Van de 0 a 255.'],
      ['¿Qué rango cubre un entero de 8 bits en complemento a dos?', '−128 a 127', '−255 a 255', '0 a 255', '−127 a 128', 'Hay un negativo más que positivos.'],
      ['Un contador de un byte vale 255 y se suma 1. ¿Qué queda?', '0', '256', '−1', '254', 'Es un desbordamiento.'],
      ['¿Qué codificación escribe letras acentuadas y emojis?', 'UTF-8', 'Solo ASCII', 'Hexadecimal', 'Complemento a dos', 'Usa de uno a cuatro bytes por carácter.'],
      ['¿Cuántos bytes son 2 KiB?', '2 048', '2 000', '200', '16', 'Un kibibyte tiene 1 024 bytes.'],
      ['¿Por qué 0.1 + 0.2 puede dar 0.30000000000000004?', 'El punto flotante es aproximado', 'La CPU está dañada', 'Falta memoria', 'El lenguaje no sabe sumar', 'Esos decimales no tienen una forma binaria exacta.']])]] });
})();
