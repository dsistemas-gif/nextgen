/* Actividad 3.4: Vaivén de energía. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.4', unidad: "Unidad III. Inducción electromagnética", tema: "Inductancia, energía almacenada y transferencia de energía", titulo: "Vaivén de energía",
  intro: "La energía de una bobina vive en su campo. Aprende a guardarla, a transferirla y a dejarla columpiarse.",
  logro: "Calculas inductancias y energías, y describes la oscilación entre una bobina y un capacitor.",
  niveles: [
{ nombre: "Columpio de energía", insignia: "Ingeniero de resonancia", resumen: "Ajusta componentes y observa el intercambio.",
  guia: "La energía eléctrica y la magnética se turnan.",
  montar: laboratorio([{ t: 'Guarda exactamente 4.0 J en un inductor de 0.50 H', guia: 'La energía crece con el cuadrado de la corriente.', ctl: [{ k: 'I', n: 'Corriente (A)', min: 0, max: 8, paso: .5, ini: 2 }], dib: v => plano({ x: [-.2, 8.3], y: [-1.2, 17], w: 640, h: 380, px: 1, py: 4, alt: 'Energía contra corriente' }).seg(0, 4, 8.3, 4, { d: 1, s: plano.G }).f(i => .25 * i * i, { de: 0 }).pt(v.I, .25 * v.I ** 2).txt(5.6, 14, 'energía (J)', { f: plano.R, dx: -60 }).svg(), datos: v => [['Corriente (A)', v.I], ['Energía (J)', .25 * v.I ** 2]], ok: v => v.I === 4, sol: { I: 4 }, pista: 'U = ½LI². Despeja la corriente.', e: r`$I = \sqrt{\frac{2U}{L}} = \sqrt{16} = 4.0$ A.` },
 { t: 'Elige el capacitor que oscila a 1.0 kHz con una bobina de 10 mH', guia: 'Se acepta un error de 2%. Más capacitancia hace más lento el vaivén.', ctl: [{ k: 'C', n: 'Capacitancia (µF)', min: .5, max: 6, paso: .1, ini: 1 }], dib: v => { const w = 1 / Math.sqrt(.01 * v.C * 1e-6); return plano({ x: [-.05, 3], y: [-1.25, 1.35], w: 640, h: 380, px: 1, py: 1, alt: 'Oscilación contra tiempo en milisegundos' }).f(t => Math.cos(2 * Math.PI * t), { s: plano.L, de: 0, w: 7 }).f(t => Math.cos(w * t / 1e3), { de: 0, n: 700 }).txt(1.6, 1.14, 'la curva gris es la meta', { f: plano.G }).svg(); }, datos: v => [['Capacitancia (µF)', v.C], ['Frecuencia (Hz)', 1 / (2 * Math.PI * Math.sqrt(.01 * v.C * 1e-6))]], ok: v => Math.abs(1 / (2 * Math.PI * Math.sqrt(.01 * v.C * 1e-6)) - 1000) < 20, sol: { C: 2.5 }, pista: 'Con 1 µF la frecuencia es 1590 Hz. Para bajarla, aumenta C.', e: r`$C = \frac{1}{(2\pi f)^2L} \approx 2.5$ µF.` },
 { t: 'Detén el reloj en un instante en que toda la energía esté en la bobina', guia: 'Al inicio, el capacitor tiene toda la energía. El tiempo se mide en fracciones del periodo T.', ctl: [{ k: 't', n: 'Tiempo (fracción de T)', min: 0, max: 1, paso: .05, ini: .1 }], dib: v => { const e = Math.cos(2 * Math.PI * v.t) ** 2, m = 1 - e, x = 320 + 0; return fis.svg(640, 340, fis.r(120, 60 + 220 * m, 130, 220 * e, { f: fis.K }) + fis.r(390, 60 + 220 * e, 130, 220 * m, { f: fis.R }) + fis.r(120, 60, 130, 220, { c: fis.G, w: 3 }) + fis.r(390, 60, 130, 220, { c: fis.G, w: 3 }) + fis.t(185, 42, 'Capacitor') + fis.t(455, 42, 'Bobina', { c: fis.R }) + fis.t(185, 312, Math.round(e * 100) + '%') + fis.t(455, 312, Math.round(m * 100) + '%', { c: fis.R }), 'Energía repartida entre capacitor y bobina'); }, datos: v => [['Energía eléctrica (%)', Math.round(100 * Math.cos(2 * Math.PI * v.t) ** 2)], ['Corriente relativa', Math.abs(Math.sin(2 * Math.PI * v.t))]], ok: v => Math.abs(v.t - .25) < 1e-9 || Math.abs(v.t - .75) < 1e-9, sol: { t: .25 }, pista: 'La energía va y viene dos veces por periodo.', e: 'En T/4 el capacitor está descargado y la corriente es máxima. En 3T/4 ocurre lo mismo con la corriente en sentido contrario.' }]) },
{ nombre: "¿Dónde está la energía?", insignia: "Contador de energía", resumen: "Ubica la energía en cada situación.",
  guia: "Pregúntate si hay carga separada, corriente o ambas.",
  montar: clasificar([
  { "n": "En un campo eléctrico", "d": "Hay voltaje entre conductores"
  },
  { "n": "En un campo magnético", "d": "Hay corriente en una bobina"
  },
  { "n": "Se transfiere entre bobinas", "d": "Un flujo variable compartido"
  }
], [
  { "t": "El capacitor de un flash listo para disparar", "g": 0, "e": "$U = \\frac{1}{2}CV^2$."
  },
  { "t": "Un circuito LC en el instante en que la corriente es cero", "g": 0, "e": "Toda la energía está en el capacitor."
  },
  { "t": "El imán superconductor de un hospital", "g": 1, "e": "La corriente circula de forma permanente."
  },
  { "t": "La bobina de ignición antes de la chispa", "g": 1, "e": "Se carga con corriente y después se interrumpe."
  },
  { "t": "Un circuito LC con el capacitor descargado", "g": 1, "e": "La corriente es máxima."
  },
  { "t": "Un transformador que alimenta una lámpara", "g": 2, "e": "El primario y el secundario comparten el flujo."
  },
  { "t": "Un cepillo dental en su base de carga", "g": 2, "e": "Es inducción mutua."
  }
]) },
{ nombre: "Diseño de inductores", insignia: "Diseñador de bobinas", resumen: "Calcula inductancia, energía y acoplamiento.",
  guia: "Usa $\\mu_0 = 4\\pi \\times 10^{-7}$ T·m/A.",
  montar: calcular([
  { vista: "$L = 0.40$ H con 5.0 A", "t":"Energía","pide":"¿Cuánta energía guarda, en joules?","r":5,"tol":0.05,"pista":"$U = \\frac{1}{2}LI^2$.","e":"$\\frac{1}{2}(0.40)(25) = 5.0$ J."},
  { vista: "Un inductor de 2.0 mH se rehace con el triple de vueltas, igual área y longitud.", "t":"Más vueltas","pide":"¿Cuál es su nueva inductancia, en milihenrys?","r":18,"tol":0.1,"pista":"$L$ es proporcional a $N^2$.","e":"$2.0 \\times 9 = 18$ mH."},
  { vista: "$M = 30$ mH. La corriente del primario cambia 2.0 A en 5.0 ms.", "t":"Inductancia mutua","pide":"¿Qué fem aparece en el secundario, en volts?","r":12,"tol":0.1,"pista":"$\\fem_2 = M\\frac{\\Delta I_1}{\\Delta t}$.","e":"$0.030 \\cdot \\frac{2.0}{0.0050} = 12$ V."},
  { vista: "Un capacitor de 100 µF a 20 V se descarga en una bobina ideal de 1.0 mH.", "t":"Corriente máxima","pide":"¿Cuál es la corriente máxima, en amperes?","r":6.32,"tol":0.05,"pista":"Iguala $\\frac{1}{2}CV^2$ con $\\frac{1}{2}LI^2$.","e":"$I = 20\\sqrt{\\frac{10^{-4}}{10^{-3}}} \\approx 6.3$ A."}
]) },
{ nombre: "Reto final", insignia: "Maestría en energía magnética", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Usa la conservación de la energía.",
  montar: cuestionario([
  { "q": "Si la corriente de un inductor se duplica, su energía:", "o": [ "Se cuadruplica", "Se duplica", "No cambia", "Baja a la mitad" ], "e": "Depende de $I^2$."
  },
  { "q": "La inductancia de un solenoide depende de:", "o": [ "Su geometría y su núcleo", "La corriente", "El voltaje", "El tiempo" ], "e": "$L = \\frac{\\mu N^2A}{l}$."
  },
  { "q": "En un circuito LC ideal, la energía total:", "o": [ "Se conserva", "Disminuye", "Aumenta", "Es cero" ], "e": "Pasa de un campo al otro."
  },
  { "q": "Si $C$ se multiplica por 4, el periodo de oscilación:", "o": [ "Se duplica", "Se cuadruplica", "Baja a la mitad", "No cambia" ], "e": "$T = 2\\pi\\sqrt{LC}$."
  },
  { "q": "El acoplamiento entre dos bobinas mejora cuando:", "o": [ "Están cerca y alineadas", "Están perpendiculares", "Se usa corriente continua", "Se separan" ], "e": "Más líneas atraviesan a ambas."
  },
  { "q": "En un circuito real, la oscilación se apaga porque:", "o": [ "Los cables se calientan", "El capacitor se rompe", "La carga desaparece", "El campo se escapa siempre" ], "e": "La resistencia disipa energía."
  }
]) }
  ]
});
