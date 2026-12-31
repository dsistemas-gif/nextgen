/* Actividad 5.1: El baile de los fasores. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.1', unidad: "Unidad V. Circuitos de corriente alterna", tema: "Circuitos RLC en serie y paralelo", titulo: "El baile de los fasores",
  intro: "En corriente alterna los voltajes no llegan juntos a la fiesta. Aprende a sumarlos con fasores.",
  logro: "Calculas impedancia, corriente y fase, y reconoces un circuito inductivo o capacitivo.",
  niveles: [
{ nombre: "Pista de fasores", insignia: "Coreógrafo de señales", resumen: "Ajusta componentes y observa las flechas.",
  guia: "La flecha roja es el voltaje total. La horizontal es la resistencia.",
  montar: laboratorio([{ t: 'Logra una corriente de 2.5 a 2.6 A con 127 V y 60 Hz', guia: 'R = 40 Ω y C = 50 µF. Cambia la bobina.', ctl: [{ k: 'L', n: 'Inductancia (H)', min: .05, max: .5, paso: .01, ini: .4 }], R: v => 40, L: v => v.L, ok: (z, i) => i >= 2.5 && i <= 2.6, sol: { L: .22 }, pista: 'La impedancia debe quedar cerca de 50 Ω.', e: r`$Z = \frac{127}{2.55} \approx 50$ Ω exige una reactancia neta de 30 Ω. Se logra con 0.22 H. También con 0.06 H, ahora en un circuito capacitivo.` },
 { t: 'Logra que la corriente se atrase 45°', guia: 'L = 0.20 H y C = 50 µF. Cambia la resistencia. Se acepta un error de 1°.', ctl: [{ k: 'R', n: 'Resistencia (Ω)', min: 5, max: 60, paso: 1, ini: 50 }], R: v => v.R, L: v => .2, ok: (z, i, f) => Math.abs(f - 45) < 1, sol: { R: 22 }, pista: 'A 45° la resistencia iguala a la reactancia neta.', e: r`$X_L - X_C = 75.4 - 53.1 \approx 22$ Ω. Con $R = 22$ Ω, $\tan\phi = 1$.` }
].map(o => { const c = v => { const R = o.R(v), XL = 377 * o.L(v), XC = 53.05, X = XL - XC, Z = Math.hypot(R, X); return { R, XL, XC, X, Z, I: 127 / Z, f: Math.atan2(X, R) * 180 / Math.PI }; }; return { t: o.t, guia: o.guia, ctl: o.ctl, sol: o.sol, pista: o.pista, e: o.e, ok: v => { const q = c(v); return o.ok(q.Z, q.I, q.f); }, datos: v => { const q = c(v); return [['Impedancia (Ω)', q.Z], ['Corriente (A)', q.I], ['Fase (grados)', q.f]]; },
  dib: v => { const q = c(v), k = Math.min(1.9, 190 / Math.max(q.XL, q.XC, q.R)), x = 200, y = 210; return fis.svg(640, 420, fis.fl(x, y, x, y - q.XL * k, fis.G, 5) + fis.fl(x, y, x, y + q.XC * k, fis.G, 5) + fis.fl(x, y, x + q.R * k * 1, y, fis.K, 5) + fis.ln(x + q.R * k, y, x + q.R * k, y - q.X * k, fis.G, 2.5, 1) + fis.fl(x, y, x + q.R * k, y - q.X * k, fis.R, 7) + fis.t(x - 14, y - q.XL * k + 20, 'V bobina', { a: 'end', c: fis.G }) + fis.t(x - 14, y + q.XC * k - 4, 'V capacitor', { a: 'end', c: fis.G }) + fis.t(x + q.R * k + 16, y - q.X * k + (q.X < 0 ? 22 : 0), '127 V', { a: 'start', c: fis.R, z: 24 }), 'Diagrama de fasores'); } }; }).concat([
 { t: 'Protege la bocina de agudos: iguala la reactancia del capacitor con 8.0 Ω a 3.0 kHz', guia: 'Se acepta de 7.8 a 8.2 Ω.', ctl: [{ k: 'C', n: 'Capacitancia (µF)', min: 1, max: 20, paso: .2, ini: 15 }], dib: v => { const g = f => { const x = 1 / (2 * Math.PI * f * v.C * 1e-6); return 8 / Math.hypot(8, x); }; return plano({ x: [1.95, 4.35], y: [-.1, 1.15], w: 640, h: 380, px: 1, py: .25, tx: x => ({ 2: '100', 3: '1000', 4: '10,000' })[x] || '', alt: 'Voltaje que recibe la bocina según la frecuencia en hertz' }).seg(3.477, 0, 3.477, .707, { d: 1, s: plano.G }).seg(2, .707, 4.35, .707, { d: 1, s: plano.G }).f(x => g(10 ** x), { de: 2 }).txt(2.1, .78, '71%', { f: plano.G }).txt(3.5, .1, '3 kHz', { f: plano.G }).svg(); }, datos: v => [['Reactancia a 3 kHz (Ω)', 1e6 / (2 * Math.PI * 3000 * v.C)], ['Capacitancia (µF)', v.C]], ok: v => Math.abs(1e6 / (2 * Math.PI * 3000 * v.C) - 8) <= .2, sol: { C: 6.6 }, pista: 'La reactancia es inversamente proporcional a C.', e: r`$C = \frac{1}{2\pi fX_C} = \frac{1}{2\pi(3000)(8.0)} \approx 6.6$ µF. Las notas graves ya no llegan a la bocina.` }])) },
{ nombre: "¿Se adelanta o se atrasa?", insignia: "Lector de fases", resumen: "Decide el carácter de cada circuito a la frecuencia indicada.",
  guia: "Compara $X_L$ con $X_C$.",
  montar: clasificar([
  { "n": "Inductivo", "d": "La corriente se atrasa"
  },
  { "n": "Capacitivo", "d": "La corriente se adelanta"
  },
  { "n": "Resistivo", "d": "Voltaje y corriente en fase"
  }
], [
  { "t": "$X_L = 80$ Ω, $X_C = 30$ Ω, en serie", "g": 0, "e": "Domina la bobina."
  },
  { "t": "Un motor con poca carga", "g": 0, "e": "Sus devanados son bobinas."
  },
  { "t": "$X_L = 20$ Ω, $X_C = 70$ Ω, en serie", "g": 1, "e": "Domina el capacitor."
  },
  { "t": "Un circuito RC en serie", "g": 1, "e": "No hay bobina que compense."
  },
  { "t": "En paralelo, $I_L = 1$ A e $I_C = 3$ A", "g": 1, "e": "En paralelo se comparan corrientes."
  },
  { "t": "$X_L = X_C = 50$ Ω, en serie", "g": 2, "e": "Está en resonancia."
  },
  { "t": "Una parrilla eléctrica", "g": 2, "e": "Es casi una resistencia pura."
  }
]) },
{ nombre: "Impedancias", insignia: "Calculista de alterna", resumen: "Resuelve circuitos paso a paso.",
  guia: "A 60 Hz, $\\omega = 377$ rad/s.",
  montar: calcular([
  { vista: "$L = 0.10$ H a 60 Hz", "t":"Reactancia inductiva","pide":"¿Cuánto vale $X_L$, en ohms?","r":37.7,"tol":0.2,"pista":"$X_L = \\omega L$.","e":"$377 \\times 0.10 = 37.7$ Ω."},
  { vista: "$R = 40$ Ω, $X_L = 50$ Ω, $X_C = 20$ Ω, en serie", "t":"Impedancia","pide":"¿Cuánto vale $Z$, en ohms?","r":50,"tol":0.1,"pista":"$\\sqrt{R^2 + (X_L - X_C)^2}$.","e":"$\\sqrt{40^2 + 30^2} = 50$ Ω."},
  { vista: "El circuito anterior se conecta a 100 V.", "t":"Corriente","pide":"¿Cuál es la corriente eficaz, en amperes?","r":2,"tol":0.01,"pista":"$I = \\frac{V}{Z}$.","e":"$\\frac{100}{50} = 2.0$ A."},
  { vista: "$I_R = 3$ A, $I_L = 6$ A, $I_C = 2$ A", "t":"En paralelo","pide":"¿Cuál es la corriente total, en amperes?","r":5,"tol":0.01,"pista":"Resta $I_C$ de $I_L$ y usa Pitágoras.","e":"$\\sqrt{3^2 + 4^2} = 5$ A."}
]) },
{ nombre: "Reto final", insignia: "Maestría en circuitos RLC", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Piensa en flechas, no en números sueltos.",
  montar: cuestionario([
  { "q": "Un multímetro marca 127 V en un contacto. El voltaje de pico es:", "o": [ "180 V", "127 V", "254 V", "90 V" ], "e": "$127\\sqrt{2}$."
  },
  { "q": "¿Por qué el voltaje de la bobina puede superar al de la fuente?", "o": [ "Porque se compensa con el del capacitor", "Porque crea energía", "Por un error del medidor", "Porque la resistencia es cero" ], "e": "Está casi opuesto al del capacitor."
  },
  { "q": "A frecuencia muy alta, un inductor se comporta como:", "o": [ "Un circuito abierto", "Un cable", "Una pila", "Un capacitor" ], "e": "$X_L = \\omega L$ es enorme."
  },
  { "q": "En un circuito en paralelo, lo que es común a todos los elementos es:", "o": [ "El voltaje", "La corriente", "La potencia", "La fase de la corriente" ], "e": "Están conectados a los mismos puntos."
  },
  { "q": "Con $R = 10$ Ω y $X_L - X_C = 10$ Ω, el ángulo de fase es:", "o": [ "45°", "90°", "0°", "30°" ], "e": "$\\arctan 1$."
  },
  { "q": "Un capacitor en serie con una bocina deja pasar mejor:", "o": [ "Los agudos", "Los graves", "La corriente continua", "Todo por igual" ], "e": "Su reactancia baja con la frecuencia."
  }
]) }
  ]
});
