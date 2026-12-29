/* Actividad 4.5: Arquitecto de curvas. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.5', unidad: "Unidad IV. Aplicaciones de la derivada", tema: "Trazado de curvas", titulo: "Arquitecto de curvas",
  intro: "Con cuatro piezas se arma cualquier curva. Elige la correcta, ordena el análisis y descubre los planos imposibles.",
  logro: "Trazas una curva a partir de su análisis y no te dejas engañar por la pantalla.",
  niveles: [
{ nombre: "Curva a la medida", insignia: "Constructor", resumen: "Ajusta parámetros para lograr los rasgos pedidos.",
  guia: "Mueve los controles y vigila los puntos clave.",
  montar: laboratorio([{ t: r`$y = x^3 + bx$ con extremos en $x = \pm 2$`, guia: 'Los puntos negros marcan los extremos.', ctl: [{ k: 'b', n: 'b', min: -15, max: 6, paso: 1, ini: 2 }],
  dib: v => { const g = plano({ x: [-5, 5], y: [-30, 30], w: 640, h: 440, px: 1, py: 10, alt: 'Cúbica con sus extremos' }), f = x => x ** 3 + v.b * x; g.f(f); if (v.b < 0) { const c = Math.sqrt(-v.b / 3); g.pt(c, f(c)).pt(-c, f(-c)); } return g.svg(); },
  datos: v => [['Extremos en x', v.b < 0 ? '±' + plano.num(Math.round(Math.sqrt(-v.b / 3) * 100) / 100) : 'No tiene']], ok: v => v.b === -12, sol: { b: -12 }, pista: r`$y' = 3x^2 + b$ debe valer 0 en $x = 2$.`, e: r`$3(4) + b = 0$ da $b = -12$. Si $b \ge 0$ la curva nunca baja.` },
 { t: r`$y = \frac{x^2}{x^2 - c}$ con asíntotas en $x = \pm 3$`, guia: 'Las líneas punteadas son las asíntotas.', ctl: [{ k: 'c', n: 'c', min: 1, max: 16, paso: 1, ini: 4 }],
  dib: v => { const s = Math.sqrt(v.c), f = x => x * x / (x * x - v.c); return plano({ x: [-7, 7], y: [-6, 7], w: 640, h: 440, px: 1, py: 2, alt: 'Función racional con asíntotas' }).seg(s, -6, s, 7, { d: 1, s: plano.G }).seg(-s, -6, -s, 7, { d: 1, s: plano.G }).seg(-7, 1, 7, 1, { d: 1, s: plano.G }).f(f, { a: -s - .01 }).f(f, { de: -s + .01, a: s - .01 }).f(f, { de: s + .01 }).svg(); },
  datos: v => [['Verticales en', '±' + plano.num(Math.round(Math.sqrt(v.c) * 100) / 100)], ['Horizontal', 'y = 1']], ok: v => v.c === 9, sol: { c: 9 }, pista: 'El denominador debe anularse en 3 y en −3.', e: r`$x^2 - 9 = 0$ en $\pm 3$. La horizontal no cambia, porque los coeficientes principales son iguales.` },
 { t: 'Encuentra una ventana que muestre los dos extremos de x³ − 300x', guia: 'Los extremos están en alturas de ±2,000.', ctl: [{ k: 'x', n: 'x desde −A hasta A', min: 5, max: 60, paso: 5, ini: 5 }, { k: 'y', n: 'y desde −B hasta B', min: 500, max: 10000, paso: 500, ini: 500 }],
  dib: v => plano({ x: [-v.x, v.x], y: [-v.y, v.y], w: 640, h: 440, alt: 'Cúbica en la ventana elegida' }).f(x => x ** 3 - 300 * x, { n: 600 }).svg(), datos: v => [['Ventana x', '±' + v.x], ['Ventana y', '±' + v.y.toLocaleString('es-MX')]], ok: v => v.x >= 15 && v.x <= 30 && v.y >= 2500 && v.y <= 5000, sol: { x: 20, y: 3000 },
  pista: 'A debe ser mayor que 10, sin exagerar, y B mayor que 2,000.', e: 'Los extremos están en x = ±10. La función no cambió: solo elegiste mejor la ventana.' }]) },
{ nombre: "Las cuatro piezas", insignia: "Armador de curvas", resumen: "Elige la pieza que corresponde a cada tramo.",
  guia: "Combina el signo de la primera y de la segunda derivada.",
  montar: clasificar([
  { "n": "Sube y se empina", "d": "$f' > 0$, $f'' > 0$"
  },
  { "n": "Sube y se aplana", "d": "$f' > 0$, $f'' < 0$"
  },
  { "n": "Baja y se aplana", "d": "$f' < 0$, $f'' > 0$"
  },
  { "n": "Baja y se empina", "d": "$f' < 0$, $f'' < 0$"
  }
], [
  { "t": "$e^x$", "g": 0, "e": "Sube cada vez más rápido."
  },
  { "t": "$x^2$ para $x > 0$", "g": 0, "e": "$2x > 0$ y $2 > 0$."
  },
  { "t": "$\\ln x$", "g": 1, "e": "$\\frac{1}{x} > 0$ y $-\\frac{1}{x^2} < 0$."
  },
  { "t": "$-x^2$ para $x < 0$", "g": 1, "e": "Sube hacia el vértice y se aplana."
  },
  { "t": "$e^{-x}$", "g": 2, "e": "Baja hacia la asíntota."
  },
  { "t": "$\\frac{1}{x}$ para $x > 0$", "g": 2, "e": "$-\\frac{1}{x^2} < 0$ y $\\frac{2}{x^3} > 0$."
  },
  { "t": "$-x^2$ para $x > 0$", "g": 3, "e": "Baja y se empina, como una pelota que cae."
  },
  { "t": "$\\cos x$ entre $0$ y $\\frac{\\pi}{2}$", "g": 3, "e": "Sale de la cima y se inclina cada vez más."
  }
]) },
{ nombre: "Planos imposibles", insignia: "Supervisor de obra", resumen: "Detecta fichas con datos que se contradicen.",
  guia: "Toca el dato que contradice a los demás.",
  montar: encontrar([
  { "t": "Ficha de un polinomio de grado 3", "html": "<p data-h=\"\" data-n=\"0\">Tiene dos extremos relativos</p><p data-h=\"\" data-n=\"1\">Tiene una inflexión</p><p data-h=\"f1\">Tiene asíntota vertical en $x = 1$</p>", "notas": [ "Es posible si la derivada tiene dos raíces.", "Todo polinomio de grado 3 tiene una." ], "fallas": { "f1": { "n": "Los polinomios no tienen asíntotas", "e": "Están definidos y son continuos en todo $\\R$." } }, "bien": "Ese dato es posible."
  },
  { "t": "Ficha de $f(x) = \\frac{x^2 + 1}{x}$", "html": "<p data-h=\"\" data-n=\"0\">Asíntota vertical $x = 0$</p><p data-h=\"\" data-n=\"1\">Asíntota oblicua $y = x$</p><p data-h=\"f1\">Cruza el eje $x$ en $x = -1$</p>", "notas": [ "El denominador se anula y el numerador no.", "$x + \\frac{1}{x}$ se acerca a $x$." ], "fallas": { "f1": { "n": "El numerador nunca es cero", "e": "$x^2 + 1 = 0$ no tiene soluciones reales." } }, "bien": "Ese dato es posible."
  },
  { "t": "Ficha de una función con segunda derivada continua en $\\R$", "html": "<p data-h=\"\" data-n=\"0\">$f'(2) = 0$</p><p data-h=\"\" data-n=\"1\">Es cóncava hacia arriba en $(0, 4)$</p><p data-h=\"f1\">Tiene un máximo relativo en $x = 2$</p>", "notas": [ "Es un candidato a extremo.", "$f'' > 0$ en ese tramo." ], "fallas": { "f1": { "n": "Contradice la concavidad", "e": "Con $f'' > 0$ el crítico es un mínimo." } }, "bien": "Ese dato es posible."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en trazado", resumen: "Seis preguntas sobre análisis de curvas.",
  guia: "Usa la guía de siete pasos.",
  montar: cuestionario([
  { "q": "Una función racional tiene asíntota oblicua cuando el grado del numerador:", "o": [ "Supera en uno al del denominador", "Es igual al del denominador", "Es menor que el del denominador", "Supera en dos al del denominador" ], "e": "Al dividir queda un cociente de grado 1."
  },
  { "q": "$f(x) = x^5 - x$ es simétrica respecto a:", "o": [ "El origen", "El eje $y$", "El eje $x$", "La recta $y = x$" ], "e": "$f(-x) = -f(x)$: función impar."
  },
  { "q": "¿Qué paso se hace primero?", "o": [ "Encontrar el dominio", "Dibujar puntos al azar", "Calcular $f''$", "Buscar inflexiones" ], "e": "Evita analizar donde la función no existe."
  },
  { "q": "$\\frac{x - 2}{x^2 - 4}$ tiene en $x = 2$:", "o": [ "Un hueco", "Una asíntota vertical", "Un máximo", "Una raíz" ], "e": "Se cancela $x - 2$ y el límite es $\\frac{1}{4}$."
  },
  { "q": "Una curva sube hacia su asíntota horizontal desde abajo, cuando $x \\to \\infty$. Cerca del final debe ser:", "o": [ "Cóncava hacia abajo", "Cóncava hacia arriba", "Decreciente", "Una recta" ], "e": "Tiene que aplanarse para no cruzarla."
  },
  { "q": "Una gráfica de barras empieza su eje en 95 en vez de 0. ¿Qué efecto tiene?", "o": [ "Exagera diferencias pequeñas", "Oculta los máximos", "Cambia los datos", "Ninguno" ], "e": "La ventana elegida cambia la impresión, no los datos."
  }
]) }
  ]
});
