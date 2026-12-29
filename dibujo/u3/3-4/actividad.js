/* Dibujo 3.4. Espejo, espejo */
const { nivel, quiz, clas, modelo } = INSUCO;
const logro = 'Ya puedes modelar la mitad y obtener la pieza completa.';
const cuarto = () => { const m = PZ.planta([[0, 0], [40, 0], [40, 14], [28, 14], [28, 26], [0, 26]], 10, { huecos: [V3.circ(3.5, 33.5, 7, 20)] }); return m; };
const planos = { x: [[0, 5, 0], [.6, 34, 70]], y: [[0, 0, 0], [100, .6, 70]], z: [[0, 5, 0], [100, 34, .6]] };
const pl = k => { const [c, s] = planos[k]; return V3.caja(...s, c[0], c[1], c[2] - s[2] / 2, { c: '#1f4e9e', a: .18, sinAristas: 0 }); };
const suma = l => { let m = [cuarto()]; for (const e of l) if (e) m = [...m, ...m.map(x => V3.espejo(x, e))]; return m; };
const P = [['', 'Ninguno'], ['x', 'Vista lateral'], ['y', 'Planta'], ['z', 'Alzado']];
/* mano: pieza asimétrica */
const pz = () => [V3.caja(50, 8, 30, 0, 4, -15), V3.caja(10, 26, 30, -20, 21, -15), V3.mover(V3.tubo(5, 12, { c: '#e8636b' }), 14, 8, 8)];
const niveles = [
  nivel('Completa la pieza', 'Reflector', 'Elige los planos de simetría correctos.', 'Empiezas con una cuarta parte. Cada simetría duplica lo que ya existe.', modelo([
    { t: 'Obtén media pieza: refleja hacia la izquierda', ctrl: [{ k: 'a', n: 'Plano de simetría', ops: P }], ini: { a: 'z', b: '' }, sol: { a: 'x', b: '' }, forma: v => [...suma([v.a, v.b]), ...(v.a ? [pl(v.a)] : [])], ok: v => v.a === 'x' || 'Izquierda y derecha se separan con el plano Vista lateral.', e: 'La Vista lateral divide izquierda y derecha.' },
    { t: 'Completa la placa con dos simetrías', guia: 'La pieza final tiene cuatro barrenos y 80 mm de largo.', ctrl: [{ k: 'a', n: 'Primera simetría', ops: P }, { k: 'b', n: 'Segunda simetría', ops: P }], ini: { a: '', b: '' }, sol: { a: 'x', b: 'z' }, forma: v => suma([v.a, v.b]), datos: v => [['Volumen', Math.round(V3.volumen(suma([v.a, v.b]))).toLocaleString('es-MX') + ' mm³']], ok: v => [v.a, v.b].sort().join('') === 'xz' || 'Faltan barrenos o la pieza creció hacia abajo.', e: 'Con 25% del trabajo se obtuvo la pieza completa.' },
    { t: 'Tienes la pieza derecha. Obtén la izquierda', guia: 'La muestra roja es la meta. Girar no sirve: prueba.', ctrl: [{ k: 'm', n: 'Transformación', ops: [['n', 'Sin cambio'], ['g', 'Girar 180°'], ['s', 'Simetría']] }], ini: { m: 'n' }, sol: { m: 's' }, fantasma: 1, forma: v => v.m === 'g' ? V3.girar(pz(), 'y', 180) : v.m === 's' ? V3.espejo(pz(), 'x') : pz(), ok: v => v.m === 's' || (v.m === 'g' ? 'La pared quedó a la derecha, pero el poste rojo cambió de lado: es la misma pieza girada.' : 'Sigue siendo la derecha.'), e: 'El reflejo invierte la mano de la pieza. Ningún giro lo consigue.' }])),
  nivel('¿Tiene simetría?', 'Cazador de planos', 'Clasifica objetos por su simetría.', 'Imagina un espejo que corta el objeto.', clas(
    [['Ningún plano', 'Tiene mano o es irregular'], ['Un plano', 'Izquierda y derecha'], ['Dos o más', 'Puede dividirse varias veces']], [
      ['Soporte en L con nervio central', 1, 'Solo la Vista lateral lo divide en partes iguales.'], ['Guante', 0, 'Existe izquierdo y derecho.'], ['Dado sin puntos', 2, 'Un cubo tiene nueve planos.'], ['Brida con seis barrenos iguales', 2, 'Varios planos pasan por el eje.'], ['Silla común', 1, 'Izquierda y derecha son iguales; frente y respaldo, no.'], ['Hélice de ventilador', 0, 'Sus aspas están inclinadas hacia un mismo sentido.'], ['Placa rectangular con cuatro barrenos en las esquinas', 2, 'Tiene tres planos si es uniforme.']])),
  nivel('Reto final', 'Mente simétrica', 'Cinco preguntas del subtema.', 'Elige la mejor respuesta.', quiz([
    ['¿Dónde conviene el origen de una pieza simétrica?', ['En su centro', 'En una esquina', 'Fuera de ella', 'En un barreno'], 'Los planos principales quedan listos para reflejar.'],
    ['Un barreno a 32 mm del plano se refleja. ¿Distancia entre ambos?', ['64 mm', '32 mm', '16 mm', '96 mm'], '2 × 32.'],
    ['¿Qué crea «Simetría de pieza»?', ['Un archivo con la versión opuesta, ligada a la original', 'Un ensamblaje', 'Un croquis', 'Una copia girada'], 'Es ideal para izquierda y derecha.'],
    ['¿Qué ventaja tiene reflejar en vez de copiar medidas?', ['Los dos lados cambian juntos', 'Pesa menos', 'Se ve en rojo', 'No usa croquis'], 'La relación se conserva.'],
    ['Aparece una línea a la mitad de la pieza reflejada. ¿Qué falta?', ['Fusionar sólidos', 'Guardar', 'Vaciar', 'Acotar'], 'Al fusionar se elimina la costura.']]))];
INSUCO.iniciar({ id: "3.4", unidad: "Unidad III. Técnicas de modelado avanzadas", tema: "Utilización de la simetría para modelar piezas simétricas", titulo: "Espejo, espejo", intro: "Elige el plano correcto para completar piezas 3D y distingue reflejos de rotaciones.", logro, niveles });
