/* Actividad 4.1: Corta y suma. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.1', unidad: "Unidad IV. Aplicaciones de la integral definida", tema: "Cálculo de áreas", titulo: "Corta y suma",
  intro: "Un área puede cortarse en franjas o en rebanadas de pizza. Elige el corte correcto y la integral se vuelve sencilla.",
  logro: "Planteas áreas entre curvas y áreas polares sin equivocarte de altura.",
  niveles: [
{ nombre: "Barre la región", insignia: "Radarista", resumen: "Gira el radio hasta barrer el área pedida.",
  guia: "En coordenadas polares cada rebanada mide casi $\\frac{1}{2}r^2\\,d\\theta$.",
  montar: laboratorio([['Con r = 2, barre un área igual a π', a => 2, 360, 15, 30, 90, g => Math.abs(g - 90) < 1e-9, [-3.2, 3.2], [-2.4, 2.4], 1, r`$\frac{1}{2}\int_0^{\beta} 4\,d\theta = 2\beta = \pi$ da $\beta = \frac{\pi}{2}$, un cuarto de círculo.`, 'El círculo completo mide 4π.'],
 ['Barre exactamente un pétalo de r = 4 sen 3θ', a => 4 * Math.sin(3 * a), 120, 15, 15, 60, g => g === 60, [-5.4, 5.4], [-4.4, 3.6], 1, r`El pétalo empieza y termina donde $r = 0$: de $0$ a $60°$. Su área es $\frac{4\pi}{3}$.`, 'Un pétalo termina cuando r vuelve a cero.'],
 ['Barre la mitad del corazón r = 2 + 2 cos θ', a => 2 + 2 * Math.cos(a), 360, 15, 45, 180, g => g === 180, [-3.4, 5], [-3.2, 3.1], 1, r`Por simetría basta llegar a $180°$. La mitad mide $3\pi$ y la figura completa $6\pi$.`, 'La curva es simétrica respecto al eje horizontal.']
].map(([t, r, mx, paso, ini, s, ok, x, y, p, e, pista]) => ({ t, guia: 'El control gira el radio negro en grados.', ctl: [{ k: 'g', n: 'Ángulo final (grados)', min: 0, max: mx, paso, ini }],
  dib: v => { const b = v.g * Math.PI / 180, q = u => u < .005 || u > .995 ? 0 : r(b * u); return plano({ x, y, w: 640, h: Math.round(612 * (y[1] - y[0]) / (x[1] - x[0]) + 28), px: p, py: p, alt: 'Región polar' }).param(u => q(u) * Math.cos(b * u), u => q(u) * Math.sin(b * u), 0, 1, { f: '#F6B4B8', w: 1 }).param(a => r(a) * Math.cos(a), a => r(a) * Math.sin(a), 0, 6.2832).seg(0, 0, r(b) * Math.cos(b), r(b) * Math.sin(b), { w: 4 }).svg(); },
  datos: v => { let A = 0; const b = v.g * Math.PI / 180; for (let i = 0; i < 2000; i++) A += r(b * (i + .5) / 2000) ** 2 * b / 4000; return [['Ángulo', v.g + '°'], ['Área barrida', A], ['Área entre π', A / Math.PI]]; }, ok: v => ok(v.g), sol: { g: s }, pista, e }))) },
{ nombre: "¿Quién va arriba?", insignia: "Topógrafo", resumen: "Decide cómo se plantea el área entre las curvas.",
  guia: "Prueba un punto interior de cada intervalo.",
  montar: clasificar([
  { "n": "Arriba va la recta", "d": "Recta menos curva"
  },
  { "n": "Arriba va la curva", "d": "Curva menos recta"
  },
  { "n": "Conviene integrar en $y$", "d": "Derecha menos izquierda"
  },
  { "n": "Hay que partir", "d": "Las gráficas se cruzan adentro"
  }
], [
  { "t": "$y = x$ y $y = x^2$ en $[0, 1]$", "g": 0, "e": "En $x = 0.5$: $0.5 > 0.25$."
  },
  { "t": "$y = x + 2$ y $y = x^2$ en $[-1, 2]$", "g": 0, "e": "En $x = 0$: $2 > 0$."
  },
  { "t": "$y = \\sqrt{x}$ y $y = x$ en $[0, 1]$", "g": 1, "e": "En $x = 0.25$: $0.5 > 0.25$."
  },
  { "t": "$y = 4 - x^2$ y $y = x + 2$ en $[-2, 1]$", "g": 1, "e": "En $x = 0$: $4 > 2$."
  },
  { "t": "$x = y^2$ y $x = y + 2$", "g": 2, "e": "En $x$ harían falta dos integrales. En $y$ basta una."
  },
  { "t": "$x = 4 - y^2$ y $x = -5$", "g": 2, "e": "La parábola se abre hacia la izquierda."
  },
  { "t": "$y = \\sen x$ y $y = \\cos x$ en $\\c{0, \\frac{\\pi}{2}}$", "g": 3, "e": "Se cruzan en $\\frac{\\pi}{4}$."
  },
  { "t": "$y = x^3$ y $y = x$ en $[-1, 1]$", "g": 3, "e": "Se cruzan en 0 y cambian de lugar."
  }
]) },
{ nombre: "Mide la región", insignia: "Agrimensor", resumen: "Calcula áreas entre curvas y polares.",
  guia: "Encuentra primero los cruces.",
  montar: calcular([
  { vista: () => plano({x:[-2.5,3.5],y:[-1,5.5],w:600,h:420,px:1,py:1,alt:'Región entre una recta y una parábola, de menos 1 a 2'}).area(x=>x+2,-1,2,{g:x=>x*x,o:.3}).f(x=>x*x,{s:plano.K}).f(x=>x+2).svg(), "t":"Parábola y recta","pide":"Área entre $y = x + 2$ y $y = x^2$","r":4.5,"tol":0.001,"pista":"Integra $x + 2 - x^2$ de $-1$ a $2$.","e":"$\\frac{10}{3} - \\p{-\\frac{7}{6}} = 4.5$."},
  { vista: "$y = x^3$ y $y = x$ en $[-1, 1]$", "t":"Dos lazos","pide":"¿Cuál es el área total entre las curvas?","r":0.5,"tol":0.001,"pista":"Hay dos partes iguales.","e":"$2\\int_0^1 (x - x^3)\\,dx = 2 \\cdot \\frac{1}{4} = 0.5$."},
  { vista: "$r = 6\\cos\\theta$", grande: 1, "t":"En polares","pide":"¿Cuánto mide su área? Usa dos decimales","r":28.27,"tol":0.02,"pista":"Es un círculo de diámetro 6.","e":"$9\\pi \\approx 28.27$."},
  { vista: "Demanda $p = 50 - 2q$, precio de mercado §20.", "t":"Excedente del consumidor","pide":"¿Cuántos pesos vale el excedente?","r":225,"tol":0.001,"pista":"Es el área entre la demanda y el precio, de $q = 0$ a $q = 15$.","e":"$\\int_0^{15} (30 - 2q)\\,dq = 450 - 225 = 225$ pesos."}
]) },
{ nombre: "Reto final", insignia: "Maestría en áreas", resumen: "Seis preguntas sobre planteamiento.",
  guia: "Dibuja antes de integrar.",
  montar: cuestionario([
  { "q": "El área entre $f$ y $g$, con $f \\ge g$, es:", "o": [ "$\\int_a^b (f - g)\\,dx$", "$\\int_a^b (f + g)\\,dx$", "$\\int_a^b fg\\,dx$", "$\\int_a^b f\\,dx$" ], "e": "Se suman franjas de altura $f - g$."
  },
  { "q": "Si las dos curvas están bajo el eje $x$, el área entre ellas:", "o": [ "Se calcula igual: superior menos inferior", "Resulta negativa", "No existe", "Se multiplica por 2" ], "e": "La diferencia de alturas sigue siendo positiva."
  },
  { "q": "En el área polar aparece $\\frac{1}{2}r^2$ porque cada rebanada es:", "o": [ "Un sector circular", "Un rectángulo", "Un trapecio", "Un anillo" ], "e": "El área de un sector es $\\frac{1}{2}r^2\\theta$."
  },
  { "q": "¿Cuántos pétalos tiene $r = \\sen(2\\theta)$?", "o": [ "4", "2", "1", "8" ], "e": "Si $n$ es par, hay $2n$ pétalos."
  },
  { "q": "El área dentro de $r = 5$ de $0$ a $\\pi$ es:", "o": [ "$\\frac{25\\pi}{2}$", "$25\\pi$", "$5\\pi$", "$\\frac{5\\pi}{2}$" ], "e": "Es medio círculo de radio 5."
  },
  { "q": "Una pizza de 40 cm de diámetro frente a una de 28 cm tiene:", "o": [ "Cerca del doble de área", "1.4 veces el área", "12 cm² más", "La misma área" ], "e": "$\\p{\\frac{40}{28}}^2 \\approx 2.04$."
  }
]) }
  ]
});
