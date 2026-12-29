/* Actividad 2.4: Taller de reparación. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.4', unidad: "Unidad II. Límites y continuidad", tema: "Continuidad de una función", titulo: "Taller de reparación",
  intro: "Llegan al taller funciones rotas. Algunas se reparan con un tornillo. Otras no tienen remedio.",
  logro: "Diagnosticas una discontinuidad y sabes si tiene arreglo.",
  niveles: [
{ nombre: "Une los tramos", insignia: "Mecánico", resumen: "Mueve un parámetro hasta que no haya salto.",
  guia: "Ajusta k hasta que los dos tramos se encuentren.",
  montar: laboratorio([[r`$kx + 1$ si $x \le 2$, y $x^2 - 5$ si $x > 2$`, (x, k) => k * x + 1, x => x * x - 5, 2, -1, -3, 3, 2, r`$2k + 1 = -1$, de donde $k = -1$.`],
 [r`$x + 4$ si $x \le 1$, y $3x + k$ si $x > 1$`, x => x + 4, (x, k) => 3 * x + k, 1, 2, -4, 4, -2, r`$5 = 3 + k$, de donde $k = 2$.`],
 [r`$kx^2$ si $x \le 2$, y $x + k$ si $x > 2$`, (x, k) => k * x * x, (x, k) => x + k, 2, 2 / 3, -2, 2, 0, r`$4k = 2 + k$, de donde $k = \frac{2}{3}$. El control se mueve en tercios.`]
].map(([t, A, B, c, k, min, max, ini, e], i) => ({
  t: 'Repara: ' + t, guia: 'Los dos extremos deben coincidir en x = ' + c + '.', ctl: [{ k: 'k', n: i === 2 ? 'k, en tercios (6 significa 6/3)' : 'k', min: i === 2 ? -6 : min, max: i === 2 ? 6 : max, paso: 1, ini: i === 2 ? 6 : ini }],
  dib: v => { const q = i === 2 ? v.k / 3 : v.k; return plano({ x: [-3, 5], y: [-8, 10], w: 640, h: 440, px: 1, py: 2, alt: 'Función por tramos' }).seg(c, -8, c, 10, { d: 1, s: plano.G }).f(x => A(x, q), { a: c }).f(x => B(x, q), { de: c, s: plano.K }).pt(c, A(c, q), { f: plano.R }).pt(c, B(c, q), { h: Math.abs(A(c, q) - B(c, q)) > 1e-9 }).svg(); },
  datos: v => { const q = i === 2 ? v.k / 3 : v.k; return [['Por la izquierda', A(c, q)], ['Por la derecha', B(c, q)]]; },
  ok: v => { const q = i === 2 ? v.k / 3 : v.k; return Math.abs(A(c, q) - B(c, q)) < 1e-9; }, sol: { k: i === 2 ? 2 : k }, pista: 'Iguala los dos límites laterales y despeja k.', e }))) },
{ nombre: "Tipos de avería", insignia: "Diagnosticador", resumen: "Clasifica ocho discontinuidades.",
  guia: "Pregúntate si existe el límite y si basta con cambiar un punto.",
  montar: clasificar([
  { "n": "Evitable", "d": "El límite existe"
  },
  { "n": "De salto", "d": "Los lados dan números distintos"
  },
  { "n": "Infinita", "d": "Crece o decrece sin cota"
  },
  { "n": "Oscilante", "d": "No se asienta en ningún valor"
  }
], [
  { "t": "$\\frac{x^2 - 1}{x - 1}$ en $x = 1$", "g": 0, "e": "El límite es 2. Se repara definiendo $f(1) = 2$."
  },
  { "t": "$\\frac{\\sen x}{x}$ en $x = 0$", "g": 0, "e": "El límite es 1. Basta definir $f(0) = 1$."
  },
  { "t": "$\\frac{\\abs{x}}{x}$ en $x = 0$", "g": 1, "e": "Por la izquierda $-1$ y por la derecha $1$."
  },
  { "t": "Tarifa de §60 hasta 3 kg y §85 después, en 3 kg", "g": 1, "e": "Los límites laterales son 60 y 85."
  },
  { "t": "$\\frac{1}{(x - 4)^2}$ en $x = 4$", "g": 2, "e": "Sube sin cota por ambos lados."
  },
  { "t": "$\\tan x$ en $x = \\frac{\\pi}{2}$", "g": 2, "e": "El coseno se anula y la tangente crece sin cota."
  },
  { "t": "$\\sen\\p{\\frac{1}{x}}$ en $x = 0$", "g": 3, "e": "Oscila entre $-1$ y $1$ infinitas veces."
  },
  { "t": "$\\cos\\p{\\frac{5}{x}}$ en $x = 0$", "g": 3, "e": "El ángulo crece sin cota y el coseno no se asienta."
  }
]) },
{ nombre: "¿Qué condición falla?", insignia: "Perito", resumen: "Señala la condición que no se cumple.",
  guia: "Toca la condición que falla en cada caso.",
  montar: encontrar([
  { "t": "$f(x) = \\frac{x^2 - 16}{x - 4}$ en $x = 4$, sin definir $f(4)$", "html": "<p data-h=\"f1\">$f(4)$ existe</p><p data-h=\"\" data-n=\"0\">$\\lim_{x \\to 4} f(x)$ existe</p>", "notas": [ "Sí: $x + 4 \\to 8$." ], "fallas": { "f1": { "n": "Falla la primera condición", "e": "El denominador es 0 y no se asignó un valor." } }, "bien": "Esa condición sí se cumple."
  },
  { "t": "$g(x) = x + 1$ si $x < 0$, $g(x) = x - 1$ si $x \\ge 0$, en $x = 0$", "html": "<p data-h=\"\" data-n=\"0\">$g(0)$ existe</p><p data-h=\"f1\">$\\lim_{x \\to 0} g(x)$ existe</p>", "notas": [ "Sí: $g(0) = -1$." ], "fallas": { "f1": { "n": "Falla la segunda condición", "e": "Por la izquierda tiende a $1$ y por la derecha a $-1$." } }, "bien": "Esa condición sí se cumple."
  },
  { "t": "$h(x) = x^2$ si $x \\ne 3$, $h(3) = 0$, en $x = 3$", "html": "<p data-h=\"\" data-n=\"0\">$h(3)$ existe</p><p data-h=\"\" data-n=\"1\">$\\lim_{x \\to 3} h(x)$ existe</p><p data-h=\"f1\">El límite es igual a $h(3)$</p>", "notas": [ "Sí: vale 0.", "Sí: vale 9." ], "fallas": { "f1": { "n": "Falla la tercera condición", "e": "$9 \\ne 0$. Se repara con $h(3) = 9$." } }, "bien": "Esa condición sí se cumple."
  }
]) },
{ nombre: "Reto final", insignia: "Maestro del taller", resumen: "Seis preguntas sobre continuidad.",
  guia: "Aplica las tres condiciones.",
  montar: cuestionario([
  { "q": "$f(x) = \\frac{x - 5}{x^2 - 25}$ en $x = 5$ tiene una discontinuidad:", "o": [ "Evitable", "Infinita", "De salto", "No tiene" ], "e": "Se cancela $x - 5$ y el límite es $\\frac{1}{10}$."
  },
  { "q": "¿Dónde es continua $\\sqrt{x - 3}$?", "o": [ "En $[3, \\infty)$", "En $\\R$", "Solo en $x = 3$", "En $(-\\infty, 3]$" ], "e": "En 3 es continua por la derecha."
  },
  { "q": "Si $f$ y $g$ son continuas en $a$, ¿cuál podría no serlo?", "o": [ "$\\frac{f}{g}$", "$f + g$", "$f \\cdot g$", "$f - g$" ], "e": "Si $g(a) = 0$, el cociente no está definido."
  },
  { "q": "$\\lim_{x \\to 0} \\cos\\p{\\frac{\\sen x}{x}}$ es:", "o": [ "$\\cos(1)$", "$1$", "$0$", "No existe" ], "e": "El coseno es continuo, así que el límite entra: $\\cos(1)$."
  },
  { "q": "Una tarifa cobra §10 por GB hasta 5 GB y $C(g) = 6g + b$ después. ¿Qué $b$ evita el salto?", "o": [ "$20$", "$0$", "$50$", "$30$" ], "e": "$50 = 30 + b$."
  },
  { "q": "¿Qué fenómeno se modela mejor con una función continua?", "o": [ "La temperatura del agua que se calienta", "El número de personas en un salón", "El precio de un envío por rangos", "Los goles de un partido" ], "e": "La temperatura pasa por todos los valores intermedios."
  }
]) }
  ]
});
