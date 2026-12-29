/* Actividad 4.4: El punto donde todo cambia. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.4', unidad: "Unidad IV. Aplicaciones de la derivada", tema: "Concavidad y puntos de inflexión", titulo: "El punto donde todo cambia",
  intro: "Crecer no es suficiente: importa si el crecimiento se acelera o se agota. Encuentra el instante exacto en que cambia.",
  logro: "Detectas el momento en que una tendencia cambia de carácter.",
  niveles: [
{ nombre: "Tangente móvil", insignia: "Cazador de inflexiones", resumen: "Mueve la tangente hasta el cambio de concavidad.",
  guia: "Si la curva queda sobre la tangente, es taza. Si queda debajo, es gorra. Busca dónde cambia.",
  montar: laboratorio([[r`$f(x) = x^3 - 3x^2 + 2$`, x => x ** 3 - 3 * x * x + 2, x => 3 * x * x - 6 * x, x => 6 * x - 6, [-2, 4], [-6, 6], 1, -1, .25, r`$f'' = 6x - 6$ cambia de signo en $x = 1$.`],
 [r`$f(x) = \frac{x^4}{12} - \frac{x^2}{2}$, la inflexión de la derecha`, x => x ** 4 / 12 - x * x / 2, x => x ** 3 / 3 - x, x => x * x - 1, [-3, 3], [-2, 3], 1, 2.5, .25, r`$f'' = x^2 - 1$ se anula en $\pm 1$ y cambia de signo en ambos.`],
 ['Ventas acumuladas de un juego, en miles', x => 80 / (1 + 15 * Math.exp(-x)), x => { const q = 15 * Math.exp(-x); return 80 * q / (1 + q) ** 2; }, x => { const q = 15 * Math.exp(-x); return 80 * q * (q - 1) / (1 + q) ** 3; }, [0, 8], [0, 90], 2.7, .5, .1, 'La inflexión está cerca de la mitad del límite, 40 mil. Es el momento de mayor venta diaria.']
].map(([t, f, d, d2, X, Y, s, ini, p, e], i) => ({ t: 'Busca la inflexión: ' + t, guia: i === 2 ? 'Acepta una décima de diferencia.' : 'Coloca el punto exactamente en la inflexión.', ctl: [{ k: 'x', n: 'Posición x', min: X[0], max: X[1], paso: p, ini }],
  dib: v => plano({ x: X, y: Y, w: 640, h: 420, alt: 'Curva y recta tangente' }).f(f).recta(v.x, f(v.x), d(v.x), { s: plano.K }).pt(v.x, f(v.x)).svg(),
  datos: v => { const c = d2(v.x); return [['Pendiente', d(v.x)], ['Forma', i === 2 ? (d(v.x) > d(v.x - .1) ? 'se acelera' : 'se frena') : c > 1e-9 ? 'taza' : c < -1e-9 ? 'gorra' : 'en transición']]; }, ok: v => i === 2 ? Math.abs(v.x - Math.log(15)) < .1 : v.x === s, sol: { x: s }, pista: 'Busca el punto donde la forma pasa de taza a gorra, o al revés.', e }))) },
{ nombre: "Tazas y gorras", insignia: "Clasificador de formas", resumen: "Decide la concavidad de cada función.",
  guia: "Calcula la segunda derivada y mira su signo.",
  montar: clasificar([
  { "n": "Siempre taza", "d": "$f'' > 0$ en todo el dominio"
  },
  { "n": "Siempre gorra", "d": "$f'' < 0$ en todo el dominio"
  },
  { "n": "Cambia", "d": "Tiene al menos una inflexión"
  }
], [
  { "t": "$x^2 - 8x$", "g": 0, "e": "$f'' = 2$."
  },
  { "t": "$e^x$", "g": 0, "e": "$f'' = e^x$, siempre positiva."
  },
  { "t": "$x^4 + x^2$", "g": 0, "e": "$f'' = 12x^2 + 2$, siempre positiva."
  },
  { "t": "$-3x^2 + 5$", "g": 1, "e": "$f'' = -6$."
  },
  { "t": "$\\ln x$", "g": 1, "e": "$f'' = -\\frac{1}{x^2}$, negativa en $x > 0$."
  },
  { "t": "$\\sqrt{x}$", "g": 1, "e": "$f'' = -\\frac{1}{4x^{3/2}}$, negativa para $x > 0$."
  },
  { "t": "$x^3 - 6x$", "g": 2, "e": "$f'' = 6x$ cambia en 0."
  },
  { "t": "$\\cos x$", "g": 2, "e": "Alterna sin fin: $f'' = -\\cos x$."
  }
]) },
{ nombre: "Tendencias mal leídas", insignia: "Analista", resumen: "Corrige interpretaciones de un informe.",
  guia: "Toca las frases que no se deducen de los datos.",
  montar: encontrar([
  { "t": "Informe: los suscriptores tienen $S' > 0$ y $S'' < 0$", "html": "<p data-h=\"\" data-n=\"0\">El número de suscriptores sigue aumentando</p><p data-h=\"f1\">Cada mes llegan más nuevos que el anterior</p><p data-h=\"f2\">La empresa ya pierde suscriptores</p>", "notas": [ "$S' > 0$." ], "fallas": { "f1": { "n": "Confundió el signo de la segunda derivada", "e": "$S'' < 0$: cada mes llegan menos nuevos." }, "f2": { "n": "Confundió frenar con bajar", "e": "Perder suscriptores exigiría $S' < 0$." } }, "bien": "Esa frase es correcta."
  },
  { "t": "Informe: en el mes 6 hay una inflexión de una curva en S", "html": "<p data-h=\"f1\">En el mes 6 se alcanzó el máximo de usuarios</p><p data-h=\"\" data-n=\"0\">En el mes 6 se registró el mayor crecimiento</p><p data-h=\"\" data-n=\"1\">Después del mes 6 el crecimiento se frena</p>", "notas": [ "Ahí $N'$ es máxima.", "La curva se vuelve cóncava hacia abajo." ], "fallas": { "f1": { "n": "Confundió inflexión con máximo", "e": "En la inflexión el crecimiento es más rápido. El total sigue subiendo." } }, "bien": "Esa frase es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en curvatura", resumen: "Seis preguntas sobre concavidad.",
  guia: "Distingue función, pendiente y curvatura.",
  montar: cuestionario([
  { "q": "Si $f''(3) = 0$, en $x = 3$:", "o": [ "Puede haber una inflexión", "Hay una inflexión", "Hay un máximo", "La función vale 0" ], "e": "Falta comprobar el cambio de signo."
  },
  { "q": "Las inflexiones de $x^4 - 6x^2$ están en:", "o": [ "$x = \\pm 1$", "$x = 0$", "$x = \\pm\\sqrt{3}$", "No tiene" ], "e": "$f'' = 12x^2 - 12$ cambia de signo en ambos."
  },
  { "q": "Una curva cóncava hacia arriba queda:", "o": [ "Por encima de sus tangentes", "Por debajo de sus tangentes", "Siempre sobre el eje $x$", "Siempre creciendo" ], "e": "Como una taza sobre la mesa."
  },
  { "q": "Una curva puede ser decreciente y cóncava hacia arriba:", "o": [ "Sí, como $e^{-x}$", "No, nunca", "Solo si es una recta", "Solo si es un círculo" ], "e": "Baja cada vez más despacio, como el café que se enfría."
  },
  { "q": "En $x^{1/3}$, el punto $(0, 0)$ es:", "o": [ "Una inflexión, aunque $f''(0)$ no existe", "Un máximo", "Un mínimo", "Una discontinuidad" ], "e": "Hay tangente vertical y la concavidad cambia de arriba a abajo."
  },
  { "q": "«Después de cierto punto, cada peso de publicidad rinde menos». Eso describe:", "o": [ "El inicio de una zona cóncava hacia abajo", "Un mínimo", "Una asíntota vertical", "Una función constante" ], "e": "Los rendimientos marginales dejan de crecer."
  }
]) }
  ]
});
