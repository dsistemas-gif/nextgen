(() => {
const { actividad, clasificar, cuestionario, rejilla, N, plano, curva, tramo, punto, seguido, explorar, capturar } = DIN;
const calor = k => { const s = [10]; for (let i = 0; i < 8; i++) s.push((1 - k) * s.at(-1)); return s; };
const raiz = a => { const s = [2.5]; for (let i = 0; i < 6; i++) s.push(s.at(-1) - a * (s.at(-1) ** 2 - 3)); return s; };
const linea = (s, m) => [...s.slice(1).map((y, i) => tramo([i, Math.max(-m, Math.min(m, s[i]))], [i + 1, Math.max(-m, Math.min(m, y))])), ...s.map((y, i) => Math.abs(y) <= m ? punto([i, y], undefined, { r: 4 }) : null)];
actividad({ id: '1.3', unidad: 'Unidad I. Introducción a los Métodos Numéricos', tema: 'Estabilidad y convergencia', titulo: '¿Se acerca o se escapa?',
  intro: 'Un mismo problema puede converger o explotar según cómo lo escribas.',
  logro: 'Reconoces cuándo una iteración converge y con qué rapidez.',
  niveles: [
    ['Domina la iteración', 'Pulso estable', 'Ajusta tres procesos.', 'Mueve el factor y mira hacia dónde va la sucesión.', explorar([
      { t: 'Calma la calefacción: que el error se reduzca a la mitad y sin oscilar', nota: 'El error cumple e_{n+1} = (1 - k) e_n.', c: [['k', 'k', 0, 3, .25, 2.5]], ver: v => plano([-.8, 8, -30, 30], linea(calor(v.k), 30), { igual: false, paso: [1, 10] }) + rejilla(['Factor 1 - k', 'Comportamiento'], [[N(1 - v.k), Math.abs(1 - v.k) > 1 ? 'Se escapa' : Math.abs(1 - v.k) === 1 ? 'No se acerca' : v.k > 1 ? 'Oscila y se acerca' : 'Se acerca']]), meta: v => v.k === .5 ? '' : v.k > 1 ? 'El factor es negativo: la temperatura oscila. Baja k.' : 'Busca que el factor 1 - k sea 0.5.', sol: { k: .5 }, e: '1 - 0.5 = 0.5: cada paso reduce el error a la mitad.' },
      { t: 'Encuentra el mayor k que oscila y aun así converge', c: [['k', 'k', 0, 3, .25, .5]], ver: v => plano([-.8, 8, -30, 30], linea(calor(v.k), 30), { igual: false, paso: [1, 10] }) + rejilla(['Factor 1 - k'], [[N(1 - v.k)]]), meta: v => v.k === 1.75 ? '' : v.k >= 2 ? 'Con k = 2 o más ya no se acerca.' : 'Todavía puedes subir k.', sol: { k: 1.75 }, e: 'El factor es -0.75. Su valor absoluto es menor que 1.' },
      { t: 'Calcula √3 con x_{n+1} = x_n - a(x_n^2 - 3)', nota: 'Elige a para que el error en el paso 6 sea menor que 0.0001.', c: [['a', 'a', .05, .8, .05, .7]], ver: v => plano([0, 6, 0, 4], [curva(() => Math.sqrt(3), '#8b8d92', { w: 2, guion: '6 5' }), ...linea(raiz(v.a), 4)], { igual: false }) + rejilla(['Paso 6', 'Error'], [[isFinite(raiz(v.a)[6]) && Math.abs(raiz(v.a)[6]) < 1e6 ? raiz(v.a)[6].toFixed(6) : 'Enorme', Math.abs(raiz(v.a)[6] - Math.sqrt(3)) < 1e6 ? Math.abs(raiz(v.a)[6] - Math.sqrt(3)).toFixed(6) : 'Enorme']]), meta: v => Math.abs(raiz(v.a)[6] - Math.sqrt(3)) < 1e-4 ? '' : v.a > .3 ? 'El factor es muy grande y la sucesión salta. Baja a.' : 'Se acerca, pero despacio. Sube a un poco.', sol: { a: .3 }, e: "g'(√3) = 1 - 2a√3. Con a = 0.3 vale cerca de -0.04, casi cero." }])],
    ['Rapidez y clase', 'Cronómetro', 'Calcula cuatro resultados y clasifica seis situaciones.', 'Lineal: el error se multiplica por un número fijo. Cuadrática: se eleva al cuadrado.', seguido(capturar([
      { t: 'Convergencia lineal con C = 0.5. El error es 0.08. ¿Cuál es el siguiente?', c: [['Error', .04]], pista: 'Multiplica por 0.5.', e: '0.08 · 0.5 = 0.04.' },
      { t: 'Convergencia cuadrática con C = 1. El error es 0.2. ¿Cuál es el siguiente?', c: [['Error', .04]], pista: 'Eleva al cuadrado.', e: '0.2^2 = 0.04. El que sigue es 0.0016.' },
      { t: 'x_{n+1} = √(x_n + 6), con x_0 = 3. ¿Cuánto vale x_1?', c: [['x_1 =', 3]], pista: '√9.', e: 'El 3 es un punto fijo.' },
      { t: 'I_n = 1 - n I_{n-1}. Si I_2 = 0.26, calcula I_3', c: [['I_3 =', .22]], pista: '1 - 3(0.26).', e: 'Un error en I_2 se triplica en I_3.' }]), clasificar(['Converge', 'No converge'], [
      ["g'(r) = 0.3", 0, 'Su valor absoluto es menor que 1.'], ["g'(r) = -2", 1, 'Oscila y se aleja.'], ["g'(r) = -0.9", 0, 'Oscila y se acerca muy despacio.'], ['Errores: 0.1, 0.3, 0.9', 1, 'Se triplican en cada paso.'], ['Errores: 0.1, 0.01, 0.0001', 0, 'Convergencia cuadrática.'], ['Factor 1.01 repetido mil veces', 1, 'Crece cerca de 20 000 veces.']]))],
    ['Reto final', 'Rumbo firme', 'Seis preguntas del subtema.', 'Elige la mejor respuesta.', cuestionario([
      ['Un algoritmo estable', 'Mantiene pequeños los errores pequeños', 'Nunca comete errores', 'Siempre es rápido', 'No necesita datos', 'Los errores no crecen sin control.'],
      ['Orden 2 significa que cerca de la solución', 'Las cifras correctas casi se duplican', 'Se hacen dos pasos', 'El error se divide entre 2', 'Hay dos raíces', 'El error nuevo es proporcional al cuadrado del anterior.'],
      ['La condición es una propiedad', 'Del problema', 'Del algoritmo', 'De la computadora', 'Del lenguaje', 'La estabilidad es la del algoritmo.'],
      ['Un punto fijo de g cumple', 'g(r) = r', 'g(r) = 0', "g'(r) = r", 'g(r) = 1', 'La iteración ya no cambia.'],
      ['¿Para qué se fija un máximo de iteraciones?', 'Para terminar aunque no converja', 'Para ganar precisión', 'Para evitar el redondeo', 'Para usar menos cifras', 'Evita un ciclo infinito.'],
      ['Un problema mal condicionado', 'Amplifica los errores de los datos', 'No tiene solución', 'Se resuelve en un paso', 'Solo falla con Python', 'Ocurre con cualquier algoritmo.']])]] });
})();
