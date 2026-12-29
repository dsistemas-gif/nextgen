/* Dibujo 4.3. Detective de interferencias */
const { nivel, quiz, clas, modelo } = INSUCO;
const logro = 'Ya puedes encontrar choques, medirlos y decidir cuáles corregir.';
const S = 4;
const ej = v => [V3.mover(V3.girar(V3.extruir(V3.rect(60, 60), 50, { plano: true, huecos: [V3.circ(v.B / 2 * S, 0, 0, 60)] }), 'y', 0), 0, 0, 0), V3.extruir(V3.circ(v.E / 2 * S, 0, 0, 60), 74, { plano: true, c: v.E > v.B ? '#e30613' : '#8f949c' })];
/* placa electrónica contra poste: poste en x=43 radio 3.4; borde a 42.5+x */
const poste = v => [PZ.gabinete({ c: '#5b6067' }), V3.mover(V3.plana(PZ.pcb()), v.x, 8, 0), ...(v.x + 42.5 > 39.6 && v.x + 42.5 < 46 ? [] : [])];
const inv = v => Math.max(0, v.x + 42.5 - 45.5);
const L = 48, choque = g => { const a = g * Math.PI / 180; return 4 * Math.cos(a) + L * Math.sin(a) > 27; };
const pal = v => [V3.caja(90, 8, 50, 0, 4, 0 - 0), V3.caja(8, 60, 50, 31, 38, 0), V3.mover(V3.girar(V3.caja(8, L, 40, 0, L / 2, -5, { c: choque(v.g) ? '#e30613' : '#6f9fd8' }), 'z', -v.g), 0, 8, 0)];
const niveles = [
  nivel('Mide y mueve', 'Perito', 'Resuelve holgura, choque y colisión.', 'Lo rojo indica que dos sólidos ocupan el mismo lugar.', modelo([
    { t: 'Eje para un barreno de Ø10.0 con 0.2 mm de holgura', guia: 'El dibujo está ampliado para que se note la diferencia.', ctrl: [{ k: 'E', n: 'Diámetro del eje', min: 9, max: 10.6, paso: .1, u: 'mm' }], ini: { B: 10, E: 10.4 }, sol: { E: 9.8 }, forma: ej, ver: { vista: [-35, 20] }, datos: v => { const h = +(v.B - v.E).toFixed(1); return [['Barreno − eje', h.toFixed(1) + ' mm', h >= 0], ['Resultado', h > 0 ? 'Holgura' : h < 0 ? 'Interferencia' : 'Contacto']]; }, ok: v => Math.abs(v.E - 9.8) < .01 || 'Holgura es barreno menos eje.', e: '10.0 − 9.8 = 0.2 mm de juego.' },
    { t: 'La placa invade la pared derecha', guia: 'La pared interior está a 47.5 mm del centro. Deja 2 mm de holgura del lado derecho.', ctrl: [{ k: 'x', n: 'Posición de la placa', min: -4, max: 8, paso: .5, u: 'mm' }], ini: { x: 7 }, sol: { x: 3 }, forma: v => [PZ.gabinete({ c: '#5b6067', postes: false }), V3.mover(V3.plana(PZ.pcb()), v.x, 8, 0)], ver: { vista: [0, 90] }, datos: v => { const h = 47.5 - 42.5 - v.x; return [['Borde derecho', (42.5 + v.x).toFixed(1) + ' mm'], [h < 0 ? 'Interferencia' : 'Holgura', Math.abs(h).toFixed(1) + ' mm', h >= 0]]; }, ok: v => v.x === 3 || 'Pared menos borde debe dar 2 mm.', e: '47.5 − 45.5 = 2 mm.' },
    { t: 'Gira la palanca lo más posible sin que choque', guia: 'La detección de colisión pinta la palanca de rojo.', ctrl: [{ k: 'g', n: 'Ángulo', min: 0, max: 60, paso: 1, u: '°' }], ini: { g: 45 }, sol: { g: 29 }, forma: pal, ver: { vista: [-12, 10] }, datos: v => [['Estado', choque(v.g) ? 'Colisión' : 'Libre', !choque(v.g)]], ok: v => choque(v.g) ? 'La palanca invade el tope.' : choque(v.g + 1) || 'Todavía puede girar un poco más.', e: 'A 29° está justo antes del contacto. Ese es el límite de su recorrido.' }])),
  nivel('¿Corregir o ignorar?', 'Juez de interferencias', 'Clasifica los resultados del informe.', 'No toda interferencia es un error, pero toda debe explicarse.', clas(
    [['Corregir', 'Es un error de diseño'], ['Ignorar con justificación', 'Es intencional o simplificación']], [
      ['Rosca simplificada del tornillo dentro del poste', 1, 'La rosca real se forma al atornillar.'], ['Un conector atraviesa la pared', 0, 'Falta la ventana.'], ['Rodamiento a presión: 0.02 mm', 1, 'El ajuste necesita esa interferencia.'], ['La tapa entra 1.5 mm en la base', 0, 'Una relación de posición está mal.'], ['El cable cruza el ventilador al cerrar', 0, 'Hay que cambiar su recorrido.'], ['Una junta de hule comprimida 0.5 mm', 1, 'El hule se deforma para sellar.']])),
  nivel('Reto final', 'Inspector de choques', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué lista la detección de interferencias?', ['Volúmenes compartidos entre piezas', 'Colores repetidos', 'Croquis abiertos', 'Tornillos faltantes'], 'Muestra qué piezas se cruzan y cuánto.'],
    ['Un análisis en reposo no encontró choques, pero la puerta golpea al abrir. ¿Qué faltó?', ['Detección de colisión en movimiento', 'Más memoria', 'Una vista explosionada', 'Una BOM'], 'La interferencia estudia una posición quieta.'],
    ['Barreno de 8.0 a 8.1 y eje de 7.8 a 7.9. ¿Holgura mínima?', ['0.1 mm', '0.3 mm', '0.2 mm', '0 mm'], 'Barreno mínimo menos eje máximo: 8.0 − 7.9.'],
    ['¿Y la holgura máxima en ese mismo caso?', ['0.3 mm', '0.1 mm', '0.2 mm', '0.5 mm'], '8.1 − 7.8.'],
    ['El producto no tiene choques, pero la mano no alcanza el tornillo. ¿Qué olvidaste?', ['Modelar el acceso y las herramientas', 'El color', 'El origen', 'La escala'], 'El entorno también forma parte del diseño.']]))];
INSUCO.iniciar({ id: "4.3", unidad: "Unidad IV. Ensamblaje de piezas", tema: "Análisis de interferencias y detección de colisiones", titulo: "Detective de interferencias", intro: "Mueve piezas en 3D, mide el choque y decide qué corregir y qué ignorar.", logro, niveles });
