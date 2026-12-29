/* Dibujo 3.1. Paredes delgadas */
const { nivel, quiz, modelo, encontrar } = INSUCO;
const logro = 'Ya puedes vaciar una pieza y elegir un espesor que cumpla con el proceso.';
const f = v => PZ.gabinete({ e: v.e, r: v.r ?? 8, postes: false, h: 30 });
const m = v => V3.volumen(f(v)) * .00104;
const E = { k: 'e', n: 'Espesor de pared', min: .5, max: 8, paso: .5, u: 'mm' };
const lee = v => [['Masa en ABS', m(v).toFixed(1) + ' g'], ['Ahorro frente al macizo', (100 - m(v) / .00104 / 214352 * 100).toFixed(0) + ' %'], ['Radio interior', Math.max(0, (v.r ?? 8) - v.e).toFixed(1) + ' mm']];
const niveles = [
  nivel('Vacía el gabinete', 'Ahorrador', 'Cumple peso, proceso y forma.', 'La pared de ABS inyectado debe quedar entre 1.14 y 3.56 mm. Trabajas con medios milímetros.', modelo([
    { t: 'Un gabinete de menos de 35 g que sí pueda inyectarse', ctrl: [E], ini: { e: 6 }, sol: { e: 2 }, forma: f, datos: lee, ok: v => m(v) >= 35 ? 'Aún pesa demasiado.' : v.e >= 1.5 || 'La pared es menor que 1.14 mm: el plástico no llenaría bien el molde.', e: 'Con 2 mm pesa cerca de 33 g y queda dentro del rango.' },
    { t: 'La pared más gruesa dentro del rango', guia: 'El producto recibirá golpes. No rebases 3.56 mm.', ctrl: [E], ini: { e: 1 }, sol: { e: 3.5 }, forma: f, ver: { corte: { n: [0, 0, 1], d: 0 } }, datos: lee, ok: v => v.e > 3.5 ? 'Pasaste el límite: aparecerán hundimientos.' : v.e === 3.5 || 'Todavía puede ser más gruesa.', e: 'El corte rojo muestra una pared constante de 3.5 mm.' },
    { t: 'Esquina interior con radio de 3 mm y pared de 2.5 mm', guia: 'Ajusta el radio exterior.', ctrl: [{ k: 'r', n: 'Radio exterior', min: 1, max: 12, paso: .5, u: 'mm' }], ini: { e: 2.5, r: 2 }, sol: { r: 5.5 }, forma: f, ver: { vista: [-30, 60] }, datos: lee, ok: v => v.r === 5.5 || (v.r <= 2.5 ? 'El espesor supera al radio y la esquina interior queda viva.' : 'Interior es igual a exterior menos espesor.'), e: '5.5 − 2.5 = 3 mm. Por eso conviene redondear antes de vaciar.' }])),
  nivel('Revisión de moldeo', 'Revisor de plásticos', 'Encuentra errores en dos diseños.', 'Toca las decisiones que causarán defectos.', encontrar([
    { t: 'Carcasa de control remoto', html: `<h3>Hoja de diseño</h3><ul class="arbolito"><li data-h="">Pared general de 2 mm en ABS</li><li data-h="a">Bloque interior macizo de 9 mm</li><li data-h="" data-e="Una transición suave ayuda al flujo.">Cambio gradual entre 2 y 2.5 mm</li><li data-h="b">Esquinas redondeadas después de vaciar</li><li data-h="c">Zona de 0.6 mm para ahorrar plástico</li></ul>`, bien: 'Esta decisión es correcta.', fallas: { a: { n: 'Masa gruesa', e: 'Se enfría al final y produce hundimiento. Conviene ahuecarla.' }, b: { n: 'Orden incorrecto', e: 'La esquina exterior queda delgada.' }, c: { n: 'Pared insuficiente', e: 'Está por debajo del rango del material.' } } }])),
  nivel('Reto final', 'Experto en cáscaras', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué indicas en la operación Vaciado?', ['Espesor y caras que se quitan', 'Eje y ángulo', 'Perfil y trayecto', 'Dirección y separación'], 'Las caras quitadas dejan abierta la pieza.'],
    ['¿Qué pasa si no quitas ninguna cara?', ['La pieza queda hueca y cerrada', 'Falla', 'Queda maciza', 'Se divide'], 'Solo una sección permite ver el hueco.'],
    ['¿Qué causa un hundimiento?', ['Una zona gruesa que se enfría más lento', 'Una pared uniforme', 'Un radio amplio', 'Un color claro'], 'El centro se contrae y jala la superficie.'],
    ['R10 exterior y pared de 3 mm dan un radio interior de:', ['7 mm', '13 mm', '3.3 mm', '30 mm'], '10 − 3 = 7.'],
    ['¿Para qué sirve una ceja en la unión de base y tapa?', ['Alinear y cubrir la junta', 'Aumentar el peso', 'Evitar los tornillos siempre', 'Pintar'], 'Guía la tapa y mejora la apariencia.']]))];
INSUCO.iniciar({ id: "3.1", unidad: "Unidad III. Técnicas de modelado avanzadas", tema: "Creación de piezas con paredes delgadas", titulo: "Paredes delgadas", intro: "Ajusta el espesor de un gabinete 3D para cumplir una meta de peso sin salir del rango seguro.", logro, niveles });
