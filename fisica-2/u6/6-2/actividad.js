/* Actividad 6.2: Enlace a la vista. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.2', unidad: "Unidad VI. Aplicaciones avanzadas del electromagnetismo", tema: "Antenas y propagación de ondas", titulo: "Enlace a la vista",
  intro: "Tienes que unir dos lugares sin cables. Elige antena, ganancia y altura para que la señal llegue con margen.",
  logro: "Diseñas un dipolo, calculas un enlace y eliges la banda correcta.",
  niveles: [
{ nombre: "Torre de comunicaciones", insignia: "Ingeniero de radio", resumen: "Ajusta antenas y torres.",
  guia: "Una antena no crea energía: la concentra.",
  montar: laboratorio([{ t: 'Ajusta un dipolo ideal para 100 MHz', guia: 'Debe medir media longitud de onda.', ctl: [{ k: 'L', n: 'Longitud total (m)', min: .5, max: 3, paso: .1, ini: .8 }], dib: v => { const h = v.L * 60, q = v.L / 3; let d = ''; for (let i = 0; i <= 40; i++) { const y = -h + 2 * h * i / 40, I = Math.sin(2 * Math.PI * (h - Math.abs(y)) / 60 / 2 / 3 * 1); d += (i ? 'L' : 'M') + (320 + 110 * I).toFixed(1) + ' ' + (200 + y).toFixed(1); } return fis.svg(640, 400, fis.ln(320, 200 - h, 320, 194, fis.K, 10) + fis.ln(320, 206, 320, 200 + h, fis.K, 10) + fis.p('M320 194H220M320 206H220', { w: 3 }) + fis.p(d, { c: fis.R, w: 4 }) + fis.ln(120, 110, 120, 290, fis.G, 3) + fis.ln(108, 110, 132, 110, fis.G, 3) + fis.ln(108, 290, 132, 290, fis.G, 3) + fis.t(98, 206, 'λ/2', { a: 'end', c: fis.G }) + fis.t(500, 206, v.L.toFixed(1) + ' m', { z: 28 }), 'Dipolo y su distribución de corriente'); }, datos: v => [['Longitud (m)', v.L], ['En longitudes de onda', v.L / 3]], ok: v => Math.abs(v.L - 1.5) < 1e-6, sol: { L: 1.5 }, pista: 'A 100 MHz la onda mide 3 m.', e: r`$\frac{\lambda}{2} = \frac{3.0}{2} = 1.5$ m. En la práctica se corta cerca de 5% más corto.` },
 { t: 'Cierra un enlace de 5 km a 2.4 GHz con un margen de 10 a 12 dB', guia: 'El transmisor da 20 dBm. El receptor necesita −80 dBm. Las dos antenas son iguales.', ctl: [{ k: 'G', n: 'Ganancia de cada antena (dBi)', min: 0, max: 30, paso: 1, ini: 5 }], dib: v => { const P = 20 + 2 * v.G - 114, X = d => 60 + (d + 114) * 5, a = Math.max(.05, .9 - v.G * .028); return fis.svg(640, 330, fis.p(`M90 110L${90 + 300 * Math.cos(a)} ${110 - 300 * Math.sin(a) * .3}Q470 110 ${90 + 300 * Math.cos(a)} ${110 + 300 * Math.sin(a) * .3}Z`, { f: '#F7A6AC', c: '#F7A6AC' }) + fis.ln(90, 110, 90, 190, fis.K, 8) + fis.ln(560, 110, 560, 190, fis.K, 8) + fis.p('M96 80A34 34 0 0 0 96 140', { w: 6 }) + fis.p('M554 80A34 34 0 0 1 554 140', { w: 6 }) + fis.r(60, 240, 500, 26, { f: '#D9DADD' }) + fis.r(X(-80), 240, 5, 40, { f: fis.K }) + fis.r(X(-70), 240, 10, 26, { f: '#8FC9A6' }) + fis.t(X(-80), 306, 'mínimo: −80 dBm', { z: 17 }) + fis.p(`M${X(P)} 238l-10 -20h20z`, { f: fis.R, c: fis.R }), 'Enlace entre dos antenas con indicador de señal'); }, datos: v => [['Señal recibida (dBm)', 20 + 2 * v.G - 114], ['Margen (dB)', 2 * v.G - 14]], ok: v => 2 * v.G - 14 >= 10 && 2 * v.G - 14 <= 12, sol: { G: 12 }, pista: 'Las dos ganancias se suman.', e: r`$P_r = 20 + 12 + 12 - 114 = -70$ dBm. El margen es de 10 dB.` },
 { t: 'Eleva dos torres iguales hasta lograr un horizonte de radio de 40 a 42 km', guia: 'La curvatura de la Tierra limita la vista.', ctl: [{ k: 'h', n: 'Altura de cada torre (m)', min: 5, max: 60, paso: 1, ini: 10 }], dib: v => { const d = 8.24 * Math.sqrt(v.h), ok = d >= 40, y = 250 - v.h * 2.2; return fis.svg(640, 340, fis.p('M0 340V262Q320 170 640 262V340Z', { f: '#D9DADD', c: '#B9BBC0' }) + fis.ln(70, 246, 70, y - 10, fis.K, 7) + fis.ln(570, 246, 570, y - 10, fis.K, 7) + fis.ln(70, y - 10, 570, y - 10, ok ? fis.R : '#B9BBC0', 4, !ok) + fis.t(320, 310, ok ? 'enlace libre' : 'la Tierra bloquea la señal', { c: ok ? fis.R : fis.G }), 'Dos torres sobre la curvatura de la Tierra'); }, datos: v => [['Alcance (km)', 8.24 * Math.sqrt(v.h)], ['Altura (m)', v.h]], ok: v => { const d = 8.24 * Math.sqrt(v.h); return d >= 40 && d <= 42; }, sol: { h: 24 }, pista: 'El alcance crece con la raíz de la altura.', e: r`$d = 4.12(2\sqrt{h})$. Para 40 km, $h \approx 23.6$ m. Duplicar el alcance exige torres cuatro veces más altas.` }]) },
{ nombre: "Elige la banda", insignia: "Estratega de frecuencias", resumen: "Asigna cada necesidad a la banda que conviene.",
  guia: "Menor frecuencia llega más lejos. Mayor frecuencia lleva más datos.",
  montar: clasificar([
  { "n": "3 a 30 MHz", "d": "Rebota en la ionosfera"
  },
  { "n": "700 a 900 MHz", "d": "Gran cobertura y buena penetración"
  },
  { "n": "2.4 a 6 GHz", "d": "Datos en interiores y distancias cortas"
  },
  { "n": "Más de 24 GHz", "d": "Mucha capacidad con vista directa"
  }
], [
  { "t": "Un radioaficionado habla con otro continente", "g": 0, "e": "La ionosfera refleja la señal."
  },
  { "t": "Telefonía celular en una zona rural extensa", "g": 1, "e": "Pocas torres cubren mucho terreno."
  },
  { "t": "Señal que atraviese varios muros de un edificio", "g": 1, "e": "Las ondas largas penetran mejor."
  },
  { "t": "La red inalámbrica de un salón", "g": 2, "e": "Es la banda del wifi."
  },
  { "t": "Audífonos inalámbricos", "g": 2, "e": "Usan 2.4 GHz con muy baja potencia."
  },
  { "t": "Un radar de auto que mide distancias con precisión", "g": 3, "e": "Trabaja cerca de 77 GHz."
  },
  { "t": "Datos muy rápidos en un estadio con antenas cercanas", "g": 3, "e": "Es una aplicación del 5G de ondas milimétricas."
  }
]) },
{ nombre: "Presupuesto de enlace", insignia: "Calculista de decibeles", resumen: "Suma ganancias y resta pérdidas.",
  guia: "$P_r = P_t + G_t + G_r - L_0$.",
  montar: calcular([
  { vista: "Un transmisor de 1 W", "t":"Conversión","pide":"¿Cuántos dBm son?","r":30,"tol":0.05,"pista":"0 dBm es 1 mW y 1 W son 1000 mW.","e":"$10\\log 1000 = 30$ dBm."},
  { vista: "$P_t = 20$ dBm, antenas de 10 dBi, $L_0 = 100$ dB", "t":"Señal recibida","pide":"¿Cuántos dBm llegan?","r":-60,"tol":0.05,"pista":"Suma las tres primeras y resta la pérdida.","e":"$20 + 10 + 10 - 100 = -60$ dBm."},
  { vista: "433 MHz sobre un plano metálico", "t":"Antena de cuarto de onda","pide":"¿Cuánto mide, en centímetros?","r":17.3,"tol":0.2,"pista":"$\\frac{\\lambda}{4}$.","e":"$\\lambda \\approx 69.3$ cm y su cuarta parte, 17.3 cm."},
  { vista: "La distancia de un enlace se multiplica por 10.", "t":"Pérdida extra","pide":"¿Cuántos decibeles más se pierden?","r":20,"tol":0.05,"pista":"$20\\log 10$.","e":"20 dB: cien veces menos potencia."}
]) },
{ nombre: "Reto final", insignia: "Maestría en antenas", resumen: "Seis preguntas para cerrar el tema.",
  guia: "En decibeles, multiplicar es sumar.",
  montar: cuestionario([
  { "q": "Reducir la señal 3 dB equivale a:", "o": [ "Quedarse con la mitad de la potencia", "Perder 3%", "Perder la tercera parte", "Quedarse con 3 W" ], "e": "$10^{-0.3} \\approx 0.5$."
  },
  { "q": "Una antena de alta ganancia exige:", "o": [ "Apuntarla con más precisión", "Más voltaje", "Estar bajo tierra", "Usar corriente continua" ], "e": "Su haz es angosto."
  },
  { "q": "El dipolo vertical no emite bien hacia:", "o": [ "Arriba y abajo", "El norte", "Los lados", "El horizonte" ], "e": "A lo largo de su eje la radiación es nula."
  },
  { "q": "Una radio AM se oye más lejos de noche porque:", "o": [ "La ionosfera refleja mejor esas ondas", "El aire es más frío", "Hay menos autos", "La antena crece" ], "e": "La ionosfera cambia al desaparecer la luz solar."
  },
  { "q": "Subir solo la potencia del punto de acceso no siempre ayuda porque:", "o": [ "El teléfono también debe responder", "La señal se vuelve más lenta", "La antena se derrite", "Cambia la frecuencia" ], "e": "La comunicación va en los dos sentidos."
  },
  { "q": "¿Qué se necesita para un enlace a 5 GHz entre dos cerros?", "o": [ "Línea de vista despejada", "Ionosfera activa", "Un cable de tierra", "Marea alta" ], "e": "Las frecuencias altas van casi en línea recta."
  }
]) }
  ]
});
