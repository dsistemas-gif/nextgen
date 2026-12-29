/* Actividad 4.3: Cima, valle o descanso. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.3', unidad: "Unidad IV. Aplicaciones de la derivada", tema: "Criterio de la primera y segunda derivada", titulo: "Cima, valle o descanso",
  intro: "Caminas en la niebla: solo sientes la pendiente bajo tus pies. Descubre si estás en una cima, en un valle o en un descanso.",
  logro: "Clasificas puntos críticos con dos criterios y sabes cuándo falla uno.",
  niveles: [
{ nombre: "Caminata en la niebla", insignia: "Explorador", resumen: "Encuentra puntos críticos sin ver la curva completa.",
  guia: "Solo ves un tramo corto alrededor de ti. Usa el signo de la pendiente para orientarte.",
  montar: laboratorio([['Encuentra la cima', x => x ** 3 / 3 - x * x - 3 * x + 2, x => x * x - 2 * x - 3, -1, 2, r`La pendiente pasa de positiva a negativa en $x = -1$: máximo relativo.`, 'Sube mientras la pendiente sea positiva. En la cima cambia a negativa.'],
 ['Encuentra el valle', x => x ** 3 / 3 - x * x - 3 * x + 2, x => x * x - 2 * x - 3, 3, 0, r`La pendiente pasa de negativa a positiva en $x = 3$: mínimo relativo.`, 'Baja mientras la pendiente sea negativa.'],
 ['Encuentra el descanso: pendiente cero sin ser cima ni valle', x => .25 * x ** 4 - x ** 3 + 2, x => x ** 3 - 3 * x * x, 0, -2, r`En $x = 0$ la pendiente es negativa antes y después. No hay extremo. El valle está en $x = 3$.`, 'Hay dos lugares planos. Revisa si la pendiente cambia de signo.']
].map(([t, f, d, s, ini, e, pista]) => ({ t, guia: 'Avanza en pasos de 0.5 y observa la pendiente.', ctl: [{ k: 'x', n: 'Tu posición x', min: -3, max: 5, paso: .5, ini }],
  dib: v => plano({ x: [-3.5, 5.5], y: [-9, 9], w: 640, h: 420, px: 1, py: 3, alt: 'Tramo de curva visible' }).f(f, { de: Math.max(-3.5, v.x - .45), a: v.x + .45, w: 6 }).seg(v.x - .9, f(v.x) - .9 * d(v.x), v.x + .9, f(v.x) + .9 * d(v.x), { d: 1 }).pt(v.x, f(v.x)).svg(),
  datos: v => [['Pendiente', d(v.x)], ['Terreno', d(v.x) > 0 ? 'sube' : d(v.x) < 0 ? 'baja' : 'plano']], ok: v => v.x === s, sol: { x: s }, pista, e }))) },
{ nombre: "Lee los signos", insignia: "Intérprete de signos", resumen: "Clasifica críticos a partir de datos.",
  guia: "Usa el criterio que el dato permita.",
  montar: clasificar([
  { "n": "Máximo relativo", "d": "Cima"
  },
  { "n": "Mínimo relativo", "d": "Valle"
  },
  { "n": "Sin extremo", "d": "Descanso"
  },
  { "n": "Falta información", "d": "El dato no decide"
  }
], [
  { "t": "$f'$ pasa de $+$ a $-$ en $c$", "g": 0, "e": "Sube y después baja."
  },
  { "t": "$f'(c) = 0$ y $f''(c) = -3$", "g": 0, "e": "Cóncava hacia abajo: cima."
  },
  { "t": "$f'$ pasa de $-$ a $+$ en $c$, con $f$ continua", "g": 1, "e": "Baja y después sube."
  },
  { "t": "$f'(c) = 0$ y $f''(c) = 8$", "g": 1, "e": "Cóncava hacia arriba: valle."
  },
  { "t": "$f'(c) = 0$ y $f'$ es positiva a ambos lados", "g": 2, "e": "Sube, descansa y sigue subiendo, como $x^3$."
  },
  { "t": "$f(x) = -x^3$ en $x = 0$", "g": 2, "e": "$f' = -3x^2$ no cambia de signo."
  },
  { "t": "$f'(c) = 0$ y $f''(c) = 0$", "g": 3, "e": "Puede ser cualquiera de los tres casos. Hay que ver el signo de $f'$."
  },
  { "t": "Solo se sabe que $f'(c) = 0$", "g": 3, "e": "Es un candidato. Falta clasificarlo."
  }
]) },
{ nombre: "Dictámenes con error", insignia: "Auditor", resumen: "Encuentra conclusiones equivocadas.",
  guia: "Toca las conclusiones que no se sostienen.",
  montar: encontrar([
  { "t": "$f(x) = x^4$ en $x = 0$", "html": "<p data-h=\"\" data-n=\"0\">$f'(0) = 0$ y $f''(0) = 0$</p><p data-h=\"f1\">Como $f''(0) = 0$, no hay extremo</p>", "notas": [ "$4x^3$ y $12x^2$ valen 0." ], "fallas": { "f1": { "n": "El segundo criterio no decide", "e": "$4x^3$ pasa de negativa a positiva: hay un mínimo." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "$f(x) = x^3 - 12x$", "html": "<p data-h=\"\" data-n=\"0\">Los críticos son $2$ y $-2$</p><p data-h=\"f1\">En $x = 2$ hay máximo, porque $f''(2) = 12$</p><p data-h=\"\" data-n=\"1\">En $x = -2$ hay máximo</p><p data-h=\"f2\">El máximo absoluto es 16</p>", "notas": [ "$3x^2 - 12 = 0$.", "$f''(-2) = -12 < 0$." ], "fallas": { "f1": { "n": "Invirtió el criterio", "e": "$f'' > 0$ significa mínimo." }, "f2": { "n": "Confundió relativo con absoluto", "e": "$f(-2) = 16$ es máximo relativo. En $\\R$ la función crece sin cota." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en criterios", resumen: "Seis preguntas sobre crecimiento y extremos.",
  guia: "Haz una tabla de signos.",
  montar: cuestionario([
  { "q": "$f'(x) = (x - 1)(x - 5)$. ¿Dónde decrece $f$?", "o": [ "$(1, 5)$", "$(-\\infty, 1)$", "$(5, \\infty)$", "$(-5, -1)$" ], "e": "El producto es negativo entre las raíces."
  },
  { "q": "Con la misma $f'$, en $x = 5$ hay:", "o": [ "Un mínimo relativo", "Un máximo relativo", "Un punto sin extremo", "Una asíntota" ], "e": "Pasa de negativa a positiva."
  },
  { "q": "El teorema del valor medio dice que, si recorres 180 km en 2 horas:", "o": [ "En algún instante fuiste exactamente a 90 km/h", "Siempre fuiste a 90 km/h", "Nunca pasaste de 90 km/h", "Fuiste a 180 km/h" ], "e": "La velocidad instantánea iguala a la promedio en algún momento."
  },
  { "q": "¿Qué criterio sirve en $x = 0$ para $f(x) = \\abs{x}$?", "o": [ "El de la primera derivada", "El de la segunda derivada", "Los dos", "Ninguno" ], "e": "$f'(0)$ no existe, así que el segundo criterio no aplica."
  },
  { "q": "$f(x) = x^2e^x$ tiene críticos en:", "o": [ "$0$ y $-2$", "$0$ y $2$", "Solo $0$", "$-2$ y $2$" ], "e": "$f' = e^x(x^2 + 2x)$."
  },
  { "q": "Si $f'(x) = x^2(x - 4)$, en $x = 0$ hay:", "o": [ "Un punto sin extremo", "Un máximo", "Un mínimo", "Una discontinuidad" ], "e": "$x^2$ no cambia de signo y $x - 4$ es negativo a ambos lados de 0."
  }
]) }
  ]
});
