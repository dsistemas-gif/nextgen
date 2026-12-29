/* Actividad 6.2: Constructor de áreas. Matemáticas II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.2', unidad: "Unidad VI. Integrales y el teorema fundamental", tema: "La integral definida", titulo: "Constructor de áreas",
  intro: "Con rectángulos puedes medir casi cualquier cosa: el área de un lago, el agua de un tanque o la distancia de un viaje. Usa los suficientes.",
  logro: "Entiendes la integral como una suma que se vuelve exacta.",
  niveles: [
{ nombre: "Suma rectángulos", insignia: "Constructor", resumen: "Aumenta la cantidad hasta lograr la precisión.",
  guia: "Mueve el número de rectángulos y observa el error respecto al valor exacto.",
  montar: laboratorio([[r`$\int_{0}^{2} x^2\,dx$ con error menor que 0.1, por la derecha`, x => x * x, 0, 2, 8 / 3, .1, 60, 45, 1, r`Con extremos derechos el error es casi $\frac{4}{n}$. Hacen falta más de 40 rectángulos.`],
 [r`$\int_{0}^{2} x^2\,dx$ con error menor que 0.01, con puntos medios`, x => x * x, 0, 2, 8 / 3, .01, 60, 10, .5, 'Con el punto medio de cada base bastan 9 rectángulos. Elegir bien el punto ahorra muchísimo trabajo.'],
 [r`$\int_{0}^{\pi} \sen x\,dx$ con error menor que 0.01, con puntos medios`, Math.sin, 0, Math.PI, 2, .01, 40, 12, .5, 'El valor exacto es 2. Unos 10 rectángulos son suficientes.']
].map(([t, f, a, b, ex, tol, max, s, c, e]) => { const S = n => { let z = 0; const d = (b - a) / n; for (let i = 0; i < n; i++) z += f(a + (i + c) * d) * d; return z; }; return { t, guia: 'Usa los que necesites, sin exagerar.', ctl: [{ k: 'n', n: 'Rectángulos', min: 1, max, paso: 1, ini: 2 }],
  dib: v => { const g = plano({ x: [a - .15, b + .2], y: [-.2, Math.max(f(b), 1) * 1.15], w: 640, h: 420, alt: 'Rectángulos bajo una curva' }), d = (b - a) / v.n; for (let i = 0; i < v.n; i++) g.rect(a + i * d, a + (i + 1) * d, f(a + (i + c) * d)); return g.f(f, { s: plano.K, de: a, a: b }).svg(); },
  datos: v => [['Suma', S(v.n)], ['Valor exacto', ex], ['Error', Math.abs(S(v.n) - ex)]], ok: v => Math.abs(S(v.n) - ex) < tol, sol: { n: s }, pista: 'El error baja al aumentar los rectángulos.', e }; })) },
{ nombre: "Áreas con signo", insignia: "Geómetra", resumen: "Calcula integrales con figuras conocidas.",
  guia: "Lo que está debajo del eje resta.",
  montar: calcular([
  { vista: "$\\int_{2}^{9} 4\\,dx$", grande: 1, "t":"Un rectángulo","pide":"¿Cuánto vale?","r":28,"tol":0.001,"pista":"Base por altura.","e":"La base mide $9 - 2 = 7$ y la altura 4: $28$."},
  { vista: () => plano({x:[-1,7],y:[-1,7],w:600,h:380,px:1,py:1,alt:'Recta de (0, 0) a (6, 6) con área sombreada'}).area(x=>x,0,6).f(x=>x,{de:0,a:6}).svg(), "t":"Un triángulo","pide":"$\\int_{0}^{6} x\\,dx$","r":18,"tol":0.001,"pista":"Área de un triángulo.","e":"$\\frac{6 \\cdot 6}{2} = 18$."},
  { vista: () => plano({x:[-1,6],y:[-4,4],w:600,h:380,px:1,py:1,alt:'Recta 3 − x entre 0 y 5'}).area(x=>3-x,0,3).area(x=>3-x,3,5,{f:plano.K}).f(x=>3-x,{de:0,a:5}).svg(), "t":"Arriba y abajo","pide":"$\\int_{0}^{5} (3 - x)\\,dx$","r":2.5,"tol":0.001,"pista":"Triángulo de arriba menos triángulo de abajo.","e":"$\\frac{3 \\cdot 3}{2} - \\frac{2 \\cdot 2}{2} = 4.5 - 2 = 2.5$."},
  { vista: "$\\int_{-2}^{2} \\sqrt{4 - x^2}\\,dx$", grande: 1, "t":"Un semicírculo","pide":"Escribe el valor con dos decimales","r":6.283,"tol":0.01,"pista":"Es la mitad de un círculo de radio 2.","e":"$\\frac{\\pi \\cdot 2^2}{2} = 2\\pi \\approx 6.28$."}
]) },
{ nombre: "¿Qué se acumula?", insignia: "Intérprete", resumen: "Relaciona cada integral con su significado.",
  guia: "Multiplica las unidades de la función por las de la variable.",
  montar: clasificar([
  { "n": "Una distancia", "d": "Metros o kilómetros"
  },
  { "n": "Un volumen", "d": "Litros o metros cúbicos"
  },
  { "n": "Una energía", "d": "Kilowatts hora"
  },
  { "n": "Dinero", "d": "Pesos"
  }
], [
  { "t": "Velocidad en km/h respecto a horas", "g": 0, "e": "km/h por h da km."
  },
  { "t": "Ritmo de un corredor en m/s respecto a segundos", "g": 0, "e": "m/s por s da m."
  },
  { "t": "Caudal de una llave en L/min respecto a minutos", "g": 1, "e": "L/min por min da L."
  },
  { "t": "Lluvia recogida por un techo en m³/h respecto a horas", "g": 1, "e": "m³/h por h da m³."
  },
  { "t": "Potencia de un refrigerador en kW respecto a horas", "g": 2, "e": "kW por h da kWh."
  },
  { "t": "Potencia de un panel solar en kW respecto a horas", "g": 2, "e": "Es lo que produce durante el día."
  },
  { "t": "Costo marginal en §/pieza respecto a piezas", "g": 3, "e": "§/pieza por pieza da pesos."
  },
  { "t": "Ingreso diario en §/día respecto a días", "g": 3, "e": "§/día por día da pesos."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en integral definida", resumen: "Seis preguntas sobre sumas y propiedades.",
  guia: "Haz un dibujo rápido.",
  montar: cuestionario([
  { "q": "Si $f$ es creciente, la suma con extremos derechos:", "o": [ "Da de más", "Da de menos", "Es exacta", "Da cero" ], "e": "Cada rectángulo tiene la mayor altura de su tramo."
  },
  { "q": "$\\int_{3}^{3} f(x)\\,dx$ es:", "o": [ "$0$", "$3$", "$f(3)$", "No existe" ], "e": "Un intervalo de ancho cero no encierra área."
  },
  { "q": "Si $\\int_{1}^{6} f = 20$, entonces $\\int_{6}^{1} f$ es:", "o": [ "$-20$", "$20$", "$0$", "$\\frac{1}{20}$" ], "e": "Al invertir los límites cambia el signo."
  },
  { "q": "El valor promedio de $f$ en $[0, 5]$, si $\\int_{0}^{5} f = 35$, es:", "o": [ "$7$", "$35$", "$175$", "$5$" ], "e": "Se divide entre la longitud del intervalo."
  },
  { "q": "Una integral definida da 0. ¿Qué se puede concluir?", "o": [ "El área de arriba compensa a la de abajo", "La función es siempre 0", "No hay área", "Hubo un error" ], "e": "La parte positiva y la negativa pueden cancelarse."
  },
  { "q": "Si duplicas los rectángulos, cada base mide:", "o": [ "La mitad", "El doble", "Lo mismo", "La cuarta parte" ], "e": "$\\Delta x = \\frac{b - a}{n}$."
  }
]) }
  ]
});
