/* Actividad 4.2: El torno digital. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.2', unidad: "Unidad IV. Aplicaciones de la integral definida", tema: "Cálculo de volúmenes", titulo: "El torno digital",
  intro: "Un torno gira y una silueta se vuelve sólido. Diseña recipientes con la capacidad exacta que pide el cliente.",
  logro: "Eliges entre discos, arandelas, capas y secciones, y planteas bien los radios.",
  niveles: [
{ nombre: "Moldea el recipiente", insignia: "Alfarero digital", resumen: "Ajusta las medidas hasta lograr la capacidad.",
  guia: "El volumen se calcula sumando discos: $V = \\pi\\int r(y)^2\\,dy$. Un litro son 1,000 cm³.",
  montar: laboratorio([{ t: 'Copa cónica de 12 cm de alto para 400 ml, con un margen de 10 ml', guia: 'Ajusta el radio de la boca.', ctl: [{ k: 'R', n: 'Radio de la boca (cm)', min: 3, max: 9, paso: .1, ini: 4 }], H: v => 12, r: v => y => v.R * y / 12, V: v => 4 * Math.PI * v.R ** 2, ok: V => Math.abs(V - 400) <= 10, sol: { R: 5.6 }, pista: 'El volumen crece con el cuadrado del radio.', e: r`$V = \frac{1}{3}\pi R^2 H = 4\pi R^2$. Con $R = 5.6$ cm resultan 394 ml.` },
 { t: 'Tazón parabólico de 1 litro, con un margen de 20 ml y radio de hasta 8 cm', guia: 'Ajusta el radio y la altura.', ctl: [{ k: 'R', n: 'Radio (cm)', min: 4, max: 11, paso: .5, ini: 5 }, { k: 'H', n: 'Altura (cm)', min: 4, max: 16, paso: 1, ini: 8 }], H: v => v.H, r: v => y => v.R * Math.sqrt(Math.max(y, 0) / v.H), V: v => Math.PI * v.R ** 2 * v.H / 2, ok: (V, v) => Math.abs(V - 1000) <= 20 && v.R <= 8, sol: { R: 8, H: 10 }, pista: 'Prueba con el radio máximo permitido y ajusta la altura.', e: r`El tazón ocupa la mitad del cilindro que lo contiene: $V = \frac{1}{2}\pi R^2 H$. Con 8 y 10 cm resultan 1,005 ml.` },
 { t: 'Florero de 20 cm de alto para 1.75 litros, con un margen de 30 ml y boca de hasta 4 cm de radio', guia: 'Ajusta el radio de la boca y la curva del cuerpo.', ctl: [{ k: 'a', n: 'Radio de la boca (cm)', min: 2, max: 6, paso: .5, ini: 3 }, { k: 'b', n: 'Curva del cuerpo (cm)', min: 0, max: 4, paso: .5, ini: 1 }], H: v => 20, r: v => y => v.a + v.b * Math.sin(Math.PI * y / 20), V: v => Math.PI * (20 * v.a ** 2 + 80 * v.a * v.b / Math.PI + 10 * v.b ** 2), ok: (V, v) => Math.abs(V - 1750) <= 30 && v.a <= 4, sol: { a: 4, b: 2 }, pista: 'Usa la boca más ancha permitida y aumenta la curva.', e: r`Con $r(y) = 4 + 2\sen\p{\frac{\pi y}{20}}$ la integral da 1,771 cm³.` }
].map(o => ({ ...o, dib: v => { const H = o.H(v), r = o.r(v), g = plano({ x: [-13, 13], y: [-1.5, 21.5], w: 560, h: 500, px: 5, py: 5, alt: 'Silueta de un recipiente' }); g.param(u => u < 1 ? r(u * H) : -r((2 - u) * H), u => u < 1 ? u * H : (2 - u) * H, 0, 2, { f: '#F6B4B8' }); for (let k = 1; k < 8; k++) { const y = H * k / 8, a = r(y); g.param(t => a * Math.cos(t), t => y + a * .12 * Math.sin(t), 0, 6.2832, { s: plano.G, w: 1.2 }); } return g.param(t => r(H) * Math.cos(t), t => H + r(H) * .12 * Math.sin(t), 0, 6.2832, { f: '#fff', w: 3 }).svg(); },
  datos: v => [['Volumen (ml)', o.V(v)]], ok: v => o.ok(o.V(v), v) }))) },
{ nombre: "¿Qué herramienta usas?", insignia: "Jefe de taller", resumen: "Elige el método más directo para cada sólido.",
  guia: "Pregúntate si hay hueco y si el corte es perpendicular o paralelo al eje.",
  montar: clasificar([
  { "n": "Discos", "d": "La región toca el eje"
  },
  { "n": "Arandelas", "d": "Queda un hueco en el centro"
  },
  { "n": "Capas", "d": "Es difícil despejar la otra variable"
  },
  { "n": "Secciones", "d": "El sólido no es de revolución"
  }
], [
  { "t": "Región bajo $y = \\sqrt{x}$ alrededor del eje $x$", "g": 0, "e": "El radio es $\\sqrt{x}$."
  },
  { "t": "Una esfera, girando medio círculo sobre su diámetro", "g": 0, "e": "El radio es $\\sqrt{R^2 - x^2}$."
  },
  { "t": "Región entre $y = x$ y $y = x^2$ alrededor del eje $x$", "g": 1, "e": "Radio exterior $x$ y radio interior $x^2$."
  },
  { "t": "Región bajo $y = \\sqrt{x}$ alrededor de la recta $y = -1$", "g": 1, "e": "Los radios son $\\sqrt{x} + 1$ y $1$."
  },
  { "t": "Región bajo $y = 2x^2 - x^3$ alrededor del eje $y$", "g": 2, "e": "Despejar $x$ sería muy difícil."
  },
  { "t": "Región bajo $y = \\frac{\\sen x}{x}$, de $0$ a $\\pi$, alrededor del eje $y$", "g": 2, "e": "En $2\\pi x \\cdot \\frac{\\sen x}{x}$ la $x$ se cancela."
  },
  { "t": "Una pirámide de base cuadrada", "g": 3, "e": "$A(x)$ es el área de un cuadrado."
  },
  { "t": "Una cuña cortada de un tronco", "g": 3, "e": "Sus cortes son triángulos."
  }
]) },
{ nombre: "Radios equivocados", insignia: "Control de calidad", resumen: "Encuentra el error en cada planteamiento.",
  guia: "Revisa radios, límites y cuadrados.",
  montar: encontrar([
  { "t": "Región entre $y = x$ y $y = x^2$, eje $x$", "html": "<p data-h=\"\" data-n=\"0\">Las curvas se cruzan en $0$ y en $1$</p><p data-h=\"f1\">$V = \\pi\\int_0^1 (x - x^2)^2\\,dx$</p>", "notas": [ "Son los límites." ], "fallas": { "f1": { "n": "Elevó la resta al cuadrado", "e": "Se restan áreas: $\\pi\\int_0^1 (x^2 - x^4)\\,dx = \\frac{2\\pi}{15}$." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Región bajo $y = x^2$ en $[0, 2]$, eje $y$, con capas", "html": "<p data-h=\"\" data-n=\"0\">El radio de cada capa es $x$</p><p data-h=\"\" data-n=\"1\">La altura es $x^2$</p><p data-h=\"f1\">$V = \\pi\\int_0^2 x \\cdot x^2\\,dx$</p>", "notas": [ "Es la distancia al eje.", "Va del eje a la curva." ], "fallas": { "f1": { "n": "Falta el factor 2", "e": "Una capa mide $2\\pi x h\\,dx$. El volumen es $8\\pi$." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Región bajo $y = 3$ en $[0, 5]$, alrededor de $y = -1$", "html": "<p data-h=\"f1\">El radio exterior es 3</p><p data-h=\"\" data-n=\"0\">El radio interior es 1</p><p data-h=\"\" data-n=\"1\">El volumen es $\\pi(16 - 1)(5) = 75\\pi$</p>", "notas": [ "Del eje $x$ a la recta $y = -1$.", "Es un tubo." ], "fallas": { "f1": { "n": "No sumó la distancia al eje", "e": "Es $3 - (-1) = 4$." } }, "bien": "Esa línea es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en volúmenes", resumen: "Seis preguntas sobre sólidos.",
  guia: "Imagina la rebanada antes de escribir la integral.",
  montar: cuestionario([
  { "q": "Al girar $y = 2$, $0 \\le x \\le 6$, sobre el eje $x$ se obtiene un volumen de:", "o": [ "$24\\pi$", "$12\\pi$", "$72\\pi$", "$6\\pi$" ], "e": "Es un cilindro de radio 2 y altura 6."
  },
  { "q": "La integral $\\pi\\int_0^4 x\\,dx$ representa el giro sobre el eje $x$ de:", "o": [ "$y = \\sqrt{x}$", "$y = x$", "$y = x^2$", "$y = \\frac{x}{2}$" ], "e": "El radio al cuadrado es $x$."
  },
  { "q": "El método de capas usa cortes:", "o": [ "Paralelos al eje de giro", "Perpendiculares al eje de giro", "En diagonal", "Circulares" ], "e": "Cada franja genera un tubo."
  },
  { "q": "El principio de Cavalieri afirma que dos sólidos tienen igual volumen si:", "o": [ "Sus secciones a cada altura tienen la misma área", "Tienen la misma superficie", "Tienen el mismo peso", "Tienen la misma base" ], "e": "No importa si uno está inclinado."
  },
  { "q": "Un cono ocupa del cilindro que lo contiene:", "o": [ "Un tercio", "La mitad", "Dos tercios", "Un cuarto" ], "e": "Sus secciones crecen con el cuadrado de la distancia al vértice."
  },
  { "q": "Si todas las medidas de un recipiente se duplican, su volumen se multiplica por:", "o": [ "8", "2", "4", "6" ], "e": "$2^3 = 8$."
  }
]) }
  ]
});
