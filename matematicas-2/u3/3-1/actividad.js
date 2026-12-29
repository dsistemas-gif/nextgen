/* Actividad 3.1: De secante a tangente. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.1', unidad: "Unidad III. Derivada de una función", tema: "Definición de derivada", titulo: "De secante a tangente",
  intro: "Una recta necesita dos puntos, pero la pendiente de una curva se mide en uno. Acerca los puntos y mira cómo nace la derivada.",
  logro: "Ves la derivada como el destino de las secantes y sabes calcularla.",
  niveles: [
{ nombre: "Acerca los puntos", insignia: "Rasante", resumen: "Reduce h hasta que la secante casi sea tangente.",
  guia: "El punto negro está fijo. Mueve el rojo hasta que la pendiente difiera menos de 0.1 de su valor límite, sin llegar a h = 0.",
  montar: laboratorio([[r`$f(x) = x^2$ en $x = 1$`, x => x * x, 1, 2, .05, 2, r`La pendiente de la secante es $2 + h$. Cuando $h \to 0$, tiende a $2$.`], [r`$f(x) = x^3 - 2x$ en $x = 1$`, x => x ** 3 - 2 * x, 1, 1, .02, 1.5, r`El cociente es $1 + 3h + h^2$ y tiende a $1$.`], [r`$f(x) = \frac{4}{x}$ en $x = 2$`, x => 4 / x, 2, -1, .1, -1, r`El cociente es $-\frac{2}{2 + h}$ y tiende a $-1$. Aquí el punto móvil llegó por la izquierda.`]].map(([t, f, a, m, s, ini, e], i) => ({
  t: 'Secantes de ' + t, guia: 'Descubre a qué número se acerca la pendiente.', ctl: [{ k: 'h', n: 'Distancia h', min: i === 2 ? -1 : 0, max: i === 2 ? 0 : 2, paso: i === 1 ? .02 : .05, ini: i === 2 ? -1 : ini }],
  dib: v => { const g = plano({ x: [i === 2 ? .3 : -1, i === 2 ? 5 : 3.4], y: [-2, 6], w: 640, h: 440, px: 1, py: 1, alt: 'Curva con recta secante' }).f(f, { s: plano.K, de: i === 2 ? .3 : -1 }); if (Math.abs(v.h) > 1e-9) g.recta(a, f(a), (f(a + v.h) - f(a)) / v.h, { s: plano.R, w: 4 }).pt(a + v.h, f(a + v.h), { f: plano.R }); return g.pt(a, f(a)).svg(); },
  datos: v => [['h', v.h], ['Pendiente', Math.abs(v.h) < 1e-9 ? '0/0, no existe' : (f(a + v.h) - f(a)) / v.h]],
  ok: v => Math.abs(v.h) > 1e-9 && Math.abs((f(a + v.h) - f(a)) / v.h - m) < .1, sol: { h: i === 2 ? -.05 : s }, pista: 'Acerca más el punto móvil, pero no llegues a cero: ahí la división no existe.', e }))) },
{ nombre: "Estima la pendiente", insignia: "Topógrafo", resumen: "Lee pendientes y calcula tangentes.",
  guia: "La pendiente es lo que sube la recta entre lo que avanza.",
  montar: calcular([
  { vista: () => plano({x:[-1,6],y:[-1,7],w:600,h:380,px:1,py:1,alt:'Curva con tangente que pasa por (1, 1) y (3, 5)'}).f(x=>.5*x*x+.5).recta(2,2.5,2,{s:plano.K}).pt(2,2.5,{f:plano.R}).pt(1,.5).pt(3,4.5).svg(), "t":"Lee la tangente","pide":"La recta negra pasa por $(1, 0.5)$ y $(3, 4.5)$. ¿Cuál es su pendiente?","r":2,"tol":0.001,"pista":"Resta alturas y divide entre lo que avanza.","e":"$\\frac{4.5 - 0.5}{3 - 1} = 2$."},
  { vista: "$f(x) = x^2$ $f'(x) = 2x$", grande: 1, "t":"Con la fórmula","pide":"¿Cuál es la pendiente en $x = -4$?","r":-8,"tol":0.001,"pista":"Sustituye en la derivada, no en la función.","e":"$f'(-4) = 2(-4) = -8$: la curva baja."},
  { vista: "$f(5) = 12$ $f'(5) = 3$", grande: 1, "t":"Tangente que aproxima","pide":"Estima $f(5.1)$ con la tangente","r":12.3,"tol":0.001,"pista":"Altura inicial más pendiente por avance.","e":"$12 + 3(0.1) = 12.3$."},
  { vista: "El agua de un tanque pasa de 80 a 74 litros en 3 minutos.", "t":"Con unidades","pide":"Razón promedio en litros por minuto","r":-2,"tol":0.001,"pista":"Cambio de volumen entre cambio de tiempo. Cuida el signo.","e":"$\\frac{74 - 80}{3} = -2$ L/min. El signo indica que se vacía."}
]) },
{ nombre: "Corrige el cálculo", insignia: "Corrector", resumen: "Encuentra errores al usar la definición.",
  guia: "Toca las líneas equivocadas.",
  montar: encontrar([
  { "t": "Derivar $f(x) = x^2 + 3$ con la definición", "html": "<p data-h=\"f1\">$f(x + h) = x^2 + h^2 + 3$</p><p data-h=\"\" data-n=\"0\">La diferencia se divide entre $h$</p><p data-h=\"\" data-n=\"1\">Al final se hace $h \\to 0$</p>", "notas": [ "Así lo pide la definición.", "Después de cancelar $h$." ], "fallas": { "f1": { "n": "Falta el término $2xh$", "e": "$(x + h)^2 = x^2 + 2xh + h^2$. Sin ese término la derivada saldría 0." } }, "bien": "Ese paso es correcto."
  },
  { "t": "Interpretar $f'(3) = -2$", "html": "<p data-h=\"\" data-n=\"0\">En $x = 3$ la función baja</p><p data-h=\"f1\">La altura en $x = 3$ es $-2$</p><p data-h=\"\" data-n=\"1\">$f$ es continua en $x = 3$</p>", "notas": [ "La pendiente es negativa.", "Ser derivable implica ser continua." ], "fallas": { "f1": { "n": "Confundió pendiente con altura", "e": "La altura es $f(3)$. La derivada mide inclinación." } }, "bien": "Esa interpretación es correcta."
  },
  { "t": "Tangente a $y = x^2$ en $x = 1$", "html": "<p data-h=\"\" data-n=\"0\">El punto es $(1, 1)$</p><p data-h=\"\" data-n=\"1\">La pendiente es $2$</p><p data-h=\"f1\">La recta es $y = 2x + 1$</p>", "notas": [ "$1^2 = 1$.", "$2 \\cdot 1 = 2$." ], "fallas": { "f1": { "n": "No pasa por el punto", "e": "En $x = 1$ daría 3. La correcta es $y = 1 + 2(x - 1) = 2x - 1$." } }, "bien": "Ese paso es correcto."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en derivada", resumen: "Seis preguntas de concepto y cálculo.",
  guia: "Piensa en la gráfica antes de responder.",
  montar: cuestionario([
  { "q": "¿Qué representa $\\frac{f(x + h) - f(x)}{h}$ antes de tomar el límite?", "o": [ "La pendiente de una secante", "La pendiente de la tangente", "El área bajo la curva", "La altura de la curva" ], "e": "Es la razón de cambio promedio entre dos puntos."
  },
  { "q": "Una curva tiene tangente horizontal en $x = 2$. Entonces:", "o": [ "$f'(2) = 0$", "$f(2) = 0$", "$f'(2)$ no existe", "$f'(2) = 1$" ], "e": "Una recta horizontal tiene pendiente cero."
  },
  { "q": "$\\sqrt[3]{x}$ no es derivable en 0 porque:", "o": [ "Su tangente es vertical", "No es continua", "No está definida", "Tiene un salto" ], "e": "La pendiente $\\frac{1}{3\\sqrt[3]{x^2}}$ crece sin cota."
  },
  { "q": "$C(q)$ es el costo en pesos de $q$ kilos. $C'(50) = 8$ quiere decir que:", "o": [ "Cerca de 50 kg, cada kilo extra cuesta unos §8", "50 kg cuestan §8", "Cada kilo cuesta siempre §8", "Producir 8 kg cuesta §50" ], "e": "Es una razón de cambio en ese nivel de producción."
  },
  { "q": "La derivada de $f(x) = 5x + 9$ es:", "o": [ "$5$", "$9$", "$5x$", "$14$" ], "e": "Una recta tiene la misma pendiente en todos sus puntos."
  },
  { "q": "¿Cuál función es continua en 2, pero no derivable ahí?", "o": [ "$\\abs{x - 2}$", "$(x - 2)^2$", "$\\frac{1}{x - 2}$", "$x - 2$" ], "e": "Tiene una esquina en $x = 2$."
  }
]) }
  ]
});
