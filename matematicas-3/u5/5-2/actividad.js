/* Actividad 5.2: Cacería de asíntotas. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.2', unidad: "Unidad V. Integrales impropias", tema: "Integrales impropias de segunda especie", titulo: "Cacería de asíntotas",
  intro: "Algunas integrales parecen normales, pero esconden una pared infinita. Si no la ves, tu resultado será falso.",
  logro: "Detectas discontinuidades infinitas y sabes cuándo el área es finita.",
  niveles: [
{ nombre: "Sin que te engañen", insignia: "Detector de paredes", resumen: "Encuentra los pasos que ignoran una asíntota.",
  guia: "Revisa si el denominador se anula dentro del intervalo o en sus extremos.",
  montar: encontrar([
  { "t": "Solución de $\\int_{-1}^{1} \\frac{1}{x^2}\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">Una antiderivada es $-\\frac{1}{x}$</p><p data-h=\"f1\">Aplico el teorema en $[-1, 1]$: $-1 - 1 = -2$</p><p data-h=\"\" data-n=\"1\">Una función positiva no puede dar $-2$</p>", "notas": [ "Es correcta donde $x \\ne 0$.", "Buena señal de alerta. La integral diverge." ], "fallas": { "f1": { "n": "Hay una asíntota en $x = 0$", "e": "La función no es continua ahí. Hay que partir la integral." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int_0^4 \\frac{1}{\\sqrt{x}}\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">Es impropia en $x = 0$</p><p data-h=\"\" data-n=\"1\">Se calcula $\\lim_{a \\to 0^{+}} \\c{2\\sqrt{4} - 2\\sqrt{a}}$</p><p data-h=\"f1\">Como la función es infinita en 0, el área es infinita</p>", "notas": [ "La función crece sin tope.", "El límite se toma por la derecha." ], "fallas": { "f1": { "n": "Confundió altura con área", "e": "El límite vale 4: el área es finita." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int_0^3 \\frac{1}{x - 1}\\,dx$", "html": "<p data-h=\"f1\">Es una integral normal, porque 0 y 3 están en el dominio</p><p data-h=\"f2\">Vale $\\ln 2 - \\ln 1$</p>", "notas": [], "fallas": { "f1": { "n": "La asíntota está adentro", "e": "En $x = 1$ el denominador vale cero." }, "f2": { "n": "Saltó la pared", "e": "Cada parte diverge, así que la integral diverge." } }, "bien": "Esa línea es correcta."
  }
]) },
{ nombre: "Acércate a la pared", insignia: "Alpinista", resumen: "Acerca el borde a la asíntota y observa el área.",
  guia: "Cada paso del control acerca el borde diez veces más por cada unidad.",
  montar: laboratorio([{ t: r`Con $f(x) = \frac{1}{\sqrt{x}}$ en $(0, 1]$, llega a un área de 1.95 o más`, guia: 'El borde izquierdo es a = 10 elevado a −k.', ctl: [{ k: 'k', n: 'Acercamiento k', min: 0, max: 6, paso: .5, ini: .5 }], f: x => 1 / Math.sqrt(x), A: a => 2 - 2 * Math.sqrt(a), ok: A => A >= 1.95, sol: { k: 4 }, pista: 'El área es 2 − 2√a. Acércate más.', e: r`$\int_a^1 \frac{1}{\sqrt{x}}\,dx = 2 - 2\sqrt{a}$ y tiende a 2. La pared es infinita, pero el área no.` },
 { t: r`Con $f(x) = \frac{1}{x}$ en $(0, 1]$, supera un área de 10`, guia: 'Compara con el reto anterior: aquí nada detiene el crecimiento.', ctl: [{ k: 'k', n: 'Acercamiento k', min: 0, max: 6, paso: .5, ini: 1 }], f: x => 1 / x, A: a => -Math.log(a), ok: A => A > 10, sol: { k: 5 }, pista: 'El área crece 2.3 unidades por cada paso entero de k.', e: r`$\int_a^1 \frac{1}{x}\,dx = -\ln a$ crece sin tope cuando $a \to 0^{+}$. La integral diverge.` },
 { t: r`Encuentra p para que $\int_0^1 \frac{1}{x^p}\,dx = 2.5$`, guia: 'Aquí un exponente mayor significa una pared más ancha.', ctl: [{ k: 'p', n: 'Exponente p', min: 0, max: .9, paso: .1, ini: .2 }], ok: (A, v) => Math.abs(v.p - .6) < 1e-6, sol: { p: .6 }, pista: 'El área total es 1/(1 − p).', e: r`$\frac{1}{1 - p} = 2.5$ da $p = 0.6$. Si $p \ge 1$ el área es infinita.` }
].map(o => { const q = v => v.p === undefined ? 10 ** -v.k : 1e-6, f = v => o.f || (x => x ** -v.p); return { ...o, dib: v => plano({ x: [-.06, 1.15], y: [-.6, 12], w: 640, h: 420, px: .2, py: 2, alt: 'Función con asíntota vertical' }).area(x => Math.min(f(v)(x), 14), q(v), 1, { o: .35 }).f(f(v), { de: .002, a: 1.15, n: 900 }).seg(q(v), 0, q(v), Math.min(f(v)(q(v)), 12)).svg(),
  datos: v => v.p === undefined ? [['Borde a', '0.' + (10 ** -v.k).toFixed(7).slice(2).replace(/0+$/, '') === '0.' ? '1' : (10 ** -v.k).toFixed(6)], ['Área', o.A(q(v))]] : [['p', v.p], ['Área total', 1 / (1 - v.p)]], ok: v => o.ok(o.A ? o.A(q(v)) : 0, v) }; })) },
{ nombre: "¿Finita, infinita o normal?", insignia: "Inspector de asíntotas", resumen: "Clasifica cada integral.",
  guia: "Localiza primero dónde se anula el denominador.",
  montar: clasificar([
  { "n": "Impropia y finita", "d": "El límite existe"
  },
  { "n": "Impropia e infinita", "d": "El límite crece sin tope"
  },
  { "n": "No es impropia", "d": "La función es continua en todo el intervalo"
  }
], [
  { "t": "$\\int_0^1 \\frac{1}{\\sqrt[3]{x}}\\,dx$", "g": 0, "e": "$p = \\frac{1}{3} < 1$. Vale $\\frac{3}{2}$."
  },
  { "t": "$\\int_0^4 \\frac{1}{\\sqrt{4 - x}}\\,dx$", "g": 0, "e": "Vale 4. La asíntota está en $x = 4$."
  },
  { "t": "$\\int_0^1 \\ln x\\,dx$", "g": 0, "e": "Vale $-1$."
  },
  { "t": "$\\int_0^1 \\frac{1}{x^2}\\,dx$", "g": 1, "e": "$p = 2 \\ge 1$."
  },
  { "t": "$\\int_0^{\\pi/2} \\tan x\\,dx$", "g": 1, "e": "$-\\ln(\\cos x)$ crece sin tope en $\\frac{\\pi}{2}$."
  },
  { "t": "$\\int_{-1}^{2} \\frac{1}{x}\\,dx$", "g": 1, "e": "La asíntota está en 0 y cada parte diverge."
  },
  { "t": "$\\int_0^3 \\frac{1}{x + 1}\\,dx$", "g": 2, "e": "El denominador se anula en $-1$, fuera del intervalo."
  },
  { "t": "$\\int_0^1 \\frac{\\sen x}{x + 2}\\,dx$", "g": 2, "e": "Es continua en $[0, 1]$."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en asíntotas", resumen: "Seis preguntas de detección y cálculo.",
  guia: "Revisa el intervalo completo antes de integrar.",
  montar: cuestionario([
  { "q": "$\\int_0^1 \\frac{1}{x^p}\\,dx$ converge cuando:", "o": [ "$p < 1$", "$p > 1$", "$p = 1$", "Siempre" ], "e": "Es lo contrario de lo que ocurre en $[1, \\infty)$."
  },
  { "q": "$\\int_0^9 \\frac{1}{\\sqrt{x}}\\,dx$ vale:", "o": [ "6", "9", "3", "Infinito" ], "e": "$2\\sqrt{9} - 0$."
  },
  { "q": "Si la asíntota está en $c$, dentro de $(a, b)$:", "o": [ "Se parte en $c$ y ambas partes deben converger", "Se ignora ese punto", "Se usa el promedio", "La integral vale cero" ], "e": "Basta que una parte diverja para que todo diverja."
  },
  { "q": "¿Cuál es impropia de segunda especie?", "o": [ "$\\int_2^5 \\frac{1}{\\sqrt{x - 2}}\\,dx$", "$\\int_3^5 \\frac{1}{\\sqrt{x - 2}}\\,dx$", "$\\int_0^5 \\frac{1}{x + 2}\\,dx$", "$\\int_0^5 e^{-x}\\,dx$" ], "e": "El denominador se anula en $x = 2$."
  },
  { "q": "Un estudiante obtiene un valor negativo al integrar una función positiva. Lo más probable es que:", "o": [ "Ignoró una asíntota", "El resultado sea correcto", "Olvidó la constante", "La función sea par" ], "e": "Es una señal clásica."
  },
  { "q": "Para una asíntota en el extremo izquierdo $a$ se usa:", "o": [ "Un límite por la derecha de $a$", "Un límite por la izquierda de $a$", "El límite en infinito", "La derivada en $a$" ], "e": "El borde se acerca desde adentro del intervalo."
  }
]) }
  ]
});
