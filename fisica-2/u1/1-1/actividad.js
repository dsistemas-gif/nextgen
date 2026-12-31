/* Actividad 1.1: El laboratorio de las fuerzas. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.1', unidad: "Unidad I. Electrostática", tema: "Ley de Coulomb y propiedades de la carga eléctrica", titulo: "El laboratorio de las fuerzas",
  intro: "Aquí puedes hacer lo que un laboratorio real no permite: colocar cargas exactas y ver la fuerza en cada una.",
  logro: "Predices cómo cambia la fuerza eléctrica, sumas fuerzas y reconoces cómo se carga un objeto.",
  niveles: [
{ nombre: "Mesa de cargas", insignia: "Domador de cargas", resumen: "Ajusta distancia y carga para lograr la fuerza pedida.",
  guia: "La flecha roja muestra la fuerza. Mueve el control y observa.",
  montar: laboratorio([{ t: r`Separa $+2$ µC y $+3$ µC hasta que se repelan con 0.60 N`, guia: 'Si la distancia se duplica, la fuerza baja a la cuarta parte.', ctl: [{ k: 'r', n: 'Distancia (cm)', min: 10, max: 60, paso: 5, ini: 15 }],
  dib: v => { const a = 320 - v.r * 3.2, b = 320 + v.r * 3.2, F = .054 / (v.r / 100) ** 2, l = Math.min(100, 12 + 26 * F); return fis.svg(640, 240, fis.ln(a, 130, b, 130, fis.L, 3, 1) + fis.fl(a, 130, Math.max(4, a - l - 18), 130, fis.R, 6) + fis.fl(b, 130, Math.min(636, b + l + 18), 130, fis.R, 6) + fis.q(a, 130, 1, 20) + fis.q(b, 130, 1, 20) + fis.t(a, 90, '+2 µC') + fis.t(b, 90, '+3 µC') + fis.t(320, 170, v.r + ' cm', { c: fis.G }), 'Dos cargas positivas que se repelen'); },
  datos: v => [['Fuerza (N)', .054 / (v.r / 100) ** 2], ['Fuerza pedida (N)', .6]], ok: v => Math.abs(.054 / (v.r / 100) ** 2 - .6) < .001, sol: { r: 30 }, pista: 'Con 15 cm la fuerza es cuatro veces mayor que la pedida.', e: r`$F = \frac{(9 \times 10^9)(6 \times 10^{-12})}{0.30^2} = 0.60$ N.` },
 { t: r`Encuentra el punto donde la carga de prueba queda en equilibrio entre $+4$ µC y $+1$ µC`, guia: 'Las dos cargas empujan a la de prueba en sentidos opuestos.', ctl: [{ k: 'x', n: 'Posición de la carga de prueba (cm)', min: 5, max: 25, paso: 1, ini: 8 }],
  dib: v => { const X = x => 80 + x * 16, f = 4 / v.x ** 2, g = 1 / (30 - v.x) ** 2, z = (f - g) * 1800, l = Math.sign(z) * Math.min(110, Math.abs(z)); return fis.svg(640, 230, fis.ln(X(0), 120, X(30), 120, fis.L, 3) + fis.q(X(0), 120, 1, 26) + fis.q(X(30), 120, 1, 17) + fis.t(X(0), 76, '+4 µC') + fis.t(X(30), 76, '+1 µC') + fis.fl(X(v.x), 120, X(v.x) + l, 120, fis.K, 6) + fis.q(X(v.x), 120, 1, 13) + fis.t(X(v.x), 170, 'prueba', { c: fis.G }), 'Carga de prueba entre dos cargas positivas'); },
  datos: v => [['Empuje relativo de +4 µC', 400 / v.x ** 2], ['Empuje relativo de +1 µC', 100 / (30 - v.x) ** 2]], ok: v => v.x === 20, sol: { x: 20 }, pista: 'La carga mayor debe quedar más lejos. ¿Cuántas veces más?', e: r`$\frac{4}{x^2} = \frac{1}{(30 - x)^2}$ da $x = 20$ cm: el doble de lejos de la carga cuatro veces mayor.` },
 { t: 'Logra que la fuerza total apunte exactamente en diagonal, a 45°', guia: 'La carga de la derecha mide +4 µC y está a 40 cm. Ajusta la de arriba, que está a 20 cm.', ctl: [{ k: 'q', n: 'Carga de arriba (µC)', min: .5, max: 4, paso: .5, ini: 3 }],
  dib: v => { const x = 250, y = 230, a = 70, b = 70 * v.q, k = Math.min(1, 190 / b); return fis.svg(640, 460, fis.fl(x, y, x - a * k, y, fis.K, 5) + fis.fl(x, y, x, y + b * k, fis.K, 5) + fis.fl(x, y, x - a * k, y + b * k, fis.R, 7) + fis.q(x, y, 1) + fis.q(x + 280, y, 1, 24) + fis.q(x, y - 140, 1, 12 + 4 * Math.sqrt(v.q)) + fis.t(x + 280, y - 40, '+4 µC a 40 cm') + fis.t(x + 40, y - 134, '+' + v.q + ' µC a 20 cm', { a: 'start' }) + fis.t(x - a * k - 14, y + b * k - 4, 'F', { c: fis.R, z: 26, a: 'end' }), 'Suma de dos fuerzas perpendiculares'); },
  datos: v => [['Fuerza horizontal relativa', 1], ['Fuerza vertical relativa', v.q], ['Ángulo (grados)', Math.atan(v.q) * 180 / Math.PI]], ok: v => v.q === 1, sol: { q: 1 }, pista: 'Para 45° las dos fuerzas deben medir lo mismo. La de arriba está a la mitad de distancia.', e: r`$\frac{4}{0.40^2} = \frac{q}{0.20^2}$ da $q = 1$ µC. Acercar una carga a la mitad equivale a multiplicarla por cuatro.` }]) },
{ nombre: "¿Cómo se cargó?", insignia: "Detective estático", resumen: "Reconoce el mecanismo de carga en cada situación.",
  guia: "Pregúntate si hubo frotamiento, contacto o solo cercanía.",
  montar: clasificar([
  { "n": "Frotamiento", "d": "Dos materiales se rozan e intercambian electrones"
  },
  { "n": "Contacto", "d": "Un objeto cargado toca a otro"
  },
  { "n": "Inducción", "d": "Las cargas se redistribuyen sin contacto"
  }
], [
  { "t": "Tu cabello se levanta al quitarte un suéter", "g": 0, "e": "La tela y el cabello intercambian electrones al rozar."
  },
  { "t": "Un globo frotado con lana", "g": 0, "e": "El globo gana electrones de la lana."
  },
  { "t": "Una esfera metálica neutra toca a otra cargada y se queda con parte de la carga", "g": 1, "e": "La carga se reparte al tocarse."
  },
  { "t": "Tocas la cúpula de un generador y tu cabello se eriza", "g": 1, "e": "La carga pasa a tu cuerpo por contacto."
  },
  { "t": "Una barra cargada atrae pedacitos de papel neutro sin tocarlos", "g": 2, "e": "Las cargas del papel se reacomodan."
  },
  { "t": "Acercas una barra a un metal, lo conectas un momento a tierra y retiras la conexión", "g": 2, "e": "El metal queda cargado sin haber sido tocado por la barra."
  },
  { "t": "La base de una nube cargada atrae cargas opuestas en el suelo", "g": 2, "e": "La nube no toca el suelo."
  }
]) },
{ nombre: "Calculadora de Coulomb", insignia: "Precisión en microcoulombs", resumen: "Resuelve cuatro situaciones con la ley de Coulomb.",
  guia: "Usa $k = 9 \\times 10^9$ N·m²/C². Convierte microcoulombs y centímetros antes de sustituir.",
  montar: calcular([
  { vista: "$q_1 = +4$ µC, $q_2 = -5$ µC, $r = 0.30$ m", "t":"Dos esferas","pide":"¿Qué magnitud tiene la fuerza, en newtons?","r":2,"tol":0.02,"pista":"$F = k\\frac{\\abs{q_1q_2}}{r^2}$. El producto es $20 \\times 10^{-12}$.","e":"$F = \\frac{0.18}{0.09} = 2.0$ N, de atracción."},
  { vista: "Dos cargas se repelen con 0.20 N. Su distancia se reduce a la tercera parte.", "t":"Acercamiento","pide":"¿Cuál es la nueva fuerza, en newtons?","r":1.8,"tol":0.01,"pista":"La fuerza cambia con el inverso del cuadrado.","e":"$3^2 = 9$ veces más: $0.20 \\times 9 = 1.8$ N."},
  { vista: "Un globo tiene una carga de $-3.2$ nC.", "t":"Electrones de más","pide":"¿Cuántos electrones ganó, en miles de millones?","r":20,"tol":0.2,"pista":"Divide entre $1.6 \\times 10^{-19}$ C.","e":"$\\frac{3.2 \\times 10^{-9}}{1.6 \\times 10^{-19}} = 2.0 \\times 10^{10}$, es decir, 20 mil millones."},
  { vista: "Una carga siente 6 N hacia el este y 8 N hacia el norte.", "t":"Fuerzas perpendiculares","pide":"¿Cuánto mide la fuerza total, en newtons?","r":10,"tol":0.01,"pista":"Forman un triángulo rectángulo.","e":"$\\sqrt{6^2 + 8^2} = 10$ N."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Coulomb", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Piensa en proporciones antes de calcular.",
  montar: cuestionario([
  { "q": "Si se duplican las dos cargas y también la distancia, la fuerza:", "o": [ "No cambia", "Se duplica", "Se cuadruplica", "Baja a la mitad" ], "e": "El producto crece 4 veces y $r^2$ también."
  },
  { "q": "Una carga de 10 µC atrae a otra de 1 µC. La fuerza sobre la primera es:", "o": [ "Igual a la fuerza sobre la segunda", "Diez veces mayor", "Diez veces menor", "Cero" ], "e": "Es la tercera ley de Newton."
  },
  { "q": "¿Cuál cantidad de carga **no** puede tener un objeto aislado?", "o": [ "$2.4 \\times 10^{-19}$ C", "$1.6 \\times 10^{-19}$ C", "$3.2 \\times 10^{-19}$ C", "$8.0 \\times 10^{-19}$ C" ], "e": "La carga está cuantizada: solo hay múltiplos enteros de $e$."
  },
  { "q": "Al frotar vidrio con seda, el vidrio queda positivo porque:", "o": [ "Perdió electrones", "Ganó protones", "Creó carga positiva", "Perdió neutrones" ], "e": "Los protones están fijos en los núcleos."
  },
  { "q": "¿Por qué un objeto neutro puede ser atraído por uno cargado?", "o": [ "Porque sus cargas se redistribuyen", "Porque se vuelve positivo", "Porque la gravedad aumenta", "Porque pierde masa" ], "e": "La carga opuesta queda más cerca y la atracción gana."
  },
  { "q": "Dos cargas de 1 µC a 1 m se repelen con:", "o": [ "0.009 N", "9 N", "0.9 N", "9000 N" ], "e": "$9 \\times 10^9 \\times 10^{-12} = 0.009$ N."
  }
]) }
  ]
});
