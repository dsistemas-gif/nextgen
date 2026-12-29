/* Actividad 2.2: El puente entre dos mundos. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.2', unidad: "Unidad II. Integral definida y Teorema Fundamental del Cálculo", tema: "Teorema Fundamental del Cálculo", titulo: "El puente entre dos mundos",
  intro: "De un lado están las pendientes. Del otro, las áreas. Hay un puente que los une y hoy lo vas a construir.",
  logro: "Usas las dos partes del teorema y sabes por qué son ciertas.",
  niveles: [
{ nombre: "Haz crecer el área", insignia: "Constructor", resumen: "Mueve x y observa el área acumulada.",
  guia: "La región roja es A(x). La curva negra muestra cuánto vale A en cada x.",
  montar: laboratorio([{ t: r`Con $f(t) = \frac{t}{2}$, logra que el área acumulada desde 0 sea 4`, guia: 'Mueve el borde derecho de la región.', f: t => t / 2, A: x => x * x / 4, y: [-1, 7], ok: x => x === 4, s: 4, pista: 'La región es un triángulo de base x y altura x/2.', e: r`$A(x) = \frac{x^2}{4}$ vale 4 en $x = 4$. Además $A'(x) = \frac{x}{2}$, que es $f(x)$.` },
 { t: r`Con $f(t) = 2 - \frac{t}{2}$, encuentra dónde el área acumulada es máxima`, guia: 'Observa el signo de la función roja en el borde.', f: t => 2 - t / 2, A: x => 2 * x - x * x / 4, y: [-2, 6], ok: x => x === 4, s: 4, pista: 'Mientras f sea positiva, el área crece. ¿Cuándo deja de serlo?', e: r`$A'(x) = f(x)$ cambia de positiva a negativa en $x = 4$. Ahí el área llega a su máximo.` },
 { t: r`Con $f(t) = 3 - t$, encuentra dónde el área acumulada regresa a cero`, guia: 'El área bajo el eje cuenta como negativa.', f: t => 3 - t, A: x => 3 * x - x * x / 2, y: [-5, 6], ok: x => x === 6, s: 6, pista: 'Necesitas tanta área abajo como arriba.', e: r`$A(x) = 3x - \frac{x^2}{2} = 0$ en $x = 6$. Los dos triángulos se cancelan.` }
].map(o => ({ t: o.t, guia: o.guia, ctl: [{ k: 'x', n: 'Borde derecho x', min: .5, max: 7.5, paso: .5, ini: 1 }],
  dib: v => plano({ x: [-.5, 8], y: o.y, w: 640, h: 440, px: 1, py: 1, alt: 'Función y área acumulada' }).area(o.f, 0, v.x, { o: .3 }).f(o.f, { de: 0 }).f(o.A, { de: 0, a: v.x, s: plano.K, w: 3 }).seg(v.x, 0, v.x, o.f(v.x), { s: plano.R }).pt(v.x, o.A(v.x)).svg(),
  datos: v => [['Altura f(x)', o.f(v.x)], ['Área A(x)', o.A(v.x)]], ok: v => o.ok(v.x), sol: { x: o.s }, pista: o.pista, e: o.e }))) },
{ nombre: "La demostración", insignia: "Lógico", resumen: "Ordena los argumentos de las dos partes del teorema.",
  guia: "En la primera parte se deriva un área. En la segunda se usa ese resultado.",
  montar: ordenar([
  { "t": "Parte 1: si $A(x) = \\int_a^x f(t)\\,dt$, entonces $A'(x) = f(x)$", "inicio": "$f$ es continua.", "fin": "El área crece al ritmo de la altura.", "pista": "Se empieza por la definición de derivada.", "pasos": [ { "n": "Escribe el incremento: $A(x + h) - A(x) = \\int_x^{x+h} f(t)\\,dt$", "e": "Es una franja delgada." }, { "n": "Encierra la franja: queda entre $m \\cdot h$ y $M \\cdot h$", "e": "$m$ y $M$ son la altura mínima y la máxima en la franja." }, { "n": "Divide entre $h$: el cociente queda entre $m$ y $M$", "e": "Aparece la razón de cambio." }, { "n": "Si $h \\to 0$, tanto $m$ como $M$ tienden a $f(x)$", "e": "Aquí se usa la continuidad." }, { "n": "Concluye que $A'(x) = f(x)$", "e": "Por el teorema del emparedado." } ]
  },
  { "t": "Parte 2: $\\int_a^b f(x)\\,dx = F(b) - F(a)$", "inicio": "$F$ es cualquier antiderivada de $f$.", "fin": "Basta evaluar en los extremos.", "pista": "Se comparan $F$ y el área acumulada $A$.", "pasos": [ { "n": "$A$ y $F$ tienen la misma derivada $f$", "e": "Por la Parte 1." }, { "n": "Difieren en una constante: $A(x) = F(x) + C$", "e": "Es la propiedad básica de las antiderivadas." }, { "n": "En $x = a$: $0 = F(a) + C$, así que $C = -F(a)$", "e": "El área de ancho cero es cero." }, { "n": "En $x = b$: $A(b) = F(b) - F(a)$", "e": "$A(b)$ es la integral buscada." } ]
  }
]) },
{ nombre: "Valores exactos", insignia: "Evaluador", resumen: "Calcula integrales definidas y cambia límites.",
  guia: "Encuentra una antiderivada, evalúa arriba y resta lo de abajo.",
  montar: calcular([
  { vista: "$\\int_1^3 (3x^2 - 2)\\,dx$", grande: 1, "t":"Directa","pide":"¿Cuánto vale?","r":22,"tol":0.001,"pista":"La antiderivada es $x^3 - 2x$.","e":"$(27 - 6) - (1 - 2) = 21 + 1 = 22$."},
  { vista: "$\\int_0^{\\pi} \\sen x\\,dx$", grande: 1, "t":"Una onda completa hacia arriba","pide":"¿Cuánto vale?","r":2,"tol":0.001,"pista":"La antiderivada es $-\\cos x$.","e":"$-\\cos\\pi + \\cos 0 = 1 + 1 = 2$."},
  { vista: "$\\int_0^2 2x(x^2 + 1)^3\\,dx$, con $u = x^2 + 1$", "t":"Cambio de límites","pide":"¿Cuál es el nuevo límite superior?","r":5,"tol":0.001,"pista":"Sustituye $x = 2$ en $u$.","e":"$u(2) = 5$ y $u(0) = 1$. La integral es $\\int_1^5 u^3\\,du = 156$."},
  { vista: "$F(x) = \\int_1^x \\sqrt{t^3 + 1}\\,dt$", grande: 1, "t":"Parte 1","pide":"¿Cuánto vale $F'(2)$?","r":3,"tol":0.001,"pista":"No hace falta integrar.","e":"$F'(x) = \\sqrt{x^3 + 1}$ y $F'(2) = \\sqrt{9} = 3$."}
]) },
{ nombre: "Reto final", insignia: "Maestría fundamental", resumen: "Seis preguntas sobre el teorema.",
  guia: "Distingue entre derivar un área y evaluar una antiderivada.",
  montar: cuestionario([
  { "q": "La derivada de $\\int_0^x \\cos(t^2)\\,dt$ es:", "o": [ "$\\cos(x^2)$", "$\\sen(x^2)$", "$-2x\\sen(x^2)$", "$\\cos(t^2)$" ], "e": "La Parte 1 dice que se obtiene el integrando evaluado en $x$."
  },
  { "q": "Al calcular $F(b) - F(a)$, la constante $C$:", "o": [ "Se cancela", "Vale siempre 1", "Se duplica", "Debe calcularse antes" ], "e": "Aparece sumando y restando."
  },
  { "q": "La derivada de $\\int_0^{x^2} e^t\\,dt$ es:", "o": [ "$2xe^{x^2}$", "$e^{x^2}$", "$e^x$", "$2xe^x$" ], "e": "Se evalúa en $x^2$ y se multiplica por su derivada."
  },
  { "q": "$\\int_1^{e} \\frac{1}{x}\\,dx$ es:", "o": [ "$1$", "$e$", "$0$", "$e - 1$" ], "e": "$\\ln e - \\ln 1 = 1 - 0$."
  },
  { "q": "Si $\\int_a^b f'(x)\\,dx = 12$ y $f(a) = 5$, entonces $f(b)$ es:", "o": [ "17", "7", "12", "60" ], "e": "El cambio neto es $f(b) - f(a)$."
  },
  { "q": "¿Por qué no se puede aplicar el teorema a $\\int_{-1}^{1} \\frac{1}{x^2}\\,dx$?", "o": [ "Porque $\\frac{1}{x^2}$ no es continua en $x = 0$", "Porque la función es par", "Porque no tiene antiderivada", "Porque el resultado es negativo" ], "e": "En 0 la función no está acotada."
  }
]) }
  ]
});
