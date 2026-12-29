/* Dibujo 1.6. Dibuja el croquis */
const { nivel, quiz, clas, croquis } = INSUCO;
const logro = 'Ya puedes trazar contornos cerrados y elegir la entidad adecuada.';
const lados = P => P.map((p, i) => { const q = P[(i + 1) % P.length]; return [q[0] - p[0], q[1] - p[1]]; });
const caja = P => { const x = P.map(p => p[0]), y = P.map(p => p[1]); return [Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]; };
const orto = P => lados(P).every(([a, b]) => !a || !b), A = P => Math.abs(V3.area(P));
const limpio = P => { let Q = P; Q = Q.filter((p, i) => { const a = Q[(i + Q.length - 1) % Q.length], b = Q[(i + 1) % Q.length]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); }); return Q; };
const niveles = [
  nivel('Traza el contorno', 'Croquizador', 'Dibuja tres contornos en una cuadrícula.', 'Cada cuadro mide 10 mm. Toca un punto, luego el siguiente, y cierra tocando el primero.', croquis([
    { t: 'Rectángulo de 80 × 50 mm con una esquina en el origen', guia: 'El origen es la esquina marcada en rojo.', sol: [[0, 0], [8, 0], [8, 5], [0, 5]], ok: P => { const Q = limpio(P), [w, h] = caja(Q); return Q.length !== 4 || !orto(Q) ? 'Un rectángulo tiene cuatro lados horizontales o verticales.' : !((w === 8 && h === 5) || (w === 5 && h === 8)) ? `Mide ${w * 10} × ${h * 10} mm.` : !Q.some(p => !p[0] && !p[1]) ? 'Ninguna esquina está en el origen.' : true; }, e: 'La base del soporte del libro. Su área es de 4,000 mm².' },
    { t: 'Escuadra en L de 60 × 60 mm con brazos de 20 mm', guia: 'Seis vértices. Puedes colocarla en cualquier lugar.', sol: [[1, 1], [7, 1], [7, 3], [3, 3], [3, 7], [1, 7]], ok: P => { const Q = limpio(P), [w, h] = caja(Q); return !orto(Q) ? 'Todos los lados son horizontales o verticales.' : w !== 6 || h !== 6 ? `El tamaño total es ${w * 10} × ${h * 10} mm.` : Q.length !== 6 || A(Q) !== 20 ? 'Revisa el ancho de los brazos: el área debe ser de 2,000 mm².' : true; }, e: 'Una sola línea quebrada, seis vértices y ningún cruce.' },
    { t: 'Triángulo rectángulo con catetos de 60 y 80 mm', guia: 'Observa cuánto mide el lado inclinado.', sol: [[0, 0], [8, 0], [0, 6]], ok: P => { const Q = limpio(P); if (Q.length !== 3) return 'Un triángulo tiene tres vértices.'; const l = lados(Q).map(d => Math.hypot(...d)).sort((a, b) => a - b); return l[0] === 6 && l[1] === 8 && l[2] === 10 || 'Los catetos deben medir 60 y 80 mm y formar un ángulo recto.'; }, e: 'La hipotenusa mide 100 mm: 60² + 80² = 100².' }])),
  nivel('¿Con qué se dibuja?', 'Selector', 'Elige la entidad más eficiente.', 'Busca la que necesita menos cotas y menos relaciones.', clas(
    [['Círculo o arco', 'Curva de radio fijo'], ['Ranura', 'Dos arcos y dos líneas'], ['Spline', 'Curva libre'], ['Línea constructiva', 'Solo guía']], [
      ['El paso de un cable alargado con extremos redondos', 1, 'Una sola herramienta crea las cuatro entidades.'],
      ['El eje de una pieza simétrica', 3, 'Guía sin convertirse en material.'],
      ['La empuñadura ergonómica de una herramienta', 2, 'Se controla con puntos y tangencias.'],
      ['Un barreno para tornillo', 0, 'Centro y diámetro bastan.'],
      ['La corrediza que ajusta la altura de un soporte', 1, 'Permite mover el tornillo a lo largo.'],
      ['El centro común de seis barrenos', 3, 'Un círculo constructivo ubica el diámetro de paso.']])),
  nivel('Reto final', 'Maestro del trazo', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué necesita un croquis para una extrusión normal?', ['Un contorno cerrado', 'Al menos diez líneas', 'Una spline', 'Un color'], 'Si está abierto, solo puede crear una lámina.'],
    ['Dibujas un círculo dentro de un rectángulo y extruyes. ¿Qué obtienes?', ['Un bloque con un hueco', 'Dos bloques', 'Un cilindro', 'Un error'], 'El contorno interior se interpreta como vacío.'],
    ['¿Qué indica el cursor cuando aparece una línea punteada azul?', ['Una inferencia de alineación', 'Un error', 'Una cota', 'Un corte'], 'Te ayuda a alinear sin crear siempre una relación.'],
    ['El programa dice que el contorno está abierto. ¿Qué buscas?', ['Un extremo que no coincide', 'Un color distinto', 'El material', 'La escala'], 'Comprobar croquis para operación señala el lugar.'],
    ['¿Dónde conviene iniciar el primer croquis?', ['En el origen', 'Lejos del origen', 'En cualquier punto', 'En una esquina de la pantalla'], 'El origen no se mueve y ayuda a definir el croquis.']]))];
INSUCO.iniciar({ id: "1.6", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Creación de bocetos y entidades geométricas", titulo: "Dibuja el croquis", intro: "Traza contornos sobre una cuadrícula, ciérralos y reconoce la entidad adecuada para cada forma.", logro, niveles });
