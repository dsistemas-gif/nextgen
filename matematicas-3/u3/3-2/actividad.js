/* Actividad 3.2: Taller de despiece. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.2', unidad: "Unidad III. Técnicas de integración avanzadas", tema: "Integración de funciones racionales", titulo: "Taller de despiece",
  intro: "Una fracción complicada suele ser la suma de piezas sencillas. Desármala, integra cada pieza y vuelve a armar.",
  logro: "Descompones una función racional y reconoces su planteamiento.",
  niveles: [
{ nombre: "Encuentra las piezas", insignia: "Mecánico de fracciones", resumen: "Ajusta A y B hasta que la curva roja cubra a la negra.",
  guia: "La curva negra es la fracción original. La roja es la suma de las piezas.",
  montar: laboratorio([[r`$\frac{5x + 1}{(x + 2)(x - 1)} = \frac{A}{x + 2} + \frac{B}{x - 1}$`, x => (5 * x + 1) / ((x + 2) * (x - 1)), v => x => v.A / (x + 2) + v.B / (x - 1), 3, 2, 'Sustituye x = 1 en 5x + 1 = A(x − 1) + B(x + 2) para despejar B.', r`Con $x = 1$ queda $6 = 3B$. Con $x = -2$ queda $-9 = -3A$. Así, $A = 3$ y $B = 2$.`],
 [r`$\frac{x + 7}{(x - 1)(x + 3)} = \frac{A}{x - 1} + \frac{B}{x + 3}$`, x => (x + 7) / ((x - 1) * (x + 3)), v => x => v.A / (x - 1) + v.B / (x + 3), 2, -1, 'Una de las piezas es negativa.', r`Con $x = 1$ queda $8 = 4A$. Con $x = -3$ queda $4 = -4B$.`],
 [r`$\frac{3x + 5}{(x + 1)^2} = \frac{A}{x + 1} + \frac{B}{(x + 1)^2}$`, x => (3 * x + 5) / (x + 1) ** 2, v => x => v.A / (x + 1) + v.B / (x + 1) ** 2, 3, 2, 'Escribe 3x + 5 = A(x + 1) + B y compara.', r`$3x + 5 = 3(x + 1) + 2$. El factor repetido necesita dos fracciones.`]
].map(([t, f, g, A, B, pista, e]) => ({ t, guia: 'Los controles cambian los numeradores.', ctl: [{ k: 'A', n: 'A', min: -5, max: 5, paso: 1, ini: 1 }, { k: 'B', n: 'B', min: -5, max: 5, paso: 1, ini: 1 }],
  dib: v => plano({ x: [-7, 7], y: [-8, 8], w: 640, h: 460, px: 1, py: 2, alt: 'Fracción original y suma de piezas' }).f(f, { s: plano.K, w: 7, n: 700 }).f(g(v), { w: 3, n: 700 }).svg(),
  datos: v => [['Original en x = 4', f(4)], ['Tus piezas en x = 4', g(v)(4)]], ok: v => v.A === A && v.B === B, sol: { A, B }, pista, e }))) },
{ nombre: "Elige el planteamiento", insignia: "Planificador", resumen: "Decide cómo se descompone cada fracción.",
  guia: "Factoriza el denominador y compara los grados.",
  montar: clasificar([
  { "n": "Factores distintos", "d": "Una constante sobre cada factor"
  },
  { "n": "Factor repetido", "d": "Una fracción por cada potencia"
  },
  { "n": "Cuadrático irreducible", "d": "Numerador $Bx + C$"
  },
  { "n": "Primero divide", "d": "El grado de arriba es igual o mayor"
  }
], [
  { "t": "$\\frac{1}{x^2 - 9}$", "g": 0, "e": "Los factores son $x - 3$ y $x + 3$."
  },
  { "t": "$\\frac{x + 4}{x^2 + 3x}$", "g": 0, "e": "Los factores son $x$ y $x + 3$."
  },
  { "t": "$\\frac{2x + 1}{(x - 4)^2}$", "g": 1, "e": "Se usan $x - 4$ y $(x - 4)^2$."
  },
  { "t": "$\\frac{5}{x(x - 1)^2}$", "g": 1, "e": "El factor $x - 1$ aparece dos veces."
  },
  { "t": "$\\frac{x}{(x + 1)(x^2 + 4)}$", "g": 2, "e": "$x^2 + 4$ no tiene raíces reales."
  },
  { "t": "$\\frac{3}{x^3 + x}$", "g": 2, "e": "$x^3 + x = x(x^2 + 1)$."
  },
  { "t": "$\\frac{x^2}{x^2 - 1}$", "g": 3, "e": "Tienen el mismo grado: es $1 + \\frac{1}{x^2 - 1}$."
  },
  { "t": "$\\frac{x^3 + 2}{x^2 - 4}$", "g": 3, "e": "El cociente es $x$ y queda un residuo."
  }
]) },
{ nombre: "Sigue el rumor", insignia: "Rastreador de rumores", resumen: "Analiza cómo se propaga un rumor en una escuela de 500 personas.",
  guia: "Las personas enteradas son $y = \\frac{500}{1 + 99e^{-0.9t}}$, con $t$ en días.",
  montar: calcular([
  { vista: "$y(t) = \\frac{500}{1 + 99e^{-0.9t}}$", grande: 1, "t":"El inicio","pide":"¿Cuántas personas lo sabían en $t = 0$?","r":5,"tol":0.001,"pista":"$e^0 = 1$.","e":"$\\frac{500}{100} = 5$ personas."},
  { vista: "$\\frac{1}{y(500 - y)} = \\frac{A}{y} + \\frac{B}{500 - y}$", grande: 1, "t":"La descomposición","pide":"¿Cuánto vale $A$?","r":0.002,"tol":0.00001,"pista":"Sustituye $y = 0$ en $1 = A(500 - y) + By$.","e":"$A = B = \\frac{1}{500} = 0.002$."},
  { vista: () => plano({x:[-1,12],y:[-40,560],w:600,h:380,px:2,py:100,alt:'Curva logística que se acerca a 500'}).f(t=>500/(1+99*Math.exp(-.9*t)),{de:0}).seg(0,500,12,500,{d:1}).svg(), "t":"La mitad de la escuela","pide":"¿En qué día lo sabe la mitad? Usa un decimal","r":5.1,"tol":0.06,"pista":"La mitad se alcanza cuando $99e^{-0.9t} = 1$.","e":"$t = \\frac{\\ln 99}{0.9} \\approx 5.1$ días."},
  { vista: "$y' = 0.9y\\p{1 - \\frac{y}{500}}$", grande: 1, "t":"Máxima velocidad","pide":"¿Cuántas personas nuevas por día hay cuando $y = 250$?","r":112.5,"tol":0.01,"pista":"Sustituye directamente.","e":"$0.9(250)(0.5) = 112.5$ personas por día."}
]) },
{ nombre: "Reto final", insignia: "Maestría en racionales", resumen: "Seis preguntas sobre fracciones parciales.",
  guia: "Compara grados antes de factorizar.",
  montar: cuestionario([
  { "q": "Antes de usar fracciones parciales hay que comprobar que:", "o": [ "El grado de arriba sea menor que el de abajo", "El denominador sea positivo", "El numerador sea constante", "La función sea continua en $\\R$" ], "e": "Si no, primero se dividen los polinomios."
  },
  { "q": "$\\int \\frac{3}{x - 5}\\,dx$ es:", "o": [ "$3\\ln\\abs{x - 5} + C$", "$\\frac{3}{(x - 5)^2} + C$", "$\\ln\\abs{3x - 5} + C$", "$-\\frac{3}{(x - 5)^2} + C$" ], "e": "Es la pieza más común."
  },
  { "q": "$\\int \\frac{1}{(x + 2)^2}\\,dx$ es:", "o": [ "$-\\frac{1}{x + 2} + C$", "$\\ln(x + 2)^2 + C$", "$\\frac{1}{(x + 2)^3} + C$", "$\\frac{1}{x + 2} + C$" ], "e": "Es una potencia: $(x + 2)^{-2}$."
  },
  { "q": "El numerador sobre un factor $x^2 + 9$ debe ser:", "o": [ "$Bx + C$", "$B$", "$Bx^2$", "$\\frac{B}{x}$" ], "e": "Un factor cuadrático irreducible requiere un numerador lineal."
  },
  { "q": "$\\int \\frac{1}{x^2 + 9}\\,dx$ es:", "o": [ "$\\frac{1}{3}\\arctan\\p{\\frac{x}{3}} + C$", "$\\ln(x^2 + 9) + C$", "$\\arctan(x) + 9 + C$", "$\\frac{1}{9}\\arctan(9x) + C$" ], "e": "$\\int \\frac{1}{x^2 + a^2}\\,dx = \\frac{1}{a}\\arctan\\frac{x}{a} + C$."
  },
  { "q": "En el modelo logístico, el crecimiento es más rápido cuando:", "o": [ "Se alcanza la mitad de la capacidad", "Empieza el proceso", "Se alcanza la capacidad total", "Nunca cambia" ], "e": "El producto $y(M - y)$ es máximo en el centro."
  }
]) }
  ]
});
