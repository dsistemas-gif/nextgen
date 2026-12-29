/* Actividad 3.4: Piloto de pruebas. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.4', unidad: "Unidad III. Derivada de una función", tema: "Derivadas de orden superior", titulo: "Piloto de pruebas",
  intro: "Estás al volante de tres funciones: posición, velocidad y aceleración. Aprende a leerlas y evita un frenado brusco.",
  logro: "Distingues avanzar de acelerar y bajar de frenar.",
  niveles: [
{ nombre: "Conduce el auto", insignia: "Piloto", resumen: "Ajusta el movimiento para cumplir cada misión.",
  guia: "La posición es $s(t) = v_0t + \\frac{a}{2}t^2$. Ajusta la velocidad inicial y la aceleración.",
  montar: laboratorio([['El auto debe detenerse exactamente en t = 4 s y a 32 m', 16, -4, v => v.a < 0 && Math.abs(v.v + 4 * v.a) < 1e-9 && Math.abs(4 * v.v + 8 * v.a - 32) < 1e-9, r`$v(4) = v_0 + 4a = 0$ y $s(4) = 4v_0 + 8a = 32$. Resulta $v_0 = 16$ y $a = -4$.`, 'Primero logra velocidad 0 en t = 4. Después ajusta la distancia.'],
 ['El auto retrocede cada vez más rápido durante todo el recorrido', -4, -2, v => v.v <= 0 && v.a < 0, r`Con $v < 0$ y $a < 0$ los signos coinciden: la rapidez aumenta en sentido negativo.`, 'Para ganar rapidez, velocidad y aceleración deben tener el mismo signo.'],
 ['El auto avanza al inicio y regresa al punto de partida en t = 6 s', 12, -4, v => v.v > 0 && Math.abs(6 * v.v + 18 * v.a) < 1e-9, r`$s(6) = 6v_0 + 18a = 0$ pide $v_0 = -3a$. Por ejemplo, $v_0 = 12$ y $a = -4$. Cambia de sentido en $t = 3$.`, 'En t = 6 la posición debe ser 0, con velocidad inicial positiva.']
].map(([t, a, b, ok, e, pista]) => ({ t, guia: 'La curva roja es la posición y la gris, la velocidad.', ctl: [{ k: 'v', n: 'Velocidad inicial (m/s)', min: -20, max: 20, paso: 1, ini: 5 }, { k: 'a', n: 'Aceleración (m/s²)', min: -6, max: 6, paso: 1, ini: 1 }],
  dib: v => plano({ x: [0, 6.5], y: [-60, 60], w: 640, h: 440, px: 1, py: 20, alt: 'Posición y velocidad contra tiempo' }).f(t => v.v + v.a * t, { s: '#8A8C91', w: 3, d: 1 }).f(t => v.v * t + v.a * t * t / 2).pt(4, 4 * v.v + 8 * v.a, { r: 6 }).pt(6, 6 * v.v + 18 * v.a, { r: 6 }).svg(),
  datos: v => [['v(4)', v.v + 4 * v.a], ['s(4)', 4 * v.v + 8 * v.a], ['s(6)', 6 * v.v + 18 * v.a]], ok, sol: { v: a, a: b }, pista, e }))) },
{ nombre: "¿Acelera o frena?", insignia: "Copiloto", resumen: "Interpreta los signos de velocidad y aceleración.",
  guia: "Si los signos coinciden, la rapidez aumenta. Si son opuestos, disminuye.",
  montar: clasificar([
  { "n": "Aumenta su rapidez", "d": "v y a con el mismo signo"
  },
  { "n": "Disminuye su rapidez", "d": "v y a con signos opuestos"
  },
  { "n": "Rapidez constante", "d": "La aceleración es cero"
  }
], [
  { "t": "$v = 5$, $a = 2$", "g": 0, "e": "Ambas positivas: avanza y acelera."
  },
  { "t": "$v = -8$, $a = -3$", "g": 0, "e": "Ambas negativas: retrocede cada vez más rápido."
  },
  { "t": "Una pelota que cae, con el eje hacia arriba", "g": 0, "e": "$v < 0$ y $a = -9.8$: gana rapidez."
  },
  { "t": "$v = 12$, $a = -4$", "g": 1, "e": "Avanza, pero frena."
  },
  { "t": "$v = -6$, $a = 1$", "g": 1, "e": "Retrocede y pierde rapidez."
  },
  { "t": "Una pelota que sube después de lanzarla", "g": 1, "e": "$v > 0$ y $a = -9.8$: se frena hasta detenerse arriba."
  },
  { "t": "$s(t) = 7t + 2$", "g": 2, "e": "$v = 7$ y $a = 0$."
  },
  { "t": "Una banda transportadora a velocidad fija", "g": 2, "e": "No cambia su velocidad: $a = 0$."
  }
]) },
{ nombre: "Patrones escondidos", insignia: "Descifrador", resumen: "Descubre el patrón y calcula derivadas altas.",
  guia: "No derives cincuenta veces: busca el ciclo.",
  montar: calcular([
  { vista: "$f(x) = 2x^3 - 5x^2 + x$", grande: 1, "t":"Un polinomio se agota","pide":"¿Cuánto vale $f'''(x)$?","r":12,"tol":0.001,"pista":"Deriva tres veces.","e":"$6x^2 - 10x + 1$, $12x - 10$ y $12$."},
  { vista: "$f(x) = \\cos x$", grande: 1, "t":"El ciclo del coseno","pide":"¿Cuánto vale $f^{(40)}(0)$?","r":1,"tol":0.001,"pista":"El ciclo se repite cada cuatro derivadas.","e":"40 es múltiplo de 4, así que la derivada 40 vuelve a ser $\\cos x$ y vale 1 en 0."},
  { vista: "$f(x) = e^{2x}$", grande: 1, "t":"Una exponencial","pide":"¿Cuánto vale $f^{(5)}(0)$?","r":32,"tol":0.001,"pista":"Cada derivada multiplica por 2.","e":"$2^5 e^0 = 32$."},
  { vista: "$s(t) = t^3 - 3t^2 + 4t$", grande: 1, "t":"Aceleración","pide":"¿Cuál es la aceleración en $t = 2$?","r":6,"tol":0.001,"pista":"Deriva dos veces y sustituye.","e":"$a(t) = 6t - 6$ y $a(2) = 6$."}
]) },
{ nombre: "Reto final", insignia: "Maestría del movimiento", resumen: "Seis preguntas sobre derivadas sucesivas.",
  guia: "Distingue la cantidad, su cambio y el cambio de su cambio.",
  montar: cuestionario([
  { "q": "«Los contagios siguen subiendo, pero cada día menos». Si $C(t)$ es el total de casos:", "o": [ "$C' > 0$ y $C'' < 0$", "$C' < 0$ y $C'' > 0$", "$C' > 0$ y $C'' > 0$", "$C' < 0$ y $C'' < 0$" ], "e": "El total crece, así que $C' > 0$. El ritmo baja, así que $C'' < 0$."
  },
  { "q": "¿Qué derivada de un polinomio de grado 7 es siempre cero?", "o": [ "La octava", "La séptima", "La sexta", "Ninguna" ], "e": "Cada derivada baja un grado. La séptima es constante y la octava, cero."
  },
  { "q": "La segunda derivada de $\\sen(3x)$ es:", "o": [ "$-9\\sen(3x)$", "$9\\sen(3x)$", "$-3\\sen(3x)$", "$-\\sen(3x)$" ], "e": "$3\\cos(3x)$ y luego $-9\\sen(3x)$."
  },
  { "q": "Un objeto tiene $v(5) = 0$ y $a(5) = 3$. En $t = 5$:", "o": [ "Está detenido un instante y empieza a avanzar", "Está en reposo permanente", "Avanza a 3 m/s", "Frena" ], "e": "La aceleración no es cero, así que la velocidad está cambiando de signo."
  },
  { "q": "La segunda derivada de $\\frac{1}{x}$ es:", "o": [ "$\\frac{2}{x^3}$", "$-\\frac{2}{x^3}$", "$\\frac{1}{x^3}$", "$-\\frac{1}{x^2}$" ], "e": "$-x^{-2}$ y después $2x^{-3}$."
  },
  { "q": "La unidad de la aceleración, si $s$ está en metros y $t$ en segundos, es:", "o": [ "m/s²", "m/s", "m²/s", "m·s" ], "e": "Cada derivada respecto a $t$ divide otra vez entre segundos."
  }
]) }
  ]
});
