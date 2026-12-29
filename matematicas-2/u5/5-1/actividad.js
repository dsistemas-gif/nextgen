/* Actividad 5.1: Sin despejar. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.1', unidad: "Unidad V. Diferenciación implícita y teorema de L’Hôpital", tema: "Diferenciación implícita", titulo: "Sin despejar",
  intro: "Hay curvas donde despejar $y$ es una pesadilla. No hace falta: deriva la ecuación tal como está y obtén su pendiente.",
  logro: "Derivas ecuaciones sin despejar y no olvidas ningún factor.",
  niveles: [
{ nombre: "Recorre la curva", insignia: "Navegante", resumen: "Busca puntos con la pendiente pedida.",
  guia: "Mueve el punto sobre la curva. El ángulo se mide desde el eje x.",
  montar: laboratorio([['el círculo x² + y² = 25', 5, 5, 'la tangente sea horizontal', 90, m => Math.abs(m) < 1e-6, 40, r`$y' = -\frac{x}{y}$ es cero cuando $x = 0$: en $(0, 5)$ y en $(0, -5)$.`, 'Busca el punto más alto o el más bajo.'],
 ['el círculo x² + y² = 25', 5, 5, 'la pendiente sea −1', 45, m => Math.abs(m + 1) < 1e-6, 100, r`$-\frac{x}{y} = -1$ pide $x = y$. Hay dos puntos: a 45° y a 225°.`, 'La pendiente es −x/y. ¿Qué relación deben tener x y y?'],
 [r`la elipse $\frac{x^2}{36} + \frac{y^2}{9} = 1$`, 6, 3, 'la pendiente sea 0.5', 135, m => Math.abs(m - .5) < 1e-6, 30, r`$y' = -\frac{x}{4y}$. En $x = -\frac{6}{\sqrt{2}}$, $y = \frac{3}{\sqrt{2}}$ resulta $\frac{1}{2}$. También en el punto opuesto.`, 'Una pendiente positiva exige que x y y tengan signos contrarios.']
].map(([c, a, b, meta, s, ok, ini, e, pista]) => { const P = g => { const t = g * Math.PI / 180, x = a * Math.cos(t), y = b * Math.sin(t); return [x, y, Math.abs(y) < 1e-9 ? Infinity : -b * b * x / (a * a * y)]; }; return {
  t: 'En ' + c + ', logra que ' + meta, guia: 'El control mueve el punto en pasos de 5 grados.', ctl: [{ k: 'g', n: 'Posición (grados)', min: 0, max: 355, paso: 5, ini }],
  dib: v => { const [x, y, m] = P(v.g); return plano({ x: [-8, 8], y: [-6, 6], w: 640, h: 480, px: 1, py: 1, alt: 'Curva cerrada con recta tangente' }).param(t => a * Math.cos(t), t => b * Math.sin(t), 0, 6.2832).recta(x, y, m, { s: plano.K }).pt(x, y).svg(); },
  datos: v => { const [x, y, m] = P(v.g); return [['Punto', '(' + plano.num(Math.round(x * 100) / 100) + ', ' + plano.num(Math.round(y * 100) / 100) + ')'], ['Pendiente', m === Infinity ? 'Vertical' : m]]; }, ok: v => ok(P(v.g)[2]), sol: { g: s }, pista, e }; })) },
{ nombre: "Deriva sin despejar", insignia: "Implícito", resumen: "Ordena dos derivaciones implícitas.",
  guia: "Recuerda: cada vez que derivas una expresión con y aparece y'.",
  montar: ordenar([
  { "t": "Encuentra $y'$ en $x^2 + 3y^2 = 12$", "inicio": "No despejes $y$.", "fin": "Resultado: $y' = -\\frac{x}{3y}$.", "pista": "Lo primero es derivar los dos lados de la ecuación.", "pasos": [ { "n": "Deriva ambos lados: $2x + 6yy' = 0$", "e": "El término $3y^2$ aporta el factor $y'$." }, { "n": "Aísla: $6yy' = -2x$", "e": "El término sin $y'$ cambia de lado." }, { "n": "Divide entre $6y$: $y' = \\frac{-2x}{6y}$", "e": "Vale si $y \\ne 0$." }, { "n": "Simplifica la fracción", "e": "Queda $-\\frac{x}{3y}$." } ]
  },
  { "t": "Encuentra $y'$ en $xy + y^2 = 8$", "inicio": "Hay un producto de $x$ por $y$.", "fin": "Resultado: $y' = -\\frac{y}{x + 2y}$.", "pista": "El primer término necesita la regla del producto.", "pasos": [ { "n": "Deriva el producto: $y + xy'$", "e": "$1 \\cdot y + x \\cdot y'$." }, { "n": "Completa: $y + xy' + 2yy' = 0$", "e": "La derivada de $y^2$ es $2yy'$." }, { "n": "Reúne: $xy' + 2yy' = -y$", "e": "Los términos con $y'$ quedan juntos." }, { "n": "Factoriza: $y'(x + 2y) = -y$", "e": "Es el paso que permite despejar." }, { "n": "Divide entre $x + 2y$", "e": "El resultado depende de $x$ y de $y$." } ]
  }
]) },
{ nombre: "El factor olvidado", insignia: "Detector de omisiones", resumen: "Encuentra errores en derivaciones implícitas.",
  guia: "Toca las líneas equivocadas.",
  montar: encontrar([
  { "t": "Derivadas de términos respecto a $x$", "html": "<p data-h=\"\" data-n=\"0\">$(x^3)' = 3x^2$</p><p data-h=\"f1\">$(y^3)' = 3y^2$</p><p data-h=\"f2\">$(xy)' = y'$</p><p data-h=\"\" data-n=\"1\">$(\\sen y)' = \\cos y \\cdot y'$</p>", "notas": [ "Es una potencia de $x$, sin factor extra.", "Cadena aplicada correctamente." ], "fallas": { "f1": { "n": "Falta $y'$", "e": "$y$ depende de $x$: la derivada es $3y^2 y'$." }, "f2": { "n": "No usó la regla del producto", "e": "Es $y + xy'$." } }, "bien": "Ese término está bien derivado."
  },
  { "t": "Solución de $x^2 + y^2 = 2x$", "html": "<p data-h=\"\" data-n=\"0\">$2x + 2yy' = 2$</p><p data-h=\"\" data-n=\"1\">$2yy' = 2 - 2x$</p><p data-h=\"f1\">$y' = 1 - x$</p>", "notas": [ "Se derivaron los dos lados.", "Se aisló el término con $y'$." ], "fallas": { "f1": { "n": "Olvidó dividir entre $y$", "e": "La respuesta es $y' = \\frac{1 - x}{y}$." } }, "bien": "Ese paso está bien."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría implícita", resumen: "Seis preguntas sobre curvas implícitas.",
  guia: "Deriva en papel antes de responder.",
  montar: cuestionario([
  { "q": "La derivada de $y^2$ respecto a $x$ es:", "o": [ "$2yy'$", "$2y$", "$2x$", "$y'^2$" ], "e": "Por la cadena, se multiplica por $y'$."
  },
  { "q": "En $xy = 12$, la pendiente en $(3, 4)$ es:", "o": [ "$-\\frac{4}{3}$", "$\\frac{4}{3}$", "$-\\frac{3}{4}$", "$-12$" ], "e": "$y + xy' = 0$, así que $y' = -\\frac{y}{x}$."
  },
  { "q": "En $x^2 + y^2 = 169$, la pendiente en $(5, -12)$ es:", "o": [ "$\\frac{5}{12}$", "$-\\frac{5}{12}$", "$\\frac{12}{5}$", "$-\\frac{12}{5}$" ], "e": "$-\\frac{x}{y} = -\\frac{5}{-12}$."
  },
  { "q": "¿Cuándo conviene la derivación logarítmica?", "o": [ "En $y = x^{\\sen x}$", "En $y = x^3$", "En $y = 5x + 1$", "En $y = \\sen x$" ], "e": "Los logaritmos bajan el exponente."
  },
  { "q": "¿Por qué $y'$ puede depender de $y$ en una curva implícita?", "o": [ "Porque una misma $x$ puede tener varios puntos", "Porque hubo un error", "Porque $y$ es constante", "Porque la curva es una recta" ], "e": "En el círculo, por ejemplo, arriba y abajo las pendientes son opuestas."
  },
  { "q": "Una demanda cumple $pq = 600$. Con $p = 20$ y $q = 30$, si el precio sube un peso, $q$ cambia cerca de:", "o": [ "$-1.5$", "$1.5$", "$-20$", "$-0.67$" ], "e": "$q + pq' = 0$, y $q' = -\\frac{q}{p} = -1.5$."
  }
]) }
  ]
});
