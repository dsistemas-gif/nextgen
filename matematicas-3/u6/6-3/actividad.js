/* Actividad 6.3: Precisión garantizada. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.3', unidad: "Unidad VI. Introducción a las series", tema: "Aplicaciones de las series", titulo: "Precisión garantizada",
  intro: "Una calculadora no tiene guardados los senos. Suma unos cuantos términos y sabe cuándo detenerse. Ahora tú decides cuándo parar.",
  logro: "Controlas el error de una aproximación y resuelves ecuaciones con series.",
  niveles: [
{ nombre: "Lo justo y necesario", insignia: "Ingeniero de precisión", resumen: "Usa el menor número de términos que cumpla la tolerancia.",
  guia: "Sobrar también cuenta como error: busca el mínimo exacto.",
  montar: laboratorio([[r`Aproxima $e$ con un error menor que 0.001`, Math.E, k => 1 / [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][k], .001, 7, 2, r`$1 + 1 + \frac{1}{2} + \frac{1}{6} + \frac{1}{24} + \frac{1}{120} + \frac{1}{720} \approx 2.7181$. Son 7 términos, es decir, grado 6.`, 5],
 [r`Aproxima $\int_0^1 e^{-x^2}\,dx$ con un error menor que 0.001`, .7468241328, k => (k % 2 ? -1 : 1) / ([1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880][k] * (2 * k + 1)), .001, 5, 2, r`El sexto término es $\frac{1}{1320} < 0.001$. Por eso bastan 5 términos: $0.7475$.`, 5],
 ['Calcula sen 0.5 como lo haría una calculadora, con un error menor que 0.00001', Math.sin(.5), k => (k % 2 ? -1 : 1) * .5 ** (2 * k + 1) / [1, 6, 120, 5040, 362880, 39916800, 6227020800, 1307674368000, 355687428096000, 121645100408832000][k], .00001, 3, 1, r`El cuarto término es $\frac{0.5^7}{7!} \approx 0.0000016$. Con tres términos se cumple la tolerancia.`, 7]
].map(([t, V, a, tol, s, ini, e, d]) => { const S = n => { let q = 0; for (let k = 0; k < n; k++) q += a(k); return q; }; return { t, guia: 'La barra compara el error con la tolerancia. Cada marca es diez veces menor que la anterior.', ctl: [{ k: 'n', n: 'Número de términos', min: 1, max: 10, paso: 1, ini }],
  dib: v => { const g = plano({ x: [0, 11], y: [-10, .8], w: 640, h: 400, px: 1, py: 2, alt: 'Error según el número de términos, en potencias de diez' }), L = n => Math.max(-9.6, Math.log10(Math.abs(V - S(n)) + 1e-12)); for (let n = 1; n <= v.n; n++) g.banda(n - .35, n + .35, -10, L(n), { o: n === v.n ? .9 : .25 }); return g.seg(0, Math.log10(tol), 11, Math.log10(tol), { d: 1, w: 3 }).txt(10.8, Math.log10(tol), 'tolerancia', { an: 'end', dy: -8 }).svg(); },
  datos: v => [['Suma', S(v.n).toFixed(d)], ['Valor real', V.toFixed(d)], ['Error', Math.abs(V - S(v.n)).toFixed(8)]], ok: v => v.n === s, sol: { n: s }, pista: 'Si el error rebasa la tolerancia, agrega términos. Si la cumple con holgura, prueba con uno menos.', e }; })) },
{ nombre: "Una solución en serie", insignia: "Arquitecto de soluciones", resumen: "Ordena la solución de una ecuación diferencial y el control de un error.",
  guia: "La idea es proponer una serie con coeficientes desconocidos.",
  montar: ordenar([
  { "t": "Resuelve $y' = y$ con $y(0) = 1$ usando series", "inicio": "Se buscan los coeficientes $a_n$.", "fin": "Resultado: $y = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} = e^x$.", "pista": "Primero se propone la forma de la solución.", "pasos": [ { "n": "Propón $y = a_0 + a_1x + a_2x^2 + \\dots$", "e": "Los coeficientes son las incógnitas." }, { "n": "Deriva: $y' = a_1 + 2a_2x + 3a_3x^2 + \\dots$", "e": "Término a término." }, { "n": "Iguala coeficientes: $(n + 1)a_{n+1} = a_n$", "e": "Cada potencia debe coincidir." }, { "n": "Usa $y(0) = 1$: $a_0 = 1$", "e": "La condición inicial da el primer coeficiente." }, { "n": "Calcula en cadena: $1, 1, \\frac{1}{2}, \\frac{1}{6}, \\dots$", "e": "Aparecen los factoriales." } ]
  },
  { "t": "Calcula $\\cos(0.2)$ con un error menor que 0.0001", "inicio": "El ángulo está en radianes.", "fin": "Resultado: $\\cos(0.2) \\approx 0.98007$.", "pista": "Empieza por la serie conocida.", "pasos": [ { "n": "Escribe la serie: $1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots$", "e": "Es la serie de Maclaurin del coseno." }, { "n": "Evalúa los términos: $1$, $0.02$, $0.0000667$", "e": "Bajan muy rápido." }, { "n": "Observa que el tercero ya es menor que 0.0001", "e": "Es la cota del error si lo omites." }, { "n": "Suma los dos primeros: $0.98$", "e": "Ya cumple la tolerancia." }, { "n": "Si agregas el tercero obtienes $0.98007$", "e": "El error baja a menos de $0.0000001$." } ]
  }
]) },
{ nombre: "El último desafío", insignia: "Graduado de Matemáticas III", resumen: "Un reto por cada gran idea del curso.",
  guia: "Es el cierre del curso. Usa todo lo que aprendiste.",
  montar: calcular([
  { vista: "$\\int_0^1 2xe^{x^2}\\,dx$", grande: 1, "t":"Sustitución","pide":"Escribe el valor con dos decimales","r":1.72,"tol":0.01,"pista":"Con $u = x^2$ los límites siguen siendo 0 y 1.","e":"$e - 1 \\approx 1.72$."},
  { vista: "Se gira $y = \\sqrt{x}$, de $x = 0$ a $x = 4$, alrededor del eje $x$.", "t":"Volumen","pide":"Escribe el volumen con dos decimales","r":25.13,"tol":0.02,"pista":"El área del disco es $\\pi x$.","e":"$\\pi\\int_0^4 x\\,dx = 8\\pi \\approx 25.13$."},
  { vista: "$\\int_0^{\\infty} 4e^{-4x}\\,dx$", grande: 1, "t":"Área sin fin","pide":"¿Cuánto vale?","r":1,"tol":0.0001,"pista":"La antiderivada es $-e^{-4x}$.","e":"$0 + 1 = 1$."},
  { vista: "$\\sen(2x) = 2x - \\dots$", grande: 1, "t":"Serie","pide":"¿Cuál es el coeficiente de $x^3$? Usa dos decimales","r":-1.33,"tol":0.01,"pista":"Sustituye $2x$ en la serie del seno.","e":"$-\\frac{2^3}{3!} = -\\frac{8}{6} \\approx -1.33$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Matemáticas III", resumen: "Seis preguntas para cerrar el curso.",
  guia: "Repasa las ideas clave de las seis unidades.",
  montar: cuestionario([
  { "q": "En una serie alternante con términos decrecientes, el error al detenerse es menor que:", "o": [ "El primer término omitido", "El último término sumado al cuadrado", "La suma total", "El primer término de la serie" ], "e": "Es el criterio más sencillo para saber cuándo parar."
  },
  { "q": "La aproximación $\\sen x \\approx x$ es buena cuando:", "o": [ "$x$ es pequeño y está en radianes", "$x$ está en grados", "$x$ es grande", "$x = \\pi$" ], "e": "El primer término omitido es $\\frac{x^3}{6}$."
  },
  { "q": "Al proponer $y = \\sum a_n x^n$ en una ecuación diferencial se buscan:", "o": [ "Los coeficientes $a_n$", "Los valores de $x$", "Las raíces de $y$", "Los límites de integración" ], "e": "La relación entre ellos se llama recurrencia."
  },
  { "q": "Para que $\\cos x$ tenga menor error cerca de $x = \\pi$ conviene centrar la serie en:", "o": [ "$\\pi$", "$0$", "$1$", "$2\\pi$" ], "e": "El error crece al alejarse del centro."
  },
  { "q": "En la fórmula de Taylor, el error con grado $n$ depende de:", "o": [ "La derivada de orden $n + 1$", "La primera derivada", "El valor de $f(0)$", "El signo de $x$" ], "e": "$\\frac{M\\abs{x - a}^{n+1}}{(n + 1)!}$ es la cota."
  },
  { "q": "¿Qué idea une a la integral, las integrales impropias y las series?", "o": [ "El límite de sumas", "La regla de la cadena", "La simetría", "El dominio" ], "e": "En los tres casos se suma cada vez más y se busca a dónde llega."
  }
]) }
  ]
});
