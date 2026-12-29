/* Actividad 3.1: Sintoniza la identidad. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.1', unidad: "Unidad III. Técnicas de integración avanzadas", tema: "Integración de funciones trigonométricas", titulo: "Sintoniza la identidad",
  intro: "La radio, el audio y los audífonos que cancelan ruido usan integrales de senos y cosenos. Sintoniza cada señal con la identidad correcta.",
  logro: "Eliges la identidad adecuada y entiendes por qué dos ondas distintas se cancelan.",
  niveles: [
{ nombre: "Mesa de mezclas", insignia: "Ingeniero de audio", resumen: "Mueve los controles y observa el área total.",
  guia: "El área roja está sobre el eje y la gris debajo. La integral es la diferencia.",
  montar: laboratorio([{ t: r`Logra que $\int_0^{2\pi} \sen(2x)\sen(nx)\,dx = 0$`, guia: 'Cambia la frecuencia n de la segunda onda.', ctl: [{ k: 'n', n: 'Frecuencia n', min: 1, max: 6, paso: 1, ini: 2 }], F: v => x => Math.sin(2 * x) * Math.sin(v.n * x), I: v => v.n === 2 ? Math.PI : 0, ok: v => v.n !== 2, sol: { n: 3 }, pista: 'Prueba con una frecuencia distinta de 2.', e: r`El producto se convierte en $\frac{1}{2}\c{\cos((2 - n)x) - \cos((2 + n)x)}$. Si $n \ne 2$, cada onda completa ciclos y su integral es cero.` },
 { t: r`Un receptor recibe $\sen(4x)$. Sintonízalo para que la integral del producto sea máxima`, guia: 'Así separa un radio la estación que quieres de las demás.', ctl: [{ k: 'n', n: 'Frecuencia del receptor', min: 1, max: 6, paso: 1, ini: 1 }], F: v => x => Math.sin(4 * x) * Math.sin(v.n * x), I: v => v.n === 4 ? Math.PI : 0, ok: v => v.n === 4, sol: { n: 4 }, pista: 'Solo una frecuencia deja toda el área arriba del eje.', e: r`Con $n = 4$ queda $\int_0^{2\pi} \sen^2(4x)\,dx = \pi$. Con cualquier otra frecuencia entera la integral es 0.` },
 { t: r`Cancela el ruido $\sen x$ con una onda $A\sen(x + f)$`, guia: 'La curva es la suma de las dos ondas. Debe quedar plana.', ctl: [{ k: 'A', n: 'Amplitud A', min: 0, max: 2, paso: .25, ini: .5 }, { k: 'f', n: 'Desfase f (grados)', min: 0, max: 345, paso: 15, ini: 45 }], F: v => x => Math.sin(x) + v.A * Math.sin(x + v.f * Math.PI / 180), I: v => Math.PI * (1 + v.A * v.A + 2 * v.A * Math.cos(v.f * Math.PI / 180)), q: 'Energía del ruido', ok: v => v.A === 1 && v.f === 180, sol: { A: 1, f: 180 }, pista: 'La segunda onda debe tener la misma altura y estar invertida.', e: r`$\sen(x + 180°) = -\sen x$. La energía se mide con la integral del cuadrado, y queda en cero.` }
].map(o => ({ ...o, dib: v => { const f = o.F(v); return plano({ x: [-.2, 6.5], y: [-2.1, 2.1], w: 640, h: 380, px: Math.PI / 2, py: 1, tx: x => ['', 'π/2', 'π', '3π/2', '2π'][Math.round(x / Math.PI * 2)] || '', alt: 'Onda y su área' }).area(x => Math.max(f(x), 0), 0, 2 * Math.PI, { o: .3 }).area(x => Math.min(f(x), 0), 0, 2 * Math.PI, { f: plano.G, o: .35 }).f(f, { de: 0, a: 2 * Math.PI, w: 3 }).svg(); },
  datos: v => [[o.q || 'Integral de 0 a 2π', o.I(v)]] }))) },
{ nombre: "¿Qué hago con el exponente?", insignia: "Estratega", resumen: "Elige el primer movimiento de cada integral.",
  guia: "Busca primero un exponente impar.",
  montar: clasificar([
  { "n": "Aparta un seno", "d": "El seno tiene exponente impar"
  },
  { "n": "Aparta un coseno", "d": "El coseno tiene exponente impar"
  },
  { "n": "Reduce potencias", "d": "Seno y coseno con exponentes pares"
  },
  { "n": "Usa tangente y secante", "d": "Aparta $\\sec^2 x$ o $\\sec x\\tan x$"
  }
], [
  { "t": "$\\int \\sen^3 x\\cos^2 x\\,dx$", "g": 0, "e": "Con $u = \\cos x$ y $\\sen^2 x = 1 - \\cos^2 x$."
  },
  { "t": "$\\int \\sen^5 x\\,dx$", "g": 0, "e": "Quedan cuatro senos que se escriben con coseno."
  },
  { "t": "$\\int \\sen^2 x\\cos^3 x\\,dx$", "g": 1, "e": "Con $u = \\sen x$ queda $\\int u^2(1 - u^2)\\,du$."
  },
  { "t": "$\\int \\cos^3 x\\,dx$", "g": 1, "e": "Resulta $\\sen x - \\frac{\\sen^3 x}{3} + C$."
  },
  { "t": "$\\int \\sen^2 x\\,dx$", "g": 2, "e": "$\\sen^2 x = \\frac{1 - \\cos(2x)}{2}$."
  },
  { "t": "$\\int \\sen^2 x\\cos^2 x\\,dx$", "g": 2, "e": "Los dos exponentes son pares."
  },
  { "t": "$\\int \\tan^2 x\\sec^4 x\\,dx$", "g": 3, "e": "Aparta $\\sec^2 x$ y usa $u = \\tan x$."
  },
  { "t": "$\\int \\tan^3 x\\sec x\\,dx$", "g": 3, "e": "Aparta $\\sec x\\tan x$ y usa $u = \\sec x$."
  }
]) },
{ nombre: "Interferencias", insignia: "Corrector de señal", resumen: "Encuentra transformaciones equivocadas.",
  guia: "Toca la línea que no es una identidad o que pierde un término.",
  montar: encontrar([
  { "t": "Solución de $\\int \\sen^3 x\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">$\\sen^3 x = (1 - \\cos^2 x)\\sen x$</p><p data-h=\"\" data-n=\"1\">Con $u = \\cos x$, $du = -\\sen x\\,dx$</p><p data-h=\"f1\">Queda $\\int (1 - u^2)\\,du$</p>", "notas": [ "Se apartó un seno.", "El signo está bien." ], "fallas": { "f1": { "n": "Perdió el signo menos", "e": "Es $-\\int (1 - u^2)\\,du = -\\cos x + \\frac{\\cos^3 x}{3} + C$." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int_0^{\\pi} \\cos^2 x\\,dx$", "html": "<p data-h=\"f1\">$\\cos^2 x = \\frac{1 - \\cos(2x)}{2}$</p><p data-h=\"\" data-n=\"0\">El resultado es $\\frac{\\pi}{2}$</p>", "notas": [ "Es correcto, porque la integral de $\\cos(2x)$ en $[0, \\pi]$ es cero." ], "fallas": { "f1": { "n": "Identidad del seno", "e": "Para el coseno es $\\frac{1 + \\cos(2x)}{2}$." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Solución de $\\int \\tan^2 x\\,dx$", "html": "<p data-h=\"\" data-n=\"0\">$\\tan^2 x = \\sec^2 x - 1$</p><p data-h=\"f1\">Resultado: $\\tan x + C$</p>", "notas": [ "Es una identidad pitagórica." ], "fallas": { "f1": { "n": "Olvidó integrar el $-1$", "e": "Es $\\tan x - x + C$." } }, "bien": "Esa línea es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría trigonométrica", resumen: "Seis preguntas de identidades e integrales.",
  guia: "Pregúntate si el exponente es par o impar.",
  montar: cuestionario([
  { "q": "$\\int \\tan x\\,dx$ es:", "o": [ "$-\\ln\\abs{\\cos x} + C$", "$\\sec^2 x + C$", "$\\ln\\abs{\\sen x} + C$", "$\\ln\\abs{\\cos x} + C$" ], "e": "Con $u = \\cos x$ se obtiene $-\\ln\\abs{\\cos x}$."
  },
  { "q": "El promedio de $\\sen^2 x$ en un ciclo completo es:", "o": [ "$\\frac{1}{2}$", "$0$", "$1$", "$\\frac{2}{\\pi}$" ], "e": "La parte $\\cos(2x)$ se cancela."
  },
  { "q": "El voltaje de pico es 170 V. El voltaje eficaz es cercano a:", "o": [ "120 V", "85 V", "170 V", "0 V" ], "e": "$\\frac{170}{\\sqrt{2}} \\approx 120$."
  },
  { "q": "Para $\\int \\sen(5x)\\cos(3x)\\,dx$ conviene:", "o": [ "Convertir el producto en suma", "Usar $u = \\sen(5x)$", "Reducir potencias", "Dividir entre $\\cos(3x)$" ], "e": "Las frecuencias son distintas."
  },
  { "q": "$\\int \\sen^4 x\\cos x\\,dx$ es:", "o": [ "$\\frac{\\sen^5 x}{5} + C$", "$\\frac{\\cos^5 x}{5} + C$", "$4\\sen^3 x + C$", "$-\\frac{\\sen^5 x}{5} + C$" ], "e": "Con $u = \\sen x$."
  },
  { "q": "$\\int \\sec x\\tan x\\,dx$ es:", "o": [ "$\\sec x + C$", "$\\tan x + C$", "$\\frac{\\sec^2 x}{2} + C$", "$\\ln\\abs{\\sec x} + C$" ], "e": "$(\\sec x)' = \\sec x\\tan x$."
  }
]) }
  ]
});
