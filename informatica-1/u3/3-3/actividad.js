(() => {
  const { iniciar, cuestionario, clasificar, encontrar, respuesta, esc, subir } = INSUCO;

  /* ---- Motor de fórmulas: números, texto, celdas, rangos, operadores y funciones en español ---- */
  const ERR = { nombre: '#¿NOMBRE?', valor: '#¡VALOR!', div: '#¡DIV/0!', sintaxis: 'Revisa la escritura' };
  const falla = k => { throw { excel: ERR[k] }; };
  const colNum = c => c.charCodeAt(0) - 65;
  const plano = a => a.flat(Infinity);
  const num = v => v === '' || v === undefined ? 0 : typeof v === 'boolean' ? +v : typeof v === 'number' ? v : falla('valor');
  const nums = a => plano(a).filter(v => typeof v === 'number');
  const cumple = c => { const m = /^(<=|>=|<>|<|>|=)?(.*)$/.exec(String(c)), n = m[2] !== '' && !isNaN(m[2]) ? +m[2] : m[2].toLowerCase(), op = m[1] || '='; return v => { const x = typeof v === 'string' ? v.toLowerCase() : v; if (op === '=') return x === n; if (op === '<>') return x !== n; if (typeof x !== 'number') return false; return op === '<' ? x < n : op === '>' ? x > n : op === '<=' ? x <= n : x >= n; }; };
  const FN = {
    SUMA: (...a) => nums(a).reduce((s, x) => s + x, 0), PROMEDIO: (...a) => { const n = nums(a); return n.length ? FN.SUMA(n) / n.length : falla('div'); },
    MAX: (...a) => Math.max(...nums(a)), MIN: (...a) => Math.min(...nums(a)), CONTAR: (...a) => nums(a).length, CONTARA: (...a) => plano(a).filter(v => v !== '').length,
    REDONDEAR: (x, d) => Math.round(num(x) * 10 ** num(d) + 1e-9) / 10 ** num(d), SI: (p, a, b) => p ? a : b ?? false,
    'CONTAR.SI': (r, c) => plano([r]).filter(cumple(c)).length, 'SUMAR.SI': (r, c, s) => { const f = cumple(c), S = plano([s ?? r]); return plano([r]).reduce((t, v, i) => t + (f(v) ? num(S[i]) : 0), 0); }
  };
  function evaluar(texto, celda) {
    if (texto[0] !== '=') falla('sintaxis');
    const t = texto.slice(1).toUpperCase() === texto.slice(1) ? texto.slice(1) : texto.slice(1).replace(/"[^"]*"|[^"]+/g, s => s[0] === '"' ? s : s.toUpperCase());
    const tk = t.match(/"[^"]*"|\$?[A-Z]\$?\d+(?![\d(.A-Z])|[A-Z][A-Z.]*|\d+\.?\d*|<=|>=|<>|[-+*\/^%()=<>,;:]|\S/g) || []; let i = 0;
    const ver = x => tk[i] === x, come = x => ver(x) ? (i++, true) : falla('sintaxis');
    const comp = () => { let a = suma(); while (['=', '<', '>', '<=', '>=', '<>'].includes(tk[i])) { const o = tk[i++], b = suma(), x = typeof a === 'string' ? a.toLowerCase() : a, y = typeof b === 'string' ? b.toLowerCase() : b; a = o === '=' ? x === y : o === '<>' ? x !== y : o === '<' ? x < y : o === '>' ? x > y : o === '<=' ? x <= y : x >= y; } return a; };
    const suma = () => { let a = prod(); while (ver('+') || ver('-')) { const o = tk[i++], b = prod(); a = o === '+' ? num(a) + num(b) : num(a) - num(b); } return a; };
    const prod = () => { let a = pot(); while (ver('*') || ver('/')) { const o = tk[i++], b = num(pot()); a = o === '*' ? num(a) * b : b === 0 ? falla('div') : num(a) / b; } return a; };
    const pot = () => { let a = uno(); while (ver('^')) { i++; a = num(a) ** num(uno()); } return a; };
    const uno = () => { if (ver('-')) { i++; return -num(uno()); } if (ver('+')) { i++; return uno(); } let a = atomo(); while (ver('%')) { i++; a = num(a) / 100; } return a; };
    const ref = s => { const m = /^\$?([A-Z])\$?(\d+)$/.exec(s); return m && [colNum(m[1]), +m[2]]; };
    const atomo = () => {
      const s = tk[i++]; if (s === undefined) falla('sintaxis');
      if (s === '(') { const a = comp(); come(')'); return a; }
      if (s[0] === '"') return s.slice(1, -1); if (/^\d/.test(s)) return +s;
      const r = ref(s);
      if (r) { if (!ver(':')) return celda(...r); i++; const q = ref(tk[i++] || '') || falla('sintaxis'), out = []; for (let f = r[1]; f <= q[1]; f++) for (let c = r[0]; c <= q[0]; c++) out.push(celda(c, f)); return out; }
      if (/^[A-Z]/.test(s)) { if (!ver('(')) falla('nombre'); if (!FN[s]) falla('nombre'); i++; const a = []; if (!ver(')')) do a.push(comp()); while ((ver(',') || ver(';')) && ++i); come(')'); return FN[s](...a); }
      falla('sintaxis');
    };
    const r = comp(); if (i < tk.length) falla('sintaxis'); return Array.isArray(r) ? falla('valor') : r;
  }

  /* ---- Nivel 2: retos en la hoja ---- */
  const BASE = [['Producto', 'Tipo', 'Cantidad', 'Precio', 'Importe'], ['Café americano', 'Bebida', 12, 25, 300], ['Chocolate', 'Bebida', 8, 32, 256], ['Pan de elote', 'Alimento', 15, 18, 270], ['Té de manzanilla', 'Bebida', 6, 20, 120], ['Sándwich', 'Alimento', 10, 45, 450]];
  const RETOS = [
    { t: 'Calcula en E2 el importe del café: cantidad por precio', c: 'E2', sol: '=C2*D2', pista: 'Multiplica la celda de cantidad por la de precio, sin escribir los números.', e: '12 por 25 son 300. Si cambia el precio, el importe se actualiza.' },
    { t: 'Suma en E7 todos los importes', c: 'E7', sol: '=SUMA(E2:E6)', pista: 'Usa SUMA con un rango que vaya de E2 a E6.', e: 'El rango E2:E6 abarca los cinco importes.' },
    { t: 'Obtén en E8 el precio promedio de los productos', c: 'E8', sol: '=PROMEDIO(D2:D6)', pista: 'La función es PROMEDIO y los precios están en la columna D.', e: 'El precio promedio es de 28 pesos.' },
    { t: 'Cuenta en E9 cuántos productos son de tipo Bebida', c: 'E9', sol: '=CONTAR.SI(B2:B6,"Bebida")', pista: 'CONTAR.SI pide el rango y la condición entre comillas.', e: 'Hay tres bebidas en la lista.' },
    { t: 'Suma en E10 solo los importes de las bebidas', c: 'E10', sol: '=SUMAR.SI(B2:B6,"Bebida",E2:E6)', pista: 'SUMAR.SI(dónde busco, qué busco, qué sumo).', e: 'Busca en B y suma lo que está en la misma fila de E.' },
    { t: 'Escribe en F2 una fórmula que diga "Alta" si la cantidad del café es mayor que 10 y "Baja" si no', c: 'F2', sol: '=SI(C2>10,"Alta","Baja")', pista: 'SI(prueba, valor si es verdadera, valor si es falsa). Los textos van entre comillas.', e: 'Como 12 es mayor que 10, el resultado es Alta.' }
  ];
  const hoja = Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= RETOS.length) return api.terminar();
      const R = RETOS[i]; let intentos = 0, listo = false; api.parcial(i / RETOS.length);
      const datos = BASE.map(f => [...f]); if (R.c === 'E2') datos[1][4] = '';
      const lee = d => (c, f) => d[f - 1]?.[c] ?? '';
      const filas = Math.max(6, +R.c.slice(1)), cols = R.c[0] === 'F' ? 6 : 5;
      zona.innerHTML = `<div class="reto"><small>Reto ${i + 1} de ${RETOS.length}</small><strong>${esc(R.t)}</strong></div><div class="hoja-xl"><table><tr><th></th>${[...Array(cols)].map((_, c) => `<th>${String.fromCharCode(65 + c)}</th>`).join('')}</tr>${[...Array(filas)].map((_, f) => `<tr><th>${f + 1}</th>${[...Array(cols)].map((_, c) => { const v = datos[f]?.[c] ?? '', id = String.fromCharCode(65 + c) + (f + 1); return `<td class="${typeof v === 'number' ? 'n' : ''} ${f === 0 ? 'cab-xl' : ''} ${id === R.c ? 'meta' : ''}" data-c="${id}">${esc(v)}</td>`; }).join('')}</tr>`).join('')}</table></div><form class="formula"><label class="campo">Fórmula en ${R.c}<input autocomplete="off" autocapitalize="off" spellcheck="false" value="="></label><button class="btn">Aceptar</button></form><div class="pie"></div>`;
      subir(zona);
      const inp = zona.querySelector('input'), meta = zona.querySelector('.meta'), pie = zona.querySelector('.pie');
      /* Se comprueba con dos hojas distintas para aceptar cualquier fórmula equivalente y rechazar valores fijos */
      const otra = datos.map((f, k) => k ? [f[0], k % 2 ? 'Alimento' : 'Bebida', k + 3, k * 7 + 4, k * 91] : f);
      zona.querySelector('form').onsubmit = ev => {
        ev.preventDefault(); if (listo) { i++; return uno(); }
        intentos++; const f = inp.value.trim(); let v, msg = '';
        try { v = evaluar(f, lee(datos)); } catch (e) { v = e.excel || ERR.sintaxis; msg = f[0] !== '=' ? 'Toda fórmula empieza con el signo =.' : v === ERR.nombre ? 'Excel no reconoce ese nombre. Revisa la función y las comillas del texto.' : v === ERR.valor ? 'Hay texto donde se espera un número, o un rango sin función.' : v === ERR.div ? 'Estás dividiendo entre cero.' : 'Revisa paréntesis, comas y signos.'; }
        const val = d => { try { return evaluar(f, lee(d)); } catch { return NaN; } }, igual = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 1e-6 : a === b;
        const bien = !msg && igual(v, evaluar(R.sol, lee(datos)));
        const firme = bien && igual(val(otra), evaluar(R.sol, lee(otra)));
        meta.textContent = typeof v === 'number' ? Math.round(v * 100) / 100 : v === true ? 'VERDADERO' : v === false ? 'FALSO' : v; meta.classList.toggle('n', typeof v === 'number');
        const xl = zona.querySelector('.hoja-xl'); xl.scrollLeft = xl.scrollWidth;
        if (firme) { listo = true; api.sumar(intentos === 1 ? 10 : 6); pie.innerHTML = respuesta(true, 'Correcto', R.e); zona.querySelector('form .btn').textContent = i + 1 < RETOS.length ? 'Siguiente reto' : 'Terminar nivel'; }
        else pie.innerHTML = respuesta(false, msg ? 'Excel muestra un error' : bien ? 'El resultado coincide, pero no se actualizará' : 'Ese no es el resultado', (msg || (bien ? 'Si cambian los datos, la fórmula fallará. Usa referencias a las celdas y no valores escritos.' : 'Compara tu fórmula con la pregunta.')) + (intentos > 1 ? ' Pista: ' + R.pista : '') + (intentos > 3 ? ` Una solución es ${R.sol}` : ''));
      };
      if (matchMedia('(min-width:761px)').matches) { inp.focus({ preventScroll: true }); inp.setSelectionRange(1, 1); }
    };
    uno();
  }, { max: 60, RETOS, evaluar, prueba(zona) { for (const R of RETOS) { const f = zona.querySelector('form'); f.querySelector('input').value = R.sol; f.requestSubmit(); if (!zona.querySelector('.resp.ok')) throw Error('fórmula ' + R.c); f.requestSubmit(); } } });

  iniciar({
    id: '3.3', unidad: 'Unidad III. Herramientas básicas', tema: 'Microsoft Excel', titulo: 'Laboratorio de fórmulas',
    intro: 'Aquí las fórmulas se calculan de verdad. Escribe, equivócate, corrige y descubre los errores que Excel no te avisa.',
    logro: 'Escribes fórmulas que se actualizan, lees los mensajes de error y eliges la gráfica por la pregunta.',
    niveles: [
      { nombre: '¿Qué función resuelve?', insignia: 'Caja de herramientas', resumen: 'Relaciona preguntas con funciones.', guia: 'Lee la pregunta de la persona dueña y elige la función.', montar: clasificar([{ n: 'SUMA', d: 'Total' }, { n: 'PROMEDIO', d: 'Media' }, { n: 'CONTAR.SI', d: 'Cuántos cumplen' }, { n: 'SUMAR.SI', d: 'Total de los que cumplen' }, { n: 'SI', d: 'Decidir' }], [
        { t: '¿Cuánto vendí en total?', g: 0, e: 'Suma todos los importes.' }, { t: '¿Cuántos pedidos están pendientes?', g: 2, e: 'Cuenta las celdas que dicen «Pendiente».' }, { t: '¿Cuánto vendió Laura?', g: 3, e: 'Suma solo los importes de Laura.' }, { t: '¿Cuál es la venta típica por día?', g: 1, e: 'Es la media de las ventas diarias.' }, { t: 'Mostrar «Pedir» cuando queden menos de 5', g: 4, e: 'Es una decisión con dos resultados.' }, { t: '¿Cuántas calificaciones son menores que 6?', g: 2, e: 'La condición sería "<6".' }, { t: '¿Cuánto gastamos en papelería?', g: 3, e: 'Suma los gastos cuya categoría es papelería.' }, { t: 'Aplicar descuento solo si la compra pasa de 500', g: 4, e: 'Prueba una condición y calcula según el caso.' }]) },
      { nombre: 'Escribe la fórmula', insignia: 'Manos en la hoja', resumen: 'Seis retos en una hoja que calcula.', guia: 'Escribe la fórmula y pulsa Aceptar. Puedes separar los argumentos con coma o con punto y coma.', montar: hoja },
      { nombre: 'Errores que se ven y errores que no', insignia: 'Auditoría fina', resumen: 'Encuentra las fallas de dos hojas.', guia: 'Toca las celdas con problemas. Algunas no muestran ningún mensaje.', montar: encontrar([
        { t: 'La tasa de IVA está en F1 y es de 16%. Encuentra tres errores', bien: 'Esta celda está bien calculada.', html: `<table class="datos"><tr><td>Importe</td><td>Fórmula y resultado del IVA</td></tr><tr><td><span data-h="">300</span></td><td><span data-h="">=A2*$F$1 → 48</span></td></tr><tr><td><span data-h="">250</span></td><td><span data-h="rel">=A3*F2 → 0</span></td></tr><tr><td><span data-h="">200</span></td><td><span data-h="fijo">32 escrito a mano</span></td></tr><tr><td><span data-h="txt">100 pesos</span></td><td>=A5*$F$1 → #¡VALOR!</td></tr></table>`, fallas: { rel: { n: 'Referencia que se movió', e: 'F2 está vacía. Faltó fijar la tasa con $F$1. Excel muestra 0 y no avisa.' }, fijo: { n: 'Valor escrito a mano', e: 'Hoy coincide, pero no cambiará si se modifica el importe o la tasa.' }, txt: { n: 'Número con texto', e: 'La unidad va en el encabezado. Con texto, la celda no puede calcularse.' } } },
        { t: 'Lista de clientes. Encuentra cuatro problemas de organización', bien: 'Esta celda está bien.', html: `<table class="datos"><tr><td><span data-h="">Cliente</span></td><td><span data-h="">Ciudad</span></td><td><span data-h="enc">Columna 3</span></td></tr><tr><td><span data-h="dos">Ana Ruiz, 34 años, tel. 555-0101</span></td><td><span data-h="">Puebla</span></td><td><span data-h="">1 200</span></td></tr><tr><td colspan="3"><span data-h="vac">(fila vacía)</span></td></tr><tr><td><span data-h="">Luis Vega</span></td><td><span data-h="var">pue.</span></td><td><span data-h="">950</span></td></tr></table>`, fallas: { enc: { n: 'Encabezado sin significado', e: 'Debe decir qué contiene, por ejemplo, Compra (MXN).' }, dos: { n: 'Tres datos en una celda', e: 'Nombre, edad y teléfono van en columnas distintas.' }, vac: { n: 'Fila vacía', e: 'Corta la lista: el filtro y la tabla dinámica se detienen ahí.' }, var: { n: 'Misma ciudad con dos nombres', e: 'CONTAR.SI no las sumará juntas. Usa validación de datos.' } } }]) },
      { nombre: 'Interpreta y decide', insignia: 'Mente analítica', resumen: 'Ocho preguntas de cálculo y gráficas.', guia: 'Haz las cuentas con lápiz. Es parte del reto.', montar: cuestionario([
        { q: '¿Cuánto es =10+5*2?', o: ['20', '30', '25', '17'], e: 'La multiplicación va antes: 10 + 10.' },
        { q: 'Copias =B2*$E$1 una fila hacia abajo. ¿Qué queda?', o: ['=B3*$E$1', '=B3*$E$2', '=B2*$E$1', '=C2*$E$1'], e: 'B2 es relativa y avanza. $E$1 se queda fija.' },
        { q: '¿Qué gráfica muestra las ventas de los últimos 12 meses?', o: ['Líneas', 'Circular', 'Dispersión', 'Anillo'], e: 'Las líneas muestran la evolución en el tiempo.' },
        { caso: 'Una categoría vende 80 000 con costo de 68 000. Otra vende 50 000 con costo de 35 000.', q: '¿Cuál tiene mayor margen?', o: ['La segunda, con 30%', 'La primera, con 15%', 'La primera, porque vende más', 'Son iguales'], e: '12 000 ÷ 80 000 = 15% y 15 000 ÷ 50 000 = 30%.' },
        { q: 'Una celda muestra #####. ¿Qué haces?', o: ['Ensanchar la columna', 'Borrar la fórmula', 'Reiniciar Excel', 'Cambiar la función'], e: 'El número no cabe, pero el cálculo está bien.' },
        { q: '¿Qué título comunica mejor?', o: ['Las ventas crecieron 18% desde marzo', 'Gráfico 1', 'Ventas', 'Datos del trimestre'], e: 'Dice la conclusión que la gráfica demuestra.' },
        { q: 'Tus notas son 9 en exámenes (40%), 8 en proyecto (20%), 10 en asistencia (10%), 9 en participación (10%) y 9 en tareas (20%). ¿Cuál es el resultado?', o: ['8.9', '9.0', '9.2', '8.5'], e: '3.6 + 1.6 + 1 + 0.9 + 1.8 = 8.9. El promedio simple daría 9.' },
        { q: '¿Qué hábito descubre más errores silenciosos?', o: ['Estimar el resultado y pedir otra revisión', 'Usar más colores', 'Ocultar columnas', 'Imprimir la hoja'], e: 'Los errores sin mensaje solo aparecen cuando alguien duda del resultado.' }]) }]
  });
})();
