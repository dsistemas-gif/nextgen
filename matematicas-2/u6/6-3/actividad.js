/* Actividad 6.3: El puente. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.3', unidad: "Unidad VI. Integrales y el teorema fundamental", tema: "El teorema fundamental del cálculo", titulo: "El puente",
  intro: "De un lado están las pendientes y del otro las áreas. Cruza el puente que las une y termina el curso con la idea más poderosa del cálculo.",
  logro: "Explicas por qué derivar e integrar son caminos de ida y vuelta.",
  niveles: [
{ nombre: "Haz crecer el área", insignia: "Ingeniero del puente", resumen: "Mueve x y observa la rapidez con que crece el área.",
  guia: "La curva roja es $f$, con el área acumulada hasta x. La punteada es esa área, $A(x)$. La rapidez del área siempre es igual a la altura de la curva.",
  montar: laboratorio([['el área crezca lo más rápido posible', 2, v => v === 2, 'El área crece más rápido donde la curva es más alta: en el máximo de f.', 'Busca dónde la altura es mayor.'],
 ['el área acumulada sea máxima', 4, v => v === 4, 'Después de x = 4 la curva está bajo el eje y el área acumulada empieza a disminuir.', '¿En qué momento deja de sumar y empieza a restar?'],
 ['el área acumulada vuelva a ser 0', 6, v => v === 6, 'Lo que se sumó antes de 4 se restó entre 4 y 6. La integral de 0 a 6 es 0.', 'Lo que se resta debe compensar todo lo que se sumó.']
].map(([t, s, ok, e, pista]) => { const f = x => x * (4 - x), A = x => 2 * x * x - x ** 3 / 3; return { t: 'Logra que ' + t, guia: 'f(x) = 4x − x²', ctl: [{ k: 'x', n: 'x', min: 0, max: 7, paso: .5, ini: 1 }],
  dib: v => { const p = plano({ x: [-.3, 7.2], y: [-13, 13], w: 640, h: 460, px: 1, py: 4, alt: 'Función y área acumulada' }); if (v.x > 0) p.area(f, 0, Math.min(v.x, 4)); if (v.x > 4) p.area(f, 4, v.x, { f: plano.K }); return p.f(f, { de: 0 }).f(A, { de: 0, s: plano.G, d: 1, w: 3 }).pt(v.x, f(v.x), { f: plano.R }).pt(v.x, A(v.x), { f: plano.G }).txt(5.6, A(5.6), 'A(x)', { f: plano.G, dy: -34, dx: 10 }).txt(3.6, f(3.6), 'f(x)', { f: plano.R, dx: 8, dy: -30 }).svg(); },
  datos: v => [['Altura f(x)', f(v.x)], ['Área acumulada A(x)', A(v.x)], [r`$A'(x)$`, f(v.x)]], ok: v => ok(v.x), sol: { x: s }, pista, e }; })) },
{ nombre: "Construye el puente", insignia: "Demostrador", resumen: "Ordena las ideas que demuestran el teorema.",
  guia: "Primero la parte de la derivada y después la de evaluación.",
  montar: ordenar([
  { "t": "Por qué $A'(x) = f(x)$", "inicio": "$A(x) = \\int_{a}^{x} f(t)\\,dt$ con $f$ continua.", "fin": "El área crece tan rápido como la altura.", "pista": "Empieza por avanzar un poco.", "pasos": [ { "n": "Avanza de $x$ a $x + h$", "e": "Se agrega una franja delgada." }, { "n": "El área nueva es $A(x + h) - A(x)$", "e": "Solo cuenta la franja." }, { "n": "La franja mide casi $f(x) \\cdot h$", "e": "Es casi un rectángulo de base $h$." }, { "n": "Divide entre $h$: queda casi $f(x)$", "e": "Aparece el cociente de incrementos." }, { "n": "Cuando $h \\to 0$, el casi desaparece", "e": "La continuidad garantiza que la altura tienda a $f(x)$." } ]
  },
  { "t": "Por qué $\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)$", "inicio": "$F$ es cualquier antiderivada de $f$.", "fin": "Queda demostrada la regla de evaluación.", "pista": "Recuerda qué tienen en común $A$ y $F$.", "pasos": [ { "n": "$A$ y $F$ tienen la misma derivada $f$", "e": "Por la primera parte del teorema." }, { "n": "Entonces $F(x) = A(x) + C$", "e": "Solo difieren en una constante." }, { "n": "Resta: $F(b) - F(a) = A(b) - A(a)$", "e": "La constante se cancela." }, { "n": "$A(a) = 0$, porque no hay ancho", "e": "El área de $a$ hasta $a$ es cero." }, { "n": "Queda $A(b)$, que es la integral", "e": "El cálculo termina con una resta." } ]
  }
]) },
{ nombre: "Cambio neto", insignia: "Calculista final", resumen: "Resuelve problemas con la regla de evaluación.",
  guia: "Encuentra una antiderivada, evalúa arriba y resta abajo.",
  montar: calcular([
  { vista: "$\\int_{1}^{3} 3x^2\\,dx$", grande: 1, "t":"Directo","pide":"¿Cuánto vale?","r":26,"tol":0.001,"pista":"Una antiderivada es $x^3$.","e":"$27 - 1 = 26$."},
  { vista: "$v(t) = 20 + 6t$ m/s", "t":"Un viaje","pide":"¿Cuántos metros avanza entre $t = 0$ y $t = 4$?","r":128,"tol":0.001,"pista":"Una antiderivada es $20t + 3t^2$.","e":"$80 + 48 = 128$ m."},
  { vista: "$C'(x) = 0.06x + 5$ pesos por pieza", "t":"Costo adicional","pide":"¿Cuánto cuesta pasar de 100 a 200 piezas? En pesos","r":1400,"tol":0.5,"pista":"Integra de 100 a 200.","e":"$\\ev{0.03x^2 + 5x}_{100}^{200} = 2200 - 800 = 1400$ pesos."},
  { vista: "$\\int_{1}^{e} \\frac{4}{x}\\,dx$", grande: 1, "t":"Un logaritmo","pide":"¿Cuánto vale?","r":4,"tol":0.001,"pista":"Una antiderivada es $4\\ln x$.","e":"$4\\ln e - 4\\ln 1 = 4 - 0 = 4$."}
]) },
{ nombre: "Reto final", insignia: "Maestría del cálculo", resumen: "Seis preguntas para cerrar el curso.",
  guia: "Une lo que sabes de derivadas y de áreas.",
  montar: cuestionario([
  { "q": "Si $A(x) = \\int_{0}^{x} \\cos(t^2)\\,dt$, entonces $A'(x)$ es:", "o": [ "$\\cos(x^2)$", "$-\\sen(x^2)$", "$2x\\cos(x^2)$", "$\\sen(x^2)$" ], "e": "Primera parte del teorema: se evalúa el integrando en $x$."
  },
  { "q": "$\\int_{0}^{1} e^x\\,dx$ es:", "o": [ "$e - 1$", "$e$", "$1$", "$e + 1$" ], "e": "$e^1 - e^0$."
  },
  { "q": "¿Por qué falla la regla en $\\int_{-1}^{2} \\frac{1}{x}\\,dx$?", "o": [ "La función no es continua en 0", "No tiene antiderivada", "Los límites tienen signos distintos", "Da un número negativo" ], "e": "El teorema exige continuidad en todo el intervalo."
  },
  { "q": "Un tanque recibe agua a razón de $r(t)$ litros por minuto. $\\int_{0}^{10} r(t)\\,dt$ es:", "o": [ "Los litros que entraron en 10 minutos", "El caudal en el minuto 10", "El caudal promedio", "El tiempo de llenado" ], "e": "La integral de una rapidez es el cambio total."
  },
  { "q": "Un corredor va 300 m hacia delante y regresa 300 m. La integral de su velocidad es:", "o": [ "$0$", "$600$", "$300$", "$-300$" ], "e": "El desplazamiento es el cambio neto. La distancia sería 600 m."
  },
  { "q": "El área entre $y = 9 - x^2$ y el eje $x$ es:", "o": [ "$36$", "$18$", "$27$", "$54$" ], "e": "$\\ev{9x - \\frac{x^3}{3}}_{-3}^{3} = 18 - (-18)$."
  }
]) }
  ]
});
