/* Actividad 5.3: El atajo de Laplace. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.3', unidad: "Unidad V. Integrales impropias", tema: "Aplicaciones de integrales impropias", titulo: "El atajo de Laplace",
  intro: "Una integral impropia puede convertir una ecuación diferencial en álgebra. Aprende el atajo que usan los ingenieros de control.",
  logro: "Entiendes qué hace la transformada de Laplace y la usas para resolver un circuito.",
  niveles: [
{ nombre: "Amortigua la señal", insignia: "Domador de señales", resumen: "Ajusta s hasta lograr el área pedida.",
  guia: "La señal se multiplica por $e^{-st}$. Un valor grande de s la apaga más rápido.",
  montar: laboratorio([[r`Con $f(t) = 1$, logra un área de 0.5`, t => 1, s => 1 / s, 0, .5, 2, .5, 1.3, 'El área es 1/s.', r`$\L\{1\} = \frac{1}{s}$ y vale 0.5 en $s = 2$.`],
 [r`Doma $f(t) = e^{0.5t}$ hasta que el área sea 1`, t => Math.exp(.5 * t), s => 1 / (s - .5), .5, 1, 1.5, .2, 3, 'Primero s debe ser mayor que 0.5 para que el área sea finita.', r`$\L\{e^{0.5t}\} = \frac{1}{s - 0.5}$ solo existe si $s > 0.5$. Vale 1 en $s = 1.5$.`],
 [r`Con $f(t) = t$, logra un área de 4`, t => t, s => 1 / s / s, 0, 4, .5, 2, 1.3, 'El área es 1/s².', r`$\L\{t\} = \frac{1}{s^2}$ y vale 4 en $s = 0.5$.`]
].map(([t, f, F, a, m, s, ini, y, pista, e]) => ({ t, guia: 'La curva gris es la señal original. La roja es la señal amortiguada.', ctl: [{ k: 's', n: 's', min: .1, max: 4, paso: .1, ini }],
  dib: v => plano({ x: [-.4, 10], y: [-y * .08, y], w: 640, h: 380, px: 1, py: .5, alt: 'Señal original y amortiguada' }).f(f, { de: 0, s: plano.G, w: 2.5, d: 1 }).area(u => Math.min(f(u) * Math.exp(-v.s * u), y * 2), 0, 10, { o: .3 }).f(u => f(u) * Math.exp(-v.s * u), { de: 0 }).svg(),
  datos: v => [['s', v.s], ['Área de 0 a infinito', v.s > a + 1e-9 ? F(v.s) : 'Infinita']], ok: v => v.s > a + 1e-9 && Math.abs(F(v.s) - m) < 1e-6, sol: { s }, pista, e }))) },
{ nombre: "¿De quién es esta transformada?", insignia: "Traductor", resumen: "Relaciona cada $F(s)$ con su tipo de señal.",
  guia: "Observa la forma del denominador.",
  montar: clasificar([
  { "n": "Potencia de $t$", "d": "$\\L\\{t^n\\} = \\frac{n!}{s^{n+1}}$"
  },
  { "n": "Exponencial", "d": "$\\L\\{e^{at}\\} = \\frac{1}{s - a}$"
  },
  { "n": "Seno", "d": "$\\L\\{\\sen(at)\\} = \\frac{a}{s^2 + a^2}$"
  },
  { "n": "Coseno", "d": "$\\L\\{\\cos(at)\\} = \\frac{s}{s^2 + a^2}$"
  }
], [
  { "t": "$\\frac{1}{s^2}$", "g": 0, "e": "Es la transformada de $t$."
  },
  { "t": "$\\frac{6}{s^4}$", "g": 0, "e": "Es la transformada de $t^3$, porque $3! = 6$."
  },
  { "t": "$\\frac{1}{s - 3}$", "g": 1, "e": "Es la transformada de $e^{3t}$."
  },
  { "t": "$\\frac{1}{s + 2}$", "g": 1, "e": "Es la transformada de $e^{-2t}$."
  },
  { "t": "$\\frac{5}{s^2 + 25}$", "g": 2, "e": "Es la transformada de $\\sen(5t)$."
  },
  { "t": "$\\frac{1}{s^2 + 1}$", "g": 2, "e": "Es la transformada de $\\sen t$."
  },
  { "t": "$\\frac{s}{s^2 + 4}$", "g": 3, "e": "Es la transformada de $\\cos(2t)$."
  },
  { "t": "$\\frac{s}{s^2 + 49}$", "g": 3, "e": "Es la transformada de $\\cos(7t)$."
  }
]) },
{ nombre: "Enciende el circuito", insignia: "Ingeniero de control", resumen: "Resuelve un circuito con el atajo de Laplace.",
  guia: "El circuito cumple $2i' + 10i = 40$, con $i(0) = 0$. La corriente está en amperes.",
  montar: calcular([
  { vista: "$2sI(s) + 10I(s) = \\frac{40}{s}$", grande: 1, "t":"Al mundo de s","pide":"Si $I(s) = \\frac{K}{s(s + 5)}$, ¿cuánto vale $K$?","r":20,"tol":0.001,"pista":"Factoriza $I(s)$ y divide todo entre 2.","e":"$I(s)(s + 5) = \\frac{20}{s}$, así que $K = 20$."},
  { vista: "$\\frac{20}{s(s + 5)} = \\frac{A}{s} + \\frac{B}{s + 5}$", grande: 1, "t":"Separa en piezas","pide":"¿Cuánto vale $B$?","r":-4,"tol":0.001,"pista":"Sustituye $s = -5$ en $20 = A(s + 5) + Bs$.","e":"$20 = -5B$ da $B = -4$. Además $A = 4$."},
  { vista: () => plano({x:[-.1,1.5],y:[-.5,4.8],w:600,h:360,px:.5,py:1,alt:'Corriente que crece hasta 4 amperes'}).f(t=>4*(1-Math.exp(-5*t)),{de:0}).seg(0,4,1.5,4,{d:1}).svg(), "t":"De regreso al tiempo","pide":"$i(t) = 4 - 4e^{-5t}$. ¿Cuánto vale en $t = 0.2$ s? Usa dos decimales","r":2.53,"tol":0.01,"pista":"$e^{-1} \\approx 0.3679$.","e":"$4(1 - 0.3679) \\approx 2.53$ amperes."},
  { vista: "$i(t) = 4 - 4e^{-5t}$", grande: 1, "t":"Comprueba el final","pide":"¿A cuántos amperes se estabiliza?","r":4,"tol":0.001,"pista":"La exponencial tiende a cero.","e":"$\\frac{40}{10} = 4$ amperes, como dice la ley de Ohm."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Laplace", resumen: "Seis preguntas para cerrar la unidad.",
  guia: "Recuerda que la transformada es una integral impropia.",
  montar: cuestionario([
  { "q": "La transformada de Laplace de $f$ es:", "o": [ "$\\int_0^{\\infty} e^{-st}f(t)\\,dt$", "$\\int_0^{\\infty} e^{st}f(t)\\,dt$", "$\\int_{-1}^{1} f(t)\\,dt$", "$\\int_0^{s} f(t)\\,dt$" ], "e": "Se integra respecto a $t$ y queda una función de $s$."
  },
  { "q": "$\\L\\{y'\\}$ es igual a:", "o": [ "$sY(s) - y(0)$", "$Y'(s)$", "$\\frac{Y(s)}{s}$", "$sY(s) + y(0)$" ], "e": "Por eso la condición inicial entra desde el principio."
  },
  { "q": "$\\L\\{e^{5t}\\}$ existe si:", "o": [ "$s > 5$", "$s > 0$", "$s < 5$", "$s = 5$" ], "e": "La exponencial $e^{-(s - 5)t}$ debe decrecer."
  },
  { "q": "$\\L\\{3 + 2t\\}$ es:", "o": [ "$\\frac{3}{s} + \\frac{2}{s^2}$", "$\\frac{5}{s^2}$", "$\\frac{3}{s} \\cdot \\frac{2}{s^2}$", "$3 + \\frac{2}{s}$" ], "e": "La transformada es lineal."
  },
  { "q": "La función que corresponde a $\\frac{4}{s + 1}$ es:", "o": [ "$4e^{-t}$", "$e^{-4t}$", "$4e^{t}$", "$4\\sen t$" ], "e": "$\\frac{1}{s + 1}$ es la transformada de $e^{-t}$."
  },
  { "q": "La mayor ventaja de Laplace es que convierte:", "o": [ "Una ecuación diferencial en una algebraica", "Una suma en un producto", "Una función en un número", "Un seno en una recta" ], "e": "Se resuelve con operaciones algebraicas y luego se regresa."
  }
]) }
  ]
});
