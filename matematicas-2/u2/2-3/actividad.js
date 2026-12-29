/* Actividad 2.3: Más allá del horizonte. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.3', unidad: "Unidad II. Límites y continuidad", tema: "Límites laterales y al infinito", titulo: "Más allá del horizonte",
  intro: "Mira una función por la izquierda, por la derecha y muy a lo lejos. Ahí se esconden sus asíntotas.",
  logro: "Anticipas lo que hace una curva cerca de un muro y en el horizonte.",
  niveles: [
{ nombre: "Constructor de asíntotas", insignia: "Arquitecto", resumen: "Diseña funciones con las asíntotas pedidas.",
  guia: "Mueve los parámetros de $f(x) = \\frac{ax + b}{x - c}$ hasta cumplir el pedido.",
  montar: laboratorio([[-1, 3, -1, 'sube hacia ∞ por la derecha de la vertical'], [2, -2, 1, 'baja hacia −∞ por la derecha de la vertical'], [0, 1, 1, 'sube hacia ∞ por la derecha de la vertical']].map(([a, c, s, n], i) => { const sube = [1, 0, 1][i]; const bs = sube ? -a * c + 2 : -a * c - 2; return {
  t: 'Asíntotas: x = ' + plano.num(c) + ', y = ' + plano.num(a), guia: 'Además, la curva ' + n + '.', ctl: [{ k: 'a', n: 'a', min: -3, max: 3, paso: 1, ini: 1 }, { k: 'b', n: 'b', min: -8, max: 8, paso: 1, ini: 2 }, { k: 'c', n: 'c', min: -4, max: 4, paso: 1, ini: 0 }],
  dib: v => { const g = plano({ x: [-8, 8], y: [-8, 8], w: 640, h: 460, px: 2, py: 2, alt: 'Función racional y sus asíntotas' }).seg(c, -8, c, 8, { d: 1, s: '#A9ABB0', w: 4 }).seg(-8, a, 8, a, { d: 1, s: '#A9ABB0', w: 4 }), f = x => (v.a * x + v.b) / (x - v.c); if (v.a * v.c + v.b === 0) return g.f(() => v.a).pt(v.c, v.a, { h: 1, f: plano.R }).svg(); return g.f(f, { a: v.c - .01, n: 600 }).f(f, { de: v.c + .01, n: 600 }).svg(); },
  datos: v => [['Vertical', v.a * v.c + v.b === 0 ? 'No hay, es un hueco' : 'x = ' + plano.num(v.c)], ['Horizontal', 'y = ' + plano.num(v.a)], ['Numerador en x = c', v.a * v.c + v.b]],
  ok: v => v.a === a && v.c === c && (sube ? v.a * v.c + v.b > 0 : v.a * v.c + v.b < 0), sol: { a, b: bs, c }, pista: 'c mueve la vertical y a la horizontal. El signo del numerador en x = c decide si sube o baja.',
  e: 'La horizontal es el cociente de los coeficientes principales y la vertical anula el denominador. Al acercarte por la derecha el denominador es positivo, y el signo lo pone el numerador.' }; })) },
{ nombre: "Une los lados", insignia: "Calculista del horizonte", resumen: "Calcula laterales, límites infinitos y al infinito.",
  guia: "Escribe el número. Todos estos límites existen.",
  montar: calcular([
  { vista: "$f(x) = x^2 - 1$ si $x < 3$, $f(x) = 2x + 5$ si $x \\ge 3$", "t":"Por la izquierda","pide":"¿Cuánto vale $\\lim_{x \\to 3^{-}} f(x)$?","r":8,"tol":0.001,"pista":"Por la izquierda se usa el primer tramo.","e":"$3^2 - 1 = 8$. Por la derecha sale 11, así que el límite completo no existe."},
  { vista: "$f(x) = \\frac{8x^2 - 3x}{2x^2 + 5}$", grande: 1, "t":"A lo lejos","pide":"¿Cuánto vale $\\lim_{x \\to \\infty} f(x)$?","r":4,"tol":0.001,"pista":"Los grados son iguales.","e":"Cociente de coeficientes principales: $\\frac{8}{2} = 4$."},
  { vista: "Una app cuesta §90,000 de desarrollo y §12 por usuario al año.", "t":"Costo promedio","pide":"¿A cuánto tiende el costo por usuario?","r":12,"tol":0.001,"pista":"El costo fijo se reparte entre cada vez más usuarios.","e":"$\\frac{90000}{n} + 12 \\to 12$ pesos."},
  { vista: "$\\lim_{x \\to \\infty} (\\sqrt{x^2 + 10x} - x)$", grande: 1, "t":"Infinito menos infinito","pide":"¿Cuánto vale?","r":5,"tol":0.001,"pista":"Multiplica por el conjugado.","e":"$\\frac{10x}{\\sqrt{x^2 + 10x} + x} \\to \\frac{10}{2} = 5$."}
]) },
{ nombre: "Carrera al infinito", insignia: "Juez de meta", resumen: "Decide quién gana cuando x crece sin fin.",
  guia: "Compara el numerador con el denominador.",
  montar: clasificar([
  { "n": "Tiende a 0", "d": "Gana el denominador"
  },
  { "n": "Tiende a un número distinto de 0", "d": "Empate"
  },
  { "n": "Tiende a infinito", "d": "Gana el numerador"
  }
], [
  { "t": "$\\frac{x + 9}{x^2}$", "g": 0, "e": "Grado 1 contra grado 2."
  },
  { "t": "$\\frac{\\ln x}{x}$", "g": 0, "e": "El logaritmo crece más lento que cualquier potencia."
  },
  { "t": "$\\frac{x^5}{e^x}$", "g": 0, "e": "La exponencial vence a cualquier potencia."
  },
  { "t": "$\\frac{3x^3 - 1}{x^3 + x}$", "g": 1, "e": "Grados iguales: tiende a $3$."
  },
  { "t": "$\\frac{\\sqrt{x^2 + 1}}{x}$", "g": 1, "e": "La raíz se comporta como $x$: tiende a $1$."
  },
  { "t": "$\\frac{x^2 - 5}{x + 100}$", "g": 2, "e": "Grado 2 contra grado 1."
  },
  { "t": "$\\frac{2^x}{x^{10}}$", "g": 2, "e": "Al principio gana la potencia, pero a lo lejos gana la exponencial."
  },
  { "t": "$\\frac{x}{\\ln x}$", "g": 2, "e": "Ahora el logaritmo está abajo."
  }
]) },
{ nombre: "Reto final", insignia: "Vigía del infinito", resumen: "Seis preguntas sobre lados y horizontes.",
  guia: "Recuerda que infinito no es un número.",
  montar: cuestionario([
  { "q": "$\\lim_{x \\to 2^{+}} \\frac{5}{x - 2}$ es:", "o": [ "$\\infty$", "$-\\infty$", "$0$", "$5$" ], "e": "Por la derecha el denominador es positivo y muy pequeño."
  },
  { "q": "¿Puede una gráfica cruzar su asíntota horizontal?", "o": [ "Sí", "No, nunca", "Solo si es una recta", "Solo si es vertical" ], "e": "La asíntota describe el comportamiento a lo lejos. En el centro puede haber cruces."
  },
  { "q": "Una función tiene límites laterales $4$ y $4$ en $x = 1$, y $f(1) = 7$. El límite es:", "o": [ "$4$", "$7$", "$5.5$", "No existe" ], "e": "El valor de la función no interviene."
  },
  { "q": "¿Qué significa $\\lim_{x \\to 0} \\frac{1}{x^2} = \\infty$?", "o": [ "Crece sin cota al acercarse a 0", "El límite es un número muy grande", "La función vale infinito en 0", "El límite es 0" ], "e": "El símbolo describe el crecimiento sin cota. En sentido estricto, el límite no existe."
  },
  { "q": "La asíntota horizontal de $\\frac{4 - 6x}{2x + 1}$ es:", "o": [ "$y = -3$", "$y = 2$", "$y = 4$", "$x = -\\frac{1}{2}$" ], "e": "Los coeficientes principales son $-6$ y $2$."
  },
  { "q": "Un estacionamiento cobra §20 hasta una hora y §35 si pasa de una hora. En $t = 1$ hay:", "o": [ "Un salto", "Una asíntota", "Un hueco", "Continuidad" ], "e": "Los límites laterales son 20 y 35."
  }
]) }
  ]
});
