/* Dibujo 6.2. Despliega la chapa */
const { nivel, quiz, modelo, calcular } = INSUCO;
const logro = 'Ya puedes calcular un desplegado y preparar el archivo de corte.';
const BA = v => Math.PI * (v.R + v.K * v.T) * 90 / 180, BD = v => 2 * (v.R + v.T) - BA(v);
const f = v => PZ.lamina({ L1: 40, L2: 30, T: 1.5, R: 2, ang: v.a });
const K = { k: 'K', n: 'Factor K', min: .3, max: .5, paso: .02 }, g = v => PZ.lamina({ L1: 40, L2: 30, T: v.T, R: v.R, ang: 90 });
const lee = v => [['Tolerancia BA', BA(v).toFixed(2) + ' mm'], ['Deducción BD', BD(v).toFixed(2) + ' mm'], ['Lámina plana', (70 - BD(v)).toFixed(2) + ' mm']];
const ver = { vista: [-35, 30], centro: [26, 8, 0], radio: 46 };
const niveles = [
  nivel('Desdobla la pieza', 'Desplegador', 'Pasa de 3D a plano y ajusta los parámetros.', 'BA = π (R + K T) A ÷ 180. Lámina plana = 40 + 30 − BD.', modelo([
    { t: 'Despliega por completo la escuadra', ctrl: [{ k: 'a', n: 'Ángulo del pliegue', min: 0, max: 90, paso: 5, u: '°' }], ini: { a: 90 }, sol: { a: 0 }, forma: f, ver, ok: v => v.a === 0 || 'Todavía está doblada.', e: 'La pieza plana mide 67.18 mm y no 70.' },
    { t: 'La prueba de doblez dio una lámina de 67.18 mm. Encuentra K', guia: 'T = 1.5 y R = 2.', ctrl: [K], ini: { K: .3, T: 1.5, R: 2 }, sol: { K: .44 }, forma: g, ver, datos: lee, ok: v => Math.abs(70 - BD(v) - 67.18) < .015 || 'Compara la lámina plana con 67.18.', e: 'K = 0.44. Así se obtiene en el taller: midiendo antes y después.' },
    { t: 'Cambia el radio para que la lámina mida menos de 66.5 mm', guia: 'K = 0.44 y T = 1.5.', ctrl: [{ k: 'R', n: 'Radio interior', min: 1.5, max: 8, paso: .5, u: 'mm' }], ini: { K: .44, T: 1.5, R: 2 }, sol: { R: 4 }, forma: g, ver, datos: lee, ok: v => 70 - BD(v) < 66.5 || 'Observa si la lámina crece o se acorta al cambiar R.', e: 'Un radio mayor corta más la esquina: la lámina necesaria es más corta.' }])),
  nivel('Hoja de cálculo mental', 'Calculista de chapa', 'Resuelve cuatro pasos.', 'Usa π = 3.1416 y dos decimales.', calcular([
    { t: 'BA con R = 3, T = 2, K = 0.4, 90°', vista: '<p class="total">1.5708 × (3 + 0.8)</p>', pide: 'BA en mm', r: 5.97, tol: .02, pista: '1.5708 × 3.8.', e: '5.97 mm.' },
    { t: 'BD con esos mismos datos', vista: '<p class="total">2 × (3 + 2) − 5.97</p>', pide: 'BD en mm', r: 4.03, tol: .02, pista: '10 − 5.97.', e: '4.03 mm.' },
    { t: 'Escuadra de 50 + 50 mm exteriores', vista: '<p class="total">100 − 4.03</p>', pide: 'Lámina plana en mm', r: 95.97, tol: .02, pista: 'Resta la deducción.', e: '95.97 mm.' },
    { t: 'Una U con dos pliegues: 30 + 60 + 30', vista: '<p class="total">120 − 2 × 4.03</p>', pide: 'Lámina plana en mm', r: 111.94, tol: .03, pista: 'Hay una deducción por pliegue.', e: '111.94 mm.' }])),
  nivel('Reto final', 'Preparador de corte', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿En qué escala se exporta el DXF para láser?', ['1:1', '1:2', '2:1', 'La que quepa en la hoja'], 'La máquina corta lo que lee.'],
    ['¿Por qué separar cortes y pliegues en capas?', ['Para que el láser no corte las líneas de doblez', 'Para imprimir a color', 'Para reducir el peso', 'Para calcular K'], 'Cada capa tiene un uso distinto.'],
    ['¿Qué parte de la lámina conserva su longitud al doblar?', ['La fibra neutra', 'La cara exterior', 'La cara interior', 'Ninguna'], 'El interior se comprime y el exterior se estira.'],
    ['¿Cuál es la fuente más confiable de K?', ['Una prueba de doblez en la máquina real', 'Adivinar', 'El color del metal', 'El tamaño de la pieza'], 'Depende del material, la herramienta y el radio.'],
    ['¿Qué indica una tabla de pliegues?', ['Sentido, ángulo y radio', 'Precio y proveedor', 'Color y peso', 'Vistas y escala'], 'Es la guía del operador de la dobladora.']]))];
INSUCO.iniciar({ id: "6.2", unidad: "Unidad VI. Funciones avanzadas y aplicaciones", tema: "Desarrollo de planos desplegados de chapa metálica", titulo: "Despliega la chapa", intro: "Desdobla la pieza en 3D, calcula su longitud plana y prepara el archivo de corte.", logro, niveles });
