/* Actividad 1.2: El guardián de la recta. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.2', unidad: "Unidad I. Números reales y funciones", tema: "Intervalos y desigualdades", titulo: "El guardián de la recta",
  intro: "Eres guardián de la recta numérica. Solo deben pasar los valores que cumplen cada condición: ni uno más ni uno menos.",
  logro: "Traduces condiciones a intervalos y no olvidas invertir el signo.",
  niveles: [
{ nombre: "Abre la puerta exacta", insignia: "Guardián", resumen: "Ajusta dos extremos para que solo pasen las soluciones.",
  guia: "Mueve los extremos hasta que el intervalo coincida con el conjunto solución. Los puntos de prueba te dan pistas.",
  montar: laboratorio([[r`$\abs{x - 2} < 3$`, 'Busca los valores a menos de 3 unidades de 2.', -1, 5, x => Math.abs(x - 2) < 3, r`$-3 < x - 2 < 3$. Suma 2 y queda $-1 < x < 5$.`],
 [r`$x^2 - 2x - 8 < 0$`, 'Factoriza: dos números que multiplicados den −8 y sumados, −2.', -2, 4, x => x * x - 2 * x - 8 < 0, r`$(x - 4)(x + 2) < 0$. El producto es negativo entre $-2$ y $4$.`],
 [r`$-3 < 5 - 2x < 9$`, 'Despeja en las tres partes a la vez y cuida el signo.', -2, 4, x => 5 - 2 * x > -3 && 5 - 2 * x < 9, r`Resta 5: $-8 < -2x < 4$. Divide entre $-2$ e invierte: $4 > x > -2$.`]
].map(([t, guia, a, b, f, e]) => ({
  t: 'Resuelve ' + t, guia, ctl: [{ k: 'a', n: 'Extremo izquierdo', min: -8, max: 8, paso: 1, ini: -6 }, { k: 'b', n: 'Extremo derecho', min: -8, max: 8, paso: 1, ini: 7 }],
  dib: v => { const g = plano({ x: [-9, 9], y: [-1, 1], w: 640, h: 200, px: 1, py: 5, sinrejilla: 1, halo: false, z: 17, alt: 'Recta con el intervalo elegido' }); if (v.a < v.b) g.banda(v.a, v.b, -.4, .4, { o: .25 }); [-7, -5, -3, -1.5, 0, 2, 3.5, 4.5, 6].forEach(x => g.pt(x, .7, { r: 6, f: f(x) ? '#1B7F4B' : plano.L })); return g.pt(v.a, 0, { h: 1, f: plano.R }).pt(v.b, 0, { h: 1, f: plano.R }).svg(); },
  datos: v => [['Intervalo', v.a < v.b ? '(' + plano.num(v.a) + ', ' + plano.num(v.b) + ')' : 'Vacío'], ['Puntos verdes dentro', [-7, -5, -3, -1.5, 0, 2, 3.5, 4.5, 6].filter(x => f(x) && x > v.a && x < v.b).length + ' de ' + [-7, -5, -3, -1.5, 0, 2, 3.5, 4.5, 6].filter(f).length]],
  ok: v => v.a === a && v.b === b, sol: { a, b }, pista: 'Los puntos verdes cumplen la condición. Encuentra el valor exacto donde deja de cumplirse.', e
}))) },
{ nombre: "Soluciones sospechosas", insignia: "Inspector", resumen: "Encuentra el paso equivocado en tres soluciones.",
  guia: "Toca la línea que tiene el error. Si tocas una línea correcta, pierdes puntos en el siguiente hallazgo.",
  montar: encontrar([
  { "t": "Alguien resolvió $-4x + 1 \\le 13$", "html": "<p data-h=\"\" data-n=\"0\">$-4x + 1 \\le 13$</p><p data-h=\"\" data-n=\"1\">$-4x \\le 12$</p><p data-h=\"f1\">$x \\le -3$</p>", "notas": [ "Es la desigualdad original.", "Se restó 1 en ambos lados." ], "fallas": { "f1": { "n": "No invirtió el signo", "e": "Al dividir entre $-4$ la desigualdad se invierte: $x \\ge -3$. Prueba con $x = 0$, que sí cumple." } }, "bien": "Ese paso respeta las reglas."
  },
  { "t": "Alguien resolvió $\\frac{5}{x} > 1$", "html": "<p data-h=\"\" data-n=\"0\">El denominador no puede ser 0.</p><p data-h=\"f1\">Multiplico por $x$: $5 > x$</p><p data-h=\"f2\">Solución: $x < 5$</p>", "notas": [ "Cierto: $x \\ne 0$." ], "fallas": { "f1": { "n": "Multiplicó por algo de signo desconocido", "e": "Si $x$ es negativo, el sentido cambia. Lo seguro es escribir $\\frac{5 - x}{x} > 0$ y estudiar signos." }, "f2": { "n": "Incluye valores falsos", "e": "Con $x = -1$ resulta $-5 > 1$, falso. La solución correcta es $(0, 5)$." } }, "bien": "Ese paso respeta las reglas."
  },
  { "t": "Alguien resolvió $\\abs{x + 1} > 4$", "html": "<p data-h=\"\" data-n=\"0\">La distancia de $x$ a $-1$ es mayor que 4.</p><p data-h=\"f1\">$-4 > x + 1 > 4$</p><p data-h=\"\" data-n=\"1\">Se esperan dos intervalos separados.</p>", "notas": [ "Buena lectura: $\\abs{x + 1} = \\abs{x - (-1)}$.", "Sí: $(-\\infty, -5) \\cup (3, \\infty)$." ], "fallas": { "f1": { "n": "Unió dos condiciones que no pueden cumplirse juntas", "e": "Ningún número es menor que $-4$ y mayor que $4$ a la vez. Son dos casos: $x + 1 < -4$ o $x + 1 > 4$." } }, "bien": "Ese paso respeta las reglas."
  }
]) },
{ nombre: "Traductor de condiciones", insignia: "Intérprete", resumen: "Relaciona frases de la vida diaria con su intervalo.",
  guia: "Fíjate si el extremo está incluido o no.",
  montar: clasificar([
  { "n": "$[a, b]$", "d": "Ambos extremos incluidos"
  },
  { "n": "$(a, b)$", "d": "Ningún extremo incluido"
  },
  { "n": "$[a, \\infty)$", "d": "Tiene mínimo, sin máximo"
  },
  { "n": "$(-\\infty, b)$", "d": "Queda debajo de un tope que no se alcanza"
  }
], [
  { "t": "Consérvese entre 2 y 8 grados, ambos permitidos", "g": 0, "e": "$2 \\le T \\le 8$ es $[2, 8]$."
  },
  { "t": "$\\abs{d - 25} \\le 0.05$", "g": 0, "e": "La distancia puede ser igual a la tolerancia: $[24.95, 25.05]$."
  },
  { "t": "Estrictamente mayor que 10 y menor que 20", "g": 1, "e": "Estrictamente excluye los extremos: $(10, 20)$."
  },
  { "t": "$\\abs{x} < 6$", "g": 1, "e": "Equivale a $-6 < x < 6$."
  },
  { "t": "Para votar se requieren al menos 18 años cumplidos", "g": 2, "e": "Al menos 18 incluye el 18: $[18, \\infty)$."
  },
  { "t": "$3x - 6 \\ge 0$", "g": 2, "e": "$x \\ge 2$, es decir, $[2, \\infty)$."
  },
  { "t": "Equipaje de menos de 10 kg, según la fórmula $p < 10$", "g": 3, "e": "Menos de 10 excluye el 10: $(-\\infty, 10)$. En el contexto también se pide que el peso sea positivo."
  },
  { "t": "$7 - x > 0$", "g": 3, "e": "$x < 7$, es decir, $(-\\infty, 7)$."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en intervalos", resumen: "Seis preguntas para cerrar.",
  guia: "Resuelve en papel antes de elegir.",
  montar: cuestionario([
  { "q": "¿Cuál es la solución de $2x - 3 > 7$?", "o": [ "$(5, \\infty)$", "$[5, \\infty)$", "$(-\\infty, 5)$", "$(2, \\infty)$" ], "e": "Suma 3 y divide entre 2: $x > 5$. No hay que invertir porque 2 es positivo."
  },
  { "q": "¿Por qué el infinito siempre lleva paréntesis?", "o": [ "Porque no es un número real", "Por costumbre de los libros", "Porque es demasiado grande para un corchete", "Porque es irracional" ], "e": "El corchete incluye un extremo, y el infinito no es un número que se pueda incluir."
  },
  { "q": "La solución de $x^2 > 16$ es:", "o": [ "$x < -4$ o $x > 4$", "$x > 4$", "$-4 < x < 4$", "$x > 8$" ], "e": "Un número y su negativo tienen el mismo cuadrado: hay dos tramos."
  },
  { "q": "¿Qué desigualdad describe los puntos a menos de 2 unidades de $-3$?", "o": [ "$\\abs{x + 3} < 2$", "$\\abs{x - 3} < 2$", "$\\abs{x + 2} < 3$", "$\\abs{x - 2} < 3$" ], "e": "La distancia de $x$ a $-3$ es $\\abs{x - (-3)} = \\abs{x + 3}$."
  },
  { "q": "En $\\frac{x - 1}{x + 2} \\ge 0$, ¿qué extremo se incluye?", "o": [ "Solo $1$", "Solo $-2$", "Los dos", "Ninguno" ], "e": "En $1$ el cociente vale 0 y cumple. En $-2$ el denominador es 0."
  },
  { "q": "Un negocio gana §15 por pieza y paga §600 fijos. ¿Cuándo tiene utilidad positiva?", "o": [ "Si vende más de 40 piezas", "Si vende 40 piezas o más", "Si vende menos de 40 piezas", "Siempre" ], "e": "$15n - 600 > 0$ da $n > 40$. Con 40 queda exactamente en cero."
  }
]) }
  ]
});
