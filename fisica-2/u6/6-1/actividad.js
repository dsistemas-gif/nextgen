/* Actividad 6.1: Ingeniería en movimiento. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.1', unidad: "Unidad VI. Aplicaciones avanzadas del electromagnetismo", tema: "Motores y generadores eléctricos", titulo: "Ingeniería en movimiento",
  intro: "Un motor en marcha también es un generador que se opone a su fuente. Entender esa batalla te permite controlarlo.",
  logro: "Calculas fuerza contraelectromotriz, eficiencia y deslizamiento, y eliges motores.",
  niveles: [
{ nombre: "Banco de motores", insignia: "Jefe de taller", resumen: "Ajusta voltaje, resistencia y frecuencia.",
  guia: "La fuerza contraelectromotriz crece con la velocidad.",
  montar: laboratorio([{ t: 'Haz girar un motor a 200 rad/s', guia: 'Toma 4.0 A, su bobina tiene 0.50 Ω y genera 0.050 V por cada rad/s.', ctl: [{ k: 'V', n: 'Voltaje (V)', min: 4, max: 24, paso: 1, ini: 6 }], dib: v => { const w = (v.V - 2) / .05, a = w / 440 * 270 - 225, t = a * Math.PI / 180; let s = ''; for (let i = 0; i <= 8; i++) { const q = (-225 + 270 * i / 8) * Math.PI / 180; s += fis.ln(320 + 120 * Math.cos(q), 200 + 120 * Math.sin(q), 320 + 138 * Math.cos(q), 200 + 138 * Math.sin(q), fis.K, 4) + fis.t(320 + 164 * Math.cos(q), 206 + 164 * Math.sin(q), i * 55, { z: 16, c: fis.G }); } const m = (-225 + 270 * 200 / 440) * Math.PI / 180; return fis.svg(640, 350, s + fis.c(320, 200, 118, { c: fis.L, w: 6 }) + fis.ln(320 + 92 * Math.cos(m), 200 + 92 * Math.sin(m), 320 + 118 * Math.cos(m), 200 + 118 * Math.sin(m), fis.R, 10) + fis.fl(320, 200, 320 + 100 * Math.cos(t), 200 + 100 * Math.sin(t), fis.K, 7) + fis.c(320, 200, 12, { f: fis.K }) + fis.t(320, 285, Math.round(w) + ' rad/s', { z: 26, c: fis.R }), 'Tacómetro de un motor'); }, datos: v => [['Fuerza contraelectromotriz (V)', v.V - 2], ['Velocidad (rad/s)', (v.V - 2) / .05]], ok: v => v.V === 12, sol: { V: 12 }, pista: 'Necesitas 10 V de fuerza contraelectromotriz más la caída en la bobina.', e: r`$V = \fem_c + IR_a = (0.050)(200) + (4.0)(0.50) = 12$ V.` },
 { t: 'Limita el arranque a entre 6 y 8 A con una resistencia en serie', guia: 'Fuente de 12 V y bobina de 0.50 Ω. Al arrancar, el motor aún no gira.', ctl: [{ k: 'R', n: 'Resistencia adicional (Ω)', min: 0, max: 5, paso: .25, ini: 0 }], dib: v => { const R = .5 + v.R, I0 = 12 / R; return plano({ x: [-.1, 5.2], y: [-1.8, 26], w: 640, h: 380, px: 1, py: 4, tx: () => '', alt: 'Corriente contra tiempo en el arranque' }).banda(0, 5.2, 6, 8, { f: plano.G, o: .3 }).f(t => 2 + (I0 - 2) * Math.exp(-t / .8), { de: 0 }).pt(0, I0).txt(2.6, 8.9, 'zona permitida', { f: plano.G }).txt(2.8, 21, 'corriente (A)', { f: plano.R }).svg(); }, datos: v => [['Corriente de arranque (A)', 12 / (.5 + v.R)], ['Resistencia total (Ω)', .5 + v.R]], ok: v => { const i = 12 / (.5 + v.R); return i >= 6 && i <= 8; }, sol: { R: 1.25 }, pista: 'Al arrancar solo actúa la resistencia: I = V/R.', e: r`$\frac{12}{0.50 + R}$ entre 6 y 8 A pide de 1.0 a 1.5 Ω. Al tomar velocidad, la resistencia se retira.` },
 { t: 'Programa el variador para una velocidad síncrona de 1200 rpm', guia: 'El motor tiene 4 polos.', ctl: [{ k: 'f', n: 'Frecuencia (Hz)', min: 10, max: 60, paso: 5, ini: 60 }], dib: v => { let s = ''; const n = 30 * v.f; for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + n / 1200 * .8; s += fis.r(320 + 118 * Math.cos(t) - 24, 180 + 118 * Math.sin(t) - 24, 48, 48, { f: i % 2 ? fis.K : fis.R, r: 8 }) + fis.t(320 + 118 * Math.cos(t), 188 + 118 * Math.sin(t), i % 2 ? 'S' : 'N', { c: '#fff', h: 0, z: 24 }); } return fis.svg(640, 360, fis.c(320, 180, 150, { c: fis.L, w: 14 }) + s + fis.c(320, 180, 70, { f: '#D9DADD' }) + fis.t(320, 188, n + ' rpm', { z: 24, h: 0 }), 'Campo giratorio de cuatro polos'); }, datos: v => [['Velocidad síncrona (rpm)', 30 * v.f], ['Velocidad real con 3% de deslizamiento', 29.1 * v.f]], ok: v => v.f === 40, sol: { f: 40 }, pista: 'La velocidad es 120f entre los polos.', e: r`$f = \frac{n_sp}{120} = \frac{(1200)(4)}{120} = 40$ Hz.` }]) },
{ nombre: "El motor ideal", insignia: "Asesor de motores", resumen: "Elige el motor adecuado para cada tarea.",
  guia: "Considera control, costo, mantenimiento y autonomía.",
  montar: clasificar([
  { "n": "Continua con escobillas", "d": "Económico y fácil de controlar"
  },
  { "n": "Sin escobillas", "d": "Ligero, eficiente y con electrónica"
  },
  { "n": "De inducción", "d": "Robusto, conectado a la red"
  }
], [
  { "t": "Un carrito de juguete con pilas", "g": 0, "e": "Precio bajo y control sencillo."
  },
  { "t": "El elevavidrios de un auto", "g": 0, "e": "Trabaja a 12 V por ratos cortos."
  },
  { "t": "Las hélices de un dron", "g": 1, "e": "Importan el peso y la eficiencia."
  },
  { "t": "El ventilador silencioso de una computadora", "g": 1, "e": "Funciona años sin escobillas que gastar."
  },
  { "t": "La bomba de agua de un edificio", "g": 2, "e": "Trabajo continuo desde la red."
  },
  { "t": "El compresor de un taller", "g": 2, "e": "Robusto y con poco mantenimiento."
  },
  { "t": "Una banda transportadora de gran potencia", "g": 2, "e": "Se combina con un variador."
  }
]) },
{ nombre: "Números de placa", insignia: "Lector de placas", resumen: "Calcula velocidad, eficiencia y ahorro.",
  guia: "Usa $n_s = \\frac{120f}{p}$ y $V = \\fem_c + IR_a$.",
  montar: calcular([
  { vista: "24 V, 5.0 A, bobina de 0.80 Ω", "t":"Contraelectromotriz","pide":"¿Cuánto vale $\\fem_c$, en volts?","r":20,"tol":0.1,"pista":"Resta la caída $IR_a$.","e":"$24 - 4.0 = 20$ V."},
  { vista: "Motor de 6 polos a 60 Hz que gira a 1164 rpm", "t":"Deslizamiento","pide":"¿Cuál es el deslizamiento, en porcentaje?","r":3,"tol":0.05,"pista":"La velocidad síncrona es 1200 rpm.","e":"$\\frac{36}{1200} = 3\\%$."},
  { vista: "100 vueltas de 0.030 m² en 0.20 T, a 50 rad/s", "t":"Generador","pide":"¿Cuál es la fem máxima, en volts?","r":30,"tol":0.2,"pista":"$NBA\\omega$.","e":"$(100)(0.20)(0.030)(50) = 30$ V."},
  { vista: "La potencia depende del cubo de la velocidad.", "t":"Ventilador","pide":"¿Qué porcentaje de potencia usa a 80% de velocidad?","r":51.2,"tol":0.5,"pista":"Eleva 0.8 al cubo.","e":"$0.8^3 = 0.512$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en máquinas", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Compara siempre el arranque con la marcha.",
  montar: cuestionario([
  { "q": "Al aumentar la carga de un motor de continua, su velocidad baja y su corriente:", "o": [ "Aumenta", "Disminuye", "No cambia", "Se invierte" ], "e": "Disminuye la fuerza contraelectromotriz."
  },
  { "q": "En un motor de inducción, el rotor recibe corriente:", "o": [ "Por inducción", "Por escobillas", "De una batería", "Del eje" ], "e": "No necesita conexión eléctrica."
  },
  { "q": "Un auto eléctrico recupera energía al frenar porque:", "o": [ "El motor trabaja como generador", "El freno enfría la batería", "El motor se apaga", "La fricción produce voltaje" ], "e": "La energía de movimiento carga la batería."
  },
  { "q": "Un generador se vuelve más difícil de girar cuando:", "o": [ "Entrega más corriente", "Está desconectado", "El campo es menor", "Tiene menos vueltas" ], "e": "La corriente crea un par opuesto."
  },
  { "q": "El par de un motor de continua es proporcional a:", "o": [ "La corriente", "El tiempo", "La frecuencia de la red", "La temperatura" ], "e": "$\\tau = NIAB$."
  },
  { "q": "¿Cuál es la velocidad síncrona con 2 polos a 60 Hz?", "o": [ "3600 rpm", "1800 rpm", "1200 rpm", "7200 rpm" ], "e": "$\\frac{7200}{2}$."
  }
]) }
  ]
});
