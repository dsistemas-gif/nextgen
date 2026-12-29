/* Actividad 2.5: Bisección contra reloj. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.5', unidad: "Unidad II. Límites y continuidad", tema: "Teorema del valor intermedio", titulo: "Bisección contra reloj",
  intro: "Una raíz se esconde en el intervalo. No puedes verla, pero sí preguntar por el signo. Atrápala partiendo a la mitad.",
  logro: "Aseguras que una solución existe y la encuentras con la precisión que quieras.",
  niveles: [
{ nombre: "Atrapa la raíz", insignia: "Cazador de raíces", resumen: "Encierra una raíz en un intervalo corto.",
  guia: "Los signos en los extremos deben ser opuestos. Acerca los controles hasta que el intervalo mida lo que se pide.",
  montar: laboratorio([[r`$x^3 - x - 4$`, x => x ** 3 - x - 4, 1, 2, .1, 1.7], [r`$x^2 - 5$`, x => x * x - 5, 2, 3, .05, 2.2], [r`$x^3 + 2x - 9$`, x => x ** 3 + 2 * x - 9, 1, 2, .05, 1.75]].map(([t, f, a, b, p, s]) => { const red = x => Math.round(x * 100) / 100; return {
  t: r`Encierra la raíz de ` + t, guia: 'Longitud pedida: ' + p + '. Usa el punto medio para ahorrar pasos.', ctl: [{ k: 'a', n: 'Extremo izquierdo', min: a, max: b, paso: p, ini: a }, { k: 'b', n: 'Extremo derecho', min: a, max: b, paso: p, ini: b }],
  dib: v => plano({ x: [a - .1, b + .1], y: [Math.min(f(a), -1) * 1.2, f(b) * 1.15], w: 640, h: 380, px: .2, alt: 'Curva dentro del intervalo elegido' }).banda(Math.min(v.a, v.b), Math.max(v.a, v.b), -99, 99, { o: .12 }).pt(v.a, f(v.a), { f: f(v.a) < 0 ? plano.R : plano.K }).pt(v.b, f(v.b), { f: f(v.b) < 0 ? plano.R : plano.K }).svg(),
  datos: v => [['f(izquierdo)', f(v.a)], ['f(derecho)', f(v.b)], ['Longitud', red(v.b - v.a)]], ok: v => f(v.a) * f(v.b) < 0 && red(v.b - v.a) === p, sol: { a: s, b: red(s + p) },
  pista: 'Un extremo debe dar negativo y el otro positivo. Si pierdes el cambio de signo, regresa un paso.', e: 'La raíz está entre ' + s + ' y ' + red(s + p) + '. El cambio de signo y la continuidad lo garantizan.' }; })) },
{ nombre: "¿Se puede aplicar?", insignia: "Inspector de hipótesis", resumen: "Revisa si el teorema asegura una raíz.",
  guia: "Comprueba dos cosas: continuidad en el intervalo cerrado y signos opuestos.",
  montar: clasificar([
  { "n": "Asegura una raíz", "d": "Cumple las dos hipótesis"
  },
  { "n": "No es continua", "d": "Falla la continuidad"
  },
  { "n": "Mismo signo", "d": "El teorema no informa nada"
  }
], [
  { "t": "$x^3 - 7$ en $[1, 2]$", "g": 0, "e": "Es polinomio, $f(1) = -6$ y $f(2) = 1$."
  },
  { "t": "$\\cos x - x$ en $[0, 1]$", "g": 0, "e": "$f(0) = 1$ y $f(1) \\approx -0.46$."
  },
  { "t": "$e^x - 3$ en $[0, 2]$", "g": 0, "e": "$f(0) = -2$ y $f(2) \\approx 4.39$."
  },
  { "t": "$\\frac{1}{x}$ en $[-1, 1]$", "g": 1, "e": "No está definida en 0. Cambia de signo sin pasar por cero."
  },
  { "t": "$\\tan x$ en $\\c{1, 2}$", "g": 1, "e": "Hay una asíntota en $\\frac{\\pi}{2} \\approx 1.57$."
  },
  { "t": "$x^2 + 1$ en $[-2, 2]$", "g": 2, "e": "Vale 5 en ambos extremos. En este caso no hay raíces."
  },
  { "t": "$(x - 1)^2$ en $[0, 2]$", "g": 2, "e": "Vale 1 en ambos extremos. Sí tiene raíz en 1, pero el teorema no la detecta."
  },
  { "t": "$x^2 - 1$ en $[-3, 3]$", "g": 2, "e": "Vale 8 en ambos extremos y tiene dos raíces."
  }
]) },
{ nombre: "Conclusiones dudosas", insignia: "Juez", resumen: "Descubre afirmaciones que el teorema no permite.",
  guia: "Se sabe que $f$ es continua. Toca lo que no se puede asegurar.",
  montar: encontrar([
  { "t": "$f(1) = -4$ y $f(5) = 8$", "html": "<p data-h=\"\" data-n=\"0\">Hay al menos una raíz entre 1 y 5</p><p data-h=\"f1\">Hay exactamente una raíz</p><p data-h=\"\" data-n=\"1\">En algún punto vale 3</p><p data-h=\"f2\">La raíz está en $x = 3$</p>", "notas": [ "Cambio de signo y continuidad.", "El 3 está entre $-4$ y $8$." ], "fallas": { "f1": { "n": "El teorema no cuenta raíces", "e": "Podría cruzar el eje tres veces, por ejemplo." }, "f2": { "n": "El teorema no dice dónde", "e": "El punto medio es solo el primer intento de la bisección." } }, "bien": "Eso sí es seguro."
  },
  { "t": "$f(0) = 2$ y $f(10) = 6$", "html": "<p data-h=\"\" data-n=\"0\">En algún punto vale 5</p><p data-h=\"f1\">No tiene raíces</p><p data-h=\"f2\">Nunca vale 9</p>", "notas": [ "Está entre 2 y 6." ], "fallas": { "f1": { "n": "Mismo signo no significa sin raíces", "e": "Podría bajar por debajo del eje y regresar." }, "f2": { "n": "Puede salir del rango de los extremos", "e": "El teorema garantiza valores intermedios, pero no prohíbe los demás." } }, "bien": "Eso sí es seguro."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría del valor intermedio", resumen: "Seis preguntas sobre el teorema y la bisección.",
  guia: "Distingue lo que asegura de lo que no.",
  montar: cuestionario([
  { "q": "Un intervalo mide 4. ¿Cuánto mide después de 5 bisecciones?", "o": [ "$0.125$", "$0.8$", "$0.25$", "$20$" ], "e": "$\\frac{4}{2^5} = \\frac{4}{32} = 0.125$."
  },
  { "q": "En $[2, 3]$, $f(2) < 0$, $f(2.5) > 0$ y $f(3) > 0$. ¿Qué mitad conservas?", "o": [ "$[2, 2.5]$", "$[2.5, 3]$", "Las dos", "Ninguna" ], "e": "El cambio de signo ocurre entre 2 y 2.5."
  },
  { "q": "Por la mañana pesabas 70.0 kg y por la noche 70.8 kg. El teorema permite afirmar que:", "o": [ "En algún momento pesaste 70.5 kg", "Nunca pesaste 71 kg", "Pesaste 70.4 kg al mediodía", "Subiste todo el día" ], "e": "El peso cambia de forma continua si se modela así; 70.5 es un valor intermedio."
  },
  { "q": "¿Por qué se llama teorema de existencia?", "o": [ "Asegura que algo existe sin decir cuál es", "Encuentra el valor exacto", "Demuestra que $f$ existe", "Solo sirve para polinomios" ], "e": "Garantiza que hay una solución sin construirla."
  },
  { "q": "Quieres resolver $x^3 = 10$ con bisección. ¿Qué función conviene?", "o": [ "$f(x) = x^3 - 10$", "$f(x) = x^3$", "$f(x) = 10x$", "$f(x) = x - 10$" ], "e": "La raíz de $f$ debe ser la solución buscada, con todo de un lado."
  },
  { "q": "En una lista ordenada de 1,000 nombres, ¿cuántas mitades bastan para encontrar uno?", "o": [ "10", "100", "500", "1,000" ], "e": "$2^{10} = 1024$, un poco más que 1,000."
  }
]) }
  ]
});
