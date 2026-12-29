/* Dibujo 2.2. ¿Hasta dónde llega? */
const { nivel, quiz, modelo } = INSUCO;
const logro = 'Ya puedes elegir condiciones finales que resisten cambios.';
const ops = [['esp', 'Profundidad 14 mm'], ['sig', 'Hasta el siguiente'], ['tod', 'Por todo'], ['sup', 'Hasta la superficie B'], ['equ', '3 mm antes de B'], ['med', 'Plano medio 14 mm']];
/* placa A (espesor a, a 16 mm) y placa B (a 50 mm) */
const fin = (c, a) => ({ esp: [0, 14], sig: [0, 16], tod: [0, 60], sup: [0, 50], equ: [0, 47], med: [-7, 7] })[c];
const f = v => { const [y0, y1] = fin(v.c, v.a); return [V3.color(PZ.placa({ w: 70, d: 50, t: v.a }), '#b9bec6', .45), V3.color(PZ.placa({ w: 70, d: 50, t: 10 }), '#b9bec6', .45), V3.mover(V3.tubo(7, y1 - y0, { c: '#e30613' }), 0, y0, 0)].map((m, i) => i === 0 ? V3.mover(m, 0, 16, 0) : i === 1 ? V3.mover(m, 0, 50, 0) : m); };
const r = (t, guia, c, ini, m, e) => ({ t, guia, ctrl: [{ k: 'c', n: 'Condición final', ops }], ini: { c: ini, a: 8 }, sol: { c, a: 8 }, forma: f, ver: { vista: [-30, 12] }, datos: v => { const [a, b] = fin(v.c); return [['Va de', a + ' mm'], ['Hasta', b + ' mm'], ['Longitud', (b - a) + ' mm']]; }, ok: v => v.c === c || m, e });
const h = v => { const c = v.c === 'num' ? 10 : v.a; return [c < v.a ? PZ.placa({ w: 70, d: 50, t: v.a - c }) : [], V3.mover(PZ.placa({ w: 70, d: 50, t: Math.min(c, v.a), h: [V3.circ(9)] }), 0, v.a - Math.min(c, v.a), 0)]; };
const niveles = [
  nivel('Hasta donde debe llegar', 'Planeador', 'Elige la condición final de cinco casos.', 'El croquis está en el piso, a 0 mm. La placa A empieza a 16 mm y la placa B a 50 mm.', modelo([
    r('El poste debe detenerse en la primera placa que encuentre', 'La encuentra el programa, no tú.', 'sig', 'esp', 'Debe tocar la cara inferior de la placa A.', 'Hasta el siguiente busca la primera cara que intercepta todo el perfil.'),
    r('El poste cruza la placa A y toca la B', 'Debe seguir tocando la B aunque se mueva.', 'sup', 'sig', 'Debe terminar justo en la cara de la placa B.', 'Hasta la superficie sigue a la cara que elegiste.'),
    r('Deja 3 mm de holgura antes de la placa B', 'Una junta de hule ocupará ese espacio.', 'equ', 'sup', 'El poste debe terminar en 47 mm.', 'Equidistante de la superficie conserva la holgura.'),
    r('El pasador atraviesa todo', 'Debe salir por arriba de la placa B.', 'tod', 'esp', 'Todavía no atraviesa las dos placas.', 'Por todo recorre toda la geometría.'),
    r('El anillo crece igual a ambos lados del croquis', 'El plano del croquis es el plano de simetría.', 'med', 'esp', 'Debe quedar mitad arriba y mitad abajo del piso.', 'Plano medio reparte 14 mm en 7 y 7.')], { valor: 10 })),
  nivel('Prueba de cambio', 'Probador', 'Haz que un barreno sobreviva al rediseño.', 'Cambia el espesor y compara. Un buen modelo no necesita corrección.', modelo([
    { t: 'El barreno debe seguir siendo pasante con una placa de 25 mm', guia: 'Lleva el espesor a 25 y elige la condición correcta.', ctrl: [{ k: 'a', n: 'Espesor de la placa', min: 10, max: 30, paso: 1, u: 'mm' }, { k: 'c', n: 'Condición del corte', ops: [['num', 'Profundidad 10 mm'], ['tod', 'Por todo']] }], ini: { a: 10, c: 'num' }, sol: { a: 25, c: 'tod' }, forma: h, ver: { corte: { n: [0, 0, 1], d: 0 }, vista: [-25, 25] }, datos: v => [['Material sin perforar', (v.c === 'num' ? Math.max(0, v.a - 10) : 0) + ' mm', !(v.c === 'num' && v.a > 10)]], ok: v => v.a !== 25 ? 'Primero lleva el espesor a 25 mm.' : v.c === 'tod' || 'Quedan 15 mm sin perforar.', e: 'Por todo se adapta. Con un número habría que recordar corregirlo.' }])),
  nivel('Reto final', 'Diseñador previsor', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Qué pregunta ayuda a elegir la condición final?', ['¿Qué debe seguir siendo cierto si algo cambia?', '¿De qué color es la pieza?', '¿Cuántas líneas tiene?', '¿Qué versión uso?'], 'La condición final expresa intención de diseño.'],
    ['Plano medio con 24 mm extruye:', ['12 mm a cada lado', '24 mm a cada lado', '24 mm hacia un lado', '6 mm a cada lado'], 'Reparte el valor total.'],
    ['¿Qué permite usar varias regiones de un mismo croquis?', ['Contornos seleccionados', 'Fusionar resultado', 'Vaciado', 'Propiedades físicas'], 'Cada región puede tener su propia operación.'],
    ['¿Cuándo SÍ conviene un número fijo?', ['Cuando la medida no debe cambiar, como una ranura de 3 mm', 'Siempre', 'Nunca', 'En barrenos pasantes'], 'Un requisito fijo se escribe con un número.'],
    ['Un corte Por todo perforó también la pared opuesta de una caja. ¿Qué usas?', ['Hasta el siguiente', 'Plano medio', 'Fusionar', 'Simetría'], 'Se detiene al salir de la primera pared.']]))];
INSUCO.iniciar({ id: "2.2", unidad: "Unidad II. Modelado de piezas sólidas básicas", tema: "Extrusiones con diferentes perfiles y condiciones finales", titulo: "¿Hasta dónde llega?", intro: "Elige la condición final de cada caso, observa el resultado en 3D y cambia el espesor para ponerla a prueba.", logro, niveles });
