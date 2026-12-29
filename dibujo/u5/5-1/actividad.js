/* Dibujo 5.1. El diedro correcto */
const { nivel, quiz, modelo, orbitar } = INSUCO;
const logro = 'Ya puedes leer y colocar vistas en los dos sistemas de proyección.';
const F = '<path d="M0 0H100V62H0zM0 48H100M46 48V8H54V48" fill="#fff" stroke="#2b2b2e" stroke-width="3"/><circle cx="20" cy="22" r="6" fill="none" stroke="#2b2b2e" stroke-width="3"/><circle cx="80" cy="22" r="6" fill="none" stroke="#2b2b2e" stroke-width="3"/>';
const S = '<path d="M0 0H100V62H0zM0 13H100M46 13V50H54V13" fill="#fff" stroke="#2b2b2e" stroke-width="3"/><circle cx="20" cy="38" r="6" fill="none" stroke="#2b2b2e" stroke-width="3"/><circle cx="80" cy="38" r="6" fill="none" stroke="#2b2b2e" stroke-width="3"/>';
const D = '<path d="M0 62V48H12L49 8V0H62V62zM49 8V48H12" fill="#fff" stroke="#2b2b2e" stroke-width="3" stroke-linejoin="round"/>';
const cono = t => { const c = '<circle cx="0" cy="0" r="20" fill="none" stroke="#2b2b2e" stroke-width="3"/><circle cx="0" cy="0" r="11" fill="none" stroke="#2b2b2e" stroke-width="3"/>', k = '<path d="M-20 -11L20 -20V20L-20 11z" fill="none" stroke="#2b2b2e" stroke-width="3"/>'; return `<g transform="translate(${t === 3 ? 470 : 540} 45)">${c}</g><g transform="translate(${t === 3 ? 540 : 470} 45)">${k}</g>`; };
const dib = v => { const g = (x, y, s, n) => `<g transform="translate(${x} ${y})">${s}<text x="50" y="88" text-anchor="middle" font-size="18" fill="#6b6d72">${n}</text></g>`; return `<svg viewBox="0 0 600 370" role="img" aria-label="Hoja con vistas">${g(250, 150, F, 'Frontal')}${v.s ? g(250, v.s === 'a' ? 20 : 270, S, 'Superior') : ''}${v.d ? g(v.d === 'd' ? 420 : 100, 150, D, 'Derecha') : ''}${v.c ? cono(+v.c) : ''}</svg>`; };
const ctrl = [{ k: 's', n: 'Vista superior', ops: [['a', 'Arriba'], ['b', 'Abajo']] }, { k: 'd', n: 'Vista derecha', ops: [['d', 'A la derecha'], ['i', 'A la izquierda']] }, { k: 'c', n: 'Símbolo', ops: [['3', 'Círculos a la izquierda'], ['1', 'Círculos a la derecha']] }];
const reto = (t, guia, sol, ini, e) => ({ t, guia, ctrl, ini, sol, dib, ok: v => v.s !== sol.s ? 'La vista superior no va ahí en este sistema.' : v.d !== sol.d ? 'La vista derecha no va ahí en este sistema.' : v.c === sol.c || 'Vistas correctas, símbolo equivocado.', e });
/* cuña: cara inclinada 40 grados */
const an = 40, cu = PZ.lado([[-25, 0], [25, 0], [25, 12], [-10, 12 + 35 * Math.tan(an * Math.PI / 180)], [-25, 12 + 35 * Math.tan(an * Math.PI / 180)]], 60);
const niveles = [
  nivel('Arma la hoja', 'Delineante', 'Coloca las vistas en dos sistemas.', 'Parte siempre de la vista frontal.', modelo([
    reto('Plano para un taller mexicano: tercer diedro', 'La vista se coloca del lado desde el que miras.', { s: 'a', d: 'd', c: '3' }, { s: 'b', d: 'i', c: '' }, 'Arriba lo que se ve desde arriba; a la derecha lo que se ve desde la derecha.'),
    reto('Plano para un taller alemán: primer diedro', 'La vista se proyecta del lado contrario.', { s: 'b', d: 'i', c: '1' }, { s: 'a', d: 'd', c: '3' }, 'Las vistas son idénticas; solo cambia su lugar.')])),
  nivel('Busca la verdadera magnitud', 'Observador auxiliar', 'Gira una cuña hasta ver sin deformación.', 'Una cara se ve en verdadera magnitud cuando la miras de frente.', orbitar([
    { t: 'La cara inclinada de frente', v: [0, 90 - an], forma: cu, ini: [-50, 20], e: 'Esta es una vista auxiliar: perpendicular a la cara inclinada.' },
    { t: 'El perfil donde se mide el ángulo', v: 'derecha', forma: cu, ini: [-20, 40], e: 'Aquí se lee el ángulo de 40° en su valor real.' },
    { t: 'La planta: la inclinada se ve más corta', v: 'superior', forma: cu, ini: [-50, 20], e: 'La medida se reduce por el coseno del ángulo.' }], { valor: 10 })),
  nivel('Reto final', 'Proyectista', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Cuál debe ser la vista frontal?', ['La que mejor describe la forma', 'La más pequeña', 'La que tiene más círculos', 'La inferior'], 'Las demás se proyectan a partir de ella.'],
    ['¿Cómo sabes en qué diedro está un plano?', ['Por el símbolo del cono', 'Por la escala', 'Por el color', 'Por el tamaño de letra'], 'Se coloca en el cuadro de datos.'],
    ['¿Cuántas vistas suele necesitar un eje cilíndrico acotado con Ø?', ['Una', 'Tres', 'Seis', 'Cuatro'], 'El símbolo Ø ya dice que es redondo.'],
    ['Una cara inclinada de 50 mm se ve de 43.3 mm en la planta. ¿Cuál es su medida real?', ['50 mm', '43.3 mm', '93.3 mm', '25 mm'], '50 × cos(30°) = 43.3: la planta la acorta.'],
    ['Cambias la pieza. ¿Qué pasa con las vistas del dibujo?', ['Se actualizan', 'Se borran', 'Quedan iguales', 'Cambian de diedro'], 'Están ligadas al modelo.']]))];
INSUCO.iniciar({ id: "5.1", unidad: "Unidad V. Creación de dibujos de ingeniería", tema: "Creación de vistas estándar y auxiliares en dibujos", titulo: "El diedro correcto", intro: "Coloca cada vista según el sistema y gira una pieza hasta ver su cara en verdadera magnitud.", logro, niveles });
