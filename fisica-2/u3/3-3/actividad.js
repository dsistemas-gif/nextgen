/* Actividad 3.3: Doma la corriente. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.3', unidad: "Unidad III. Inducción electromagnética", tema: "Circuitos inductivos y constante de tiempo", titulo: "Doma la corriente",
  intro: "Un inductor es terco: no permite que la corriente cambie de golpe. Convierte esa terquedad en una herramienta.",
  logro: "Calculas constantes de tiempo e interpretas el encendido y el apagado de un circuito RL.",
  niveles: [
{ nombre: "Rampa de corriente", insignia: "Domador de inductores", resumen: "Ajusta L y R para lograr la curva pedida.",
  guia: "La curva llega a 63% de su valor final en una constante de tiempo.",
  montar: laboratorio([{ t: 'Logra una constante de tiempo de 10 ms', guia: 'La constante es L entre R.', ctl: [{ k: 'L', n: 'Inductancia (mH)', min: 20, max: 200, paso: 20, ini: 40 }, { k: 'R', n: 'Resistencia (Ω)', min: 2, max: 20, paso: 2, ini: 20 }], V: 12, T: 60, tt: 10, ok: v => Math.abs(v.L / v.R - 10) < 1e-9, sol: { L: 100, R: 10 }, pista: 'Milihenrys entre ohms da milisegundos.', e: r`$\tau = \frac{L}{R} = \frac{100 \text{ mH}}{10 \text{ Ω}} = 10$ ms. También sirven 60 mH con 6 Ω.` },
 { t: 'Logra 2.0 A finales con una fuente de 12 V y una constante de 50 ms', guia: 'La resistencia fija la corriente final. Después ajusta la inductancia.', ctl: [{ k: 'L', n: 'Inductancia (mH)', min: 50, max: 500, paso: 50, ini: 100 }, { k: 'R', n: 'Resistencia (Ω)', min: 2, max: 12, paso: 1, ini: 4 }], V: 12, T: 250, tt: 50, ok: v => v.R === 6 && v.L === 300, sol: { L: 300, R: 6 }, pista: 'Primero usa la ley de Ohm: 12 V entre 2.0 A.', e: r`$R = \frac{12}{2.0} = 6.0$ Ω y $L = \tau R = (0.050)(6.0) = 0.30$ H.` }
].map(o => ({ ...o, dib: v => { const t = v.L / v.R, I = o.V / v.R, m = Math.max(2.4, I * 1.2); return plano({ x: [-o.T * .02, o.T], y: [-m * .08, m], w: 640, h: 380, px: o.T > 100 ? 50 : 10, alt: 'Corriente contra tiempo en milisegundos' }).seg(0, I, o.T, I, { d: 1, s: plano.G }).f(x => I * (1 - Math.exp(-x / t)), { de: 0 }).seg(t, 0, t, I * .632, { d: 1, s: plano.K }).pt(t, I * .632).txt(t, I * .632, '63%', { dx: 12, dy: 18 }).svg(); }, datos: v => [['Constante de tiempo (ms)', v.L / v.R], ['Corriente final (A)', o.V / v.R]] })).concat([
 { t: 'Encuentra el primer momento en que la corriente supera 95% de su valor final', guia: 'La constante de tiempo es de 50 ms.', ctl: [{ k: 't', n: 'Tiempo (ms)', min: 0, max: 300, paso: 10, ini: 50 }], dib: v => plano({ x: [-6, 306], y: [-8, 112], w: 640, h: 380, px: 50, py: 25, alt: 'Porcentaje de la corriente final' }).seg(0, 95, 306, 95, { d: 1, s: plano.G }).f(x => 100 * (1 - Math.exp(-x / 50)), { de: 0 }).pt(v.t, 100 * (1 - Math.exp(-v.t / 50))).txt(215, 99, '95%', { f: plano.G }).svg(), datos: v => [['Constantes de tiempo', v.t / 50], ['Porcentaje alcanzado', 100 * (1 - Math.exp(-v.t / 50))]], ok: v => v.t === 150, sol: { t: 150 }, pista: 'Prueba con múltiplos de 50 ms.', e: r`$1 - e^{-3} \approx 0.950$. En tres constantes de tiempo se alcanza 95%, y en cinco, 99%.` }])) },
{ nombre: "Vida de un circuito RL", insignia: "Cronista de circuitos", resumen: "Ordena lo que ocurre al conectar y al desconectar.",
  guia: "El inductor se opone primero con fuerza y después cede.",
  montar: ordenar([
  { "t": "Se cierra el interruptor", "inicio": "La corriente vale cero.", "fin": "La corriente es constante: $\\frac{V}{R}$.", "pista": "La oposición es máxima al principio.", "pasos": [ { "n": "El inductor toma todo el voltaje de la fuente", "e": "Aún no hay corriente en la resistencia." }, { "n": "La corriente crece y la resistencia toma parte del voltaje", "e": "El crecimiento se vuelve más lento." }, { "n": "En $t = \\tau$ la corriente llega a 63%", "e": "Es la definición de la constante de tiempo." }, { "n": "Después de $5\\tau$ el inductor se comporta como un cable", "e": "La corriente ya casi no cambia." } ]
  },
  { "t": "Un transistor apaga la bobina de un relevador", "inicio": "Hay corriente en la bobina.", "fin": "El transistor queda protegido.", "pista": "La bobina intenta conservar su corriente.", "pasos": [ { "n": "El transistor interrumpe el camino de la corriente", "e": "La corriente tendría que caer de golpe." }, { "n": "La bobina genera un voltaje opuesto muy grande", "e": "$\\fem = -L\\frac{dI}{dt}$." }, { "n": "El diodo en paralelo empieza a conducir", "e": "Ofrece un camino alterno." }, { "n": "La corriente disminuye poco a poco por el diodo", "e": "La energía se convierte en calor." } ]
  }
]) },
{ nombre: "Tiempos y corrientes", insignia: "Cronometrista RL", resumen: "Resuelve circuitos con inductores.",
  guia: "$\\tau = \\frac{L}{R}$ y $e^{-1} \\approx 0.368$.",
  montar: calcular([
  { vista: "$L = 0.60$ H, $R = 30$ Ω", "t":"Constante de tiempo","pide":"¿Cuánto vale $\\tau$, en milisegundos?","r":20,"tol":0.1,"pista":"Divide y convierte a milisegundos.","e":"$\\frac{0.60}{30} = 0.020$ s."},
  { vista: "Fuente de 20 V, $R = 10$ Ω", "t":"Corriente en una constante","pide":"¿Cuál es la corriente en $t = \\tau$, en amperes?","r":1.264,"tol":0.01,"pista":"Es 63.2% del valor final.","e":"$2.0 \\times 0.632 = 1.26$ A."},
  { vista: "Una bobina de 0.20 H lleva 1.5 A. La corriente cae a cero en 1.0 ms.", "t":"Pico de voltaje","pide":"¿Qué voltaje promedio aparece, en volts?","r":300,"tol":1,"pista":"$\\fem = L\\frac{\\Delta I}{\\Delta t}$.","e":"$0.20 \\cdot \\frac{1.5}{0.0010} = 300$ V."},
  { vista: "Se necesita $\\tau = 5.0$ ms con $R = 40$ Ω.", "t":"Diseño","pide":"¿Qué inductancia se requiere, en milihenrys?","r":200,"tol":1,"pista":"$L = \\tau R$.","e":"$(0.0050)(40) = 0.20$ H."}
]) },
{ nombre: "Reto final", insignia: "Maestría en circuitos RL", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Piensa en el inicio y en el final de la curva.",
  montar: cuestionario([
  { "q": "Justo al cerrar un circuito RL en serie, la corriente es:", "o": [ "Cero", "$\\frac{V}{R}$", "Máxima", "Infinita" ], "e": "No puede cambiar de golpe."
  },
  { "q": "Mucho tiempo después, el voltaje en un inductor ideal es:", "o": [ "Cero", "Igual al de la fuente", "El doble", "Alterno" ], "e": "La corriente ya no cambia."
  },
  { "q": "Si se duplica la resistencia, la constante de tiempo:", "o": [ "Baja a la mitad", "Se duplica", "No cambia", "Se cuadruplica" ], "e": "$\\tau = \\frac{L}{R}$."
  },
  { "q": "El diodo en paralelo con la bobina de un relevador sirve para:", "o": [ "Evitar un pico de voltaje", "Aumentar la fuerza", "Encender un LED", "Ahorrar energía" ], "e": "Da un camino a la corriente al desconectar."
  },
  { "q": "La unidad henry equivale a:", "o": [ "V·s/A", "A·s/V", "V/A", "A·V" ], "e": "Sale de $\\fem = L\\frac{dI}{dt}$."
  },
  { "q": "Un inductor en serie con una fuente conmutada sirve para:", "o": [ "Suavizar la corriente", "Aumentar el ruido", "Guardar carga", "Bloquear la corriente continua" ], "e": "Se opone a los cambios de corriente."
  }
]) }
  ]
});
