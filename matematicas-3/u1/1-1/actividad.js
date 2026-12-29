/* Actividad 1.1: La familia perdida. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.1', unidad: "Unidad I. Introducción a la integral indefinida", tema: "Conceptos básicos de la integral indefinida", titulo: "La familia perdida",
  intro: "Una derivada no tiene una sola madre: tiene una familia completa de funciones. Encuentra al miembro que cumple la pista.",
  logro: "Reconoces antiderivadas, usas la constante y distingues una regla real de una inventada.",
  niveles: [
{ nombre: "Encuentra al miembro", insignia: "Rastreador", resumen: "Mueve la constante hasta cumplir la condición.",
  guia: "Las curvas grises tienen la misma derivada. Mueve C hasta que la curva roja pase por el punto negro.",
  montar: laboratorio([[r`$F'(x) = 2x$ y $F(1) = 3$`, (x, C) => x * x + C, 1, 3, [-3, 3], [-5, 7], 2, r`$F(x) = x^2 + C$ y $1 + C = 3$. Entonces $C = 2$.`, -4, 4, 1],
 [r`$F'(x) = \sen x$ y $F(0) = 1$`, (x, C) => -Math.cos(x) + C, 0, 1, [-6, 6], [-5, 6], 2, r`$F(x) = -\cos x + C$. En 0 vale $-1 + C = 1$, así que $C = 2$.`, -3, 4, 1],
 [r`Un tanque recibe $6 - 2t$ litros por minuto y a los 3 minutos tiene 12 litros`, (x, C) => 6 * x - x * x + C, 3, 12, [-.5, 5], [-2, 18], 3, r`$V(t) = 6t - t^2 + C$. En $t = 3$ queda $9 + C = 12$. Al inicio había $C = 3$ litros.`, 0, 8, 2]
].map(([t, F, a, b, x, y, s, e, mn, mx, py]) => ({ t, guia: 'Cada valor de C da una curva distinta con la misma pendiente en cada x.', ctl: [{ k: 'C', n: 'Constante C', min: mn, max: mx, paso: .5, ini: 0 }],
  dib: v => { const g = plano({ x, y, w: 640, h: 440, px: 1, py, alt: 'Familia de antiderivadas' }); for (let c = mn; c <= mx; c += 2) g.f(u => F(u, c), { s: plano.L, w: 2.5 }); return g.f(u => F(u, v.C)).pt(a, b).svg(); },
  datos: v => [['C', v.C], ['La curva pasa a la altura', F(a, v.C)], ['Altura pedida', b]], ok: v => Math.abs(F(a, v.C) - b) < 1e-9, sol: { C: s }, pista: 'Compara la altura de tu curva con la altura pedida. ¿Cuánto falta subir?', e }))) },
{ nombre: "Parejas inmediatas", insignia: "Memoria de tabla", resumen: "Relaciona cada integral con el tipo de resultado.",
  guia: "Pregúntate qué función tiene como derivada al integrando.",
  montar: clasificar([
  { "n": "Potencia de $x$", "d": "Se suma uno al exponente"
  },
  { "n": "Logaritmo", "d": "El exponente es menos uno"
  },
  { "n": "Trigonométrica", "d": "Seno, coseno o tangente"
  },
  { "n": "Trigonométrica inversa", "d": "Arcoseno o arcotangente"
  }
], [
  { "t": "$\\int \\sqrt{x}\\,dx$", "g": 0, "e": "Es $\\frac{2}{3}x^{3/2} + C$."
  },
  { "t": "$\\int \\frac{1}{x^2}\\,dx$", "g": 0, "e": "Es $-\\frac{1}{x} + C$. El exponente es $-2$, no $-1$."
  },
  { "t": "$\\int \\frac{5}{x}\\,dx$", "g": 1, "e": "Es $5\\ln\\abs{x} + C$."
  },
  { "t": "$\\int \\frac{x + 1}{x}\\,dx$", "g": 1, "e": "Al dividir queda $1 + \\frac{1}{x}$ y aparece $x + \\ln\\abs{x} + C$."
  },
  { "t": "$\\int \\sec^2 x\\,dx$", "g": 2, "e": "Es $\\tan x + C$."
  },
  { "t": "$\\int 3\\sen x\\,dx$", "g": 2, "e": "Es $-3\\cos x + C$."
  },
  { "t": "$\\int \\frac{1}{1 + x^2}\\,dx$", "g": 3, "e": "Es $\\arctan x + C$."
  },
  { "t": "$\\int \\frac{4}{\\sqrt{1 - x^2}}\\,dx$", "g": 3, "e": "Es $4\\arcsen x + C$."
  }
]) },
{ nombre: "Reglas inventadas", insignia: "Cazador de mitos", resumen: "Encuentra los pasos que ninguna regla permite.",
  guia: "Toca la línea falsa. Si dudas, deriva el resultado.",
  montar: encontrar([
  { "t": "Solución de $\\int x(x + 2)\\,dx$", "html": "<p data-h=\"f1\">Integro cada factor: $\\frac{x^2}{2} \\cdot \\p{\\frac{x^2}{2} + 2x}$</p><p data-h=\"\" data-n=\"0\">Primero conviene multiplicar: $x^2 + 2x$</p><p data-h=\"\" data-n=\"1\">El resultado es $\\frac{x^3}{3} + x^2 + C$</p>", "notas": [ "Es el camino correcto.", "Su derivada es $x^2 + 2x$." ], "fallas": { "f1": { "n": "Regla del producto inventada", "e": "La integral de un producto no es el producto de las integrales." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int \\p{4x^3 - 6x}\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">Separo la resta en dos integrales</p><p data-h=\"\" data-n=\"1\">$4 \\cdot \\frac{x^4}{4} - 6 \\cdot \\frac{x^2}{2}$</p><p data-h=\"f1\">El resultado es $x^4 - 3x^2$</p>", "notas": [ "La integral es lineal.", "Las constantes salen de la integral." ], "fallas": { "f1": { "n": "Falta la constante", "e": "La respuesta es toda la familia: $x^4 - 3x^2 + C$." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int \\frac{2}{x^3}\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">Reescribo como $2x^{-3}$</p><p data-h=\"f1\">Sumo uno: $\\frac{2x^{-4}}{-4}$</p>", "notas": [ "Así se puede usar la regla de la potencia." ], "fallas": { "f1": { "n": "Restó uno al exponente", "e": "$-3 + 1 = -2$. Queda $\\frac{2x^{-2}}{-2} = -\\frac{1}{x^2}$." } }, "bien": "Esa línea es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en antiderivadas", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Comprueba cada respuesta derivando.",
  montar: cuestionario([
  { "q": "Dos antiderivadas de la misma función en un intervalo:", "o": [ "Difieren en una constante", "Son siempre iguales", "Se cruzan una sola vez", "Difieren en un factor" ], "e": "Tienen la misma pendiente en cada punto, así que su diferencia no cambia."
  },
  { "q": "¿Cuál es una antiderivada de $\\cos x + 1$?", "o": [ "$\\sen x + x$", "$-\\sen x + x$", "$\\sen x$", "$-\\sen x$" ], "e": "$(\\sen x + x)' = \\cos x + 1$."
  },
  { "q": "$\\int e^{3x}\\,dx$ es:", "o": [ "$\\frac{1}{3}e^{3x} + C$", "$3e^{3x} + C$", "$e^{3x} + C$", "$\\frac{e^{3x + 1}}{3x + 1} + C$" ], "e": "Al derivar $e^{3x}$ aparece un 3 que se compensa con $\\frac{1}{3}$."
  },
  { "q": "¿Por qué la regla de la potencia no sirve con $\\frac{1}{x}$?", "o": [ "Porque habría que dividir entre cero", "Porque $\\frac{1}{x}$ no se puede integrar", "Porque es una constante", "Porque es negativa" ], "e": "La fórmula tendría $n + 1 = 0$ en el denominador."
  },
  { "q": "Si $F'(x) = 6x^2$ y $F(0) = 5$, entonces $F(1)$ es:", "o": [ "7", "2", "12", "11" ], "e": "$F(x) = 2x^3 + 5$."
  },
  { "q": "El costo marginal es $C'(q) = 30$ y el costo fijo es §800. ¿Cuánto cuesta producir 10 piezas?", "o": [ "§1,100", "§300", "§830", "§8,300" ], "e": "$C(q) = 30q + 800$ y $C(10) = 1100$."
  }
]) }
  ]
});
