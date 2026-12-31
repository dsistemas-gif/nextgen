/* Actividad 5.2: Sintoniza la estación. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.2', unidad: "Unidad V. Circuitos de corriente alterna", tema: "Resonancia y factor de calidad", titulo: "Sintoniza la estación",
  intro: "En el aire hay cientos de señales. La resonancia te permite escuchar solo una. Afina el oído de tu circuito.",
  logro: "Calculas la resonancia, el factor de calidad y el ancho de banda.",
  niveles: [
{ nombre: "Receptor de laboratorio", insignia: "Afinador experto", resumen: "Mueve componentes hasta sintonizar.",
  guia: "El pico marca la frecuencia a la que el circuito responde mejor.",
  montar: laboratorio([{ t: 'Sintoniza una estación de 1000 kHz con una bobina de 200 µH', guia: 'Un error menor que 3 kHz es suficiente.', ctl: [{ k: 'C', n: 'Capacitancia (pF)', min: 50, max: 400, paso: 1, ini: 200 }], dib: v => { const f0 = 1 / (2 * Math.PI * Math.sqrt(.0002 * v.C * 1e-6)); return plano({ x: [580, 1620], y: [-.09, 1.2], w: 640, h: 380, px: 200, py: .5, alt: 'Respuesta del receptor según la frecuencia en kHz' }).seg(1000, 0, 1000, 1.05, { d: 1, s: plano.K }).f(f => 1 / Math.hypot(1, 30 * (f / f0 - f0 / f)), { n: 900 }).txt(1010, 1.09, 'estación: 1000 kHz').svg(); }, datos: v => [['Resonancia (kHz)', 1 / (2 * Math.PI * Math.sqrt(.0002 * v.C * 1e-6))], ['Capacitancia (pF)', v.C]], ok: v => Math.abs(1 / (2 * Math.PI * Math.sqrt(.0002 * v.C * 1e-6)) - 1000) < 3, sol: { C: 127 }, pista: 'Con 200 pF resuena en 796 kHz. Para subir la frecuencia, reduce C.', e: r`$C = \frac{1}{(2\pi f_0)^2L} \approx 127$ pF.` },
 { t: 'Ajusta la resistencia para un ancho de banda de 2.0 kHz', guia: 'L = 2.0 mH, C = 5.0 nF. El circuito resuena en 50.3 kHz.', ctl: [{ k: 'R', n: 'Resistencia (Ω)', min: 2, max: 80, paso: .5, ini: 60 }], dib: v => { const Q = 632.5 / v.R, g = f => 1 / Math.hypot(1, Q * (f / 50.33 - 50.33 / f)), b = 50.33 / Q; return plano({ x: [43.5, 57.5], y: [-.09, 1.2], w: 640, h: 380, px: 2, py: .5, alt: 'Curva de resonancia en kHz' }).banda(50.33 - b / 2, 50.33 + b / 2, 0, .707).f(g, { n: 700 }).seg(43.5, .707, 57.5, .707, { d: 1, s: plano.G }).txt(43.9, .76, '71%', { f: plano.G }).svg(); }, datos: v => [['Factor de calidad Q', 632.5 / v.R], ['Ancho de banda (kHz)', v.R / (2 * Math.PI * 2)]], ok: v => Math.abs(v.R / (4 * Math.PI) - 2) < .05, sol: { R: 25 }, pista: 'El ancho de banda es R/(2πL).', e: r`$Q = \frac{50.3}{2.0} \approx 25$ y $R = \frac{632}{25} \approx 25$ Ω. Menos resistencia haría la curva más angosta.` },
 { t: 'Rescata un cargador: una funda metálica subió la inductancia 10%. Ajusta la frecuencia de trabajo', guia: 'Antes resonaba en 125 kHz. El capacitor no cambió.', ctl: [{ k: 'f', n: 'Frecuencia (kHz)', min: 100, max: 150, paso: 1, ini: 125 }], dib: v => { const g = f => 1 / Math.hypot(1, 40 * (f / 119.18 - 119.18 / f)); return plano({ x: [99, 151], y: [-.09, 1.2], w: 640, h: 380, px: 10, py: .5, alt: 'Potencia recibida según la frecuencia en kHz' }).f(g, { n: 700 }).seg(125, 0, 125, 1.05, { d: 1, s: plano.G }).pt(v.f, g(v.f)).txt(126, 1.08, 'antes: 125 kHz', { f: plano.G }).svg(); }, datos: v => [['Frecuencia (kHz)', v.f], ['Respuesta relativa', 1 / Math.hypot(1, 40 * (v.f / 119.18 - 119.18 / v.f))]], ok: v => Math.abs(v.f - 119.18) < .6, sol: { f: 119 }, pista: 'Más inductancia baja la resonancia.', e: r`$f_0' = \frac{125}{\sqrt{1.1}} \approx 119$ kHz. Los cargadores reales hacen este ajuste solos.` }]) },
{ nombre: "Taller de sintonía", insignia: "Técnico de resonancia", resumen: "Encuentra los errores de los diagnósticos.",
  guia: "Revisa la raíz cuadrada y el papel de la resistencia.",
  montar: encontrar([
  { "t": "Un técnico quiere duplicar la frecuencia de resonancia", "html": "<p data-h=\"f1\">Reduce la capacitancia a la mitad</p><p data-h=\"\" data-n=\"0\">También podría reducir la inductancia a la cuarta parte</p><p data-h=\"\" data-n=\"1\">La resistencia no cambia la frecuencia de resonancia en serie</p>", "notas": [ "$f_0$ depende del producto $LC$.", "Solo cambia la altura y el ancho." ], "fallas": { "f1": { "n": "Olvidó la raíz", "e": "Debe reducirla a la cuarta parte." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Análisis de un circuito en serie en resonancia", "html": "<p data-h=\"\" data-n=\"0\">La corriente está en fase con el voltaje</p><p data-h=\"f1\">El voltaje del capacitor es cero</p><p data-h=\"\" data-n=\"1\">La impedancia es igual a la resistencia</p>", "notas": [ "Las reactancias se cancelan.", "Es su valor mínimo." ], "fallas": { "f1": { "n": "Se cancela la suma, no cada uno", "e": "Puede ser $Q$ veces el de la fuente." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Selección de un filtro", "html": "<p data-h=\"f1\">Más resistencia hace al filtro más selectivo</p><p data-h=\"\" data-n=\"0\">Un $Q$ de 100 en 1 MHz da una banda de 10 kHz</p><p data-h=\"f2\">Un $Q$ muy alto tolera mejor los cambios de temperatura</p>", "notas": [ "$\\Delta f = \\frac{f_0}{Q}$." ], "fallas": { "f1": { "n": "Al revés", "e": "Baja $Q$ y ensancha la banda." }, "f2": { "n": "Tolerancia equivocada", "e": "Una curva angosta se desafina con cambios pequeños." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Cálculos de resonancia", insignia: "Diseñador de filtros", resumen: "Calcula frecuencias, calidad y voltajes.",
  guia: "$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ y $Q = \\frac{f_0}{\\Delta f}$.",
  montar: calcular([
  { vista: "$f_0 = 100$ kHz, ancho de banda de 5 kHz", "t":"Factor de calidad","pide":"¿Cuánto vale $Q$?","r":20,"tol":0.1,"pista":"Divide las dos frecuencias.","e":"$\\frac{100}{5} = 20$."},
  { vista: "Fuente de 2.0 V, $Q = 40$", "t":"Voltaje amplificado","pide":"¿Qué voltaje alcanza el capacitor en resonancia, en volts?","r":80,"tol":0.5,"pista":"Es $Q$ veces el de la fuente.","e":"$40 \\times 2.0 = 80$ V."},
  { vista: "12 V, $R = 8.0$ Ω, en serie", "t":"Corriente en resonancia","pide":"¿Cuál es la corriente, en amperes?","r":1.5,"tol":0.01,"pista":"En resonancia $Z = R$.","e":"$\\frac{12}{8.0} = 1.5$ A."},
  { vista: "Un circuito resuena en 600 kHz. La capacitancia se hace 9 veces mayor.", "t":"Cambio de capacitor","pide":"¿Cuál es la nueva frecuencia, en kHz?","r":200,"tol":1,"pista":"Depende de $\\frac{1}{\\sqrt{C}}$.","e":"$\\frac{600}{3} = 200$ kHz."}
]) },
{ nombre: "Reto final", insignia: "Maestría en resonancia", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Imagina la curva antes de responder.",
  montar: cuestionario([
  { "q": "En resonancia en serie:", "o": [ "La corriente es máxima", "La impedancia es máxima", "No hay corriente", "La fase es 90°" ], "e": "$X_L = X_C$."
  },
  { "q": "En un circuito ideal en paralelo, en resonancia, la corriente de la fuente es:", "o": [ "Mínima", "Máxima", "Infinita", "Alterna de otra frecuencia" ], "e": "La energía circula entre $L$ y $C$."
  },
  { "q": "El factor $Q$ compara:", "o": [ "Energía almacenada y pérdidas", "Voltaje y corriente", "Carga y tiempo", "Vueltas y área" ], "e": "Energía almacenada y perdida por ciclo."
  },
  { "q": "En los extremos del ancho de banda, la potencia es:", "o": [ "La mitad de la máxima", "La cuarta parte", "Cero", "La máxima" ], "e": "La corriente es 71% de la máxima."
  },
  { "q": "Si $L$ y $C$ se duplican, la frecuencia de resonancia:", "o": [ "Baja a la mitad", "Se duplica", "No cambia", "Baja a la cuarta parte" ], "e": "$\\sqrt{4} = 2$."
  },
  { "q": "¿Qué peligro tiene un circuito en serie de alto $Q$?", "o": [ "Voltajes internos elevados", "Corriente nula", "Frecuencia inestable de la red", "Radiación ionizante" ], "e": "El voltaje en $L$ y $C$ se multiplica por $Q$."
  }
]) }
  ]
});
