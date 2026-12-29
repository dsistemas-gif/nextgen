/* Actividad 2.2: Detective del cero entre cero. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.2', unidad: "Unidad II. Límites y continuidad", tema: "Propiedades de los límites", titulo: "Detective del cero entre cero",
  intro: "La forma $\\frac{0}{0}$ es una pista, no una respuesta. Investiga qué factor la produce y descubre el valor verdadero.",
  logro: "Sabes qué técnica usar y por qué funciona.",
  niveles: [
{ nombre: "La técnica correcta", insignia: "Estratega", resumen: "Decide cómo atacar ocho límites.",
  guia: "Sustituye mentalmente y observa qué forma aparece.",
  montar: clasificar([
  { "n": "Sustituir", "d": "La función está definida en el punto"
  },
  { "n": "Factorizar", "d": "Polinomios que dan 0/0"
  },
  { "n": "Conjugado", "d": "Raíces que dan 0/0"
  },
  { "n": "Límite especial", "d": "Un seno entre su ángulo"
  }
], [
  { "t": "$\\lim_{x \\to 2} \\frac{x^2 + 1}{x + 3}$", "g": 0, "e": "El denominador vale 5. Resultado: $1$."
  },
  { "t": "$\\lim_{x \\to 0} \\cos(3x)$", "g": 0, "e": "El coseno es continuo. Resultado: $1$."
  },
  { "t": "$\\lim_{x \\to 6} \\frac{x^2 - 36}{x - 6}$", "g": 1, "e": "$x + 6 \\to 12$."
  },
  { "t": "$\\lim_{x \\to -1} \\frac{x^2 + 3x + 2}{x + 1}$", "g": 1, "e": "$(x + 1)(x + 2)$ entre $x + 1$ tiende a $1$."
  },
  { "t": "$\\lim_{x \\to 0} \\frac{\\sqrt{x + 4} - 2}{x}$", "g": 2, "e": "Con el conjugado queda $\\frac{1}{\\sqrt{x + 4} + 2} \\to \\frac{1}{4}$."
  },
  { "t": "$\\lim_{x \\to 9} \\frac{\\sqrt{x} - 3}{x - 9}$", "g": 2, "e": "Queda $\\frac{1}{\\sqrt{x} + 3} \\to \\frac{1}{6}$."
  },
  { "t": "$\\lim_{x \\to 0} \\frac{\\sen(7x)}{x}$", "g": 3, "e": "$7 \\cdot \\frac{\\sen(7x)}{7x} \\to 7$."
  },
  { "t": "$\\lim_{x \\to 0} \\frac{\\tan x}{x}$", "g": 3, "e": "Es $\\frac{\\sen x}{x} \\cdot \\frac{1}{\\cos x} \\to 1$."
  }
]) },
{ nombre: "Reconstruye la solución", insignia: "Metódico", resumen: "Ordena dos procedimientos completos.",
  guia: "Cada paso debe justificar el siguiente.",
  montar: ordenar([
  { "t": "Resuelve $\\lim_{x \\to 5} \\frac{x^2 - 7x + 10}{x - 5}$", "inicio": "Empieza siempre con el primer intento.", "fin": "El límite es 3.", "pista": "¿Qué se hace antes que cualquier otra cosa?", "pasos": [ { "n": "Sustituye: aparece $\\frac{0}{0}$", "e": "La forma indeterminada pide transformar." }, { "n": "Factoriza: $(x - 5)(x - 2)$", "e": "Dos números que multiplicados den 10 y sumados $-7$." }, { "n": "Cancela $x - 5$, porque $x \\ne 5$", "e": "El límite nunca usa el punto 5." }, { "n": "Sustituye de nuevo en $x - 2$", "e": "Ya no hay indeterminación: $5 - 2 = 3$." } ]
  },
  { "t": "Resuelve $\\lim_{x \\to 0} \\frac{\\sqrt{x + 25} - 5}{x}$", "inicio": "Al sustituir aparece $\\frac{0}{0}$.", "fin": "El límite es $\\frac{1}{10}$.", "pista": "La raíz se elimina con una expresión casi igual.", "pasos": [ { "n": "Multiplica arriba y abajo por $\\sqrt{x + 25} + 5$", "e": "Es el conjugado del numerador." }, { "n": "Simplifica el numerador: $(x + 25) - 25 = x$", "e": "Producto de binomios conjugados." }, { "n": "Cancela $x$ y queda $\\frac{1}{\\sqrt{x + 25} + 5}$", "e": "Desapareció el factor que causaba el cero." }, { "n": "Sustituye $x = 0$", "e": "$\\frac{1}{5 + 5} = \\frac{1}{10}$." } ]
  }
]) },
{ nombre: "Procedimientos ajenos", insignia: "Revisor", resumen: "Encuentra errores en tres soluciones.",
  guia: "Toca las líneas con errores.",
  montar: encontrar([
  { "t": "Solución de Iker para $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$", "html": "<p data-h=\"\" data-n=\"0\">Al sustituir queda $\\frac{0}{0}$</p><p data-h=\"f1\">Por lo tanto, el límite no existe</p>", "notas": [ "Buen inicio." ], "fallas": { "f1": { "n": "Confundió indeterminado con inexistente", "e": "$\\frac{0}{0}$ no informa nada todavía. Al factorizar se obtiene $x + 2 \\to 4$." } }, "bien": "Ese paso es correcto."
  },
  { "t": "Solución de Sara para $\\lim_{x \\to 0} \\frac{\\sen(4x)}{x}$", "html": "<p data-h=\"\" data-n=\"0\">El límite especial es $\\frac{\\sen u}{u} \\to 1$</p><p data-h=\"f1\">Entonces $\\frac{\\sen(4x)}{x} \\to 1$</p>", "notas": [ "Correcto, con $u$ en radianes." ], "fallas": { "f1": { "n": "El denominador no coincide con el ángulo", "e": "Falta un 4: $4 \\cdot \\frac{\\sen(4x)}{4x} \\to 4$." } }, "bien": "Ese paso es correcto."
  },
  { "t": "Solución de Leo para $\\lim_{x \\to 1} \\frac{x^2 + 5x - 6}{x - 1}$", "html": "<p data-h=\"\" data-n=\"0\">Al sustituir queda $\\frac{0}{0}$</p><p data-h=\"f1\">Factorizo: $(x - 1)(x - 6)$</p><p data-h=\"f2\">El límite es $1 - 6 = -5$</p>", "notas": [ "$1 + 5 - 6 = 0$." ], "fallas": { "f1": { "n": "Signo equivocado al factorizar", "e": "El producto debe ser $-6$ y la suma $5$: $(x - 1)(x + 6)$." }, "f2": { "n": "Arrastró el error", "e": "Con la factorización correcta, $x + 6 \\to 7$." } }, "bien": "Ese paso es correcto."
  }
]) },
{ nombre: "Reto final", insignia: "Detective jefe", resumen: "Seis preguntas de cálculo y concepto.",
  guia: "Resuelve en papel antes de elegir.",
  montar: cuestionario([
  { "q": "$\\lim_{x \\to -3} \\frac{x^2 - 9}{x + 3}$ es:", "o": [ "$-6$", "$6$", "$0$", "No existe" ], "e": "$x - 3 \\to -6$."
  },
  { "q": "¿Por qué es válido cancelar $x - a$ en un límite cuando $x \\to a$?", "o": [ "Porque $x$ nunca es igual a $a$", "Porque $x - a$ vale 1", "Porque el límite es 0", "Porque siempre se puede dividir entre cero" ], "e": "En el proceso $x$ se acerca a $a$ sin llegar, así que $x - a$ no es cero."
  },
  { "q": "$\\lim_{x \\to 0} \\frac{\\sen(2x)}{\\sen(5x)}$ es:", "o": [ "$\\frac{2}{5}$", "$\\frac{5}{2}$", "$1$", "$0$" ], "e": "Divide arriba y abajo entre $x$: $\\frac{2 \\cdot 1}{5 \\cdot 1}$."
  },
  { "q": "Si $\\lim f = 6$ y $\\lim g = -2$, entonces $\\lim \\frac{f}{g}$ es:", "o": [ "$-3$", "$3$", "$4$", "$-12$" ], "e": "El denominador no tiende a cero y se aplica la ley del cociente."
  },
  { "q": "Al sustituir obtienes $\\frac{7}{0}$. ¿Qué concluyes?", "o": [ "La función crece o decrece sin cota", "El límite es 0", "El límite es 7", "Hay que usar el conjugado" ], "e": "No es indeterminado. Hay que estudiar cada lado para saber el signo."
  },
  { "q": "$1 - x^2 \\le f(x) \\le 1 + x^2$ para todo $x$. Entonces $\\lim_{x \\to 0} f(x)$ es:", "o": [ "$1$", "$0$", "$2$", "No se puede saber" ], "e": "Ambas cotas tienden a 1. El teorema de compresión obliga a $f$ a hacer lo mismo."
  }
]) }
  ]
});
