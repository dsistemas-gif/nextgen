/* Actividad 4.2: La caja más grande. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.2', unidad: "Unidad IV. Aplicaciones de la derivada", tema: "Máximos y mínimos de funciones", titulo: "La caja más grande",
  intro: "Con una sola hoja de cartón puedes hacer muchas cajas. Solo una es la más grande. Encuéntrala y aplica la idea a un negocio.",
  logro: "Planteas, resuelves e interpretas un problema de optimización.",
  niveles: [
{ nombre: "Recorta las esquinas", insignia: "Diseñador de cajas", resumen: "Ajusta el corte para lograr el mayor volumen.",
  guia: "Se recorta un cuadrado de lado x en cada esquina y se doblan los lados. Encuentra el corte óptimo.",
  montar: laboratorio([[12, 12, 2, .5, 128, r`$V = x(12 - 2x)^2$ y $V' = 12(x - 2)(x - 6)$. El crítico útil es $x = 2$.`], [30, 30, 5, .5, 2000, r`Para una hoja cuadrada de lado $L$, el corte óptimo siempre es $\frac{L}{6} = 5$.`], [16, 10, 2, .5, 144, r`$V = x(16 - 2x)(10 - 2x)$. $V' = 4(3x^2 - 26x + 40) = 0$ en $x = 2$ y $x = \frac{20}{3}$, que no cabe.`]].map(([L, A, s, p, M, e]) => { const V = x => x * (L - 2 * x) * (A - 2 * x); return {
  t: 'Hoja de ' + L + ' × ' + A + ' cm: busca el volumen máximo', guia: 'La curva muestra el volumen de cada corte posible.', ctl: [{ k: 'x', n: 'Corte x (cm)', min: p, max: A / 2 - p, paso: p, ini: p }],
  dib: v => { const k = 250 / L, X = 30, Y = 20, c = v.x * k, w = L * k, h = A * k; const caja = `<g transform="translate(${X} ${Y})"><rect width="${w}" height="${h}" fill="#FDECEE" stroke="${plano.G}" stroke-width="2"/>${[[0, 0], [w - c, 0], [0, h - c], [w - c, h - c]].map(q => `<rect x="${q[0]}" y="${q[1]}" width="${c}" height="${c}" fill="#fff" stroke="${plano.R}" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('')}<rect x="${c}" y="${c}" width="${w - 2 * c}" height="${h - 2 * c}" fill="${plano.R}" fill-opacity=".25" stroke="${plano.R}" stroke-width="2.5"/></g>`;
    const g = plano({ x: [0, A / 2], y: [0, M * 1.15], w: 330, h: 290, alt: 'Volumen según el corte' }).f(V).pt(v.x, V(v.x)); return `<svg viewBox="0 0 660 300" role="img" aria-label="Hoja con cortes y gráfica del volumen">${caja}<g transform="translate(320 5)">${g.svg({ solo: 1 })}</g></svg>`; },
  datos: v => [['Base', plano.num(L - 2 * v.x) + ' × ' + plano.num(A - 2 * v.x) + ' cm'], ['Volumen (cm³)', V(v.x)]], ok: v => v.x === s, sol: { x: s }, pista: 'Si al aumentar el corte el volumen sube, sigue. Si baja, regresa.', e: 'Volumen máximo: ' + M + ' cm³. ' + e }; })) },
{ nombre: "¿Hay extremos asegurados?", insignia: "Garantías", resumen: "Revisa el teorema del valor extremo.",
  guia: "Comprueba si la función es continua y si el intervalo es cerrado.",
  montar: clasificar([
  { "n": "Están garantizados", "d": "Continua en intervalo cerrado"
  },
  { "n": "El intervalo no sirve", "d": "No es de la forma $[a, b]$"
  },
  { "n": "No es continua ahí", "d": "Falla la continuidad"
  }
], [
  { "t": "$x^3 - 5x$ en $[-2, 3]$", "g": 0, "e": "Polinomio en intervalo cerrado."
  },
  { "t": "$\\sen x$ en $\\c{0, 2\\pi}$", "g": 0, "e": "Es continua en todo $\\R$."
  },
  { "t": "$\\frac{1}{x}$ en $[1, 4]$", "g": 0, "e": "El 0 no está en el intervalo, así que ahí es continua."
  },
  { "t": "$x^2$ en $(0, 3)$", "g": 1, "e": "No alcanza máximo: se acerca a 9 sin llegar."
  },
  { "t": "$e^x$ en $[0, \\infty)$", "g": 1, "e": "Crece sin cota. Tiene mínimo, pero no máximo."
  },
  { "t": "$\\frac{1}{x}$ en $[-1, 1]$", "g": 2, "e": "No está definida en 0."
  },
  { "t": "$\\tan x$ en $\\c{0, \\pi}$", "g": 2, "e": "Tiene una asíntota en $\\frac{\\pi}{2}$."
  }
]) },
{ nombre: "Casos de negocio", insignia: "Consultor", resumen: "Encuentra el óptimo en cuatro casos.",
  guia: "Escribe la función con una variable, deriva e iguala a cero.",
  montar: calcular([
  { vista: "$U(x) = -2x^2 + 120x - 400$", grande: 1, "t":"La mejor cantidad","pide":"¿Cuántas piezas dan la utilidad máxima?","r":30,"tol":0.001,"pista":"$U'(x) = -4x + 120$.","e":"$x = 30$ y $U(30) = 1400$ pesos."},
  { vista: "Si el precio es $p$, se venden $200 - 4p$ boletos.", "t":"El mejor precio","pide":"¿Qué precio da el mayor ingreso?","r":25,"tol":0.001,"pista":"$I(p) = p(200 - 4p)$.","e":"$200 - 8p = 0$ da $p = 25$ y un ingreso de §2,500."},
  { vista: "Tienes 80 m de cerca para un rectángulo completo.", "t":"El terreno","pide":"¿Cuál es el área máxima? En m²","r":400,"tol":0.001,"pista":"Con lados $x$ y $40 - x$, optimiza el área.","e":"El óptimo es un cuadrado de 20 m por lado: 400 m²."},
  { vista: "$f(x) = x^3 - 3x^2$ en $[1, 4]$", "t":"El extremo está en la orilla","pide":"¿Cuál es el valor máximo?","r":16,"tol":0.001,"pista":"Compara el crítico $x = 2$ con las orillas.","e":"$f(1) = -2$, $f(2) = -4$ y $f(4) = 16$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en optimización", resumen: "Seis preguntas para decidir mejor.",
  guia: "Recuerda: los críticos son candidatos.",
  montar: cuestionario([
  { "q": "Los números críticos de $f(x) = x^3 - 27x$ son:", "o": [ "$3$ y $-3$", "$0$ y $27$", "$9$", "$0$, $3$ y $-3$" ], "e": "$3x^2 - 27 = 0$."
  },
  { "q": "$f(x) = \\abs{x - 2}$ tiene en $x = 2$:", "o": [ "Un mínimo y es número crítico", "Un máximo", "Una asíntota", "Nada especial" ], "e": "La derivada no existe ahí, pero es el valor más bajo."
  },
  { "q": "¿Qué se hace con la restricción en un problema de optimización?", "o": [ "Despejar una variable y sustituirla", "Derivarla dos veces", "Ignorarla", "Igualarla a cero" ], "e": "Permite dejar la función objetivo con una sola variable."
  },
  { "q": "Utilidad máxima: el ingreso marginal es igual a:", "o": [ "El costo marginal", "Cero", "El precio", "El costo fijo" ], "e": "$U' = I' - C' = 0$ equivale a $I' = C'$."
  },
  { "q": "Dos números suman 14. Su producto máximo es:", "o": [ "$49$", "$48$", "$45$", "$14$" ], "e": "$x(14 - x)$ es máximo en $x = 7$."
  },
  { "q": "Si una función continua en $[a, b]$ no tiene críticos interiores, su máximo está:", "o": [ "En una orilla", "En el centro", "En ningún lado", "Fuera del intervalo" ], "e": "Solo quedan las orillas como candidatos."
  }
]) }
  ]
});
