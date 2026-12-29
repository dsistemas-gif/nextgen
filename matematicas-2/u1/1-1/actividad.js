/* Actividad 1.1: Cazador de números. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.1', unidad: "Unidad I. Números reales y funciones", tema: "Números reales y recta numérica", titulo: "Cazador de números",
  intro: "Algunos números se disfrazan. Descubre a qué conjunto pertenecen, encierra a $\\sqrt{2}$ y convierte decimales infinitos en fracciones.",
  logro: "Reconoces la naturaleza de un número aunque venga disfrazado.",
  niveles: [
{ nombre: "Números disfrazados", insignia: "Ojo clínico", resumen: "Clasifica ocho números en el conjunto más pequeño que los contiene.",
  guia: "Simplifica antes de decidir. Elige siempre el conjunto más pequeño al que pertenece el número.",
  montar: clasificar([
  { "n": "Natural", "d": "Sirve para contar: 1, 2, 3..."
  },
  { "n": "Entero, no natural", "d": "Cero o negativo sin decimales"
  },
  { "n": "Racional, no entero", "d": "Su decimal termina o se repite"
  },
  { "n": "Irracional", "d": "Decimal infinito que no se repite"
  }
], [
  { "t": "$\\sqrt{81}$", "g": 0, "e": "La raíz de 81 es 9, un número natural."
  },
  { "t": "$\\frac{24}{6}$", "g": 0, "e": "La división da 4. La forma de fracción era solo un disfraz."
  },
  { "t": "$-\\sqrt{16}$", "g": 1, "e": "Vale $-4$: entero, pero no natural."
  },
  { "t": "$\\frac{0}{5}$", "g": 1, "e": "Cero entre cinco es 0. En este libro los naturales empiezan en 1."
  },
  { "t": "$0.1666\\dots$", "g": 2, "e": "Se repite el 6. Es la fracción $\\frac{1}{6}$."
  },
  { "t": "$\\frac{22}{7}$", "g": 2, "e": "Es un cociente de enteros. Solo se aproxima a $\\pi$."
  },
  { "t": "$\\sqrt{5}$", "g": 3, "e": "5 no es un cuadrado perfecto, así que su raíz es irracional."
  },
  { "t": "$\\pi + 1$", "g": 3, "e": "Racional más irracional siempre da un irracional."
  }
]) },
{ nombre: "Acorrala a la raíz", insignia: "Precisión", resumen: "Encierra raíces entre dos números con el cuadrado como única pista.",
  guia: "No uses la tecla de raíz. Mueve los controles y mira el cuadrado: si es menor que el objetivo, el número está a la izquierda de la raíz.",
  montar: laboratorio([2, 3, 7].map((n, i) => {
  const d = [1, 2, 2][i], p = 1 / 10 ** d, a = Math.floor(Math.sqrt(n) / p) * p, R = x => Math.round(x * 100) / 100, piso = Math.floor(Math.sqrt(n));
  return {
    t: r`Encierra $\sqrt{` + n + r`}$ entre dos números que disten ` + p, guia: 'Pon el primer control justo a la izquierda de la raíz y el segundo justo a la derecha.',
    ctl: [{ k: 'a', n: 'Extremo izquierdo', min: piso, max: piso + 1, paso: p, ini: piso }, { k: 'b', n: 'Extremo derecho', min: piso, max: piso + 1, paso: p, ini: piso + 1 }],
    dib: v => { const g = plano({ x: [piso - .1, piso + 1.1], y: [-1, 1], w: 640, h: 200, px: .1, py: 5, sinrejilla: 1, halo: false, z: 17, alt: 'Recta numérica' }); if (v.a < v.b) g.banda(v.a, v.b, -.5, .5, { o: .25 }); return g.pt(v.a, 0, { f: v.a * v.a < n ? plano.K : plano.R }).pt(v.b, 0, { f: v.b * v.b > n ? plano.K : plano.R }).txt(v.a, .55, 'izquierdo', { an: 'middle', z: 16 }).txt(v.b, -.75, 'derecho', { an: 'middle', z: 16 }).svg(); },
    datos: v => [['Cuadrado del izquierdo', v.a * v.a], ['Cuadrado del derecho', v.b * v.b], ['Distancia', R(v.b - v.a)]],
    ok: v => v.a * v.a < n && v.b * v.b > n && R(v.b - v.a) === p, sol: { a: R(a), b: R(a + p) },
    pista: 'El cuadrado del izquierdo debe quedar debajo de ' + n + ' y el del derecho, arriba. La distancia debe ser ' + p + '.',
    e: 'El valor está entre ' + R(a) + ' y ' + R(a + p) + '. Podrías seguir para siempre: los decimales no terminan ni se repiten.'
  };
})) },
{ nombre: "De decimal a fracción", insignia: "Traductor", resumen: "Convierte decimales periódicos y mide distancias.",
  guia: "Escribe la respuesta como fracción, por ejemplo 3/4, o como decimal con cuatro cifras.",
  montar: calcular([
  { vista: "$x = 0.7777\\dots$", grande: 1, "t":"Un periodo de una cifra","pide":"¿Qué fracción es?","r":0.777777,"tol":0.0006,"pista":"Multiplica por 10 y resta la ecuación original.","e":"$10x - x = 7$, entonces $9x = 7$ y $x = \\frac{7}{9}$."},
  { vista: "$x = 0.363636\\dots$", grande: 1, "t":"Un periodo de dos cifras","pide":"¿Qué fracción es?","r":0.363636,"tol":0.0004,"pista":"El periodo tiene dos cifras: multiplica por 100.","e":"$99x = 36$, así que $x = \\frac{36}{99} = \\frac{4}{11}$."},
  { vista: "$\\abs{-7.5 - 4}$", grande: 1, "t":"Distancia entre dos puntos","pide":"¿Cuánto vale?","r":11.5,"tol":0.001,"pista":"Resta primero y después quita el signo.","e":"$-7.5 - 4 = -11.5$ y su valor absoluto es $11.5$."},
  { vista: "$\\abs{3 - \\sqrt{16}}$", grande: 1, "t":"Valor absoluto con raíz","pide":"¿Cuánto vale?","r":1,"tol":0.001,"pista":"La raíz de 16 es 4.","e":"$3 - 4 = -1$ y su distancia al cero es $1$."}
]) },
{ nombre: "Reto final", insignia: "Dominio de los reales", resumen: "Seis preguntas sobre conjuntos, orden y distancia.",
  guia: "Lee con calma. Cada respuesta incluye una explicación.",
  montar: cuestionario([
  { "q": "¿Cuál afirmación sobre $\\sqrt{2}$ es correcta?", "o": [ "Ningún decimal finito la iguala", "Vale exactamente $1.41421356$", "Es un número racional", "No está en la recta" ], "e": "Las calculadoras muestran un decimal recortado, que es racional. El valor exacto solo se escribe $\\sqrt{2}$."
  },
  { "q": "¿Qué número es racional?", "o": [ "$0.121212\\dots$", "$\\sqrt{12}$", "$2\\pi$", "$0.1010010001\\dots$" ], "e": "$0.121212\\dots$ se repite, por lo tanto es $\\frac{12}{99} = \\frac{4}{33}$."
  },
  { "q": "¿Qué conjunto contiene a todos los demás?", "o": [ "$\\R$", "$\\Q$", "$\\Z$", "$\\N$" ], "e": "$\\N$ está en $\\Z$, $\\Z$ en $\\Q$ y $\\Q$ en $\\R$."
  },
  { "q": "Si $x < 0$, ¿cuánto vale $\\abs{x}$?", "o": [ "$-x$", "$x$", "$0$", "$x^2$" ], "e": "Como $x$ es negativo, $-x$ es positivo."
  },
  { "q": "¿Cuántos números racionales hay entre $0.1$ y $0.2$?", "o": [ "Una infinidad", "Ninguno", "Nueve", "Diez" ], "e": "Los racionales son densos: entre dos siempre cabe otro."
  },
  { "q": "En un programa, `0.1 + 0.2` no da exactamente `0.3`. ¿Por qué?", "o": [ "Guarda los números con cifras limitadas", "La suma no es conmutativa", "0.3 es irracional", "El procesador tiene una falla" ], "e": "La computadora usa una cantidad finita de cifras en base 2, y 0.1 no cabe exacto."
  }
]) }
  ]
});
