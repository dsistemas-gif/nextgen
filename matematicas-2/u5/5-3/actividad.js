/* Actividad 5.3: El duelo de los infinitos. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.3', unidad: "Unidad V. Diferenciación implícita y teorema de L’Hôpital", tema: "Formas indeterminadas y L’Hôpital", titulo: "El duelo de los infinitos",
  intro: "Cero contra cero. Infinito contra infinito. No gana el más grande, sino el más rápido. Sé el árbitro de cada duelo.",
  logro: "Aplicas el teorema solo cuando se puede y anticipas quién gana.",
  niveles: [
{ nombre: "¿Qué forma es?", insignia: "Árbitro", resumen: "Reconoce la forma de ocho límites.",
  guia: "Sustituye mentalmente antes de clasificar.",
  montar: clasificar([
  { "n": "$\\frac{0}{0}$", "d": "Dos ceros en duelo"
  },
  { "n": "$\\frac{\\infty}{\\infty}$", "d": "Dos infinitos en duelo"
  },
  { "n": "$0 \\cdot \\infty$", "d": "Hay que pasar un factor abajo"
  },
  { "n": "No es indeterminada", "d": "Se conoce de inmediato"
  }
], [
  { "t": "$\\lim_{x \\to 0} \\frac{\\sen x}{e^x - 1}$", "g": 0, "e": "Ambos valen 0. El límite es $1$."
  },
  { "t": "$\\lim_{x \\to 1} \\frac{\\ln x}{x^2 - 1}$", "g": 0, "e": "$\\ln 1 = 0$. El límite es $\\frac{1}{2}$."
  },
  { "t": "$\\lim_{x \\to \\infty} \\frac{x}{e^x}$", "g": 1, "e": "Gana la exponencial: $0$."
  },
  { "t": "$\\lim_{x \\to \\infty} \\frac{\\ln x}{\\sqrt{x}}$", "g": 1, "e": "Gana la raíz: $0$."
  },
  { "t": "$\\lim_{x \\to \\infty} xe^{-x}$", "g": 2, "e": "Se escribe $\\frac{x}{e^x}$."
  },
  { "t": "$\\lim_{x \\to 0^{+}} \\sqrt{x}\\ln x$", "g": 2, "e": "Se escribe $\\frac{\\ln x}{x^{-1/2}}$ y tiende a $0$."
  },
  { "t": "$\\lim_{x \\to 0} \\frac{\\cos x}{x + 2}$", "g": 3, "e": "Vale $\\frac{1}{2}$ por sustitución."
  },
  { "t": "$\\lim_{x \\to \\infty} \\frac{5}{e^x}$", "g": 3, "e": "Un número entre infinito tiende a $0$."
  }
]) },
{ nombre: "Usos indebidos", insignia: "Juez del teorema", resumen: "Encuentra aplicaciones incorrectas de L’Hôpital.",
  guia: "Toca la línea donde se rompe una regla.",
  montar: encontrar([
  { "t": "Solución de $\\lim_{x \\to 2} \\frac{x^2 + 1}{x + 3}$", "html": "<p data-h=\"f1\">Derivo arriba y abajo: $\\frac{2x}{1}$</p><p data-h=\"f2\">El límite es $4$</p>", "notas": [], "fallas": { "f1": { "n": "La forma no es indeterminada", "e": "Al sustituir queda $\\frac{5}{5} = 1$. No se puede derivar." }, "f2": { "n": "Resultado falso", "e": "El valor correcto es $1$." } }, "bien": "Esa línea es válida."
  },
  { "t": "Solución de $\\lim_{x \\to 0} \\frac{e^x - 1}{x}$", "html": "<p data-h=\"\" data-n=\"0\">La forma es $\\frac{0}{0}$</p><p data-h=\"f1\">Derivo el cociente: $\\frac{xe^x - (e^x - 1)}{x^2}$</p>", "notas": [ "$e^0 - 1 = 0$." ], "fallas": { "f1": { "n": "Usó la regla del cociente", "e": "El teorema deriva numerador y denominador por separado: $\\frac{e^x}{1} \\to 1$." } }, "bien": "Esa línea es válida."
  },
  { "t": "Solución de $\\lim_{x \\to 0} \\frac{x^2 + 2x}{\\sen x}$", "html": "<p data-h=\"\" data-n=\"0\">La forma es $\\frac{0}{0}$</p><p data-h=\"\" data-n=\"1\">Primera derivación: $\\frac{2x + 2}{\\cos x}$</p><p data-h=\"f1\">Segunda derivación: $\\frac{2}{-\\sen x}$</p>", "notas": [ "Correcto.", "Ahora la forma es $\\frac{2}{1}$: hay que detenerse." ], "fallas": { "f1": { "n": "Derivó de más", "e": "Ya no era indeterminada. El límite es $2$." } }, "bien": "Esa línea es válida."
  }
]) },
{ nombre: "Resuelve el duelo", insignia: "Estratega de límites", resumen: "Calcula límites con el teorema.",
  guia: "Comprueba la forma antes de cada derivación.",
  montar: calcular([
  { vista: "$\\lim_{x \\to 0} \\frac{\\sen(5x)}{e^x - 1}$", grande: 1, "t":"Cero contra cero","pide":"¿Cuánto vale?","r":5,"tol":0.001,"pista":"Deriva arriba y abajo por separado.","e":"$\\frac{5\\cos(5x)}{e^x} \\to 5$."},
  { vista: "$\\lim_{x \\to 0} \\frac{1 - \\cos(2x)}{x^2}$", grande: 1, "t":"Dos veces","pide":"¿Cuánto vale?","r":2,"tol":0.001,"pista":"La primera derivación vuelve a dar $\\frac{0}{0}$.","e":"$\\frac{2\\sen(2x)}{2x} \\to \\frac{4\\cos(2x)}{2} = 2$."},
  { vista: "$\\lim_{x \\to \\infty} \\frac{3x + \\ln x}{x}$", grande: 1, "t":"Infinito contra infinito","pide":"¿Cuánto vale?","r":3,"tol":0.001,"pista":"La derivada de arriba es $3 + \\frac{1}{x}$.","e":"$3 + \\frac{1}{x} \\to 3$."},
  { vista: "$\\lim_{n \\to \\infty} \\p{1 + \\frac{2}{n}}^n$", grande: 1, "t":"Interés continuo","pide":"Escribe el valor con dos decimales","r":7.389,"tol":0.01,"pista":"Es $e$ elevado a un número.","e":"El logaritmo tiende a 2, así que el límite es $e^2 \\approx 7.39$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en indeterminaciones", resumen: "Seis preguntas para cerrar la unidad.",
  guia: "Pregúntate primero si el teorema aplica.",
  montar: cuestionario([
  { "q": "¿Cuál **no** es una forma indeterminada?", "o": [ "$\\infty \\cdot \\infty$", "$0 \\cdot \\infty$", "$1^\\infty$", "$\\infty - \\infty$" ], "e": "Un número cada vez más grande por otro crece sin cota."
  },
  { "q": "$\\lim_{x \\to 0} \\frac{\\tan(3x)}{x}$ es:", "o": [ "$3$", "$1$", "$0$", "$\\frac{1}{3}$" ], "e": "$\\frac{3\\sec^2(3x)}{1} \\to 3$."
  },
  { "q": "De más lento a más rápido, cuando $x \\to \\infty$:", "o": [ "$\\ln x$, $x^2$, $e^x$", "$x^2$, $\\ln x$, $e^x$", "$e^x$, $x^2$, $\\ln x$", "$\\ln x$, $e^x$, $x^2$" ], "e": "Se comprueba con L’Hôpital en cada cociente."
  },
  { "q": "Si $\\frac{f'}{g'}$ no tiene límite, entonces $\\frac{f}{g}$:", "o": [ "Podría tener límite o no", "Tampoco tiene límite", "Tiende a 0", "Tiende a infinito" ], "e": "El teorema no concluye. Hay que intentar otro camino."
  },
  { "q": "Para resolver $\\lim_{x \\to 0^{+}} x^x$, el primer paso es:", "o": [ "Tomar logaritmo natural", "Derivar $x^x$ como potencia", "Factorizar", "Usar el conjugado" ], "e": "Es de la forma $0^0$. $x\\ln x \\to 0$ y el límite es $e^0 = 1$."
  },
  { "q": "$\\lim_{x \\to 0} \\frac{x - \\sen x}{x^3}$ es:", "o": [ "$\\frac{1}{6}$", "$0$", "$1$", "$\\infty$" ], "e": "Tres derivaciones: $\\frac{\\cos x}{6} \\to \\frac{1}{6}$."
  }
]) }
  ]
});
