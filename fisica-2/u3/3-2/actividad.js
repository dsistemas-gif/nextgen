/* Actividad 3.2: El árbitro Lenz. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.2', unidad: "Unidad III. Inducción electromagnética", tema: "Corrientes inducidas y campos magnéticos variables", titulo: "El árbitro Lenz",
  intro: "Lenz es un árbitro muy estricto: toda corriente inducida se opone al cambio. Aprende a anticipar sus decisiones.",
  logro: "Predices el sentido de una corriente inducida y explicas frenos, hornos y blindajes.",
  niveles: [
{ nombre: "Cancha de imanes", insignia: "Juez de línea", resumen: "Ajusta el movimiento, el campo y la frecuencia.",
  guia: "Observa hacia dónde apunta el efecto inducido.",
  montar: laboratorio([{ t: 'Mueve el imán para que la espira lo atraiga y circulen 3 mA', guia: 'La espira reacciona contra el cambio. Velocidad positiva significa que el imán se acerca.', ctl: [{ k: 'v', n: 'Velocidad del imán', min: -5, max: 5, paso: 1, ini: 2 }],
  dib: v => { const s = Math.sign(v.v); return fis.svg(640, 340, fis.iman(110, 147, 1) + (v.v ? fis.fl(175, 120, 175 + v.v * 22, 120, fis.K, 6) : '') + fis.p('M420 60A40 110 0 0 1 420 280', { c: '#F29AA0', w: 6 }) + fis.p('M420 60A40 110 0 0 0 420 280', { c: fis.R, w: 8 }) + (s ? fis.fl(382, 170 + s * 26, 382, 170 - s * 26, fis.R, 7) + fis.fl(420, 170, 420 - s * (30 + Math.abs(v.v) * 14), 170, fis.G, 6) + fis.t(330, 70, s > 0 ? 'N' : 'S', { z: 30, c: fis.G }) + fis.t(510, 70, s > 0 ? 'S' : 'N', { z: 30, c: fis.G }) : '') + fis.t(420, 320, s > 0 ? 'la espira lo rechaza' : s < 0 ? 'la espira lo atrae' : 'sin corriente', { c: s ? fis.R : fis.G }), 'Imán que se mueve frente a una espira'); },
  datos: v => [['Corriente inducida (mA)', Math.abs(v.v)], ['Efecto', v.v > 0 ? 'Rechazo' : v.v < 0 ? 'Atracción' : 'Ninguno']], ok: v => v.v === -3, sol: { v: -3 }, pista: 'Para que lo atraiga, el imán debe intentar irse.', e: 'Al alejar el imán el flujo disminuye. La espira intenta conservarlo: crea un polo sur frente al norte del imán y lo atrae.' },
 { t: 'Ajusta el freno magnético para detener la barra con 0.50 N', guia: 'La barra mide 0.50 m, va a 4.0 m/s y el circuito tiene 0.50 Ω.', ctl: [{ k: 'B', n: 'Campo (T)', min: .1, max: 1.2, paso: .1, ini: 1 }],
  dib: v => { const F = 2 * v.B * v.B; return fis.svg(640, 320, `<g opacity="${.3 + v.B * .55}">${fis.malla(640, 320, '#8b8d92')}</g>` + fis.ln(40, 70, 600, 70, fis.K, 7) + fis.ln(40, 250, 600, 250, fis.K, 7) + fis.ln(40, 70, 40, 250, fis.K, 7) + fis.ln(340, 62, 340, 258, '#B87333', 13) + fis.fl(350, 110, 450, 110, fis.K, 6) + fis.t(464, 117, 'v', { a: 'start', z: 26 }) + fis.fl(332, 170, 332 - Math.min(260, F * 110), 170, fis.R, 8) + fis.t(200, 145, 'freno', { c: fis.R }), 'Barra sobre rieles con freno magnético'); },
  datos: v => [['Corriente (A)', v.B * 4], ['Fuerza de frenado (N)', 2 * v.B * v.B]], ok: v => Math.abs(v.B - .5) < 1e-9, sol: { B: .5 }, pista: 'La fuerza depende del cuadrado del campo.', e: r`$F = \frac{B^2L^2v}{R} = \frac{(0.25)(0.25)(4.0)}{0.50} = 0.50$ N.` },
 { t: 'Elige la frecuencia para que la corriente caliente cerca de 1 mm de cobre', guia: 'Se acepta una profundidad de 0.9 a 1.1 mm.', ctl: [{ k: 'f', n: 'Frecuencia (kHz)', min: 1, max: 30, paso: 1, ini: 20 }],
  dib: v => { const d = 65.23 / Math.sqrt(v.f * 1e3); let s = ''; for (let i = 0; i < 50; i++) { const z = i * .1, a = Math.exp(-z / d); s += `<rect x="80" y="${60 + i * 5}" width="480" height="5.4" fill="${fis.R}" opacity="${a.toFixed(3)}"/>`; } return fis.svg(640, 350, fis.r(80, 60, 480, 250, { f: '#F1E3D9' }) + s + fis.ln(60, 60 + d * 50, 580, 60 + d * 50, fis.K, 3, 1) + fis.t(320, 40, 'superficie') + fis.t(320, 338, 'la línea marca una profundidad de penetración', { c: fis.G }), 'Corriente que se concentra en la superficie'); },
  datos: v => [['Frecuencia (kHz)', v.f], ['Profundidad (mm)', 65.23 / Math.sqrt(v.f * 1e3)]], ok: v => { const d = 65.23 / Math.sqrt(v.f * 1e3); return d >= .9 && d <= 1.1; }, sol: { f: 4 }, pista: 'Para el doble de profundidad se necesita la cuarta parte de la frecuencia.', e: r`$\delta = \sqrt{\frac{\rho}{\pi f\mu}}$. A 4 kHz resulta 1.03 mm. Más frecuencia calienta una capa más delgada.` }]) },
{ nombre: "Decisiones polémicas", insignia: "VAR magnético", resumen: "Encuentra las afirmaciones que Lenz anularía.",
  guia: "La corriente inducida se opone al cambio del flujo, no al campo.",
  montar: encontrar([
  { "t": "Un imán cae dentro de un tubo de cobre", "html": "<p data-h=\"\" data-n=\"0\">El cobre no es atraído por un imán en reposo</p><p data-h=\"f1\">El imán cae despacio porque el cobre se imanta como el hierro</p><p data-h=\"\" data-n=\"1\">La energía perdida calienta el tubo</p>", "notas": [ "No es ferromagnético.", "El trabajo del peso termina como calor." ], "fallas": { "f1": { "n": "Causa equivocada", "e": "Lo frenan las corrientes inducidas en el tubo." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "El campo hacia la derecha en una espira disminuye", "html": "<p data-h=\"f1\">El campo inducido apunta a la izquierda</p><p data-h=\"\" data-n=\"0\">Si el campo se queda constante, la corriente desaparece</p><p data-h=\"\" data-n=\"1\">Una espira abierta tiene fem, pero no corriente</p>", "notas": [ "Sin cambio no hay fem.", "Falta cerrar el circuito." ], "fallas": { "f1": { "n": "Se opuso al campo, no al cambio", "e": "Para compensar la disminución apunta a la derecha." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Diseño de un transformador", "html": "<p data-h=\"\" data-n=\"0\">El núcleo se hace con láminas aisladas</p><p data-h=\"f1\">Un núcleo macizo reduce las pérdidas</p><p data-h=\"f2\">Las corrientes parásitas aparecen con campo constante</p>", "notas": [ "Así se cortan las corrientes parásitas." ], "fallas": { "f1": { "n": "Al revés", "e": "En un bloque macizo circulan corrientes grandes que lo calientan." }, "f2": { "n": "Falta el cambio", "e": "Requieren un flujo variable." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "¿Ayuda o estorba?", insignia: "Ingeniero de corrientes", resumen: "Decide si la corriente parásita es útil o es una pérdida.",
  guia: "Pregúntate si el calor o el freno son el objetivo.",
  montar: clasificar([
  { "n": "Es el objetivo", "d": "Se busca el calor, el freno o la detección"
  },
  { "n": "Es una pérdida", "d": "Se intenta reducir"
  }
], [
  { "t": "Una estufa de inducción", "g": 0, "e": "El calor se produce en la olla."
  },
  { "t": "El freno de una montaña rusa", "g": 0, "e": "Frena sin contacto ni desgaste."
  },
  { "t": "Un detector de metales", "g": 0, "e": "Percibe el campo de las corrientes inducidas."
  },
  { "t": "Un separador de latas de aluminio", "g": 0, "e": "Las corrientes empujan al aluminio fuera de la banda."
  },
  { "t": "El núcleo de un transformador", "g": 1, "e": "Se lamina para reducirlas."
  },
  { "t": "El rotor de un motor eléctrico", "g": 1, "e": "Calientan la máquina y bajan su eficiencia."
  },
  { "t": "La funda metálica sobre un cargador inalámbrico", "g": 1, "e": "Roba potencia y se calienta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en Lenz", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Identifica el cambio y después oponte a él.",
  montar: cuestionario([
  { "q": "La ley de Lenz es consecuencia de:", "o": [ "La conservación de la energía", "La ley de Ohm", "La gravedad", "La ley de Gauss" ], "e": "Si ayudara al cambio, se crearía energía."
  },
  { "q": "Acercas el polo sur de un imán a una espira. La cara más cercana se vuelve:", "o": [ "Sur", "Norte", "Neutra", "Alternada" ], "e": "Se opone al acercamiento."
  },
  { "q": "Al aumentar la frecuencia, las corrientes inducidas en un metal:", "o": [ "Se concentran en la superficie", "Llegan más profundo", "Desaparecen", "Se reparten por igual" ], "e": "La profundidad baja con $\\sqrt{f}$."
  },
  { "q": "¿Por qué una olla de aluminio puro calienta poco en muchas estufas de inducción?", "o": [ "Tiene baja resistencia y no es ferromagnético", "Es aislante", "Es muy pesada", "Refleja la luz" ], "e": "El acero magnético tiene menor profundidad de penetración y mayor resistencia efectiva."
  },
  { "q": "Un campo magnético variable produce, aun sin espira:", "o": [ "Un campo eléctrico que gira", "Cargas nuevas", "Un campo gravitatorio", "Nada" ], "e": "El campo inducido existe en el espacio."
  },
  { "q": "Un tubo de cobre con una ranura a lo largo frena menos al imán porque:", "o": [ "Interrumpe las corrientes circulares", "Pesa menos", "Deja salir el aire", "Pierde su magnetismo" ], "e": "La ranura corta el recorrido de la corriente."
  }
]) }
  ]
});
