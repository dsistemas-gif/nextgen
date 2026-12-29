/* Actividad 3.3: Adiós a la raíz. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.3', unidad: "Unidad III. Técnicas de integración avanzadas", tema: "Integración de funciones irracionales", titulo: "Adiós a la raíz",
  intro: "Cuando una raíz estorba, un triángulo la elimina. Empieza con un problema real: medir el combustible de un tanque acostado.",
  logro: "Eliges la sustitución que elimina cada raíz.",
  niveles: [
{ nombre: "El tanque acostado", insignia: "Gasero", resumen: "Ajusta el nivel para obtener el volumen pedido.",
  guia: "El área del círculo cubierta por líquido es la fracción llena. El radio mide 1 m.",
  montar: laboratorio([['Llena exactamente la mitad', .5, .002, .2, 1, 'La simetría ayuda.', r`Solo en el centro coinciden la fracción de altura y la de volumen.`],
 ['Llena la cuarta parte de la capacidad, con un margen de 1 punto', .25, .01, 1, .6, 'La cuarta parte de la altura (0.5 m) no alcanza.', r`Hace falta un nivel cercano a $0.60$ m. Con 0.5 m apenas hay 19.6 %.`],
 ['Por seguridad, llena 90 % de la capacidad, con un margen de 1 punto', .9, .01, 1, 1.7, 'Cerca del borde superior el tanque es más angosto.', r`Con $1.70$ m hay 90.6 %. La integral es $\int 2\sqrt{1 - y^2}\,dy$ y se resuelve con $y = \sen\theta$.`]
].map(([t, m, tol, ini, s, pista, e]) => { const Fr = h => (Math.acos(1 - h) - (1 - h) * Math.sqrt(Math.max(0, 2 * h - h * h))) / Math.PI; return { t, guia: 'Mueve el nivel del líquido.', ctl: [{ k: 'h', n: 'Nivel (m)', min: 0, max: 2, paso: .05, ini }],
  dib: v => { const q = Math.acos(Math.max(-1, Math.min(1, 1 - v.h))); return plano({ x: [-1.4, 1.4], y: [-.2, 2.2], w: 560, h: 480, px: .5, py: .5, alt: 'Corte circular de un tanque con líquido' }).param(a => Math.sin(a), a => 1 - Math.cos(a), -q, q, { f: '#F6B4B8', w: 2 }).param(a => Math.cos(a), a => 1 + Math.sin(a), 0, 6.2832, { s: plano.K }).svg(); },
  datos: v => [['Nivel como % de la altura', v.h * 50], ['% de la capacidad', Fr(v.h) * 100]], ok: v => Math.abs(Fr(v.h) - m) <= tol, sol: { h: s }, pista, e }; })) },
{ nombre: "Raíces y triángulos", insignia: "Geómetra", resumen: "Elige la sustitución que elimina cada raíz.",
  guia: "Observa el signo entre la constante y la variable.",
  montar: clasificar([
  { "n": "$x = a\\sen\\theta$", "d": "La raíz tiene la forma $\\sqrt{a^2 - x^2}$"
  },
  { "n": "$x = a\\tan\\theta$", "d": "La raíz tiene la forma $\\sqrt{x^2 + a^2}$"
  },
  { "n": "$x = a\\sec\\theta$", "d": "La raíz tiene la forma $\\sqrt{x^2 - a^2}$"
  },
  { "n": "Basta con $u$", "d": "Afuera ya está la derivada del radicando"
  }
], [
  { "t": "$\\int \\sqrt{25 - x^2}\\,dx$", "g": 0, "e": "Con $x = 5\\sen\\theta$ la raíz es $5\\cos\\theta$."
  },
  { "t": "$\\int \\frac{x^2}{\\sqrt{4 - x^2}}\\,dx$", "g": 0, "e": "Aquí $a = 2$. La $x^2$ impide una sustitución simple."
  },
  { "t": "$\\int \\frac{1}{x^2\\sqrt{x^2 + 9}}\\,dx$", "g": 1, "e": "Con $x = 3\\tan\\theta$ la raíz es $3\\sec\\theta$."
  },
  { "t": "$\\int \\sqrt{x^2 + 1}\\,dx$", "g": 1, "e": "Con $x = \\tan\\theta$."
  },
  { "t": "$\\int \\frac{\\sqrt{x^2 - 4}}{x}\\,dx$", "g": 2, "e": "Con $x = 2\\sec\\theta$ la raíz es $2\\tan\\theta$."
  },
  { "t": "$\\int \\frac{1}{\\sqrt{x^2 - 16}}\\,dx$", "g": 2, "e": "Aquí $a = 4$."
  },
  { "t": "$\\int x\\sqrt{x^2 + 5}\\,dx$", "g": 3, "e": "Con $u = x^2 + 5$ es inmediata."
  },
  { "t": "$\\int \\frac{x}{\\sqrt{9 - x^2}}\\,dx$", "g": 3, "e": "Con $u = 9 - x^2$ resulta $-\\sqrt{9 - x^2} + C$."
  }
]) },
{ nombre: "Sustitución completa", insignia: "Operador de triángulos", resumen: "Ordena dos integraciones con raíces.",
  guia: "Al final siempre se regresa a la variable original.",
  montar: ordenar([
  { "t": "Calcula $\\int \\frac{1}{x^2\\sqrt{4 - x^2}}\\,dx$", "inicio": "La raíz tiene la forma $\\sqrt{a^2 - x^2}$ con $a = 2$.", "fin": "Resultado: $-\\frac{\\sqrt{4 - x^2}}{4x} + C$.", "pista": "Primero se elige la sustitución.", "pasos": [ { "n": "Toma $x = 2\\sen\\theta$ y $dx = 2\\cos\\theta\\,d\\theta$", "e": "La raíz se vuelve $2\\cos\\theta$." }, { "n": "Sustituye: $\\int \\frac{2\\cos\\theta}{4\\sen^2\\theta \\cdot 2\\cos\\theta}\\,d\\theta$", "e": "Todo queda en función de $\\theta$." }, { "n": "Simplifica: $\\frac{1}{4}\\int \\csc^2\\theta\\,d\\theta$", "e": "El coseno se cancela." }, { "n": "Integra: $-\\frac{1}{4}\\cot\\theta + C$", "e": "Es inmediata." }, { "n": "Regresa con el triángulo: $\\cot\\theta = \\frac{\\sqrt{4 - x^2}}{x}$", "e": "El cateto opuesto es $x$ y la hipotenusa es 2." } ]
  },
  { "t": "Calcula $\\int \\frac{1}{1 + \\sqrt{x}}\\,dx$", "inicio": "No hay cuadrados: basta cambiar la raíz por $u$.", "fin": "Resultado: $2\\sqrt{x} - 2\\ln(1 + \\sqrt{x}) + C$.", "pista": "Empieza por nombrar a la raíz.", "pasos": [ { "n": "Toma $u = \\sqrt{x}$, $x = u^2$ y $dx = 2u\\,du$", "e": "Así desaparece la raíz." }, { "n": "Sustituye: $\\int \\frac{2u}{1 + u}\\,du$", "e": "Ahora es una función racional." }, { "n": "Divide: $\\int \\p{2 - \\frac{2}{1 + u}}\\,du$", "e": "Los grados eran iguales." }, { "n": "Integra: $2u - 2\\ln\\abs{1 + u} + C$", "e": "Una constante y un logaritmo." }, { "n": "Regresa a $x$", "e": "$u = \\sqrt{x}$ es positiva, así que el valor absoluto sobra." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría irracional", resumen: "Seis preguntas para cerrar la unidad.",
  guia: "Dibuja el triángulo antes de responder.",
  montar: cuestionario([
  { "q": "Con $x = 3\\tan\\theta$, la raíz $\\sqrt{x^2 + 9}$ se convierte en:", "o": [ "$3\\sec\\theta$", "$3\\cos\\theta$", "$3\\tan\\theta$", "$9\\sec\\theta$" ], "e": "$9\\tan^2\\theta + 9 = 9\\sec^2\\theta$."
  },
  { "q": "Con $x = 4\\sen\\theta$, la raíz $\\sqrt{16 - x^2}$ se convierte en:", "o": [ "$4\\cos\\theta$", "$4\\tan\\theta$", "$4\\sec\\theta$", "$16\\cos\\theta$" ], "e": "$16(1 - \\sen^2\\theta) = 16\\cos^2\\theta$."
  },
  { "q": "$\\int_{-2}^{2} \\sqrt{4 - x^2}\\,dx$ es:", "o": [ "$2\\pi$", "$4\\pi$", "$4$", "$\\pi$" ], "e": "Es medio círculo de radio 2."
  },
  { "q": "Para $\\int \\frac{1}{\\sqrt{x} + \\sqrt[3]{x}}\\,dx$ conviene:", "o": [ "$x = u^6$", "$x = u^2$", "$x = u^3$", "$x = u^5$" ], "e": "6 es el mínimo común múltiplo de 2 y 3."
  },
  { "q": "¿Qué se hace primero con $\\int \\frac{1}{\\sqrt{x^2 + 6x + 25}}\\,dx$?", "o": [ "Completar el cuadrado", "Fracciones parciales", "Integrar por partes", "Racionalizar" ], "e": "Queda $\\sqrt{(x + 3)^2 + 16}$."
  },
  { "q": "Si $\\sen\\theta = \\frac{x}{5}$, entonces $\\cos\\theta$ es:", "o": [ "$\\frac{\\sqrt{25 - x^2}}{5}$", "$\\frac{5}{x}$", "$\\sqrt{25 - x^2}$", "$\\frac{\\sqrt{25 + x^2}}{5}$" ], "e": "El otro cateto es $\\sqrt{25 - x^2}$."
  }
]) }
  ]
});
