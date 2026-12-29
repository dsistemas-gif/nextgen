const { iniciar, cuestionario, encontrar, simulador, traza, opciones, rejilla } = INSUCO;
const euclides = (a, b, nota, cierre) => {
  const filas = [], pasos = []; const vista = x => rejilla(['Vuelta', 'a', 'b', 'a mod b'], x);
  let n = 1, A = a, B = b;
  while (B) {
    const r = A % B, q = Math.floor(A / B);
    pasos.push({ pide: `¿Cuánto es ${A} mod ${B}?`, r, ops: opciones(r, q, B, r + 1, Math.abs(A - B)), vista: vista([...filas, [n, A, B, '?']]), e: `${A} = ${q} × ${B} + ${r}. El residuo es ${r}.`, pista: `Busca cuántas veces completas cabe ${B} en ${A} y quédate con lo que sobra.` });
    filas.push([n, A, B, r]);
    pasos.push(r ? { pide: '¿Qué valores tendrán a y b en la siguiente vuelta?', r: `a = ${B}, b = ${r}`, ops: opciones(`a = ${B}, b = ${r}`, `a = ${r}, b = ${B}`, `a = ${A}, b = ${r}`), vista: vista(filas), e: 'El divisor pasa a ser a, y el residuo pasa a ser b.', pista: 'La instrucción es a, b = b, a mod b.' }
      : { pide: 'El residuo fue 0. ¿Cuál es el máximo común divisor?', r: B, ops: opciones(B, 0, A, n), vista: vista(filas), e: `Al pasar el 0 a b, el ciclo termina y a vale ${B}.`, pista: 'Es el último divisor distinto de cero.' });
    [A, B] = [B, r]; n++;
  }
  return { t: `Calcula mcd(${a}, ${b})`, nota, pasos, fin: vista([...filas, ['Fin', A, 0, '']]), cierre };
};
/* Robot: D = [dx, dy]; el programa se ejecuta de verdad sobre la cuadrícula */
const robot = (mapa, prog) => {
  const G = mapa.map(f => [...f]); let x, y, d = 0; G.forEach((f, j) => f.forEach((c, i) => { if (c === 'R') { x = i; y = j; } }));
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]], ruta = [[x, y]]; let pasos = 0, choque = false;
  const libre = () => { const c = G[y + D[d][1]]?.[x + D[d][0]]; return c !== undefined && c !== '#'; };
  const R = { libre, meta: () => G[y][x] === 'M', avanza() { if (choque || ++pasos > 200) throw Error('fin'); if (!libre()) { choque = true; throw Error('choque'); } x += D[d][0]; y += D[d][1]; ruta.push([x, y]); }, der() { if (++pasos > 200) throw Error('fin'); d = (d + 1) % 4; }, izq() { if (++pasos > 200) throw Error('fin'); d = (d + 3) % 4; } };
  let aviso = ''; try { prog(R); } catch (e) { aviso = e.message === 'choque' ? 'El robot chocó con un muro.' : 'El robot repite lo mismo sin terminar.'; }
  const html = `<div class="tablero" style="grid-template-columns:repeat(${G[0].length},1fr)">${G.flatMap((f, j) => f.map((c, i) => `<span class="${c === '#' ? 'muro' : ''} ${c === 'M' ? 'meta' : ''} ${ruta.some(p => p[0] === i && p[1] === j) ? 'paso' : ''}">${i === x && j === y ? ['▶', '▼', '◀', '▲'][d] : ''}</span>`)).join('')}</div><p class="nota">El borde verde es la meta. El camino aparece en rosa.</p>`;
  return { html, ok: G[y][x] === 'M' && !aviso, aviso: aviso || 'El programa terminó antes de llegar a la meta.' };
};
const mision = (t, nota, mapa, grupos, sol, haz, e) => ({ t, nota, sol, e, grupos: grupos.map(([id, n, ...ops]) => ({ id, n, fila: 1, ops: ops.map(([k, x]) => ({ k, n: x })) })),
  evaluar(s) { const listo = grupos.every(g => s[g[0]]); const r = robot(mapa, R => { if (listo) haz(R, s); }); return { ok: listo && r.ok, msg: r.aviso, vista: r.html }; } });
const giro = [['d', 'girar a la derecha'], ['i', 'girar a la izquierda']], num = (...a) => a.map(x => [String(x), String(x)]);
const gira = (R, k) => k === 'd' ? R.der() : R.izq();
iniciar({
  id: '1.1', unidad: 'Unidad I. Análisis de algoritmos', tema: 'Fundamentos de algoritmos', titulo: 'El robot literal',
  intro: 'Este robot hace exactamente lo que dices, no lo que quisiste decir. Aprende a darle instrucciones precisas.',
  logro: 'Ya sabes escribir y seguir instrucciones que una máquina puede obedecer.',
  niveles: [
    { nombre: 'Caza la ambigüedad', insignia: 'Ojo literal', resumen: 'Encuentra instrucciones que el robot no puede seguir.', guia: 'Toca cada instrucción que permita más de una interpretación, que nunca termine o que no se pueda ejecutar.', montar: encontrar([
      { t: 'Algoritmo para preparar agua de limón', html: '<p data-h="">Recibe 1 litro de agua, 4 limones y 60 gramos de azúcar.</p><p data-h="">Corta cada limón en dos mitades.</p><p data-h="poco">Exprime un poco los limones.</p><p data-h="">Agrega los 60 gramos de azúcar.</p><p data-h="rato">Mezcla durante un rato.</p><p data-h="">Entrega la jarra.</p>', fallas: { poco: { n: '«Un poco» no es una cantidad', e: 'Una instrucción precisa diría: exprime las 8 mitades hasta que no salga jugo.' }, rato: { n: '«Un rato» no tiene final definido', e: 'Funciona mejor: mezcla 60 segundos.' } }, bien: 'Esta instrucción es clara: todos harían lo mismo.' },
      { t: 'Algoritmo para encontrar el número mayor de una lista', html: '<p data-h="">Recibe una lista con al menos un número.</p><p data-h="">Guarda el primer número en «mayor».</p><p data-h="varios">Revisa varios de los números siguientes.</p><p data-h="">Si el número revisado es mayor que «mayor», guárdalo en «mayor».</p><p data-h="sinfin">Repite mientras «mayor» sea mayor o igual que el primero.</p><p data-h="salida">Termina.</p>', fallas: { varios: { n: '«Varios» puede dejar fuera al mayor', e: 'Debe revisar todos los números, uno por uno.' }, sinfin: { n: 'Esa condición siempre se cumple', e: 'El algoritmo nunca terminaría. Le falta finitud.' }, salida: { n: 'Falta la salida', e: 'Antes de terminar debe entregar «mayor».' } }, bien: 'Esta parte es precisa y se puede ejecutar.' }], { valor: 6 }) },
    { nombre: 'Euclides, paso a paso', insignia: 'Seguidor de trazas', resumen: 'Ejecuta el algoritmo de hace 2,300 años.', guia: 'Actúa como la computadora: haz una operación a la vez.', montar: traza([
      euclides(252, 105, 'El algoritmo repite: a, b = b, a mod b, hasta que b sea 0.', 'El residuo siempre es menor que el divisor. Por eso b baja en cada vuelta y el algoritmo termina.'),
      euclides(48, 180, 'Ahora el primer número es el menor. Observa qué ocurre en la primera vuelta.', 'Si a es menor que b, la primera vuelta solo los intercambia. No hace falta un caso especial.')]) },
    { nombre: 'Programa al robot', insignia: 'Programador', resumen: 'Completa tres programas y mira el recorrido.', guia: 'Elige qué va en cada hueco. El robot empieza mirando a la derecha.', montar: simulador([
      mision('Avanza [ ? ] veces, luego [ ? ], luego avanza [ ? ] veces', 'Cuenta los pasos, no las casillas.', ['R....', '####.', '...#.', '...#M'], [['a', 'Primer avance', ...num(3, 4, 5)], ['g', 'Giro', ...giro], ['b', 'Segundo avance', ...num(2, 3, 4)]], { a: '4', g: 'd', b: '3' }, (R, s) => { for (let i = 0; i < +s.a; i++) R.avanza(); gira(R, s.g); for (let i = 0; i < +s.b; i++) R.avanza(); }, 'Cinco casillas se recorren con cuatro pasos. Contar de más es uno de los errores más comunes en programación.'),
      mision('Repite [ ? ] veces: avanza, [ ? ], avanza, [ ? ]', 'Una escalera se resuelve repitiendo el mismo escalón.', ['R.##', '#..#', '##..', '###M'], [['n', 'Repeticiones', ...num(2, 3, 4)], ['g', 'Primer giro', ...giro], ['h', 'Segundo giro', ...giro]], { n: '3', g: 'd', h: 'i' }, (R, s) => { for (let i = 0; i < +s.n; i++) { R.avanza(); gira(R, s.g); R.avanza(); gira(R, s.h); } }, 'Tres repeticiones de cuatro órdenes. El segundo giro deja al robot listo para el siguiente escalón.'),
      mision('Mientras [ ? ]: si [ ? ], avanza; si no, gira a la derecha', 'Este programa debe servir para cualquier pasillo en espiral, sin contar pasos.', ['R.....', '#####.', '...M#.', '.####.', '......'], [['m', 'Condición del ciclo', ['meta', 'no estés en la meta'], ['libre', 'haya camino libre'], ['siempre', 'sea verdadero']], ['s', 'Condición de la decisión', ['libre', 'hay camino libre enfrente'], ['muro', 'hay un muro enfrente']]], { m: 'meta', s: 'libre' }, (R, s) => { while (s.m === 'siempre' || (s.m === 'meta' ? !R.meta() : R.libre())) { if (R.libre() === (s.s === 'libre')) R.avanza(); else R.der(); } }, 'El ciclo termina en la meta y la decisión evita los muros. Funciona sin saber el tamaño del camino.')]) },
    { nombre: 'Reto final', insignia: 'Domador de robots', resumen: 'Ocho preguntas del tema.', guia: 'Lee con calma y elige la mejor respuesta.', montar: cuestionario([
      { q: '¿Qué propiedad falta si un algoritmo puede repetirse para siempre?', o: ['Finitud', 'Entrada', 'Generalidad', 'Salida'], e: 'Un algoritmo debe terminar después de un número finito de pasos.' },
      { q: '«Ordenar los pedidos por fecha» es:', o: ['Un problema', 'Una instancia', 'Un algoritmo', 'Una estructura de datos'], e: 'El problema describe qué se quiere. La instancia trae datos concretos y el algoritmo dice cómo resolverlo.' },
      { q: '¿Cuál es el resultado de mcd(17, 5)?', o: ['1', '2', '5', '17'], e: '17 mod 5 = 2, 5 mod 2 = 1 y 2 mod 1 = 0. El último divisor es 1.' },
      { q: '¿Por qué siempre termina el algoritmo de Euclides?', o: ['El residuo disminuye y no puede ser negativo', 'Los dos números son pares', 'La computadora limita las vueltas a cien', 'El divisor aumenta en cada vuelta'], e: 'Una cantidad entera que baja y nunca es negativa llega a cero.' },
      { q: '¿Qué es un invariante de ciclo?', o: ['Una afirmación que se cumple en cada vuelta', 'Una variable que nunca se usa', 'Una constante escrita al inicio del programa', 'El número de vueltas del ciclo'], e: 'Sirve para demostrar que el resultado es correcto.' },
      { caso: 'Un programa entrega bien el promedio de 5 calificaciones, pero falla con una lista vacía.', q: '¿Qué ocurre?', o: ['El algoritmo no contempla un caso límite', 'Una lista vacía nunca puede ser una entrada', 'Falta memoria en la computadora', 'Python no sabe dividir'], e: 'Hay que definir qué se entrega cuando no hay datos.' },
      { q: '¿Qué diferencia hay entre un algoritmo y un programa?', o: ['El programa lo expresa en un lenguaje concreto', 'El algoritmo solo existe dentro de la computadora', 'El programa no puede tener errores', 'Ninguna, son sinónimos exactos'], e: 'Un mismo algoritmo puede escribirse en Python, en C++ o en papel.' },
      { q: 'Un algoritmo correcto es el que:', o: ['Entrega la respuesta debida para toda entrada válida', 'Funciona con todos los ejemplos que trae el enunciado', 'Usa pocas líneas de código', 'Termina en menos de un segundo'], e: 'Los ejemplos ayudan a encontrar errores, pero no demuestran que no existan.' }]) }]
});
