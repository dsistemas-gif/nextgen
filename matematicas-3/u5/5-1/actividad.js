/* Actividad 5.1: Rumbo al infinito. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.1', unidad: "Unidad V. Integrales impropias", tema: "Integrales impropias de primera especie", titulo: "Rumbo al infinito",
  intro: "¿Puede una región sin fin tener un área finita? A veces sí. Todo depende de qué tan rápido se acerque la curva al eje.",
  logro: "Distingues colas que suman poco de colas que nunca terminan de sumar.",
  niveles: [
{ nombre: "Hacia el horizonte", insignia: "Explorador del infinito", resumen: "Extiende la región y cambia el exponente.",
  guia: "El área hasta b es una integral normal. La impropia es su límite.",
  montar: laboratorio([{ t: r`Con $f(x) = \frac{1}{x^2}$, llega a un área de 0.95 o más`, guia: 'Mueve el borde derecho. El total no pasará de 1.', ctl: [{ k: 'b', n: 'Borde b', min: 1, max: 50, paso: 1, ini: 3 }], dib: v => plano({ x: [-1, 52], y: [-.06, 1.1], w: 640, h: 360, px: 10, py: .5, alt: 'Cola de una función' }).area(x => 1 / x / x, 1, Math.max(v.b, 1.001), { o: .4 }).f(x => 1 / x / x, { de: 1, n: 900 }).seg(v.b, 0, v.b, .5).svg(), datos: v => [['Área de 1 a b', 1 - 1 / v.b], ['Falta para llegar a 1', 1 / v.b]], ok: v => 1 - 1 / v.b >= .95 - 1e-9, sol: { b: 25 }, pista: 'El área es 1 − 1/b. ¿Cuándo es 1/b menor que 0.05?', e: r`$\int_1^b \frac{1}{x^2}\,dx = 1 - \frac{1}{b}$. Desde $b = 20$ se alcanza 0.95 y el límite es 1.` },
 { t: r`Encuentra el exponente p para que $\int_1^{\infty} \frac{1}{x^p}\,dx = 2$`, guia: 'Un exponente mayor hace que la curva baje más rápido.', ctl: [{ k: 'p', n: 'Exponente p', min: 1.1, max: 4, paso: .1, ini: 3 }], dib: v => plano({ x: [-.5, 12], y: [-.06, 1.1], w: 640, h: 360, px: 1, py: .5, alt: 'Potencia decreciente' }).area(x => x ** -v.p, 1, 12, { o: .3 }).f(x => x ** -v.p, { de: 1 }).svg(), datos: v => [['p', v.p], ['Área total', 1 / (v.p - 1)]], ok: v => Math.abs(v.p - 1.5) < 1e-6, sol: { p: 1.5 }, pista: 'El área total es 1/(p − 1).', e: r`$\frac{1}{p - 1} = 2$ da $p = 1.5$.` },
 { t: 'Encuentra el mayor exponente con el que el área todavía es infinita', guia: 'Observa si las áreas se estabilizan o siguen creciendo.', ctl: [{ k: 'p', n: 'Exponente p', min: .5, max: 2, paso: .1, ini: .5 }], dib: v => { const A = b => Math.abs(v.p - 1) < 1e-9 ? Math.log(b) : (b ** (1 - v.p) - 1) / (1 - v.p); return plano({ x: [-.4, 6.6], y: [-1.2, 16], w: 640, h: 380, px: 1, py: 5, tx: x => x === Math.round(x) ? '10' + ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'][x] : '', alt: 'Área acumulada según el borde, en escala de potencias de diez' }).f(u => A(10 ** u), { de: 0, a: 6 }).svg(); }, datos: v => { const A = b => Math.abs(v.p - 1) < 1e-9 ? Math.log(b) : (b ** (1 - v.p) - 1) / (1 - v.p); return [['p', v.p], ['Área hasta 100', A(100)], ['Área hasta 1,000,000', A(1e6)]]; }, ok: v => Math.abs(v.p - 1) < 1e-6, sol: { p: 1 }, pista: 'Con p = 1.1 el área total es 10. ¿Qué pasa un poco antes?', e: r`Con $p = 1$ el área es $\ln b$, que crece sin tope, aunque muy despacio. Si $p > 1$ converge. Si $p \le 1$ diverge.` }]) },
{ nombre: "Converge o diverge", insignia: "Juez de colas", resumen: "Decide el destino de cada integral.",
  guia: "Compara con potencias o con exponenciales conocidas.",
  montar: clasificar([
  { "n": "Converge", "d": "El área total es finita"
  },
  { "n": "Diverge", "d": "El límite es infinito o no existe"
  }
], [
  { "t": "$\\int_1^{\\infty} \\frac{1}{x^3}\\,dx$", "g": 0, "e": "$p = 3 > 1$. Vale $\\frac{1}{2}$."
  },
  { "t": "$\\int_0^{\\infty} e^{-2x}\\,dx$", "g": 0, "e": "Vale $\\frac{1}{2}$."
  },
  { "t": "$\\int_0^{\\infty} \\frac{1}{x^2 + 1}\\,dx$", "g": 0, "e": "Vale $\\frac{\\pi}{2}$."
  },
  { "t": "$\\int_1^{\\infty} \\frac{1}{x^2 + 5x}\\,dx$", "g": 0, "e": "Es menor que $\\frac{1}{x^2}$, que converge."
  },
  { "t": "$\\int_1^{\\infty} \\frac{1}{\\sqrt{x}}\\,dx$", "g": 1, "e": "$p = \\frac{1}{2} \\le 1$."
  },
  { "t": "$\\int_1^{\\infty} \\frac{1}{x}\\,dx$", "g": 1, "e": "$\\ln b$ crece sin tope."
  },
  { "t": "$\\int_0^{\\infty} \\sen x\\,dx$", "g": 1, "e": "El área acumulada oscila y no tiene límite."
  },
  { "t": "$\\int_2^{\\infty} \\frac{1}{x - 1}\\,dx$", "g": 1, "e": "Es mayor que $\\frac{1}{x}$, que diverge."
  }
]) },
{ nombre: "Límites que valen", insignia: "Tasador del infinito", resumen: "Calcula integrales impropias y una perpetuidad.",
  guia: "Integra hasta $b$ y después toma el límite.",
  montar: calcular([
  { vista: "$\\int_0^{\\infty} e^{-2x}\\,dx$", grande: 1, "t":"Decaimiento","pide":"¿Cuánto vale?","r":0.5,"tol":0.0001,"pista":"La antiderivada es $-\\frac{1}{2}e^{-2x}$.","e":"$0 + \\frac{1}{2} = 0.5$."},
  { vista: "$\\int_1^{\\infty} \\frac{3}{x^4}\\,dx$", grande: 1, "t":"Potencia","pide":"¿Cuánto vale?","r":1,"tol":0.0001,"pista":"La antiderivada es $-\\frac{1}{x^3}$.","e":"$0 + 1 = 1$."},
  { vista: "Una beca paga §12,000 al año para siempre. El fondo rinde 8 % anual continuo: $\\int_0^{\\infty} 12000e^{-0.08t}\\,dt$.", "t":"Beca perpetua","pide":"¿Cuántos pesos hay que depositar hoy?","r":150000,"tol":1,"pista":"Es el pago entre la tasa.","e":"$\\frac{12000}{0.08} = 150{,}000$ pesos."},
  { vista: "$\\int_{-\\infty}^{\\infty} \\frac{1}{1 + x^2}\\,dx$", grande: 1, "t":"Los dos extremos","pide":"Escribe el valor con dos decimales","r":3.14,"tol":0.01,"pista":"La antiderivada es $\\arctan x$.","e":"$\\frac{\\pi}{2} - \\p{-\\frac{\\pi}{2}} = \\pi$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en colas infinitas", resumen: "Seis preguntas sobre convergencia.",
  guia: "Que la función tienda a cero no basta.",
  montar: cuestionario([
  { "q": "$\\int_a^{\\infty} f(x)\\,dx$ se define como:", "o": [ "$\\lim_{b \\to \\infty} \\int_a^b f(x)\\,dx$", "$F(\\infty) \\cdot F(a)$", "$\\int_a^{1000} f(x)\\,dx$", "$\\lim_{x \\to \\infty} f(x)$" ], "e": "Es un límite de integrales normales."
  },
  { "q": "Si $f(x) \\to 0$ cuando $x \\to \\infty$, la integral:", "o": [ "Puede converger o divergir", "Siempre converge", "Siempre diverge", "Vale cero" ], "e": "$\\frac{1}{x}$ tiende a cero y su integral diverge."
  },
  { "q": "Si $0 \\le f \\le g$ y $\\int_1^{\\infty} g\\,dx$ converge, entonces:", "o": [ "$\\int_1^{\\infty} f\\,dx$ converge", "$\\int_1^{\\infty} f\\,dx$ diverge", "No se sabe nada", "$f = g$" ], "e": "Un área menor que otra finita es finita."
  },
  { "q": "$\\int_1^{\\infty} \\frac{1}{x^p}\\,dx$ converge cuando:", "o": [ "$p > 1$", "$p \\ge 1$", "$p < 1$", "$p > 0$" ], "e": "La frontera $p = 1$ diverge."
  },
  { "q": "En una distribución exponencial, $\\int_0^{\\infty} \\lambda e^{-\\lambda t}\\,dt$ vale:", "o": [ "1", "$\\lambda$", "$\\frac{1}{\\lambda}$", "0" ], "e": "La probabilidad total es 1."
  },
  { "q": "Para $\\int_{-\\infty}^{\\infty} f(x)\\,dx$ hay que:", "o": [ "Partir en dos integrales", "Usar un solo límite simétrico", "Multiplicar por 2 siempre", "Derivar primero" ], "e": "Cada parte debe converger por separado."
  }
]) }
  ]
});
