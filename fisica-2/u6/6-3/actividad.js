/* Actividad 6.3: Atrapa la luz. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.3', unidad: "Unidad VI. Aplicaciones avanzadas del electromagnetismo", tema: "Guías de onda y fibras ópticas", titulo: "Atrapa la luz",
  intro: "La luz quiere escapar. Usa el ángulo correcto, el vidrio correcto y un buen presupuesto para llevarla a donde quieras.",
  logro: "Calculas ángulo crítico, frecuencia de corte y pérdidas de un enlace óptico.",
  niveles: [
{ nombre: "Laboratorio de guías", insignia: "Domador de luz", resumen: "Ajusta ángulos, medidas y distancias.",
  guia: "El ángulo se mide desde la normal, no desde la pared.",
  montar: laboratorio([{ t: 'Inclina el rayo hasta que no escape de la fibra', guia: 'Núcleo de 1.48 y revestimiento de 1.46.', ctl: [{ k: 'a', n: 'Ángulo con la normal (grados)', min: 60, max: 88, paso: 1, ini: 68 }], dib: v => { const ok = v.a >= 80.6, m = 1 / Math.tan(v.a * Math.PI / 180), h = 100, dx = Math.min(560, h / m); let d = `M40 ${ok || 1 ? 210 : 0}`, x = 40, y = 210, up = 1, s = ''; while (x < 610) { const nx = x + dx, X = Math.min(610, nx), yy = y + (up ? -1 : 1) * h * (X - x) / dx; d += `L${X.toFixed(1)} ${yy.toFixed(1)}`; if (!ok && X < 610) { const b = Math.asin(Math.min(1, 1.48 / 1.46 * Math.sin(v.a * Math.PI / 180))); const l = 60 / Math.max(.12, Math.cos(b)); s += fis.fl(X, yy, X + l * Math.sin(b), yy - 60, fis.K, 5); break; } x = X; y = yy; up = !up; } return fis.svg(640, 320, fis.r(20, 40, 600, 70, { f: '#E8E9EB' }) + fis.r(20, 110, 600, 100, { f: '#FDECEE' }) + fis.r(20, 210, 600, 70, { f: '#E8E9EB' }) + fis.t(560, 70, '1.46', { z: 17, c: fis.G }) + fis.t(560, 200, '1.48', { z: 17, c: fis.G }) + fis.p(d, { c: fis.R, w: 5 }) + s + fis.t(320, 308, ok ? 'reflexión total' : 'la luz escapa', { c: ok ? fis.R : fis.K }), 'Rayo dentro de una fibra óptica'); }, datos: v => [['Ángulo', v.a], ['Seno del ángulo', Math.sin(v.a * Math.PI / 180)], ['Seno crítico', 1.46 / 1.48]], ok: v => v.a >= 80.6, sol: { a: 82 }, pista: 'El seno del ángulo debe superar 1.46/1.48.', e: r`$\theta_c = \arcsen\frac{1.46}{1.48} \approx 80.6°$. A partir de ahí toda la luz se refleja.` },
 { t: 'Elige una guía que deje pasar 10 GHz y bloquee 6 GHz', guia: 'La frecuencia de corte debe quedar entre las dos.', ctl: [{ k: 'a', n: 'Ancho interior (mm)', min: 8, max: 40, paso: 1, ini: 10 }], dib: v => { const fc = 150 / v.a, X = f => 40 + f * 33; return fis.svg(640, 330, fis.r(320 - v.a * 6, 30, v.a * 12, 130, { f: '#fff', c: fis.K, w: 12 }) + fis.p(`M${320 - v.a * 6} 150Q320 -60 ${320 + v.a * 6} 150`, { c: fis.R, w: 4 }) + fis.r(40, 230, X(Math.min(fc, 17)) - 40, 34, { f: '#B9BBC0' }) + fis.r(X(Math.min(fc, 17)), 230, X(17) - X(Math.min(fc, 17)), 34, { f: '#F7A6AC' }) + [6, 10].map(f => fis.ln(X(f), 220, X(f), 276, fis.K, 4) + fis.t(X(f), 302, f + ' GHz', { z: 17 })).join('') + fis.t(40, 215, 'bloqueada', { a: 'start', z: 17, c: fis.G }) + fis.t(X(17), 215, 'pasa', { a: 'end', z: 17, c: fis.R }), 'Guía de onda y bandas que transmite'); }, datos: v => [['Frecuencia de corte (GHz)', 150 / v.a], ['Ancho (mm)', v.a]], ok: v => 150 / v.a > 6 && 150 / v.a < 10, sol: { a: 20 }, pista: 'La frecuencia de corte en GHz es 150 entre el ancho en milímetros.', e: r`$f_c = \frac{c}{2a}$. Con 20 mm, 7.5 GHz. Sirven anchos de 16 a 24 mm.` },
 { t: 'Encuentra el mayor tramo de fibra que cabe en un presupuesto de 15 dB', guia: 'Conectores, empalmes y margen suman 4.4 dB. La fibra pierde 0.35 dB por kilómetro.', ctl: [{ k: 'd', n: 'Distancia (km)', min: 5, max: 60, paso: 1, ini: 12 }], dib: v => { const f = .35 * v.d, k = 24, t = f + 4.4; return fis.svg(640, 260, fis.r(60, 80, 4.4 * k, 60, { f: fis.G }) + fis.r(60 + 4.4 * k, 80, Math.min(f, 19) * k, 60, { f: t > 15 ? fis.R : '#F29AA0' }) + fis.ln(60 + 15 * k, 60, 60 + 15 * k, 160, fis.K, 5) + fis.t(60 + 15 * k, 190, 'límite: 15 dB') + fis.t(60, 60, 'fijas', { a: 'start', c: fis.G }) + fis.t(60 + 4.4 * k + 10, 60, 'fibra', { a: 'start', c: fis.R }) + fis.t(320, 235, 'total: ' + t.toFixed(1) + ' dB', { z: 24 }), 'Presupuesto de pérdidas'); }, datos: v => [['Pérdida en la fibra (dB)', .35 * v.d], ['Total (dB)', .35 * v.d + 4.4]], ok: v => v.d === 30, sol: { d: 30 }, pista: 'Quedan 10.6 dB para la fibra.', e: r`$\frac{15 - 4.4}{0.35} \approx 30.3$ km. El mayor valor entero es 30 km.` }]) },
{ nombre: "¿Qué medio conviene?", insignia: "Consultor de redes", resumen: "Elige el medio para cada enlace.",
  guia: "Piensa en distancia, capacidad, costo e interferencia.",
  montar: clasificar([
  { "n": "Par trenzado", "d": "Económico hasta 100 m"
  },
  { "n": "Fibra multimodo", "d": "Cientos de metros"
  },
  { "n": "Fibra monomodo", "d": "Kilómetros"
  },
  { "n": "Guía de onda", "d": "Microondas de alta potencia"
  }
], [
  { "t": "Una impresora a 20 m del interruptor de red", "g": 0, "e": "Es barato y suficiente."
  },
  { "t": "Una cámara que recibe datos y energía por el mismo cable, a 60 m", "g": 0, "e": "El cobre puede llevar energía."
  },
  { "t": "Dos racks de un centro de datos a 200 m", "g": 1, "e": "Los equipos ópticos son económicos."
  },
  { "t": "Dos ciudades a 60 km", "g": 2, "e": "Menor atenuación y sin dispersión modal."
  },
  { "t": "Un cable submarino entre continentes", "g": 2, "e": "Usa monomodo con amplificadores."
  },
  { "t": "La conexión entre el transmisor y la antena de un radar", "g": 3, "e": "Soporta mucha potencia."
  },
  { "t": "El magnetrón y la cavidad de un horno de microondas", "g": 3, "e": "Un tramo corto conduce la onda."
  }
]) },
{ nombre: "Óptica con números", insignia: "Calculista de fibras", resumen: "Calcula cortes, aperturas y pérdidas.",
  guia: "Usa $c = 3.00 \\times 10^8$ m/s.",
  montar: calcular([
  { vista: "Guía de 30 mm de ancho", "t":"Frecuencia de corte","pide":"¿Cuál es $f_c$, en GHz?","r":5,"tol":0.02,"pista":"$f_c = \\frac{c}{2a}$.","e":"$\\frac{3 \\times 10^8}{0.060} = 5.0$ GHz."},
  { vista: "$n = 1.5$", grande: 1, "t":"Velocidad en el vidrio","pide":"¿Cuántos kilómetros recorre la luz en 1 ms?","r":200,"tol":1,"pista":"$v = \\frac{c}{n}$.","e":"$2.0 \\times 10^5$ km/s, es decir, 200 km."},
  { vista: "50 km de fibra con 0.20 dB/km", "t":"Atenuación","pide":"¿Qué porcentaje de la potencia llega?","r":10,"tol":0.2,"pista":"Son 10 dB.","e":"$10^{-1} = 10\\%$."},
  { vista: "$n_1 = 1.50$ $n_2 = 1.40$", grande: 1, "t":"Apertura numérica","pide":"¿Cuánto vale $NA$?","r":0.539,"tol":0.005,"pista":"$\\sqrt{n_1^2 - n_2^2}$.","e":"$\\sqrt{2.25 - 1.96} \\approx 0.539$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en guías y fibras", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Pregunta qué impide que la onda escape.",
  montar: cuestionario([
  { "q": "La reflexión interna total requiere:", "o": [ "Superar el ángulo crítico desde el medio de mayor índice", "Un espejo de plata", "Luz ultravioleta", "Un núcleo hueco" ], "e": "La luz debe ir de mayor a menor índice."
  },
  { "q": "Por debajo de la frecuencia de corte, la onda en una guía:", "o": [ "Se extingue en poca distancia", "Viaja más rápido", "Se amplifica", "Cambia de color" ], "e": "No cabe media longitud de onda."
  },
  { "q": "La fibra monomodo alcanza más distancia porque:", "o": [ "Evita la dispersión entre modos", "Es más gruesa", "Usa cobre", "Tiene más luz" ], "e": "Hay un solo camino."
  },
  { "q": "Doblar mucho una fibra provoca pérdidas porque:", "o": [ "Parte de la luz ya no cumple el ángulo crítico", "Se rompe siempre", "Cambia la frecuencia", "Entra aire" ], "e": "El ángulo con la normal disminuye."
  },
  { "q": "Una ventaja de la fibra junto a maquinaria eléctrica es que:", "o": [ "No capta interferencia electromagnética", "Es magnética", "Lleva energía", "Se empalma sin equipo" ], "e": "El vidrio no conduce."
  },
  { "q": "Tras perder 3 dB queda:", "o": [ "La mitad de la potencia", "3% de la potencia", "97% de la potencia", "Nada" ], "e": "$10^{-0.3}$."
  }
]) }
  ]
});
