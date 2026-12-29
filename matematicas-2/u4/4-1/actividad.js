/* Actividad 4.1: Todo cambia a la vez. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.1', unidad: "Unidad IV. Aplicaciones de la derivada", tema: "Razones de cambio relacionadas", titulo: "Todo cambia a la vez",
  intro: "Una escalera resbala, un globo crece y un tanque se llena. Todo cambia a la vez, y una sola ecuación conecta las rapideces.",
  logro: "Conviertes una ecuación entre cantidades en una ecuación entre rapideces.",
  niveles: [
{ nombre: "La escalera que resbala", insignia: "Observador del cambio", resumen: "Mueve la base y vigila la rapidez de la punta.",
  guia: "La escalera mide 5 m y la base se aleja a 0.5 m/s. Mueve la base y observa la rapidez con que baja la punta.",
  montar: laboratorio([['la punta baje a la misma rapidez con que se aleja la base', 3.5, v => Math.abs(v - .5) < .03, 'Las rapideces se igualan cuando la altura es igual a la distancia de la base, cerca de 3.54 m.', 'Fíjate en el triángulo: ¿cuándo son iguales sus catetos?'],
 ['la punta baje exactamente a 0.375 m/s', 3, v => Math.abs(v - .375) < 1e-6, r`Es el Ejemplo 1 del libro: $\frac{3 \cdot 0.5}{4} = 0.375$.`, 'Busca el triángulo de lados 3, 4 y 5.'],
 ['la punta baje a más de 2 m/s', 4.9, v => v > 2, r`Cerca del suelo, $y$ es muy pequeña y divide: $\frac{x}{y} \cdot 0.5$ crece sin cota. El modelo ideal deja de ser realista ahí.`, 'La rapidez aumenta mucho cuando la punta casi toca el suelo.']
].map(([t, s, ok, e, pista], i) => { const R = x => .5 * x / Math.sqrt(25 - x * x); return { t: 'Logra que ' + t, guia: 'Los dos números cambian juntos.', ctl: [{ k: 'x', n: 'Distancia de la base (m)', min: .5, max: 4.9, paso: .1, ini: 1 }],
  dib: v => { const y = Math.sqrt(25 - v.x * v.x); return plano({ x: [-.4, 6], y: [-.4, 5.4], w: 560, h: 500, px: 1, py: 1, alt: 'Escalera apoyada en una pared' }).seg(0, y, v.x, 0, { s: plano.K, w: 9 }).seg(0, y, 0, Math.max(0, y - R(v.x)), { s: plano.R, w: 7 }).pt(0, y, { f: plano.R }).pt(v.x, 0).svg(); },
  datos: v => [['Altura de la punta', Math.sqrt(25 - v.x * v.x)], ['La punta baja a (m/s)', R(v.x)]], ok: v => ok(R(v.x)), sol: { x: s }, pista, e }; })) },
{ nombre: "Globos, charcos y autos", insignia: "Calculista", resumen: "Calcula rapideces en cuatro situaciones.",
  guia: "Deriva la ecuación de enlace y sustituye al final. Redondea a dos decimales.",
  montar: calcular([
  { vista: "$A = \\pi r^2$. El radio crece a 2 cm/s.", "t":"Un charco circular","pide":"¿A qué ritmo crece el área cuando $r = 5$? En cm²/s","r":62.83,"tol":0.1,"pista":"$\\frac{dA}{dt} = 2\\pi r\\frac{dr}{dt}$.","e":"$2\\pi(5)(2) = 20\\pi \\approx 62.83$ cm²/s."},
  { vista: "$V = \\frac{4}{3}\\pi r^3$. Entra aire a 200 cm³/s.", "t":"Un globo","pide":"¿A qué ritmo crece el radio cuando $r = 10$? En cm/s","r":0.159,"tol":0.006,"pista":"Despeja de $200 = 4\\pi r^2\\frac{dr}{dt}$.","e":"$\\frac{200}{400\\pi} \\approx 0.16$ cm/s."},
  { vista: "Un tanque de radio 3 m recibe 18 m³/h.", "t":"Un cilindro","pide":"¿A qué ritmo sube el nivel? En m/h","r":0.637,"tol":0.006,"pista":"El radio no cambia: $\\frac{dV}{dt} = 9\\pi\\frac{dh}{dt}$.","e":"$\\frac{18}{9\\pi} = \\frac{2}{\\pi} \\approx 0.64$ m/h, siempre igual."},
  { vista: "El precio es §50 y sube §2 al mes. Se venden 300 piezas y bajan 10 al mes.", "t":"Un ingreso","pide":"¿A qué ritmo cambia el ingreso? En pesos por mes","r":100,"tol":0.5,"pista":"$\\frac{dI}{dt} = q\\frac{dp}{dt} + p\\frac{dq}{dt}$.","e":"$300(2) + 50(-10) = 600 - 500 = 100$ pesos por mes."}
]) },
{ nombre: "El método completo", insignia: "Metódico", resumen: "Ordena la solución de dos problemas.",
  guia: "Sigue los cinco pasos: dibujar, anotar, relacionar, derivar y sustituir.",
  montar: ordenar([
  { "t": "Un dron sube a 3 m/s a 40 m de ti. ¿Qué tan rápido se aleja cuando está a 30 m de altura?", "inicio": "Datos: 40 m en horizontal y $\\frac{dy}{dt} = 3$.", "fin": "Se aleja a 1.8 m/s.", "pista": "Antes de derivar necesitas una ecuación.", "pasos": [ { "n": "Nombra $y$ a la altura y $z$ a la distancia hasta ti", "e": "Son las dos cantidades que cambian." }, { "n": "Relaciona: $z^2 = 40^2 + y^2$", "e": "Teorema de Pitágoras. El 40 es constante." }, { "n": "Deriva: $2z\\frac{dz}{dt} = 2y\\frac{dy}{dt}$", "e": "El 40 desaparece porque no cambia." }, { "n": "Calcula $z = 50$ cuando $y = 30$", "e": "$\\sqrt{1600 + 900} = 50$." }, { "n": "Sustituye: $\\frac{dz}{dt} = \\frac{30 \\cdot 3}{50}$", "e": "El resultado es $1.8$ m/s." } ]
  },
  { "t": "Un cubo de hielo se derrite. Su lado disminuye 0.2 cm/min. ¿Cómo cambia su volumen cuando mide 5 cm?", "inicio": "Dato con signo: $\\frac{dL}{dt} = -0.2$.", "fin": "El volumen disminuye 15 cm³ por minuto.", "pista": "Escribe la fórmula del volumen de un cubo.", "pasos": [ { "n": "Relaciona: $V = L^3$", "e": "Es la ecuación de enlace." }, { "n": "Deriva: $\\frac{dV}{dt} = 3L^2\\frac{dL}{dt}$", "e": "No olvides el factor de la cadena." }, { "n": "Sustituye: $3(25)(-0.2)$", "e": "Después de derivar." }, { "n": "Interpreta: $-15$ cm³/min", "e": "El signo negativo indica que se pierde volumen." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en razones", resumen: "Seis preguntas sobre el método.",
  guia: "Revisa signos y unidades.",
  montar: cuestionario([
  { "q": "¿Qué cantidad puedes sustituir antes de derivar?", "o": [ "La longitud fija de una escalera", "El radio en ese instante", "La altura del momento", "El volumen actual" ], "e": "Las cantidades constantes no tienen rapidez que perder."
  },
  { "q": "La derivada de $V = \\frac{1}{3}\\pi r^2 h$ respecto a $t$, si $r$ y $h$ cambian, usa:", "o": [ "La regla del producto y la cadena", "Solo la potencia", "La regla del cociente", "Ninguna regla" ], "e": "Hay un producto de dos funciones del tiempo."
  },
  { "q": "Si $x^2 + y^2 = 100$, $x = 6$, $y = 8$ y $\\frac{dx}{dt} = 4$, entonces $\\frac{dy}{dt}$ es:", "o": [ "$-3$", "$3$", "$-\\frac{4}{3}$", "$-24$" ], "e": "$6 \\cdot 4 + 8\\frac{dy}{dt} = 0$."
  },
  { "q": "Un cuadrado crece. Su lado aumenta a ritmo constante. Su área:", "o": [ "Crece cada vez más rápido", "Crece a ritmo constante", "Crece cada vez más despacio", "No cambia" ], "e": "$\\frac{dA}{dt} = 2L\\frac{dL}{dt}$ aumenta con $L$."
  },
  { "q": "En un cono invertido que se llena a ritmo constante, el nivel:", "o": [ "Sube cada vez más despacio", "Sube cada vez más rápido", "Sube a ritmo constante", "Baja" ], "e": "La superficie del agua es cada vez mayor y el mismo volumen se reparte en más área."
  },
  { "q": "¿Qué unidades tiene $\\frac{dV}{dt}$ si $V$ está en litros y $t$ en minutos?", "o": [ "L/min", "min/L", "L·min", "L/min²" ], "e": "Cantidad entre tiempo."
  }
]) }
  ]
});
