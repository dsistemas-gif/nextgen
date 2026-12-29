/* Actividad 1.5: Doma la parábola. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.5', unidad: "Unidad I. Números reales y funciones", tema: "Gráficas y transformaciones", titulo: "Doma la parábola",
  intro: "Tienes tres controles y una curva rebelde. Haz que coincida con la curva gris y aprende qué hace cada parámetro.",
  logro: "Lees una fórmula y ves su gráfica antes de dibujarla.",
  niveles: [
{ nombre: "Iguala la curva", insignia: "Domador", resumen: "Ajusta a, h y k en tres retos.",
  guia: "La curva gris es la meta. Mueve los controles hasta que la roja quede encima.",
  montar: laboratorio([[2, -1, -3, 'Observa primero el vértice y después lo angosta que es.'], [-1, 2, 4, 'Esta abre hacia abajo.'], [-.5, -2, 3, 'Es más ancha que la básica y está reflejada.']].map(([a, h, k, guia]) => ({
  t: 'Forma y = a(x − h)² + k', guia, ctl: [{ k: 'a', n: 'a, estira o refleja', min: -3, max: 3, paso: .5, ini: 1 }, { k: 'h', n: 'h, mueve a los lados', min: -4, max: 4, paso: 1, ini: 0 }, { k: 'k', n: 'k, sube o baja', min: -5, max: 5, paso: 1, ini: 0 }],
  dib: v => plano({ x: [-6, 6], y: [-6, 6], w: 640, h: 460, px: 1, py: 1, alt: 'Curva objetivo y tu curva' }).f(x => a * (x - h) ** 2 + k, { s: '#A9ABB0', w: 9 }).f(x => v.a * (x - v.h) ** 2 + v.k).pt(v.h, v.k).svg(),
  datos: v => [['Vértice', '(' + plano.num(v.h) + ', ' + plano.num(v.k) + ')'], ['Abre hacia', v.a > 0 ? 'arriba' : v.a < 0 ? 'abajo' : 'es una recta']],
  ok: v => v.a === a && v.h === h && v.k === k, sol: { a, h, k }, pista: 'Coloca primero el vértice con h y k. Luego ajusta a.', e: 'El vértice está en (' + plano.num(h) + ', ' + plano.num(k) + ') y a = ' + plano.num(a) + ' decide la apertura.'
}))) },
{ nombre: "¿Qué le hizo a la curva?", insignia: "Lector de fórmulas", resumen: "Clasifica el efecto de cada cambio.",
  guia: "Lo que está fuera de f actúa en vertical. Lo que está dentro, en horizontal.",
  montar: clasificar([
  { "n": "Sube o baja", "d": "Desplazamiento vertical"
  },
  { "n": "Va a los lados", "d": "Desplazamiento horizontal"
  },
  { "n": "Estira o comprime", "d": "Cambia el tamaño"
  },
  { "n": "Refleja", "d": "Imagen de espejo"
  }
], [
  { "t": "$f(x) - 7$", "g": 0, "e": "Resta 7 a cada salida: baja 7."
  },
  { "t": "$\\sen x + 2$", "g": 0, "e": "La onda completa sube 2."
  },
  { "t": "$f(x + 5)$", "g": 1, "e": "Se mueve 5 a la izquierda."
  },
  { "t": "$\\sqrt{x - 2}$", "g": 1, "e": "La raíz ahora empieza en $x = 2$."
  },
  { "t": "$4f(x)$", "g": 2, "e": "Cada altura se multiplica por 4."
  },
  { "t": "$f\\p{\\frac{x}{3}}$", "g": 2, "e": "Se estira en horizontal por 3."
  },
  { "t": "$-f(x)$", "g": 3, "e": "Refleja respecto al eje $x$."
  },
  { "t": "$f(-x)$", "g": 3, "e": "Refleja respecto al eje $y$."
  }
]) },
{ nombre: "Lee la gráfica", insignia: "Cartógrafo", resumen: "Obtén parámetros a partir de una gráfica.",
  guia: "Usa los puntos marcados.",
  montar: calcular([
  { vista: () => plano({x:[-2,6],y:[-2,8],w:600,h:400,alt:'Parábola con vértice (2, −1) que pasa por (4, 7)'}).f(x=>2*(x-2)**2-1).pt(2,-1,{t:'(2, −1)'}).pt(4,7,{t:'(4, 7)'}).svg(), "t":"¿Cuánto vale a?","pide":"Escribe $a$ en $y = a(x - 2)^2 - 1$","r":2,"tol":0.001,"pista":"Sustituye el punto $(4, 7)$ y despeja.","e":"$7 = 4a - 1$, entonces $a = 2$."},
  { vista: () => plano({x:[-.5,7],y:[-4,6],w:600,h:380,alt:'Onda que oscila entre −2 y 4'}).f(x=>3*Math.sin(x)+1).pt(Math.PI/2,4,{t:'máximo 4'}).pt(3*Math.PI/2,-2,{t:'mínimo −2'}).svg(), "t":"Una onda","pide":"¿Cuál es la amplitud?","r":3,"tol":0.001,"pista":"Es la mitad de la distancia entre máximo y mínimo.","e":"$\\frac{4 - (-2)}{2} = 3$."},
  { vista: () => plano({x:[-6,4],y:[-2,7],w:600,h:380,alt:'Valor absoluto con vértice en (−1, 2)'}).f(x=>Math.abs(x+1)+2).pt(-1,2,{t:'(−1, 2)'}).svg(), "t":"Una punta","pide":"Escribe $h$ en $y = \\abs{x - h} + 2$","r":-1,"tol":0.001,"pista":"El vértice está en $x = h$.","e":"El vértice está en $x = -1$. La fórmula queda $\\abs{x + 1} + 2$."},
  { vista: "El punto $(2, 5)$ está en $f$. Ahora se grafica $g(x) = 3f(x) - 4$.", "t":"Un punto que viaja","pide":"¿Qué altura tiene $g$ en $x = 2$?","r":11,"tol":0.001,"pista":"Multiplica la altura por 3 y resta 4.","e":"$3 \\cdot 5 - 4 = 11$."}
]) },
{ nombre: "Reto final", insignia: "Maestría gráfica", resumen: "Seis preguntas sobre transformaciones.",
  guia: "Dibuja un boceto si lo necesitas.",
  montar: cuestionario([
  { "q": "Respecto a $x^2$, la gráfica de $(x + 6)^2$ está:", "o": [ "6 a la izquierda", "6 a la derecha", "6 arriba", "6 abajo" ], "e": "El vértice ocurre donde $x + 6 = 0$, en $x = -6$."
  },
  { "q": "En $\\sqrt{3x - 12}$, el desplazamiento horizontal es:", "o": [ "4", "12", "3", "$-12$" ], "e": "$3x - 12 = 3(x - 4)$: el inicio está en $x = 4$."
  },
  { "q": "El periodo de $\\sen\\p{\\frac{x}{2}}$ es:", "o": [ "$4\\pi$", "$\\pi$", "$2\\pi$", "$\\frac{\\pi}{2}$" ], "e": "$\\frac{2\\pi}{1/2} = 4\\pi$. La onda se estira."
  },
  { "q": "¿Qué fórmula refleja y luego sube 3?", "o": [ "$-f(x) + 3$", "$-(f(x) + 3)$", "$f(-x + 3)$", "$3f(-x)$" ], "e": "El signo multiplica a la función y el 3 se suma al final."
  },
  { "q": "$y = 0.2x^2$ comparada con $y = x^2$ es:", "o": [ "Más ancha", "Más angosta", "Igual", "Está reflejada" ], "e": "Multiplicar por un número entre 0 y 1 reduce las alturas."
  },
  { "q": "¿Cuál es el punto más alto de $y = -2(x - 5)^2 + 8$?", "o": [ "$(5, 8)$", "$(-5, 8)$", "$(5, -8)$", "$(8, 5)$" ], "e": "Como $a < 0$, el vértice $(5, 8)$ es el máximo."
  }
]) }
  ]
});
