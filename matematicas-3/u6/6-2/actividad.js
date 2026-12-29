/* Actividad 6.2: Persigue la curva. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.2', unidad: "Unidad VI. Introducción a las series", tema: "Series de potencias", titulo: "Persigue la curva",
  intro: "Un polinomio puede disfrazarse de seno, de exponencial o de logaritmo. Cuantos más términos tenga, mejor es el disfraz.",
  logro: "Usas las series básicas para construir y reconocer otras.",
  niveles: [
{ nombre: "El polinomio persigue", insignia: "Perseguidor", resumen: "Agrega términos hasta que el polinomio cubra la curva.",
  guia: "La curva negra es la función. La roja es el polinomio de Maclaurin.",
  montar: laboratorio([{ t: r`Cubre $\sen x$ en $[-5, 5]$ con un error menor que 0.1`, guia: 'Cada término agrega una potencia impar.', ctl: [{ k: 'n', n: 'Número de términos', min: 1, max: 10, paso: 1, ini: 2 }], F: Math.sin, S: (x, n) => { let s = 0, t = x; for (let i = 0; i < n; i++) { s += t; t *= -x * x / ((2 * i + 2) * (2 * i + 3)); } return s; }, x: [-8, 8], y: [-3, 3], m: 5, tol: .1, sol: { n: 7 }, pista: 'El error es mayor en los extremos del intervalo.', e: r`Con 7 términos, hasta $\frac{x^{13}}{13!}$, el error máximo es cercano a 0.02.` },
 { t: r`Cubre $e^x$ en $[-2, 2]$ con un error menor que 0.05`, guia: 'Aquí aparecen todas las potencias.', ctl: [{ k: 'n', n: 'Número de términos', min: 1, max: 10, paso: 1, ini: 2 }], F: Math.exp, S: (x, n) => { let s = 0, t = 1; for (let i = 0; i < n; i++) { s += t; t *= x / (i + 1); } return s; }, x: [-4, 3], y: [-1.5, 9], m: 2, tol: .05, sol: { n: 7 }, pista: 'El peor error está en x = 2.', e: r`Con 7 términos, hasta $\frac{x^6}{6!}$, el error en $x = 2$ es $0.034$.` },
 { t: r`Con 12 términos de $\frac{1}{1 - x}$, encuentra el mayor x con un error menor que 0.05`, guia: 'Este polinomio no puede perseguir a la curva más allá de cierto punto.', ctl: [{ k: 'c', n: 'x', min: 0, max: .9, paso: .1, ini: .2 }], F: x => 1 / (1 - x), S: x => (1 - x ** 12) / (1 - x), x: [-1.5, 1.5], y: [-1.5, 9], sol: { c: .7 }, pista: 'El error es x¹² / (1 − x). Avanza hasta que rebase 0.05 y regresa un paso.', e: r`En $x = 0.7$ el error es 0.046 y en 0.8 ya es 0.34. Fuera de $\abs{x} < 1$ la serie diverge.` }
].map(o => { const mx = v => { let m = 0; for (let i = -100; i <= 100; i++) m = Math.max(m, Math.abs(o.F(o.m * i / 100) - o.S(o.m * i / 100, v.n))); return m; }; return { ...o, dib: v => { const g = plano({ x: o.x, y: o.y, w: 640, h: 420, px: o.m ? 1 : .5, py: 1, alt: 'Función y polinomio' }); if (o.m) g.banda(-o.m, o.m, o.y[0], o.y[1], { f: plano.G, o: .1 }); g.f(o.m ? o.F : x => Math.abs(1 - x) < .01 ? NaN : o.F(x), { s: plano.K, w: 6 }).f(x => o.S(x, v.n), { w: 3 }); return (o.m ? g : g.pt(v.c, o.F(v.c)).seg(1, o.y[0], 1, o.y[1], { d: 1, s: plano.G })).svg(); },
  datos: v => o.m ? [['Términos', v.n], ['Error máximo en el intervalo', mx(v)]] : [['Función', o.F(v.c)], ['Polinomio', o.S(v.c)], ['Error', o.F(v.c) - o.S(v.c)]], ok: v => o.m ? mx(v) < o.tol : Math.abs(v.c - .7) < 1e-6 }; })) },
{ nombre: "¿Quién es esta serie?", insignia: "Identificador", resumen: "Relaciona cada serie con la función que la origina.",
  guia: "Algunas tienen una sustitución adentro.",
  montar: clasificar([
  { "n": "Exponencial", "d": "Todas las potencias entre factoriales"
  },
  { "n": "Seno", "d": "Potencias impares del argumento, con signos alternos"
  },
  { "n": "Coseno", "d": "Potencias pares del argumento, con signos alternos"
  },
  { "n": "Geométrica", "d": "Sin factoriales"
  }
], [
  { "t": "$1 + 2x + \\frac{(2x)^2}{2!} + \\frac{(2x)^3}{3!} + \\dots$", "g": 0, "e": "Es $e^{2x}$."
  },
  { "t": "$1 - x^2 + \\frac{x^4}{2!} - \\frac{x^6}{3!} + \\dots$", "g": 0, "e": "Es $e^{-x^2}$."
  },
  { "t": "$x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$", "g": 1, "e": "Es $\\sen x$."
  },
  { "t": "$x^2 - \\frac{x^6}{3!} + \\frac{x^{10}}{5!} - \\dots$", "g": 1, "e": "Es $\\sen(x^2)$."
  },
  { "t": "$1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$", "g": 2, "e": "Es $\\cos x$."
  },
  { "t": "$1 - \\frac{9x^2}{2!} + \\frac{81x^4}{4!} - \\dots$", "g": 2, "e": "Es $\\cos(3x)$."
  },
  { "t": "$1 - x + x^2 - x^3 + \\dots$", "g": 3, "e": "Es $\\frac{1}{1 + x}$, si $\\abs{x} < 1$."
  },
  { "t": "$1 + x^2 + x^4 + x^6 + \\dots$", "g": 3, "e": "Es $\\frac{1}{1 - x^2}$, si $\\abs{x} < 1$."
  }
]) },
{ nombre: "Construye una serie nueva", insignia: "Constructor de series", resumen: "Ordena la construcción de dos series.",
  guia: "Parte siempre de una serie conocida.",
  montar: ordenar([
  { "t": "Construye la serie de $\\arctan x$", "inicio": "Su derivada es $\\frac{1}{1 + x^2}$.", "fin": "Resultado: $x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots$, para $\\abs{x} \\le 1$.", "pista": "Empieza con la serie geométrica.", "pasos": [ { "n": "Parte de $\\frac{1}{1 - u} = 1 + u + u^2 + \\dots$", "e": "Vale para $\\abs{u} < 1$." }, { "n": "Sustituye $u = -x^2$", "e": "Resulta $1 - x^2 + x^4 - \\dots$." }, { "n": "Integra término a término", "e": "Aparecen $x$, $\\frac{x^3}{3}$ y $\\frac{x^5}{5}$." }, { "n": "Usa $\\arctan 0 = 0$ para hallar $C = 0$", "e": "La constante desaparece." } ]
  },
  { "t": "Aproxima $\\int_0^1 e^{-x^2}\\,dx$ con una serie", "inicio": "No existe antiderivada elemental.", "fin": "Con cinco términos se obtiene 0.747.", "pista": "Empieza con la serie de la exponencial.", "pasos": [ { "n": "Escribe $e^u = 1 + u + \\frac{u^2}{2!} + \\dots$", "e": "Converge para todo $u$." }, { "n": "Sustituye $u = -x^2$", "e": "Resulta $1 - x^2 + \\frac{x^4}{2!} - \\dots$." }, { "n": "Integra cada término de 0 a 1", "e": "Resulta $1 - \\frac{1}{3} + \\frac{1}{10} - \\frac{1}{42} + \\frac{1}{216} - \\dots$." }, { "n": "Suma hasta que el siguiente término sea menor que el error permitido", "e": "En una serie alternante eso acota el error." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en potencias", resumen: "Seis preguntas sobre Taylor y Maclaurin.",
  guia: "Las cuatro series básicas resuelven casi todo.",
  montar: cuestionario([
  { "q": "El coeficiente de $x^n$ en la serie de Maclaurin de $f$ es:", "o": [ "$\\frac{f^{(n)}(0)}{n!}$", "$f^{(n)}(0)$", "$\\frac{f(0)}{n}$", "$n!\\,f^{(n)}(0)$" ], "e": "Así el polinomio y la función comparten sus derivadas en 0."
  },
  { "q": "Una serie de Maclaurin es una serie de Taylor con centro en:", "o": [ "$0$", "$1$", "$e$", "Cualquier punto" ], "e": "Es un caso particular."
  },
  { "q": "El radio de convergencia de $\\sum x^n$ es:", "o": [ "1", "0", "Infinito", "2" ], "e": "Es geométrica de razón $x$."
  },
  { "q": "La serie de $\\cos x$ solo tiene potencias pares porque:", "o": [ "El coseno es par", "El coseno es impar", "El coseno es positivo", "El coseno está acotado" ], "e": "Una función par no cambia al cambiar el signo de $x$."
  },
  { "q": "Los primeros términos de $e^{3x}$ son:", "o": [ "$1 + 3x + \\frac{9x^2}{2}$", "$1 + 3x + 3x^2$", "$3 + 3x + \\frac{3x^2}{2}$", "$1 + x + \\frac{x^2}{2}$" ], "e": "Se sustituye $3x$ en la serie de $e^x$."
  },
  { "q": "$\\lim_{x \\to 0} \\frac{x - \\sen x}{x^3}$ con series es:", "o": [ "$\\frac{1}{6}$", "$0$", "$1$", "$\\frac{1}{3}$" ], "e": "$x - \\sen x = \\frac{x^3}{6} - \\dots$."
  }
]) }
  ]
});
