/* Actividad 1.2: Taller de disfraces. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.2', unidad: "Unidad I. Introducción a la integral indefinida", tema: "Técnicas de integración básicas", titulo: "Taller de disfraces",
  intro: "Muchas integrales difíciles son fáciles disfrazadas. Tu trabajo es quitarles el disfraz sin perder ninguna pieza.",
  logro: "Eliges entre sustitución y partes, y detectas los errores más comunes.",
  niveles: [
{ nombre: "¿Quién se disfraza?", insignia: "Ojo de sastre", resumen: "Elige la mejor estrategia para cada integral.",
  guia: "Busca una función cuya derivada también esté en el integrando.",
  montar: clasificar([
  { "n": "$u$ es la base", "d": "Un grupo elevado a una potencia o dentro de una raíz"
  },
  { "n": "$u$ es el exponente", "d": "La derivada del exponente está afuera"
  },
  { "n": "$u$ es el denominador", "d": "Arriba está su derivada"
  },
  { "n": "Por partes", "d": "Dos tipos de función sin relación de derivada"
  }
], [
  { "t": "$\\int x\\sqrt{x^2 + 9}\\,dx$", "g": 0, "e": "Con $u = x^2 + 9$ queda $\\frac{1}{3}(x^2 + 9)^{3/2} + C$."
  },
  { "t": "$\\int (5x - 2)^7\\,dx$", "g": 0, "e": "Con $u = 5x - 2$ queda $\\frac{(5x - 2)^8}{40} + C$."
  },
  { "t": "$\\int x^2 e^{x^3}\\,dx$", "g": 1, "e": "Con $u = x^3$ queda $\\frac{1}{3}e^{x^3} + C$."
  },
  { "t": "$\\int \\cos x\\, e^{\\sen x}\\,dx$", "g": 1, "e": "Con $u = \\sen x$ queda $e^{\\sen x} + C$."
  },
  { "t": "$\\int \\frac{2x}{x^2 + 7}\\,dx$", "g": 2, "e": "El resultado es $\\ln(x^2 + 7) + C$."
  },
  { "t": "$\\int \\frac{e^x}{e^x + 1}\\,dx$", "g": 2, "e": "El resultado es $\\ln(e^x + 1) + C$."
  },
  { "t": "$\\int xe^{4x}\\,dx$", "g": 3, "e": "Toma $u = x$ y $dv = e^{4x}\\,dx$."
  },
  { "t": "$\\int \\ln x\\,dx$", "g": 3, "e": "Toma $u = \\ln x$ y $dv = dx$. Resulta $x\\ln x - x + C$."
  }
]) },
{ nombre: "Por partes, paso a paso", insignia: "Costurero", resumen: "Ordena dos integraciones por partes.",
  guia: "La fórmula es $\\int u\\,dv = uv - \\int v\\,du$.",
  montar: ordenar([
  { "t": "Calcula $\\int x\\sen(2x)\\,dx$", "inicio": "Hay un polinomio y un seno.", "fin": "Resultado: $-\\frac{x\\cos(2x)}{2} + \\frac{\\sen(2x)}{4} + C$.", "pista": "Primero se reparten los papeles de $u$ y $dv$.", "pasos": [ { "n": "Elige $u = x$ y $dv = \\sen(2x)\\,dx$", "e": "Al derivar $x$ se simplifica." }, { "n": "Obtén $du = dx$ y $v = -\\frac{\\cos(2x)}{2}$", "e": "Se deriva $u$ y se integra $dv$." }, { "n": "Aplica la fórmula: $-\\frac{x\\cos(2x)}{2} + \\frac{1}{2}\\int \\cos(2x)\\,dx$", "e": "Menos por menos da más." }, { "n": "Resuelve la integral que quedó: $\\frac{\\sen(2x)}{4}$", "e": "Ya es inmediata." }, { "n": "Agrega $C$ y comprueba derivando", "e": "La derivada debe ser $x\\sen(2x)$." } ]
  },
  { "t": "Calcula $\\int x^2\\ln x\\,dx$", "inicio": "El logaritmo no tiene integral inmediata.", "fin": "Resultado: $\\frac{x^3\\ln x}{3} - \\frac{x^3}{9} + C$.", "pista": "Según ILATE, el logaritmo va antes que la potencia.", "pasos": [ { "n": "Elige $u = \\ln x$ y $dv = x^2\\,dx$", "e": "ILATE pone primero al logaritmo." }, { "n": "Obtén $du = \\frac{1}{x}\\,dx$ y $v = \\frac{x^3}{3}$", "e": "El logaritmo desaparece al derivar." }, { "n": "Aplica la fórmula: $\\frac{x^3\\ln x}{3} - \\int \\frac{x^3}{3} \\cdot \\frac{1}{x}\\,dx$", "e": "Es $uv - \\int v\\,du$." }, { "n": "Simplifica: $\\frac{x^3\\ln x}{3} - \\int \\frac{x^2}{3}\\,dx$", "e": "Una $x$ se cancela." }, { "n": "Integra la potencia y agrega $C$", "e": "Aparece $\\frac{x^3}{9}$." } ]
  }
]) },
{ nombre: "Taller de reparación", insignia: "Remendador", resumen: "Encuentra dónde se rompió cada procedimiento.",
  guia: "Toca la línea equivocada de cada solución.",
  montar: encontrar([
  { "t": "$\\int 2x(x^2 + 1)^4\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">$u = x^2 + 1$ y $du = 2x\\,dx$</p><p data-h=\"\" data-n=\"1\">$\\int u^4\\,du = \\frac{u^5}{5} + C$</p><p data-h=\"f1\">Respuesta final: $\\frac{u^5}{5} + C$</p>", "notas": [ "La derivada de $u$ está completa.", "Es una potencia." ], "fallas": { "f1": { "n": "No regresó a la variable original", "e": "Hay que escribir $\\frac{(x^2 + 1)^5}{5} + C$." } }, "bien": "Ese paso está bien."
  },
  { "t": "$\\int \\cos(3x)\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">$u = 3x$</p><p data-h=\"f1\">$du = dx$</p><p data-h=\"f2\">Resultado: $\\sen(3x) + C$</p>", "notas": [ "Es una buena elección." ], "fallas": { "f1": { "n": "Olvidó el factor 3", "e": "$du = 3\\,dx$, por lo que $dx = \\frac{du}{3}$." }, "f2": { "n": "Arrastra el error anterior", "e": "El correcto es $\\frac{\\sen(3x)}{3} + C$." } }, "bien": "Ese paso está bien."
  },
  { "t": "$\\int x\\cos x\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">$u = x$, $dv = \\cos x\\,dx$, $v = \\sen x$</p><p data-h=\"f1\">$x\\sen x + \\int \\sen x\\,dx$</p><p data-h=\"\" data-n=\"1\">La respuesta correcta es $x\\sen x + \\cos x + C$</p>", "notas": [ "Los papeles están bien repartidos.", "Al derivar se obtiene $x\\cos x$." ], "fallas": { "f1": { "n": "Signo equivocado en la fórmula", "e": "Es $uv - \\int v\\,du$." } }, "bien": "Ese paso está bien."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en técnicas", resumen: "Seis preguntas sobre sustitución y partes.",
  guia: "Antes de elegir, imagina la derivada de la respuesta.",
  montar: cuestionario([
  { "q": "La sustitución es la lectura al revés de:", "o": [ "La regla de la cadena", "La regla del producto", "La regla del cociente", "La definición de límite" ], "e": "Se reconoce una función interior multiplicada por su derivada."
  },
  { "q": "La integración por partes viene de:", "o": [ "La regla del producto", "La regla de la cadena", "La regla de la potencia", "El teorema del valor medio" ], "e": "Se integra $(uv)' = u'v + uv'$ y se despeja."
  },
  { "q": "Para $\\int \\frac{\\ln x}{x}\\,dx$ conviene:", "o": [ "$u = \\ln x$ por sustitución", "$u = x$ por sustitución", "Dividir las dos integrales", "Partes con $u = \\frac{1}{x}$" ], "e": "La derivada de $\\ln x$ está presente: $\\frac{1}{x}$."
  },
  { "q": "$\\int \\sen^3 x\\cos x\\,dx$ es:", "o": [ "$\\frac{\\sen^4 x}{4} + C$", "$\\frac{\\cos^4 x}{4} + C$", "$3\\sen^2 x + C$", "$\\frac{\\sen^4 x\\cos^2 x}{8} + C$" ], "e": "Con $u = \\sen x$ queda $\\int u^3\\,du$."
  },
  { "q": "En $\\int x^2 e^x\\,dx$ hay que aplicar partes:", "o": [ "Dos veces", "Una vez", "Cinco veces", "Ninguna, es inmediata" ], "e": "Cada vez el grado del polinomio baja uno."
  },
  { "q": "$\\int \\frac{x}{x^2 + 4}\\,dx$ es:", "o": [ "$\\frac{1}{2}\\ln(x^2 + 4) + C$", "$\\ln(x^2 + 4) + C$", "$2\\ln(x^2 + 4) + C$", "$\\arctan\\p{\\frac{x}{2}} + C$" ], "e": "Falta un 2 arriba, que se compensa con $\\frac{1}{2}$."
  }
]) }
  ]
});
