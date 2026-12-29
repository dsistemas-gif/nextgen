/* Actividad 2.1: El reto de épsilon. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.1', unidad: "Unidad II. Límites y continuidad", tema: "Definición intuitiva y formal de límite", titulo: "El reto de épsilon",
  intro: "Un cliente exige una tolerancia $\\eps$. Tú debes responder con una $\\delta$ que lo garantice. Ni muy grande, ni más pequeña de lo necesario.",
  logro: "Entiendes la definición formal de límite como un reto que siempre puedes ganar.",
  niveles: [
{ nombre: "Responde al reto", insignia: "Fabricante de precisión", resumen: "Encuentra el delta más grande que cumple cada épsilon.",
  guia: "La franja gris es la tolerancia pedida. Mueve delta: la curva dentro de la franja roja nunca debe salir de la gris. Busca la delta más grande posible.",
  montar: laboratorio([[2, 1, 2, 5, 1, .5, .1], [3, -2, 1, 1, 1.5, .5, .1], [.5, 1, 2, 2, .5, 1, .1]].map(([m, b, a, L, ep, sol, p]) => ({
  t: r`$f(x) = ` + (m === .5 ? r`\frac{x}{2}` : m + 'x') + (b < 0 ? ' - ' + -b : ' + ' + b) + r`$, $\lim_{x \to ` + a + '} f(x) = ' + L + r`$, $\eps = ` + ep + '$',
  guia: 'Encuentra la delta más grande que funciona.', ctl: [{ k: 'd', n: r`Tu $\delta$`, min: .1, max: 1.5, paso: p, ini: 1.3 }],
  dib: v => { const f = x => m * x + b, ok = m * v.d <= ep + 1e-9; return plano({ x: [a - 2, a + 2], y: [L - 3, L + 3], w: 640, h: 440, px: 1, py: 1, alt: 'Franjas de épsilon y delta' }).banda(a - 2, a + 2, L - ep, L + ep, { f: plano.G, o: .22 }).banda(a - v.d, a + v.d, L - 3, L + 3, { f: ok ? '#1B7F4B' : plano.R, o: .16 }).f(f, { s: plano.K }).f(f, { s: ok ? '#1B7F4B' : plano.R, w: 7, de: a - v.d, a: a + v.d }).pt(a, L, { h: 1 }).svg(); },
  datos: v => [[r`Salida entre`, plano.num(L - m * v.d) + ' y ' + plano.num(L + m * v.d)], ['Permitido', plano.num(L - ep) + ' a ' + plano.num(L + ep)]],
  ok: v => Math.abs(v.d - sol) < 1e-9, sol: { d: sol }, pista: 'Si la curva sale de la franja gris, baja delta. Si queda espacio, súbela.',
  e: r`La salida cambia ` + m + r` veces lo que cambia la entrada, así que $\delta = \frac{\eps}{` + m + r`} = ` + sol + '$.'
}))) },
{ nombre: "Lee el destino", insignia: "Observador", resumen: "Lee límites en gráficas y tablas.",
  guia: "Mira hacia dónde va la curva, no dónde está el punto relleno.",
  montar: calcular([
  { vista: () => plano({x:[-1,5],y:[-1,6],w:600,h:380,px:1,py:1,alt:'Recta con hueco en (2, 3) y punto relleno en (2, 5)'}).f(x=>x+1).pt(2,3,{h:1,f:plano.R}).pt(2,5).svg(), "t":"Un punto fuera de lugar","pide":"¿Cuánto vale $\\lim_{x \\to 2} f(x)$?","r":3,"tol":0.001,"pista":"El punto relleno es $f(2)$, no el límite.","e":"La curva se acerca a 3 por ambos lados, aunque $f(2) = 5$."},
  { vista: () => INSUCO.tabla([['x','f(x)'],['0.9','5.81'],['0.99','5.9801'],['0.999','5.998001'],['1.001','6.002001'],['1.01','6.0201'],['1.1','6.21']]), "t":"Una tabla","pide":"¿A qué valor se acerca $f(x)$ cuando $x \\to 1$?","r":6,"tol":0.0001,"pista":"Compara lo que ocurre antes y después de 1.","e":"Los valores de ambos lados se acercan a $6$."},
  { vista: "$f(x) = \\frac{x^2 - 49}{x - 7}$", grande: 1, "t":"Un hueco","pide":"¿Cuánto vale $\\lim_{x \\to 7} f(x)$?","r":14,"tol":0.001,"pista":"Factoriza la diferencia de cuadrados.","e":"Para $x \\ne 7$, $f(x) = x + 7$, que tiende a $14$."},
  { vista: "$f(x) = 8x$ $\\eps = 0.04$", grande: 1, "t":"La respuesta exacta","pide":"¿Cuál es la mayor $\\delta$ que funciona?","r":0.005,"tol":0.00001,"pista":"La salida cambia 8 veces más que la entrada.","e":"$\\delta = \\frac{0.04}{8} = 0.005$."}
]) },
{ nombre: "Redacta la prueba", insignia: "Demostrador", resumen: "Ordena demostraciones con épsilon y delta.",
  guia: "En la primera secuencia buscas delta. En la segunda redactas la prueba.",
  montar: ordenar([
  { "t": "Busca $\\delta$ para $\\lim_{x \\to 3} (4x - 5) = 7$", "inicio": "Se quiere $\\abs{f(x) - 7} < \\eps$.", "fin": "Encontraste $\\delta = \\frac{\\eps}{4}$.", "pista": "Escribe primero la distancia entre la función y el límite.", "pasos": [ { "n": "$\\abs{(4x - 5) - 7} < \\eps$", "e": "Es la condición sobre la salida." }, { "n": "$\\abs{4x - 12} < \\eps$", "e": "Se reducen los números." }, { "n": "$4\\abs{x - 3} < \\eps$", "e": "Al factorizar aparece la distancia de la entrada." }, { "n": "$\\abs{x - 3} < \\frac{\\eps}{4}$", "e": "Esta es la delta que buscabas." } ]
  },
  { "t": "Escribe la demostración", "inicio": "Ahora se va de la entrada a la salida.", "fin": "Queda demostrado.", "pista": "Toda prueba empieza con un épsilon cualquiera.", "pasos": [ { "n": "Dado $\\eps > 0$, elige $\\delta = \\frac{\\eps}{4}$", "e": "Se responde al reto con una regla que sirve para todo épsilon." }, { "n": "Supón que $0 < \\abs{x - 3} < \\delta$", "e": "Es la condición sobre la entrada." }, { "n": "Entonces $\\abs{(4x - 5) - 7} = 4\\abs{x - 3} < 4\\delta$", "e": "Se usa la suposición." }, { "n": "Y $4\\delta = \\eps$, así que $\\abs{f(x) - 7} < \\eps$", "e": "La salida cumple la tolerancia." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en límites", resumen: "Seis preguntas sobre el significado del límite.",
  guia: "Recuerda que el límite describe una tendencia.",
  montar: cuestionario([
  { "q": "En la frase «para todo $\\eps$ existe un $\\delta$», ¿quién elige primero?", "o": [ "Quien propone $\\eps$", "Quien propone $\\delta$", "Los dos a la vez", "No importa el orden" ], "e": "Primero se fija la tolerancia de salida y después se responde con la de entrada."
  },
  { "q": "¿Por qué se escribe $0 < \\abs{x - a}$?", "o": [ "Para que $x$ nunca sea $a$", "Para que $x$ sea positiva", "Para que $a$ sea positiva", "Para que $\\delta$ no sea cero" ], "e": "Excluye $x = a$. El límite no depende del valor en el punto."
  },
  { "q": "Si una $\\delta$ funciona para cierto $\\eps$, una $\\delta$ más pequeña:", "o": [ "También funciona", "Deja de funcionar", "Funciona solo si $f$ es lineal", "Cambia el límite" ], "e": "Restringir más la entrada no puede empeorar la salida."
  },
  { "q": "$\\sen\\p{\\frac{\\pi}{x}}$ vale 0 en $x = 0.1, 0.01, 0.001$. ¿Su límite en 0 es 0?", "o": [ "No, porque oscila sin asentarse", "Sí, la tabla lo demuestra", "Sí, porque el seno es continuo", "No, porque crece sin cota" ], "e": "Entre esos puntos la función sigue oscilando de $-1$ a $1$. La tabla engañó."
  },
  { "q": "$\\lim_{x \\to 4} f(x) = 9$ y $f(4)$ no existe. Esto:", "o": [ "Es perfectamente posible", "Es una contradicción", "Obliga a que $f(4) = 9$", "Significa que el límite es 0" ], "e": "El límite solo usa valores cercanos a 4."
  },
  { "q": "¿Puede una función tener dos límites distintos en el mismo punto?", "o": [ "No, si existe es único", "Sí, uno por cada lado", "Sí, si es continua", "Sí, si es racional" ], "e": "Si se acerca a dos valores diferentes, el límite no existe. Cuando existe, es único."
  }
]) }
  ]
});
