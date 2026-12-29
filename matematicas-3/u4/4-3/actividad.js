/* Actividad 4.3: Tensa el cable. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.3', unidad: "Unidad IV. Aplicaciones de la integral definida", tema: "Longitud de arco y áreas de superficies de revolución", titulo: "Tensa el cable",
  intro: "¿Cuántos metros de cable se necesitan entre dos postes? La línea recta se queda corta. Hoy lo calcularás como los ingenieros.",
  logro: "Usas la fórmula de longitud de arco y sabes cuándo aplicarla.",
  niveles: [
{ nombre: "Del segmento al cable", insignia: "Liniero", resumen: "Ajusta los controles hasta lograr la medida.",
  guia: "La longitud de una curva es el límite de la longitud de sus cuerdas.",
  montar: laboratorio([{ t: 'Aproxima la longitud de una onda del seno con un error menor que 0.05', guia: 'Aumenta el número de cuerdas.', ctl: [{ k: 'n', n: 'Número de cuerdas', min: 1, max: 24, paso: 1, ini: 2 }],
  dib: v => { const g = plano({ x: [-.3, 6.6], y: [-1.6, 1.6], w: 640, h: 330, px: 1, py: 1, alt: 'Onda aproximada con segmentos' }).f(Math.sin, { de: 0, a: 6.2832, s: plano.G, w: 3 }); for (let i = 0; i < v.n; i++) { const a = i * 6.28319 / v.n, b = (i + 1) * 6.28319 / v.n; g.seg(a, Math.sin(a), b, Math.sin(b), { s: plano.R, w: 3 }).pt(b, Math.sin(b), { r: 4 }); } return g.svg(); },
  datos: v => { let s = 0; for (let i = 0; i < v.n; i++) s += Math.hypot(6.28319 / v.n, Math.sin((i + 1) * 6.28319 / v.n) - Math.sin(i * 6.28319 / v.n)); return [['Suma de cuerdas', s], ['Longitud exacta', 7.6404], ['Error', 7.6404 - s]]; }, ok: v => { let s = 0; for (let i = 0; i < v.n; i++) s += Math.hypot(6.28319 / v.n, Math.sin((i + 1) * 6.28319 / v.n) - Math.sin(i * 6.28319 / v.n)); return 7.6404 - s < .05; }, sol: { n: 16 }, pista: 'Con más cuerdas la suma siempre aumenta y se acerca a la longitud.', e: r`La longitud es $\int_0^{2\pi} \sqrt{1 + \cos^2 x}\,dx \approx 7.640$. No tiene fórmula elemental y se calcula con métodos numéricos.` },
 { t: 'Cuelga un cable entre postes a 40 m para que baje 6 m, con un margen de 0.2 m', guia: 'El parámetro a mide la tensión: un valor grande da un cable más tenso.', ctl: [{ k: 'a', n: 'Parámetro a (m)', min: 12, max: 60, paso: 1, ini: 15 }], C: 1, ok: v => Math.abs(v.a * (Math.cosh(20 / v.a) - 1) - 6) <= .2, sol: { a: 34 }, pista: 'El cable está demasiado flojo. Aumenta la tensión.', e: r`El cable sigue la curva $y = \frac{a}{2}\p{e^{x/a} + e^{-x/a}}$, llamada catenaria. Con $a = 34$ m baja 6.05 m.` },
 { t: 'Tienes 44 m de cable. Ajusta la curva para usarlo todo, con un margen de 0.2 m', guia: 'Los postes siguen separados 40 m.', ctl: [{ k: 'a', n: 'Parámetro a (m)', min: 12, max: 60, paso: 1, ini: 50 }], C: 1, ok: v => Math.abs(2 * v.a * Math.sinh(20 / v.a) - 44) <= .2, sol: { a: 26 }, pista: 'Un cable más flojo es más largo.', e: r`La longitud es $a\p{e^{20/a} - e^{-20/a}}$. Con $a = 26$ m mide 44.1 m.` }
].map(o => o.C ? { ...o, dib: v => { const c = x => 32 + v.a * (Math.cosh(x / v.a) - Math.cosh(20 / v.a)); return plano({ x: [-24, 24], y: [0, 36], w: 640, h: 487, px: 10, py: 10, alt: 'Cable entre dos postes' }).seg(-20, 0, -20, 32, { w: 8 }).seg(20, 0, 20, 32, { w: 8 }).seg(-20, 32, 20, 32, { d: 1, s: plano.G }).f(c, { de: -20, a: 20 }).svg(); }, datos: v => [['Descenso (m)', v.a * (Math.cosh(20 / v.a) - 1)], ['Longitud (m)', 2 * v.a * Math.sinh(20 / v.a)]] } : o)) },
{ nombre: "¿Qué necesitas medir?", insignia: "Presupuestista", resumen: "Distingue longitud, superficie y volumen.",
  guia: "Piensa en qué unidad se compra el material.",
  montar: clasificar([
  { "n": "Longitud", "d": "Se mide en metros"
  },
  { "n": "Superficie", "d": "Se mide en metros cuadrados"
  },
  { "n": "Volumen", "d": "Se mide en metros cúbicos o litros"
  }
], [
  { "t": "Cable para un puente colgante", "g": 0, "e": "Es la longitud de una curva."
  },
  { "t": "Cinta para el borde de una pista curva", "g": 0, "e": "Se recorre el contorno."
  },
  { "t": "Distancia que recorre un dron en una espiral", "g": 0, "e": "Es una longitud de arco."
  },
  { "t": "Pintura para un domo", "g": 1, "e": "Se cubre por fuera."
  },
  { "t": "Lámina para una chimenea cónica", "g": 1, "e": "Es el área lateral."
  },
  { "t": "Etiqueta que envuelve una botella curva", "g": 1, "e": "Es una superficie de revolución."
  },
  { "t": "Agua que cabe en un tinaco", "g": 2, "e": "Es capacidad."
  },
  { "t": "Concreto para una columna torneada", "g": 2, "e": "Se llena el interior."
  }
]) },
{ nombre: "Mide y presupuesta", insignia: "Calculista", resumen: "Calcula longitudes y superficies.",
  guia: "La fórmula de longitud es $\\int_a^b \\sqrt{1 + \\c{f'(x)}^2}\\,dx$.",
  montar: calcular([
  { vista: "$y = \\frac{4x}{3}$, de $x = 0$ a $x = 3$", "t":"Comprueba con una recta","pide":"¿Cuánto mide?","r":5,"tol":0.001,"pista":"La derivada es $\\frac{4}{3}$.","e":"$\\int_0^3 \\sqrt{1 + \\frac{16}{9}}\\,dx = 3 \\cdot \\frac{5}{3} = 5$, igual que con Pitágoras."},
  { vista: "$y = \\frac{2}{3}x^{3/2}$, de $x = 0$ a $x = 3$", "t":"Curva con raíz","pide":"Escribe la longitud con dos decimales","r":4.67,"tol":0.01,"pista":"$1 + (\\sqrt{x})^2 = 1 + x$.","e":"$\\int_0^3 \\sqrt{1 + x}\\,dx = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$."},
  { vista: "Un cono tiene radio de 3 dm y generatriz de 5 dm.", "t":"Pantalla cónica","pide":"¿Cuántos dm² de tela lleva su área lateral? Usa dos decimales","r":47.12,"tol":0.02,"pista":"El área lateral es $\\pi rL$.","e":"$\\pi \\cdot 3 \\cdot 5 = 15\\pi \\approx 47.12$."},
  { vista: "Una esfera de radio 5 m se corta con dos planos paralelos separados 2 m.", "t":"Franja de una esfera","pide":"¿Cuántos m² mide la franja? Usa dos decimales","r":62.83,"tol":0.02,"pista":"En la esfera, $R\\sqrt{1 + (f')^2}$ es constante.","e":"El área es $2\\pi \\cdot 5 \\cdot 2 = 20\\pi$, sin importar dónde se corte."}
]) },
{ nombre: "Reto final", insignia: "Maestría en curvas", resumen: "Seis preguntas para cerrar la unidad.",
  guia: "Revisa si la pregunta pide longitud, área o volumen.",
  montar: cuestionario([
  { "q": "El término $\\sqrt{1 + (f')^2}\\,dx$ viene de:", "o": [ "El teorema de Pitágoras", "La regla de la cadena", "La ley de senos", "El área de un círculo" ], "e": "$\\sqrt{dx^2 + dy^2}$ es una hipotenusa pequeña."
  },
  { "q": "El área de la superficie al girar $f$ sobre el eje $x$ es:", "o": [ "$2\\pi\\int_a^b f\\sqrt{1 + (f')^2}\\,dx$", "$\\pi\\int_a^b f^2\\,dx$", "$2\\pi\\int_a^b f\\,dx$", "$\\int_a^b \\sqrt{1 + (f')^2}\\,dx$" ], "e": "Circunferencia por longitud inclinada."
  },
  { "q": "Al aumentar el número de cuerdas, la suma de sus longitudes:", "o": [ "Crece hacia la longitud exacta", "Disminuye hacia cero", "Crece sin límite", "No cambia" ], "e": "Un segmento es el camino más corto entre dos puntos."
  },
  { "q": "Un cable colgante entre dos postes forma:", "o": [ "Una catenaria", "Una circunferencia", "Una elipse", "Una recta" ], "e": "Se parece a una parábola, pero no lo es."
  },
  { "q": "La longitud de $f(x) = 7$, de $x = 2$ a $x = 10$, es:", "o": [ "8", "7", "56", "15" ], "e": "Es un segmento horizontal."
  },
  { "q": "¿Por qué se usan métodos numéricos con muchas longitudes de arco?", "o": [ "No hay antiderivada elemental", "La longitud no existe", "La fórmula es falsa", "La curva no es continua" ], "e": "La raíz casi nunca se simplifica."
  }
]) }
  ]
});
