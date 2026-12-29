/* Actividad 5.2: Espejo matemático. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.2', unidad: "Unidad V. Diferenciación implícita y teorema de L’Hôpital", tema: "Derivadas de funciones inversas", titulo: "Espejo matemático",
  intro: "La recta $y = x$ es un espejo. Del otro lado vive la función inversa, con sus pendientes de cabeza.",
  logro: "Obtienes la pendiente de una inversa sin escribir su fórmula.",
  niveles: [
{ nombre: "Al otro lado del espejo", insignia: "Reflejador", resumen: "Coloca puntos y pendientes en la inversa.",
  guia: "Usa los controles para cumplir cada pedido.",
  montar: laboratorio([{ t: r`Refleja el punto $(2, 5)$ de $f$ en su inversa`, guia: 'Mueve el punto hasta el lugar correcto.', ctl: [{ k: 'x', n: 'x', min: 0, max: 6, paso: 1, ini: 2 }, { k: 'y', n: 'y', min: 0, max: 6, paso: 1, ini: 5 }],
  dib: v => plano({ x: [-1, 7], y: [-1, 7], w: 520, h: 520, px: 1, py: 1, alt: 'Punto y recta y = x' }).recta(0, 0, 1, { d: 1, s: plano.G }).f(x => x * x + 1, { de: 0 }).pt(2, 5, { f: plano.R, t: '(2, 5)' }).pt(v.x, v.y).svg(), datos: v => [['Tu punto', '(' + v.x + ', ' + v.y + ')']], ok: v => v.x === 5 && v.y === 2, sol: { x: 5, y: 2 }, pista: 'Lo que era salida ahora es entrada.', e: r`Si $f(2) = 5$, entonces $f^{-1}(5) = 2$.` },
 { t: r`En $f(x) = x^3 + x$, encuentra dónde la inversa tiene pendiente $\frac{1}{4}$`, guia: 'Mueve a. El punto (a, f(a)) y su reflejo se mueven juntos.', ctl: [{ k: 'a', n: 'a', min: 0, max: 1.5, paso: .25, ini: .25 }],
  dib: v => { const f = x => x ** 3 + x, b = f(v.a), m = 3 * v.a * v.a + 1; return plano({ x: [-1, 5], y: [-1, 5], w: 520, h: 520, px: 1, py: 1, alt: 'Función e inversa' }).recta(0, 0, 1, { d: 1, s: plano.G, w: 2 }).f(f).param(f, t => t, -1, 2, { s: plano.K }).seg(v.a - .6 / m, b - .6, v.a + .6 / m, b + .6, { s: plano.R, w: 3 }).seg(b - .6, v.a - .6 / m, b + .6, v.a + .6 / m, { s: plano.K, w: 3 }).pt(v.a, b, { f: plano.R }).pt(b, v.a).svg(); },
  datos: v => [[r`$f'(a)$`, 3 * v.a * v.a + 1], [r`$(f^{-1})'(b)$`, 1 / (3 * v.a * v.a + 1)]], ok: v => v.a === 1, sol: { a: 1 }, pista: 'Las pendientes son recíprocas: busca donde f tenga pendiente 4.', e: r`$3a^2 + 1 = 4$ da $a = 1$ y $b = f(1) = 2$. Por eso $(f^{-1})'(2) = \frac{1}{4}$.` },
 { t: 'La cámara está a 20 m. ¿A qué altura gira a 0.1 rad/s?', guia: 'El dron sube a 4 m/s. Mira cómo baja la rapidez de giro.', ctl: [{ k: 'h', n: 'Altura del dron (m)', min: 0, max: 60, paso: 5, ini: 0 }],
  dib: v => plano({ x: [-5, 30], y: [-3, 65], w: 420, h: 480, px: 10, py: 10, alt: 'Cámara y dron' }).seg(0, 0, 20, v.h, { s: plano.R, w: 4 }).seg(20, 0, 20, 65, { d: 1, s: plano.G }).pt(0, 0).pt(20, v.h, { f: plano.R, r: 10 }).svg(), datos: v => [['Ángulo (grados)', Math.atan(v.h / 20) * 180 / Math.PI], ['Giro (rad/s)', .2 / (1 + (v.h / 20) ** 2)]], ok: v => v.h === 20, sol: { h: 20 }, pista: 'Al despegar gira a 0.2 rad/s. Necesitas la mitad.', e: r`$\frac{0.2}{1 + (h/20)^2} = 0.1$ cuando $h = 20$ m, con la cámara a 45°.` }]) },
{ nombre: "¿Tiene inversa?", insignia: "Inspector uno a uno", resumen: "Decide si la función es uno a uno en el dominio dado.",
  guia: "Imagina una recta horizontal que baja por la gráfica.",
  montar: clasificar([
  { "n": "Sí tiene inversa", "d": "Nunca repite una salida"
  },
  { "n": "No tiene inversa", "d": "Repite salidas"
  }
], [
  { "t": "$x^3 + 2$ en $\\R$", "g": 0, "e": "Siempre crece."
  },
  { "t": "$e^x$ en $\\R$", "g": 0, "e": "Su inversa es $\\ln x$."
  },
  { "t": "$x^2$ en $[0, \\infty)$", "g": 0, "e": "Con el dominio restringido, su inversa es $\\sqrt{x}$."
  },
  { "t": "$\\sen x$ en $\\c{-\\frac{\\pi}{2}, \\frac{\\pi}{2}}$", "g": 0, "e": "Ahí el seno crece y su inversa es el arcoseno."
  },
  { "t": "$x^2$ en $\\R$", "g": 1, "e": "$3$ y $-3$ dan 9."
  },
  { "t": "$\\cos x$ en $\\R$", "g": 1, "e": "Se repite cada $2\\pi$."
  },
  { "t": "$\\abs{x}$ en $\\R$", "g": 1, "e": "$5$ y $-5$ dan 5."
  },
  { "t": "$x^3 - 3x$ en $\\R$", "g": 1, "e": "Sube, baja y vuelve a subir."
  }
]) },
{ nombre: "Pendientes recíprocas", insignia: "Recíproco", resumen: "Calcula derivadas de inversas.",
  guia: "Encuentra primero el punto a donde f(a) es el valor pedido.",
  montar: calcular([
  { vista: "$f(4) = 9$ $f'(4) = 8$", grande: 1, "t":"Con datos","pide":"¿Cuánto vale $(f^{-1})'(9)$?","r":0.125,"tol":0.0001,"pista":"Es el recíproco de $f'(4)$.","e":"$\\frac{1}{8} = 0.125$."},
  { vista: "$f(x) = x^3 + 4x$", grande: 1, "t":"Sin fórmula","pide":"¿Cuánto vale $(f^{-1})'(5)$?","r":0.142857,"tol":0.002,"pista":"Busca $a$ con $a^3 + 4a = 5$.","e":"$a = 1$, $f'(1) = 3 + 4 = 7$ y la respuesta es $\\frac{1}{7}$."},
  { vista: "$y = \\arcsen x$", grande: 1, "t":"Arcoseno","pide":"¿Cuánto vale $y'$ en $x = 0.6$?","r":1.25,"tol":0.001,"pista":"$\\frac{1}{\\sqrt{1 - x^2}}$.","e":"$\\sqrt{1 - 0.36} = 0.8$ y $\\frac{1}{0.8} = 1.25$."},
  { vista: "$y = \\arctan(2x)$", grande: 1, "t":"Arcotangente con cadena","pide":"¿Cuánto vale $y'$ en $x = 0$?","r":2,"tol":0.001,"pista":"$\\frac{u'}{1 + u^2}$ con $u = 2x$.","e":"$\\frac{2}{1 + 4x^2}$ en 0 vale $2$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en inversas", resumen: "Seis preguntas sobre funciones inversas.",
  guia: "No confundas inversa con recíproco.",
  montar: cuestionario([
  { "q": "Si $f(x) = 2x + 6$, entonces $f^{-1}(x)$ es:", "o": [ "$\\frac{x - 6}{2}$", "$\\frac{1}{2x + 6}$", "$-2x - 6$", "$\\frac{x}{2} + 6$" ], "e": "Resta 6 y divide entre 2."
  },
  { "q": "En $(f^{-1})'(b) = \\frac{1}{f'(a)}$, ¿qué es $a$?", "o": [ "El valor con $f(a) = b$", "El valor con $f(b) = a$", "Cualquier número", "El inverso de $b$" ], "e": "Se evalúa en el punto de partida, no en $b$."
  },
  { "q": "Si $f'(a) = 0$, la gráfica de la inversa en $b = f(a)$ tiene:", "o": [ "Tangente vertical", "Tangente horizontal", "Un salto", "Pendiente 1" ], "e": "Una recta horizontal reflejada en $y = x$ es vertical."
  },
  { "q": "El dominio de $\\arcsen x$ es:", "o": [ "$[-1, 1]$", "$\\R$", "$\\c{0, \\pi}$", "$(0, \\infty)$" ], "e": "Son los valores que puede tomar un seno."
  },
  { "q": "$(\\arcsen x)' + (\\arccos x)'$ es:", "o": [ "$0$", "$1$", "$\\frac{2}{\\sqrt{1 - x^2}}$", "$\\frac{\\pi}{2}$" ], "e": "Las derivadas son opuestas, porque $\\arcsen x + \\arccos x$ es constante."
  },
  { "q": "Un sensor da $V(T)$ con $V'(25) = 0.04$ voltios por grado. Un error de 0.01 V equivale a:", "o": [ "0.25 grados", "0.0004 grados", "4 grados", "25 grados" ], "e": "$\\frac{dT}{dV} = \\frac{1}{0.04} = 25$ grados por voltio, y $25 \\cdot 0.01 = 0.25$."
  }
]) }
  ]
});
