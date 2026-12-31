/* Actividad 2.2: Constructor de campos. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.2', unidad: "Unidad II. Magnetostática", tema: "Fuentes de campo magnético y ley de Biot-Savart", titulo: "Constructor de campos",
  intro: "Cada trocito de corriente produce un poco de campo. Súmalos con inteligencia y obtendrás el que necesitas.",
  logro: "Calculas campos de alambres y espiras, y sumas los de varias fuentes.",
  niveles: [
{ nombre: "Banco de corrientes", insignia: "Arquitecto magnético", resumen: "Ajusta corrientes, vueltas y posiciones.",
  guia: "El campo terrestre ronda 50 µT. Úsalo como referencia.",
  montar: laboratorio([{ t: 'Un cable lleva 5.0 A. Coloca el sensor donde el campo mida 50 µT', guia: 'El campo de un cable largo cae con la distancia, no con su cuadrado.', ctl: [{ k: 'r', n: 'Distancia (cm)', min: .5, max: 10, paso: .5, ini: 5 }],
  dib: v => { let s = ''; for (const r of [1, 2, 4, 7, 10]) s += fis.c(200, 190, r * 17 + 8, { c: '#F29AA0', w: 5 / Math.sqrt(r) }); const x = 200 + v.r * 17 + 8; return fis.svg(640, 380, s + fis.sale(200, 190, 13) + fis.fl(x, 190, x, 190 - Math.min(150, 1.2 * 100 / v.r), fis.R, 6) + fis.c(x, 190, 8, { f: '#fff' }) + fis.t(500, 180, (100 / v.r).toFixed(1) + ' µT', { z: 34, c: fis.R }) + fis.t(500, 215, 'a ' + v.r + ' cm', { c: fis.G }), 'Campo alrededor de un cable'); },
  datos: v => [['Campo (µT)', 100 / v.r], ['Campo pedido (µT)', 50]], ok: v => v.r === 2, sol: { r: 2 }, pista: 'A 5 cm mide 20 µT. ¿Cuánto debes acercarte?', e: r`$B = \frac{\mu_0I}{2\pi r} = \frac{(2 \times 10^{-7})(5.0)}{0.020} = 50$ µT.` },
 { t: 'Diseña una bobina plana de 5.0 cm de radio con 1.0 mT en su centro', guia: 'Se acepta un error de 5%.', ctl: [{ k: 'N', n: 'Vueltas', min: 10, max: 100, paso: 5, ini: 20 }, { k: 'I', n: 'Corriente (A)', min: .5, max: 3, paso: .25, ini: 1 }],
  dib: v => { let s = ''; const m = Math.ceil(v.N / 10); for (let i = 0; i < m; i++) s += fis.p(`M${300 + i * 6 - m * 3} 60A46 130 0 0 1 ${300 + i * 6 - m * 3} 320`, { c: '#D9A27A', w: 4 }); const B = .012566 * v.N * v.I; s += fis.fl(300 - Math.min(230, B * 90) / 2 - 20, 190, 300 + Math.min(260, B * 130), 190, fis.R, 8); for (let i = 0; i < m; i++) s += fis.p(`M${300 + i * 6 - m * 3} 60A46 130 0 0 0 ${300 + i * 6 - m * 3} 320`, { c: '#B87333', w: 4 }); return fis.svg(640, 380, s + fis.t(540, 170, 'B', { c: fis.R, z: 28 }), 'Bobina plana con campo en su centro'); },
  datos: v => [['Vueltas × corriente', v.N * v.I], ['Campo (mT)', .012566 * v.N * v.I]], ok: v => Math.abs(.012566 * v.N * v.I - 1) < .05, sol: { N: 40, I: 2 }, pista: 'Necesitas cerca de 80 ampere-vuelta.', e: r`$B = \frac{\mu_0NI}{2R}$. Con $NI = 80$ resulta 1.0 mT. Puedes elegir más vueltas y menos corriente.` },
 { t: 'Encuentra el punto donde se cancelan los campos de dos cables con corrientes del mismo sentido', guia: 'El izquierdo lleva 10 A y el derecho, 5 A. Están a 30 cm.', ctl: [{ k: 'x', n: 'Distancia al cable de 10 A (cm)', min: 3, max: 27, paso: 1, ini: 8 }],
  dib: v => { const X = x => 80 + 16 * x, a = 20 / v.x, b = 10 / (30 - v.x), k = 26; return fis.svg(640, 320, fis.ln(X(0), 170, X(30), 170, fis.L, 3) + fis.sale(X(0), 170, 20) + fis.sale(X(30), 170, 15) + fis.t(X(0), 215, '10 A') + fis.t(X(30), 215, '5 A') + fis.fl(X(v.x) - 7, 170, X(v.x) - 7, 170 - Math.min(150, a * k), fis.R, 6) + fis.fl(X(v.x) + 7, 170, X(v.x) + 7, 170 + Math.min(130, b * k), fis.K, 6) + fis.c(X(v.x), 170, 8, { f: '#fff' }), 'Dos cables con corrientes del mismo sentido'); },
  datos: v => [['Campo del cable de 10 A (µT)', 200 / v.x], ['Campo del cable de 5 A (µT)', 100 / (30 - v.x)]], ok: v => v.x === 20, sol: { x: 20 }, pista: 'Iguala 10/x con 5/(30 − x).', e: r`$\frac{10}{x} = \frac{5}{30 - x}$ da $x = 20$ cm. Entre cables con el mismo sentido, los campos se oponen.` }]) },
{ nombre: "Informe de laboratorio", insignia: "Corrector técnico", resumen: "Encuentra los errores en los reportes.",
  guia: "Compara cada frase con la ley de Biot-Savart.",
  montar: encontrar([
  { "t": "Reporte sobre un cable recto", "html": "<p data-h=\"\" data-n=\"0\">Las líneas de campo son círculos alrededor del cable</p><p data-h=\"f1\">A 4 cm el campo es la cuarta parte que a 2 cm</p><p data-h=\"\" data-n=\"1\">Si se invierte la corriente, el campo cambia de sentido</p>", "notas": [ "El pulgar indica la corriente y los dedos, el campo.", "La magnitud es la misma." ], "fallas": { "f1": { "n": "Confundió $r$ con $r^2$", "e": "Para un cable largo baja a la mitad." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Reporte sobre una espira circular", "html": "<p data-h=\"\" data-n=\"0\">En el centro, el campo es perpendicular al plano de la espira</p><p data-h=\"f1\">Al duplicar el radio, el campo del centro se duplica</p><p data-h=\"f2\">Lejos sobre el eje, el campo cae como $\\frac{1}{z}$</p>", "notas": [ "Todos los trozos aportan en la misma dirección." ], "fallas": { "f1": { "n": "Relación invertida", "e": "$B = \\frac{\\mu_0I}{2R}$: baja a la mitad." }, "f2": { "n": "Caída muy lenta", "e": "Se comporta como un dipolo: cae como $\\frac{1}{z^3}$." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Notas sobre Biot-Savart", "html": "<p data-h=\"\" data-n=\"0\">Un trozo de corriente no produce campo sobre la línea que lo prolonga</p><p data-h=\"f1\">El campo apunta en la misma dirección que la corriente</p><p data-h=\"\" data-n=\"1\">El campo total es una suma de vectores</p>", "notas": [ "Ahí $\\sen\\theta = 0$.", "Se integra sobre todo el conductor." ], "fallas": { "f1": { "n": "Dirección equivocada", "e": "Es perpendicular a la corriente y a la línea que une al punto." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Campos con número", insignia: "Medidor de microteslas", resumen: "Calcula campos de alambres y espiras.",
  guia: "Recuerda: $\\frac{\\mu_0}{2\\pi} = 2 \\times 10^{-7}$ T·m/A.",
  montar: calcular([
  { vista: "10 A, a 4.0 cm", "t":"Cable doméstico","pide":"¿Cuánto mide el campo, en microteslas?","r":50,"tol":0.5,"pista":"$B = \\frac{(2 \\times 10^{-7})I}{r}$.","e":"$\\frac{2 \\times 10^{-6}}{0.040} = 50$ µT."},
  { vista: "Llevan 6 A cada uno, en sentidos opuestos, a 8 cm.", "t":"Dos cables opuestos","pide":"¿Cuánto mide el campo en el punto medio, en µT?","r":60,"tol":0.5,"pista":"Entre los cables los campos se suman.","e":"Cada uno aporta 30 µT a 4 cm. Total: 60 µT."},
  { vista: "Radio de 0.10 m, 5.0 A y 20 vueltas", "t":"Espira","pide":"¿Cuánto mide el campo en el centro, en militeslas?","r":0.628,"tol":0.005,"pista":"$B = \\frac{\\mu_0NI}{2R}$.","e":"$\\frac{(4\\pi \\times 10^{-7})(100)}{0.20} = 6.28 \\times 10^{-4}$ T."},
  { vista: "Una espira completa produce 80 µT en su centro.", "t":"Media espira","pide":"¿Cuánto produce un semicírculo del mismo radio, en µT?","r":40,"tol":0.1,"pista":"Solo está la mitad de los trozos.","e":"La mitad: 40 µT."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Biot-Savart", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Dibuja la mano derecha si dudas.",
  montar: cuestionario([
  { "q": "El campo magnético de un cable largo es proporcional a:", "o": [ "$I/r$", "$I/r^2$", "$Ir$", "$I^2/r$" ], "e": "$B = \\frac{\\mu_0I}{2\\pi r}$."
  },
  { "q": "En la ley de Biot-Savart, el campo de un trozo de corriente disminuye con:", "o": [ "El cuadrado de la distancia", "La distancia", "El cubo de la distancia", "La raíz de la distancia" ], "e": "Es la parte que se parece a Coulomb."
  },
  { "q": "Para duplicar el campo en el centro de una bobina plana se puede:", "o": [ "Duplicar las vueltas", "Duplicar el radio", "Usar cobre más grueso", "Invertir la corriente" ], "e": "$B$ es proporcional a $NI$."
  },
  { "q": "Los cables de ida y vuelta de una lámpara van juntos. Lejos de ellos el campo es:", "o": [ "Casi cero", "El doble", "Igual al de un cable", "Muy intenso" ], "e": "Las corrientes opuestas producen campos que se cancelan."
  },
  { "q": "¿Qué partícula en movimiento produce campo magnético?", "o": [ "Cualquiera con carga", "Solo el electrón", "Solo el neutrón", "Ninguna" ], "e": "Toda carga en movimiento es una corriente."
  },
  { "q": "El campo de una espira se parece, visto de lejos, al de:", "o": [ "Un imán pequeño", "Un cable recto", "Una carga puntual", "Una placa" ], "e": "Tiene polo norte y polo sur."
  }
]) }
  ]
});
