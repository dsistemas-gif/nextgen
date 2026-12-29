/* Actividad 1.3: ¿Función o impostora?. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.3', unidad: "Unidad I. Números reales y funciones", tema: "Definición y clasificación de funciones", titulo: "¿Función o impostora?",
  intro: "Hay curvas que parecen funciones y no lo son. Desenmascáralas con la recta vertical y descubre qué valores acepta cada fórmula.",
  logro: "Distingues una función de una impostora y encuentras su dominio.",
  niveles: [
{ nombre: "La recta vertical", insignia: "Detector de impostoras", resumen: "Mueve una recta y busca más de un corte.",
  guia: "Mueve la recta hasta encontrar un lugar donde la curva tenga más de un punto. Ese lugar demuestra que no es función.",
  montar: laboratorio([['una parábola acostada', 4, g => g.param(t => t * t - 2, t => t, -3, 3), x => x > -2 ? 2 : x === -2 ? 1 : 0, -4, r`En $x = y^2 - 2$, cada $x$ mayor que $-2$ tiene dos valores de $y$.`, 2],
 ['una elipse', 4, g => g.param(t => 3 * Math.cos(t), t => 2 * Math.sin(t), 0, 6.2832), x => Math.abs(x) < 3 ? 2 : Math.abs(x) === 3 ? 1 : 0, -4, 'Entre −3 y 3 la recta toca la elipse arriba y abajo.', 1],
 ['una curva casi perfecta', 4, g => g.f(x => .5 * x + 1, { a: 1 }).f(x => 3 - x, { de: 1, a: 4 }).pt(1, 1.5, { f: plano.R }).pt(1, 2, { f: plano.R }), x => x === 1 ? 2 : 1, -3, r`Solo falla en $x = 1$, donde hay dos puntos rellenos. Un solo lugar basta para que no sea función.`, 1]
].map(([n, m, dib, cortes, ini, e, sol]) => ({
  t: 'Demuestra que ' + n + ' no es función', guia: 'Busca un valor de x con dos salidas.', ctl: [{ k: 'x', n: 'Posición de la recta', min: -4, max: 4, paso: .5, ini }],
  dib: v => { const g = plano({ x: [-m - .5, m + .5], y: [-3.5, 3.5], w: 640, h: 420, alt: 'Curva y recta vertical' }); dib(g); return g.seg(v.x, -3.5, v.x, 3.5, { d: 1, w: 3.5 }).svg(); },
  datos: v => [['Puntos de corte', cortes(v.x)]], ok: v => cortes(v.x) > 1, sol: { x: sol }, pista: 'En esa posición la recta toca la curva una vez o ninguna. Prueba en otro lugar.', e
}))) },
{ nombre: "Familias de funciones", insignia: "Genealogista", resumen: "Reconoce la familia por su fórmula.",
  guia: "Observa dónde está la variable: en la base, en el exponente, dentro de una raíz o de un seno.",
  montar: clasificar([
  { "n": "Polinomial", "d": "Potencias enteras no negativas de x"
  },
  { "n": "Racional", "d": "Cociente de polinomios"
  },
  { "n": "Exponencial", "d": "La variable está en el exponente"
  },
  { "n": "Trigonométrica", "d": "Seno, coseno o tangente"
  }
], [
  { "t": "$4x^3 - x + 2$", "g": 0, "e": "Suma de potencias enteras de $x$: polinomio de grado 3."
  },
  { "t": "$\\frac{x^2}{5} + 1$", "g": 0, "e": "El denominador es un número. Es el polinomio $0.2x^2 + 1$."
  },
  { "t": "$\\frac{x + 1}{x^2 - 9}$", "g": 1, "e": "Polinomio entre polinomio. Excluye $3$ y $-3$."
  },
  { "t": "$\\frac{1}{x}$", "g": 1, "e": "Es el cociente de los polinomios $1$ y $x$."
  },
  { "t": "$3 \\cdot 2^x$", "g": 2, "e": "La base es fija y la variable es el exponente."
  },
  { "t": "$e^{-0.1x}$", "g": 2, "e": "Describe un decrecimiento exponencial."
  },
  { "t": "$2\\sen(x) + 1$", "g": 3, "e": "Es una onda con amplitud 2."
  },
  { "t": "$\\cos(3x)$", "g": 3, "e": "Se repite en ciclos más cortos que el coseno."
  }
]) },
{ nombre: "Evalúa y delimita", insignia: "Operador", resumen: "Sustituye valores y encuentra límites del dominio.",
  guia: "Sustituye el valor completo en todas las apariciones de x.",
  montar: calcular([
  { vista: "$f(x) = x^2 - 5x$", grande: 1, "t":"Evalúa con un negativo","pide":"¿Cuánto vale $f(-2)$?","r":14,"tol":0.001,"pista":"$(-2)^2 = 4$ y $-5(-2) = 10$.","e":"$f(-2) = 4 + 10 = 14$."},
  { vista: "$f(x) = 3x$ si $x < 4$, $f(x) = x^2$ si $x \\ge 4$", "t":"Una función por partes","pide":"¿Cuánto vale $f(4)$?","r":16,"tol":0.001,"pista":"¿En qué tramo está el 4? Mira el signo igual.","e":"El 4 pertenece al segundo tramo: $4^2 = 16$."},
  { vista: "$f(x) = \\sqrt{2x - 9}$", grande: 1, "t":"El menor valor permitido","pide":"¿Cuál es el menor $x$ del dominio?","r":4.5,"tol":0.001,"pista":"El radicando debe ser mayor o igual que cero.","e":"$2x - 9 \\ge 0$ da $x \\ge 4.5$."},
  { vista: "$g(x) = (x - 1)^2 + 6$", grande: 1, "t":"El menor valor del rango","pide":"¿Cuál es el menor valor que alcanza?","r":6,"tol":0.001,"pista":"Un cuadrado nunca es negativo.","e":"El cuadrado vale 0 en $x = 1$ y $g(1) = 6$. El rango es $[6, \\infty)$."}
]) },
{ nombre: "Reto final", insignia: "Juez de funciones", resumen: "Seis preguntas sobre definición, dominio y simetría.",
  guia: "Piensa en un contraejemplo antes de responder.",
  montar: cuestionario([
  { "q": "¿Cuál relación **no** es función del primer dato al segundo?", "o": [ "Persona y sus números telefónicos", "Persona y su fecha de nacimiento", "Número y su cuadrado", "Producto y su precio vigente en la caja" ], "e": "Una persona puede tener varios números telefónicos: una entrada con varias salidas."
  },
  { "q": "El dominio de $\\frac{\\sqrt{x}}{x - 3}$ es:", "o": [ "$[0, 3) \\cup (3, \\infty)$", "$x \\ne 3$", "$(3, \\infty)$", "$[0, \\infty)$" ], "e": "La raíz pide $x \\ge 0$ y el denominador $x \\ne 3$."
  },
  { "q": "¿Qué función es par?", "o": [ "$x^4 + 1$", "$x^3$", "$x + 1$", "$2^x$" ], "e": "$(-x)^4 + 1 = x^4 + 1$. La gráfica es simétrica respecto al eje $y$."
  },
  { "q": "Si una recta **horizontal** corta la gráfica dos veces, la función:", "o": [ "No es inyectiva", "No es función", "No tiene dominio", "Es lineal" ], "e": "La recta horizontal detecta salidas repetidas. La función sigue siendo función."
  },
  { "q": "Un taxi cobra §15 de banderazo y §8 por km. ¿Qué función describe el cobro?", "o": [ "$C(k) = 8k + 15$", "$C(k) = 15k + 8$", "$C(k) = 23k$", "$C(k) = 8 \\cdot 15^k$" ], "e": "El cargo fijo es la ordenada al origen y §8 la pendiente."
  },
  { "q": "El rango de $f(x) = -x^2 + 9$ es:", "o": [ "$(-\\infty, 9]$", "$[9, \\infty)$", "$[-3, 3]$", "$\\R$" ], "e": "$-x^2$ nunca es positivo, así que el máximo es 9."
  }
]) }
  ]
});
