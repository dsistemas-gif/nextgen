/* Actividad 2.3: Nivela la curva. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.3', unidad: "Unidad II. Integral definida y Teorema Fundamental del Cálculo", tema: "Propiedades de la integral definida", titulo: "Nivela la curva",
  intro: "Imagina que la curva es arena dentro de una caja. Si la agitas, ¿a qué altura queda plana?",
  logro: "Calculas valores promedio y usas propiedades para ahorrar trabajo.",
  niveles: [
{ nombre: "La altura justa", insignia: "Nivelador", resumen: "Mueve la línea hasta equilibrar las áreas.",
  guia: "El área del rectángulo debe ser igual al área bajo la curva.",
  montar: laboratorio([[r`Nivela $f(x) = x^2$ en $[0, 3]$`, x => x * x, 0, 3, [-.3, 3.3], [-.6, 10], 1, 2, 9, 0, 9, .25, 1, 3, .1, r`El promedio es $\frac{1}{3}\int_0^3 x^2\,dx = 3$. La función lo alcanza en $x = \sqrt{3}$.`],
 [r`Nivela $f(x) = \sen x$ en $[0, \pi]$`, Math.sin, 0, Math.PI, [-.3, 3.5], [-.1, 1.25], 1, .2, 2, 0, 1.2, .02, .3, .64, .013, r`El promedio es $\frac{2}{\pi} \approx 0.637$.`],
 ['Encuentra la temperatura promedio de 6:00 a 18:00', t => 20 + 10 * Math.sin(Math.PI * t / 12), 0, 12, [-1, 13], [-2, 33], 2, 5, 240 + 240 / Math.PI, 15, 32, .1, 22, 26.4, .11, r`El promedio es $\frac{1}{12}\int_0^{12} \p{20 + 10\sen\p{\frac{\pi t}{12}}}\,dt = 20 + \frac{20}{\pi} \approx 26.4$ °C.`]
].map(([t, f, a, b, x, y, px, py, I, mn, mx, paso, ini, s, tol, e]) => ({ t, guia: 'Lo que sobra arriba de la línea debe llenar lo que falta abajo.', ctl: [{ k: 'c', n: 'Altura', min: mn, max: mx, paso, ini }],
  dib: v => plano({ x, y, w: 640, h: 420, px, py, alt: 'Curva y altura promedio' }).area(f, a, b).rect(a, b, v.c, { f: plano.K, s: plano.K, o: .12 }).f(f, { de: a, a: b }).seg(a, v.c, b, v.c, { w: 3 }).svg(),
  datos: v => [['Área del rectángulo', v.c * (b - a)], ['Área bajo la curva', I]], ok: v => Math.abs(v.c - I / (b - a)) < tol, sol: { c: s }, pista: 'Compara las dos áreas. Si el rectángulo es mayor, baja la línea.', e }))) },
{ nombre: "Espejos y giros", insignia: "Experto en simetría", resumen: "Clasifica cada función según su simetría.",
  guia: "Cambia $x$ por $-x$ y compara.",
  montar: clasificar([
  { "n": "Par", "d": "La integral en $[-a, a]$ es el doble de la mitad"
  },
  { "n": "Impar", "d": "La integral en $[-a, a]$ es cero"
  },
  { "n": "Sin simetría", "d": "Hay que integrar todo"
  }
], [
  { "t": "$x^2\\cos x$", "g": 0, "e": "Par por par es par."
  },
  { "t": "$\\abs{x}$", "g": 0, "e": "$\\abs{-x} = \\abs{x}$."
  },
  { "t": "$e^{-x^2}$", "g": 0, "e": "El exponente no cambia con el signo."
  },
  { "t": "$x^3 - 5x$", "g": 1, "e": "Solo tiene potencias impares."
  },
  { "t": "$\\frac{x}{x^2 + 1}$", "g": 1, "e": "Impar entre par es impar."
  },
  { "t": "$x^4\\sen x$", "g": 1, "e": "Par por impar es impar."
  },
  { "t": "$x^2 + x$", "g": 2, "e": "Mezcla una parte par con una impar."
  },
  { "t": "$e^x$", "g": 2, "e": "$e^{-x}$ no es $e^x$ ni $-e^x$."
  }
]) },
{ nombre: "Sin integrar", insignia: "Estratega", resumen: "Usa propiedades, simetría y geometría.",
  guia: "Antes de buscar una antiderivada, busca un atajo.",
  montar: calcular([
  { vista: "$\\int_{-5}^{5} (x^3 + 2)\\,dx$", grande: 1, "t":"Simetría","pide":"¿Cuánto vale?","r":20,"tol":0.001,"pista":"Una parte es impar y se anula.","e":"Solo queda $2 \\cdot 10 = 20$."},
  { vista: "$\\int_0^{10} f(x)\\,dx = 12$ y $\\int_0^{4} f(x)\\,dx = 5$", "t":"Aditividad","pide":"¿Cuánto vale $\\int_4^{10} f(x)\\,dx$?","r":7,"tol":0.001,"pista":"El intervalo total es la suma de los dos tramos.","e":"$12 - 5 = 7$."},
  { vista: "$\\int_1^3 f = 4$ y $\\int_1^3 g = -2$", "t":"Linealidad","pide":"¿Cuánto vale $\\int_1^3 (3f - 5g)$?","r":22,"tol":0.001,"pista":"Saca las constantes y separa.","e":"$3(4) - 5(-2) = 22$."},
  { vista: "$\\int_2^7 f(x)\\,dx = 9$", grande: 1, "t":"Al revés","pide":"¿Cuánto vale $\\int_7^2 2f(x)\\,dx$?","r":-18,"tol":0.001,"pista":"Invertir los límites cambia el signo.","e":"$2 \\cdot (-9) = -18$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en propiedades", resumen: "Seis preguntas para cerrar la unidad.",
  guia: "Dibuja un esquema rápido si lo necesitas.",
  montar: cuestionario([
  { "q": "El valor promedio de $f$ en $[a, b]$ es:", "o": [ "$\\frac{1}{b - a}\\int_a^b f(x)\\,dx$", "$\\frac{f(a) + f(b)}{2}$", "$\\int_a^b f(x)\\,dx$", "$\\frac{f(b) - f(a)}{b - a}$" ], "e": "Es el área repartida en el ancho."
  },
  { "q": "El teorema del valor medio para integrales necesita que $f$ sea:", "o": [ "Continua en $[a, b]$", "Positiva", "Lineal", "Par" ], "e": "Una función con saltos puede no alcanzar su promedio."
  },
  { "q": "Si $f(x) \\le g(x)$ en $[a, b]$, entonces:", "o": [ "$\\int_a^b f \\le \\int_a^b g$", "$\\int_a^b f \\ge \\int_a^b g$", "$\\int_a^b f = \\int_a^b g$", "No se puede comparar" ], "e": "Una altura menor acumula menos."
  },
  { "q": "$\\int_5^5 f(x)\\,dx$ es:", "o": [ "0", "5", "$f(5)$", "25" ], "e": "El ancho es cero."
  },
  { "q": "El promedio de $f(x) = 2x$ en $[0, 6]$ es:", "o": [ "6", "12", "36", "3" ], "e": "$\\frac{1}{6} \\cdot 36 = 6$."
  },
  { "q": "Un consumo eléctrico promedia 3 kW durante 8 horas. La energía usada es:", "o": [ "24 kWh", "3 kWh", "11 kWh", "0.375 kWh" ], "e": "Promedio por ancho es la integral."
  }
]) }
  ]
});
