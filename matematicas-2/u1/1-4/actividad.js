/* Actividad 1.4: Fábrica de funciones. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.4', unidad: "Unidad I. Números reales y funciones", tema: "Operaciones con funciones", titulo: "Fábrica de funciones",
  intro: "Cada función es una máquina. En esta fábrica las conectas, las desarmas y compruebas que el orden sí importa.",
  logro: "Combinas funciones y distingues la de adentro de la de afuera.",
  niveles: [
{ nombre: "Línea de producción", insignia: "Operario experto", resumen: "Calcula la salida de máquinas conectadas.",
  guia: "Trabaja de dentro hacia fuera: primero la máquina que recibe la entrada.",
  montar: calcular([
  { vista: "$f(x) = 3x - 1$ $g(x) = x^2$", grande: 1, "t":"Dos máquinas","pide":"¿Cuánto vale $f(g(4))$?","r":47,"tol":0.001,"pista":"Primero $g(4) = 16$.","e":"$g(4) = 16$ y $f(16) = 48 - 1 = 47$."},
  { vista: "$f(x) = 3x - 1$ $g(x) = x^2$", grande: 1, "t":"Las mismas, al revés","pide":"¿Cuánto vale $g(f(4))$?","r":121,"tol":0.001,"pista":"Primero $f(4) = 11$.","e":"$f(4) = 11$ y $11^2 = 121$. El orden cambió el resultado."},
  { vista: "$f(x) = x^2 + 2$ $g(x) = x - 1$", grande: 1, "t":"Un cociente","pide":"¿Cuánto vale $\\p{\\frac{f}{g}}(5)$?","r":6.75,"tol":0.001,"pista":"Evalúa cada una y divide.","e":"$f(5) = 27$, $g(5) = 4$ y $\\frac{27}{4} = 6.75$."},
  { vista: "Suma 2, después eleva al cuadrado y al final divide entre 5.", "t":"Tres máquinas","pide":"¿Qué sale si entra 3?","r":5,"tol":0.001,"pista":"$3 + 2 = 5$.","e":"$5^2 = 25$ y $\\frac{25}{5} = 5$."}
]) },
{ nombre: "¿Quién está afuera?", insignia: "Desarmador", resumen: "Identifica la función exterior.",
  guia: "Pregúntate qué operación harías al final si usaras una calculadora.",
  montar: clasificar([
  { "n": "Raíz", "d": "Se aplica una raíz al final"
  },
  { "n": "Potencia", "d": "Se eleva un grupo completo al final"
  },
  { "n": "Exponencial", "d": "El grupo está en el exponente"
  },
  { "n": "Trigonométrica", "d": "Al final se calcula seno o coseno"
  }
], [
  { "t": "$\\sqrt{x^2 + 4}$", "g": 0, "e": "Primero $x^2 + 4$ y después la raíz."
  },
  { "t": "$\\sqrt{\\sen x}$", "g": 0, "e": "El seno se calcula primero y la raíz al final."
  },
  { "t": "$(5x - 2)^7$", "g": 1, "e": "El grupo $5x - 2$ se eleva al final."
  },
  { "t": "$\\p{\\cos x}^2$", "g": 1, "e": "Se calcula el coseno y luego el cuadrado. También se escribe $\\cos^2 x$."
  },
  { "t": "$e^{3x + 1}$", "g": 2, "e": "El exponente $3x + 1$ se calcula primero."
  },
  { "t": "$2^{\\sqrt{x}}$", "g": 2, "e": "La raíz está dentro del exponente."
  },
  { "t": "$\\sen(x^2)$", "g": 3, "e": "Primero el cuadrado y después el seno. No es lo mismo que $\\sen^2 x$."
  },
  { "t": "$\\cos(e^x)$", "g": 3, "e": "La exponencial queda dentro del coseno."
  }
]) },
{ nombre: "Monta el modelo", insignia: "Ingeniero de modelos", resumen: "Ordena los pasos para construir una utilidad y un dominio.",
  guia: "Elige las piezas en el orden en que se construye el razonamiento.",
  montar: ordenar([
  { "t": "Construye la función de utilidad de un puesto de café", "inicio": "Precio: $p(x) = 60 - 0.2x$. Costo: $C(x) = 500 + 12x$.", "fin": "Listo: $U(x) = -0.2x^2 + 48x - 500$.", "pista": "Empieza por el ingreso, que depende del precio y de la cantidad.", "pasos": [ { "n": "Multiplica cantidad por precio: $I(x) = x(60 - 0.2x)$", "e": "El ingreso es un producto de funciones." }, { "n": "Desarrolla: $I(x) = 60x - 0.2x^2$", "e": "Conviene tener el ingreso como polinomio." }, { "n": "Resta el costo completo: $U(x) = I(x) - (500 + 12x)$", "e": "El paréntesis evita olvidar signos." }, { "n": "Reúne términos semejantes", "e": "$60x - 12x = 48x$." } ]
  },
  { "t": "Encuentra el dominio de $f(g(x))$ con $f(x) = \\sqrt{x}$ y $g(x) = 5 - x$", "inicio": "Se revisa de dentro hacia fuera.", "fin": "Dominio: $(-\\infty, 5]$.", "pista": "Primero mira qué entradas acepta la máquina interior.", "pasos": [ { "n": "$g$ acepta cualquier real", "e": "$5 - x$ es un polinomio." }, { "n": "$f$ solo acepta valores mayores o iguales que cero", "e": "Es una raíz cuadrada." }, { "n": "Exige $5 - x \\ge 0$", "e": "La salida de $g$ debe servir como entrada de $f$." }, { "n": "Despeja: $x \\le 5$", "e": "Al multiplicar por $-1$ se invierte el signo." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Jefatura de planta", resumen: "Seis preguntas sobre operaciones y composición.",
  guia: "Verifica con un número sencillo cuando dudes.",
  montar: cuestionario([
  { "q": "Con $f(x) = x + 1$ y $g(x) = 2x$, ¿qué es $g(f(x))$?", "o": [ "$2x + 2$", "$2x + 1$", "$2x^2 + 2x$", "$3x + 1$" ], "e": "$g$ duplica toda la salida de $f$: $2(x + 1)$."
  },
  { "q": "El dominio de $f + g$ es:", "o": [ "La intersección de los dominios", "La unión de los dominios", "El dominio más grande", "Siempre $\\R$" ], "e": "Para sumar, ambas funciones deben existir en ese punto."
  },
  { "q": "¿Cuáles funciones forman $h(x) = \\frac{1}{(x - 4)^2}$ como $f(g(x))$?", "o": [ "$g = x - 4$, $f = \\frac{1}{x^2}$", "$g = x^2$, $f = x - 4$", "$g = \\frac{1}{x}$, $f = x - 4$", "$g = x$, $f = x^2$" ], "e": "Interior: $x - 4$. Exterior: elevar al cuadrado e invertir."
  },
  { "q": "Si $f(x) = \\sqrt{x}$ y $g(x) = x - 6$, el cociente $\\frac{f}{g}$ excluye:", "o": [ "Los negativos y el 6", "Solo el 6", "Solo los negativos", "Solo el 0" ], "e": "La raíz elimina a los negativos y el denominador al 6."
  },
  { "q": "Primero te hacen 10% de descuento y luego te suman 16% de impuesto. Si invierten el orden, el total:", "o": [ "Es el mismo", "Sube", "Baja", "Depende del precio" ], "e": "Ambas operaciones multiplican: $0.9 \\cdot 1.16 = 1.16 \\cdot 0.9$. Aquí el orden no importa."
  },
  { "q": "El costo promedio de producir $x$ piezas es:", "o": [ "$\\frac{C(x)}{x}$", "$x \\cdot C(x)$", "$C(x) - x$", "$C(x) + x$" ], "e": "Se divide el costo total entre las piezas. Es un cociente de funciones."
  }
]) }
  ]
});
