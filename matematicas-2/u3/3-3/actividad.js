/* Actividad 3.3: Ondas y crecimiento. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.3', unidad: "Unidad III. Derivada de una función", tema: "Trigonométricas, exponenciales y logarítmicas", titulo: "Ondas y crecimiento",
  intro: "Hay curvas que ondulan y curvas que explotan. Descubre cómo cambian y encuentra la única base que es su propia derivada.",
  logro: "Derivas ondas, exponenciales y logaritmos sin perder la cadena.",
  niveles: [
{ nombre: "Sintoniza a e", insignia: "Sintonizador", resumen: "Busca la base cuya derivada es igual a la función.",
  guia: "La curva roja es $b^x$ y la gris es su derivada. Encuentra la base que las hace coincidir. En los otros retos, ajusta una tasa.",
  montar: laboratorio([{ t: r`Haz que $b^x$ sea su propia derivada`, guia: 'La razón entre la derivada y la función debe ser 1, con dos decimales.', ctl: [{ k: 'b', n: 'Base b', min: 1.5, max: 4, paso: .01, ini: 2 }],
  dib: v => plano({ x: [-2, 2], y: [-1, 8], w: 640, h: 440, px: 1, py: 1, alt: 'Exponencial y su derivada' }).f(x => v.b ** x * Math.log(v.b), { s: '#A9ABB0', w: 9 }).f(x => v.b ** x).svg(), datos: v => [['Derivada entre función', Math.log(v.b)]], ok: v => Math.abs(Math.log(v.b) - 1) < .002, sol: { b: 2.72 },
  pista: 'Si la razón es menor que 1, sube la base. Si es mayor, bájala.', e: r`La razón es $\ln b$, que vale 1 cuando $b = e \approx 2.71828$.` },
 { t: r`Un cultivo sigue $100e^{kt}$. Debe duplicarse en 5 horas`, guia: 'Ajusta la tasa k con dos decimales.', ctl: [{ k: 'k', n: 'Tasa k', min: .02, max: .4, paso: .01, ini: .05 }],
  dib: v => plano({ x: [0, 10], y: [0, 500], w: 640, h: 440, px: 1, py: 100, alt: 'Crecimiento exponencial' }).seg(5, 0, 5, 200, { d: 1, s: plano.G }).seg(0, 200, 5, 200, { d: 1, s: plano.G }).f(t => 100 * Math.exp(v.k * t)).pt(5, 200, { h: 1 }).svg(), datos: v => [['Cantidad en t = 5', Math.round(100 * Math.exp(5 * v.k))], ['Rapidez inicial', Math.round(100 * v.k * 10) / 10]], ok: v => Math.abs(v.k - .14) < 1e-9, sol: { k: .14 },
  pista: 'En t = 5 la curva debe pasar por el círculo, en 200.', e: r`$e^{5k} = 2$ da $k = \frac{\ln 2}{5} \approx 0.139$. Un crecimiento de 14% por hora duplica en unas 5 horas.` },
 { t: r`Haz que la pendiente máxima de $\sen(bx)$ sea 3`, guia: 'La pendiente máxima ocurre al cruzar el eje.', ctl: [{ k: 'b', n: 'b', min: .5, max: 5, paso: .5, ini: 1 }],
  dib: v => plano({ x: [-3.2, 3.2], y: [-2, 2], w: 640, h: 380, px: 1, py: 1, alt: 'Onda con su tangente en el origen' }).f(x => Math.sin(v.b * x)).recta(0, 0, v.b, { s: plano.K }).pt(0, 0).svg(), datos: v => [['Pendiente en 0', v.b], ['Periodo', 2 * Math.PI / v.b]], ok: v => v.b === 3, sol: { b: 3 },
  pista: r`La derivada es $b\cos(bx)$ y el coseno vale 1 en 0.`, e: r`$(\sen(bx))' = b\cos(bx)$, cuyo máximo es $b = 3$. Una onda más rápida es más empinada.` }]) },
{ nombre: "Parejas de derivadas", insignia: "Casamentero", resumen: "Encuentra la derivada de cada función.",
  guia: "Elige la derivada correcta de cada función.",
  montar: clasificar([
  { "n": "$\\cos x$", "d": "Vale 1 en 0"
  },
  { "n": "$-\\sen x$", "d": "Vale 0 en 0"
  },
  { "n": "$e^x$", "d": "No cambia al derivar"
  },
  { "n": "$\\frac{1}{x}$", "d": "Decrece para x positiva"
  }
], [
  { "t": "$\\sen x$", "g": 0, "e": "La pendiente del seno es el coseno."
  },
  { "t": "$\\sen x + 7$", "g": 0, "e": "La constante desaparece."
  },
  { "t": "$\\cos x$", "g": 1, "e": "El signo menos es el detalle que más se olvida."
  },
  { "t": "$\\cos x - 2$", "g": 1, "e": "Bajar la curva no cambia sus pendientes."
  },
  { "t": "$e^x$", "g": 2, "e": "Es su propia derivada."
  },
  { "t": "$e^x + 10$", "g": 2, "e": "La constante no aporta pendiente."
  },
  { "t": "$\\ln x$", "g": 3, "e": "Derivada del logaritmo natural."
  },
  { "t": "$\\ln(5x)$", "g": 3, "e": "$\\frac{5}{5x} = \\frac{1}{x}$. También: $\\ln 5 + \\ln x$."
  }
]) },
{ nombre: "Cadenas en acción", insignia: "Encadenador", resumen: "Evalúa derivadas compuestas.",
  guia: "Deriva primero y después sustituye. Usa radianes.",
  montar: calcular([
  { vista: "$f(x) = \\sen(6x)$", grande: 1, "t":"Una onda rápida","pide":"¿Cuánto vale $f'(0)$?","r":6,"tol":0.001,"pista":"Multiplica por la derivada de $6x$.","e":"$f'(x) = 6\\cos(6x)$ y $\\cos 0 = 1$."},
  { vista: "$f(x) = 10e^{-2x}$", grande: 1, "t":"Exponencial con signo","pide":"¿Cuánto vale $f'(0)$?","r":-20,"tol":0.001,"pista":"La derivada del exponente es $-2$.","e":"$f'(x) = -20e^{-2x}$ y $e^0 = 1$."},
  { vista: "$f(x) = \\ln(x^2 + 3)$", grande: 1, "t":"Logaritmo de un grupo","pide":"¿Cuánto vale $f'(1)$?","r":0.5,"tol":0.001,"pista":"Derivada de lo de dentro entre lo de dentro.","e":"$\\frac{2x}{x^2 + 3}$ en $1$: $\\frac{2}{4} = 0.5$."},
  { vista: "$f(x) = xe^x$", grande: 1, "t":"Producto","pide":"¿Cuánto vale $f'(0)$?","r":1,"tol":0.001,"pista":"Regla del producto.","e":"$f'(x) = e^x + xe^x$, que en 0 vale $1$."}
]) },
{ nombre: "Reto final", insignia: "Maestría trascendente", resumen: "Seis preguntas de cálculo e interpretación.",
  guia: "Cuida los signos y la cadena.",
  montar: cuestionario([
  { "q": "La derivada de $\\sen^2 x$ es:", "o": [ "$2\\sen x\\cos x$", "$2\\sen x$", "$\\cos^2 x$", "$2\\cos x$" ], "e": "Es $(\\sen x)^2$: $2\\sen x$ por la derivada del seno."
  },
  { "q": "La derivada de $5^x$ es:", "o": [ "$5^x\\ln 5$", "$x \\cdot 5^{x - 1}$", "$5^x$", "$\\frac{5^x}{\\ln 5}$" ], "e": "Para base $b$, $(b^x)' = b^x\\ln b$."
  },
  { "q": "Una población crece a un ritmo proporcional a su tamaño. ¿Qué modelo la describe?", "o": [ "$P = Ae^{kt}$", "$P = At + k$", "$P = A\\sen(kt)$", "$P = k\\ln t$" ], "e": "$P' = kP$ es la propiedad de la exponencial."
  },
  { "q": "¿Por qué las fórmulas de derivadas del seno piden radianes?", "o": [ "Porque el límite especial vale 1 solo en radianes", "Porque los grados no son números", "Porque el seno no existe en grados", "Por costumbre" ], "e": "El límite $\\frac{\\sen x}{x} \\to 1$ solo es cierto en radianes."
  },
  { "q": "La derivada de $\\tan x$ es siempre:", "o": [ "Positiva", "Negativa", "Cero", "Igual a 1" ], "e": "Es $\\sec^2 x$, un cuadrado de un número distinto de cero."
  },
  { "q": "Un medicamento sigue $M(t) = 80e^{-0.5t}$ mg. ¿A qué ritmo cambia al inicio?", "o": [ "Baja 40 mg por hora", "Baja 80 mg por hora", "Sube 40 mg por hora", "Baja 0.5 mg por hora" ], "e": "$M'(0) = 80(-0.5) = -40$."
  }
]) }
  ]
});
