/* Actividad 3.2: Taller de reglas. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.2', unidad: "Unidad III. Derivada de una función", tema: "Reglas básicas de derivación", titulo: "Taller de reglas",
  intro: "Derivar es leer. Antes de calcular, descubre cuál es la última operación de la fórmula y elige la regla que le corresponde.",
  logro: "Eliges la regla correcta antes de tocar el lápiz.",
  niveles: [
{ nombre: "La última operación", insignia: "Lector de estructura", resumen: "Elige la primera regla que usarías.",
  guia: "Imagina que evalúas la función con una calculadora. ¿Cuál es la última operación?",
  montar: clasificar([
  { "n": "Potencia y suma", "d": "Términos sueltos con x"
  },
  { "n": "Producto", "d": "Dos factores con x"
  },
  { "n": "Cociente", "d": "Una división con x abajo"
  },
  { "n": "Cadena", "d": "Un grupo dentro de otra función"
  }
], [
  { "t": "$7x^3 - 2x + 5$", "g": 0, "e": "Cada término se deriva por separado."
  },
  { "t": "$4\\sqrt{x} + \\frac{1}{x^2}$", "g": 0, "e": "Reescribe: $4x^{1/2} + x^{-2}$."
  },
  { "t": "$x^2(x + 8)^3$", "g": 1, "e": "La última operación es multiplicar $x^2$ por el cubo."
  },
  { "t": "$(2x + 1)(x^2 - 4)$", "g": 1, "e": "Son dos factores. También podrías desarrollar primero."
  },
  { "t": "$\\frac{x^2 + 1}{3x - 2}$", "g": 2, "e": "Hay variable en el denominador y no se simplifica."
  },
  { "t": "$\\frac{(x + 1)^2}{x - 5}$", "g": 2, "e": "Primero el cociente. Dentro del numerador aparece la cadena."
  },
  { "t": "$(x^2 - 3x)^8$", "g": 3, "e": "Se eleva un grupo completo."
  },
  { "t": "$\\sqrt{4x + 7}$", "g": 3, "e": "Es $(4x + 7)^{1/2}$: potencia de un grupo."
  }
]) },
{ nombre: "Derivación por piezas", insignia: "Armador", resumen: "Ordena dos derivaciones completas.",
  guia: "Sigue la estructura de fuera hacia dentro.",
  montar: ordenar([
  { "t": "Deriva $y = (5x^2 - 1)^4$", "inicio": "Es la potencia de un grupo.", "fin": "Resultado: $40x(5x^2 - 1)^3$.", "pista": "Empieza por reconocer lo que está dentro.", "pasos": [ { "n": "Identifica la interior: $u = 5x^2 - 1$", "e": "Lo de adentro del paréntesis." }, { "n": "Deriva la exterior: $4u^3$", "e": "Regla de la potencia sobre $u$." }, { "n": "Deriva la interior: $10x$", "e": "Este factor es el que más se olvida." }, { "n": "Multiplica: $4(5x^2 - 1)^3 \\cdot 10x$", "e": "Las razones de cambio se multiplican." } ]
  },
  { "t": "Deriva $y = \\frac{x^2}{x + 3}$", "inicio": "La última operación es una división.", "fin": "Resultado: $\\frac{x^2 + 6x}{(x + 3)^2}$.", "pista": "Antes de armar la fórmula necesitas las derivadas de arriba y de abajo.", "pasos": [ { "n": "Anota $f' = 2x$ y $g' = 1$", "e": "Derivadas del numerador y del denominador." }, { "n": "Escribe $\\frac{2x(x + 3) - x^2 \\cdot 1}{(x + 3)^2}$", "e": "Primero deriva el de arriba. El orden de la resta importa." }, { "n": "Desarrolla el numerador: $2x^2 + 6x - x^2$", "e": "Multiplica antes de reducir." }, { "n": "Reduce a $x^2 + 6x$", "e": "Se restan los términos semejantes." } ]
  }
]) },
{ nombre: "Errores clásicos", insignia: "Control de calidad", resumen: "Encuentra las derivadas mal hechas.",
  guia: "Toca cada derivada incorrecta.",
  montar: encontrar([
  { "t": "Derivadas directas y productos", "html": "<p data-h=\"\" data-n=\"0\">$(x^6)' = 6x^5$</p><p data-h=\"f1\">$(x^3 \\cdot x^2)' = 3x^2 \\cdot 2x$</p><p data-h=\"\" data-n=\"1\">$\\p{\\frac{1}{x}}' = -\\frac{1}{x^2}$</p><p data-h=\"f2\">$(9)' = 9$</p>", "notas": [ "Regla de la potencia.", "Es $x^{-1}$." ], "fallas": { "f1": { "n": "Derivó factor por factor", "e": "$x^3 \\cdot x^2 = x^5$ y su derivada es $5x^4$, no $6x^3$." }, "f2": { "n": "La derivada de una constante es 0", "e": "Una constante no cambia." } }, "bien": "Esa derivada es correcta."
  },
  { "t": "Cadenas y cocientes", "html": "<p data-h=\"f1\">$\\c{(3x + 2)^5}' = 5(3x + 2)^4$</p><p data-h=\"\" data-n=\"0\">$(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$</p><p data-h=\"f2\">$\\p{\\frac{x}{x - 1}}' = \\frac{1}{1}$</p><p data-h=\"\" data-n=\"1\">$(4x^2 - x)' = 8x - 1$</p>", "notas": [ "Potencia con exponente $\\frac{1}{2}$.", "Término a término." ], "fallas": { "f1": { "n": "Olvidó la derivada interior", "e": "Falta multiplicar por 3: $15(3x + 2)^4$." }, "f2": { "n": "Derivó arriba y abajo por separado", "e": "Con la regla del cociente: $\\frac{(x - 1) - x}{(x - 1)^2} = -\\frac{1}{(x - 1)^2}$." } }, "bien": "Esa derivada es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en reglas", resumen: "Seis derivadas para elegir.",
  guia: "Haz el procedimiento en papel.",
  montar: cuestionario([
  { "q": "La derivada de $3x^4 - \\frac{2}{x}$ es:", "o": [ "$12x^3 + \\frac{2}{x^2}$", "$12x^3 - \\frac{2}{x^2}$", "$12x^3 - 2$", "$3x^3 + \\frac{2}{x^2}$" ], "e": "$-2x^{-1}$ se deriva como $2x^{-2}$."
  },
  { "q": "Si $h(x) = f(x)g(x)$, $f(1) = 2$, $f'(1) = 3$, $g(1) = 4$ y $g'(1) = 5$, entonces $h'(1)$ es:", "o": [ "$22$", "$15$", "$8$", "$23$" ], "e": "$f'g + fg' = 12 + 10$."
  },
  { "q": "La derivada de $(x^2 + 1)^{10}$ es:", "o": [ "$20x(x^2 + 1)^9$", "$10(x^2 + 1)^9$", "$20x(x^2 + 1)^{10}$", "$10(2x)^9$" ], "e": "$10(x^2 + 1)^9 \\cdot 2x$."
  },
  { "q": "Si $y = f(g(x))$, $g(2) = 5$, $g'(2) = 3$ y $f'(5) = 7$, entonces $y'(2)$ es:", "o": [ "$21$", "$10$", "$35$", "$15$" ], "e": "$f'(g(2)) \\cdot g'(2) = 7 \\cdot 3$."
  },
  { "q": "¿En qué punto tiene tangente horizontal $y = x^2 - 6x$?", "o": [ "$x = 3$", "$x = 6$", "$x = 0$", "$x = -3$" ], "e": "$2x - 6 = 0$."
  },
  { "q": "El costo es $C(x) = 800 + 15x + 0.1x^2$. El costo marginal en $x = 50$ es:", "o": [ "§25", "§15", "§1,800", "§20" ], "e": "$C'(x) = 15 + 0.2x$, y $15 + 10 = 25$."
  }
]) }
  ]
});
