(() => {
const { actividad, clasificar, cuestionario, simular } = DIN;
actividad({ id: '4.2', unidad: 'Unidad IV. Mercado', tema: 'Elementos básicos de la comercialización', titulo: 'Mezcla ganadora',
  intro: 'Producto, precio, plaza y promoción deben contar la misma historia. Ajusta la mezcla de tres negocios.',
  logro: 'Coordinas las cuatro P y calculas cuánto deja cada canal.',
  niveles: [
  ['Cuatro P', 'Mezcla ordenada', 'Clasifica nueve decisiones.', '¿A qué P pertenece?', clasificar(['Producto|Lo que ofreces', 'Precio|Lo que cobras', 'Plaza|Cómo llega', 'Promoción|Cómo se comunica'], [
    ['Bolsa resellable de 200 g', 0, 'El empaque es parte del producto.'], ['Venta en tiendas del barrio', 2, 'Es un canal.'], ['Degustación los viernes', 3, 'Da a conocer.'], ['Pago en dos partes', 1, 'Es una condición de precio.'], ['Garantía de 90 días', 0, 'Forma parte de lo ofrecido.'], ['Entrega en 24 horas', 2, 'Es la forma de llegar.'], ['Video corto en redes', 3, 'Comunica.'], ['45 pesos por bolsa', 1, 'Es la cifra que paga el cliente.'], ['Dos sabores nuevos', 0, 'Amplía la línea.']])],
  ['Precio y canal', 'Buen margen', 'Ajusta tres negocios.', 'Elige precio y canal. Debes cumplir la utilidad mensual que pide el caso.', simular([
    ['Nopalia', 21, 2200, { 38: 2900, 45: 2500, 60: 900 }, { dir: ['Solo directo', 0, .5], mix: ['Mitad tiendas', 4, 1], tie: ['Solo tiendas', 8, 1.05] }, 48000, { p: '45', c: 'mix' }, 'El precio de 45 con canal mixto equilibra margen y volumen.'], ['Velas Aurora', 95, 0, { 90: 400, 180: 200, 320: 40 }, { dir: ['Tienda propia', 0, 1], mix: ['Bazares', 20, 1.1], tie: ['Cadena de tiendas', 70, 1.3] }, 16000, { p: '180', c: 'dir' }, 'A 90 pesos vende bajo su costo. A 180 cada vela deja 85.'], ['Curso de fotografía', 200, 0, { 400: 50, 900: 34, 2000: 5 }, { dir: ['Página propia', 0, 1], mix: ['Con una escuela aliada', 150, 1.5], tie: ['Plataforma global', 500, 1.8] }, 27000, { p: '900', c: 'mix' }, 'La escuela cobra 150, pero trae suficientes alumnos para ganar más.']].map(([t, cu, , D, C, meta, sol, e]) => ({
      t, nota: `Costo por unidad: ${cu} pesos. Meta: contribución mensual de ${meta} pesos.`, e, sol, g: [['p', 'Precio', Object.keys(D).map(k => [k, k + ' pesos', `Demanda base de ${D[k]}`])], ['c', 'Canal', Object.keys(C).map(k => [k, C[k][0], `Comisión de ${C[k][1]} pesos, alcance × ${C[k][2]}`])]],
      ver: s => { const q = Math.round(D[s.p] * C[s.c][2]), u = +s.p - cu - C[s.c][1], x = q * u; return { filas: [['Deja por unidad', `${s.p} − ${cu} − ${C[s.c][1]} = ${u}`, u > 0, 'Vendes por debajo del costo. Más volumen aumenta la pérdida.'], ['Unidades vendidas', q], ['Contribución', `${x} pesos`, x >= meta, 'No llega a la meta. Prueba otra combinación de margen y volumen.']] }; } })))],
  ['Reto final', 'Mezcla maestra', 'Seis preguntas del subtema.', 'Busca la coherencia.', cuestionario([
    ['¿Entre qué límites se mueve el precio?', 'El costo y el valor percibido', 'La renta y el sueldo', 'El IVA y el ISR', 'La marca y el local', 'El costo es el piso y el valor, el techo.'],
    ['Precio 100, costo 55 y comisión 20. ¿Cuánto queda?', '25', '45', '80', '35', '100 − 55 − 20 = 25.'],
    ['Campaña de 900 pesos y 30 clientes. ¿Costo de adquisición?', '30 pesos', '27 pesos', '870 pesos', '3 pesos', '900 ÷ 30 = 30.'],
    ['¿Qué ventaja tiene el canal directo?', 'Más margen y contacto', 'Más alcance', 'Menos trabajo', 'Sin costo alguno', 'A cambio exige atender al cliente.'],
    ['Producto artesanal, precio de remate y boutique. ¿Qué falla?', 'La coherencia', 'La ortografía', 'La ley', 'La temporada', 'Las cuatro P cuentan historias distintas.'],
    ['Antes de bajar el precio conviene probar:', 'Un paquete o una muestra', 'Cerrar', 'Subir la renta', 'Vender bajo el costo', 'Un descuento es difícil de quitar.']])]] });
})();
