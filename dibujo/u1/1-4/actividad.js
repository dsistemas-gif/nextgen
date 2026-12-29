/* Dibujo 1.4. Configura la plantilla */
const { nivel, quiz, simulador, calcular } = INSUCO;
const logro = 'Ya puedes preparar una plantilla y detectar errores de unidades antes de fabricar.';
const caso = (t, nota, sol, e) => ({ t, nota, sol, e, grupos: [
  { id: 'u', n: 'Sistema de unidades', fila: 1, ops: [{ k: 'MMGS', n: 'MMGS', d: 'mm, g, s' }, { k: 'IPS', n: 'IPS', d: 'pulgada, libra, s' }, { k: 'MKS', n: 'MKS', d: 'm, kg, s' }] },
  { id: 'd', n: 'Decimales', fila: 1, ops: [{ k: '0', n: '0' }, { k: '1', n: '1' }, { k: '3', n: '3' }] },
  { id: 'n', n: 'Norma de dibujo', fila: 1, ops: [{ k: 'ISO', n: 'ISO' }, { k: 'ANSI', n: 'ANSI' }] }],
  evaluar(s) { const x = { MMGS: 38.1, IPS: 1.5, MKS: .0381 }[s.u], dec = +(s.d ?? 3); const mal = Object.keys(sol).filter(k => s[k] !== sol[k]);
    return { ok: !mal.length, msg: 'Revisa: ' + mal.map(k => ({ u: 'las unidades', d: 'los decimales', n: 'la norma' }[k])).join(' y ') + '.',
      vista: `<p class="etq">Un mismo eje de 1½ pulgada se verá así</p><p class="total">${s.u ? x.toFixed(dec) : '?'} ${{ MMGS: 'mm', IPS: 'in', MKS: 'm' }[s.u] || ''}</p>${INSUCO.tabla([['Unidades', s.u || 'Sin elegir'], ['Decimales', s.d ?? 'Sin elegir'], ['Norma', s.n || 'Sin elegir']])}` }; } });
const niveles = [
  nivel('Configura para el cliente', 'Configurador', 'Prepara tres plantillas.', 'Lee el pedido y elige los tres ajustes. La medida de ejemplo cambia con tu selección.', simulador([
    caso('Taller mexicano de maquinado', 'Trabaja en milímetros, con una décima de precisión, y usa norma internacional.', { u: 'MMGS', d: '1', n: 'ISO' }, 'Es la configuración más común para piezas mecánicas en México.'),
    caso('Proveedor de Texas', 'Pide pulgadas con milésimas y planos según la norma de su país.', { u: 'IPS', d: '3', n: 'ANSI' }, 'Una milésima de pulgada equivale a 0.0254 mm.'),
    caso('Mueble de madera', 'La carpintería corta en milímetros enteros y usa norma internacional.', { u: 'MMGS', d: '0', n: 'ISO' }, 'Mostrar décimas pediría una precisión que la madera no necesita.')])),
  nivel('Convertidor humano', 'Calculista', 'Resuelve cuatro conversiones.', 'Una pulgada equivale exactamente a 25.4 mm.', calcular([
    { t: 'Un tornillo mide 2 pulgadas', vista: '<p class="total">2 in</p><p>Multiplica por 25.4.</p>', pide: 'Longitud en milímetros', r: 50.8, pista: '2 × 25.4.', e: '2 × 25.4 = 50.8 mm.' },
    { t: 'Un barreno mide 12.7 mm', vista: '<p class="total">12.7 mm</p><p>Divide entre 25.4.</p>', pide: 'Diámetro en pulgadas', r: .5, tol: .005, pista: '12.7 ÷ 25.4.', e: '12.7 ÷ 25.4 = 0.5 in.' },
    { t: 'Una placa tiene 3/8 de pulgada', vista: '<p class="total">3/8 in</p><p>Primero convierte la fracción a decimal.</p>', pide: 'Espesor en milímetros', r: 9.525, tol: .03, pista: '3 ÷ 8 = 0.375. Después multiplica por 25.4.', e: '0.375 × 25.4 = 9.525 mm.' },
    { t: 'Se fabricó 40 en pulgadas en lugar de 40 en milímetros', vista: '<p class="total">40 in</p><p>¿Cuántas veces más grande quedó?</p>', pide: 'Veces', r: 25.4, tol: .5, pista: 'Compara 40 in con 40 mm.', e: 'Quedó 25.4 veces más larga. Su volumen creció más de 16,000 veces.' }])),
  nivel('Reto final', 'Guardián de la plantilla', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué extensión tiene una plantilla de pieza?', ['.prtdot', '.sldprt', '.slddrw', '.asmdot'], 'Las piezas terminan en .sldprt; sus plantillas, en .prtdot.'],
    ['Cambias una pieza de MMGS a IPS. ¿Qué le sucede?', ['Conserva su tamaño y muestra otros números', 'Se encoge', 'Crece 25.4 veces', 'Se borra'], 'Solo cambia la forma de expresar la medida.'],
    ['¿Qué ajuste se queda en tu computadora y no en el archivo?', ['El color del fondo', 'Las unidades', 'La norma de dibujo', 'Los decimales'], 'Las opciones de sistema son del equipo o del usuario.'],
    ['¿Para qué usar una plantilla común en un equipo?', ['Para que todos inicien con los mismos ajustes', 'Para reducir el peso de la pieza', 'Para evitar guardar', 'Para usar menos memoria'], 'Evita errores repetidos de configuración.'],
    ['Escribes «1in» en una pieza MMGS. ¿Qué guarda el programa?', ['25.4 mm', '1 mm', 'Un error', '10 mm'], 'Convierte la unidad que escribas.']]))];
INSUCO.iniciar({ id: "1.4", unidad: "Unidad I. Introducción al entorno de SolidWorks", tema: "Unidades y plantillas", titulo: "Configura la plantilla", intro: "Convierte medidas, elige los ajustes que pide cada cliente y evita un pedido equivocado.", logro, niveles });
