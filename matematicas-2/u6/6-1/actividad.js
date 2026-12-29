/* Actividad 6.1: Detective de funciones. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.1', unidad: "Unidad VI. Integrales y el teorema fundamental", tema: "Antiderivadas e integrales indefinidas", titulo: "Detective de funciones",
  intro: "Alguien derivó una función y borró la original. Sigue las huellas, encuentra a la familia y descubre al sospechoso exacto.",
  logro: "Integras, compruebas derivando y nunca olvidas la constante.",
  niveles: [
{ nombre: "El sospechoso exacto", insignia: "Detective", resumen: "Ajusta C para que la curva pase por el punto.",
  guia: "Todas las curvas grises tienen la misma derivada. Mueve C hasta que la roja cumpla la condición.",
  montar: laboratorio([[r`$F'(x) = 2x - 2$ y $F(3) = 1$`, x => x * x - 2 * x, 3, 1, -2, [-3, 5], [-8, 8], r`$F(x) = x^2 - 2x + C$. $9 - 6 + C = 1$ da $C = -2$.`],
 [r`$F'(x) = \cos x$ y $F(0) = 3$`, x => Math.sin(x), 0, 3, 3, [-5, 5], [-6, 6], r`$F(x) = \sen x + C$ y $\sen 0 = 0$, así que $C = 3$.`],
 [r`$C'(x) = 0.2x + 4$ y $C(10) = 90$`, x => .1 * x * x + 4 * x, 10, 90, 40, [0, 20], [0, 180], r`$C(x) = 0.1x^2 + 4x + K$. $10 + 40 + K = 90$ da $K = 40$: ese es el costo fijo.`]
].map(([t, f, a, b, s, X, Y, e], i) => ({ t, guia: i === 2 ? 'Es un costo marginal. La constante es el costo fijo.' : 'Integra en papel y comprueba con el control.', ctl: [{ k: 'c', n: 'Constante', min: i === 2 ? 0 : -6, max: i === 2 ? 80 : 6, paso: i === 2 ? 10 : 1, ini: 0 }],
  dib: v => { const g = plano({ x: X, y: Y, w: 640, h: 440, alt: 'Familia de antiderivadas' }), u = i === 2 ? 30 : 3; [-2, -1, 1, 2].forEach(k => g.f(x => f(x) + k * u, { s: '#C4C6CA', w: 2 })); return g.f(x => f(x) + v.c).pt(a, b, { h: 1 }).svg(); },
  datos: v => [['F(' + a + ')', f(a) + v.c], ['Debe valer', b]], ok: v => v.c === s, sol: { c: s }, pista: 'Compara la altura de tu curva con la del círculo.', e }))) },
{ nombre: "Empareja la integral", insignia: "Rastreador", resumen: "Encuentra la antiderivada de cada función.",
  guia: "Elige la respuesta cuya derivada sea la función dada.",
  montar: clasificar([
  { "n": "$x^3 + C$", "d": "Crece como un cubo"
  },
  { "n": "$\\ln\\abs{x} + C$", "d": "Un logaritmo"
  },
  { "n": "$-\\cos x + C$", "d": "Una onda"
  },
  { "n": "$e^x + C$", "d": "Su propia derivada"
  }
], [
  { "t": "$3x^2$", "g": 0, "e": "$(x^3)' = 3x^2$."
  },
  { "t": "$\\frac{6x^4}{2x^2}$", "g": 0, "e": "Primero simplifica: $3x^2$."
  },
  { "t": "$\\frac{1}{x}$", "g": 1, "e": "Es el caso especial $n = -1$."
  },
  { "t": "$\\frac{x}{x^2}$", "g": 1, "e": "Simplifica: $\\frac{1}{x}$."
  },
  { "t": "$\\sen x$", "g": 2, "e": "$(-\\cos x)' = \\sen x$."
  },
  { "t": "$\\tan x\\cos x$", "g": 2, "e": "Es $\\sen x$ donde el coseno no es cero."
  },
  { "t": "$e^x$", "g": 3, "e": "No cambia al integrar."
  },
  { "t": "$\\frac{e^{2x}}{e^x}$", "g": 3, "e": "Simplifica: $e^x$."
  }
]) },
{ nombre: "Huellas falsas", insignia: "Forense", resumen: "Encuentra integrales mal resueltas.",
  guia: "Deriva cada resultado: si no regresa la función original, hay error.",
  montar: encontrar([
  { "t": "Integrales del primer cuaderno", "html": "<p data-h=\"\" data-n=\"0\">$\\int 4x^3\\,dx = x^4 + C$</p><p data-h=\"f1\">$\\int x^2\\,dx = 2x + C$</p><p data-h=\"f2\">$\\int 5\\,dx = 5x$</p>", "notas": [ "$(x^4)' = 4x^3$." ], "fallas": { "f1": { "n": "Derivó en lugar de integrar", "e": "La respuesta es $\\frac{x^3}{3} + C$." }, "f2": { "n": "Falta la constante", "e": "La familia completa es $5x + C$." } }, "bien": "Al derivar regresa la función original."
  },
  { "t": "Integrales del segundo cuaderno", "html": "<p data-h=\"\" data-n=\"0\">$\\int \\cos x\\,dx = \\sen x + C$</p><p data-h=\"f1\">$\\int x \\cdot e^x\\,dx = \\frac{x^2}{2}e^x + C$</p><p data-h=\"f2\">$\\int x^{-2}\\,dx = \\frac{x^{-3}}{-3} + C$</p>", "notas": [ "Correcto." ], "fallas": { "f1": { "n": "Integró factor por factor", "e": "No existe esa regla. Al derivar sale $xe^x + \\frac{x^2}{2}e^x$." }, "f2": { "n": "Restó en vez de sumar uno al exponente", "e": "$-2 + 1 = -1$: el resultado es $-\\frac{1}{x} + C$." } }, "bien": "Al derivar regresa la función original."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en antiderivadas", resumen: "Seis preguntas con respuestas verificables.",
  guia: "Comprueba derivando.",
  montar: cuestionario([
  { "q": "$\\int (6x + 5)\\,dx$ es:", "o": [ "$3x^2 + 5x + C$", "$6x^2 + 5x + C$", "$6 + C$", "$3x^2 + 5 + C$" ], "e": "$(3x^2 + 5x)' = 6x + 5$."
  },
  { "q": "¿Por qué se escribe $+ C$?", "o": [ "Hay infinitas antiderivadas que difieren en una constante", "Es la variable de integración", "Indica el área", "Es un error de redondeo" ], "e": "Las constantes desaparecen al derivar."
  },
  { "q": "$\\int \\sqrt{x}\\,dx$ es:", "o": [ "$\\frac{2}{3}x^{3/2} + C$", "$\\frac{3}{2}x^{3/2} + C$", "$\\frac{1}{2\\sqrt{x}} + C$", "$x^{3/2} + C$" ], "e": "$x^{1/2}$ pasa a $\\frac{x^{3/2}}{3/2}$."
  },
  { "q": "La velocidad de un objeto es $v(t) = 6t$ y $s(0) = 10$. Su posición es:", "o": [ "$3t^2 + 10$", "$6t^2 + 10$", "$3t^2$", "$6t + 10$" ], "e": "$3t^2 + C$ con $C = 10$."
  },
  { "q": "$\\int \\frac{x^2 - 3x}{x}\\,dx$ se resuelve mejor:", "o": [ "Dividiendo cada término entre $x$", "Integrando arriba y abajo por separado", "Con la regla del cociente", "No tiene solución" ], "e": "Queda $\\int (x - 3)\\,dx = \\frac{x^2}{2} - 3x + C$."
  },
  { "q": "$\\int \\sec^2 x\\,dx$ es:", "o": [ "$\\tan x + C$", "$\\sec x + C$", "$2\\sec x + C$", "$\\cot x + C$" ], "e": "$(\\tan x)' = \\sec^2 x$."
  }
]) }
  ]
});
