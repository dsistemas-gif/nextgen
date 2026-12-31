/* Actividad 4.3: Sintoniza el espectro. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.3', unidad: "Unidad IV. Ecuaciones de Maxwell y ondas electromagnéticas", tema: "Ondas y espectro electromagnético", titulo: "Sintoniza el espectro",
  intro: "Radio, wifi, luz y rayos X son la misma onda con distinto ritmo. Gira la perilla y recórrelos todos.",
  logro: "Relacionas frecuencia, longitud de onda y material, y reconoces cada región del espectro.",
  niveles: [
{ nombre: "Perilla universal", insignia: "Operador de espectro", resumen: "Ajusta la frecuencia o el material.",
  guia: "En el vacío todas viajan a la misma velocidad.",
  montar: laboratorio([{ t: 'Sintoniza una longitud de onda de 12.5 cm: la banda más usada del wifi', guia: 'Más frecuencia significa ondas más cortas.', ctl: [{ k: 'f', n: 'Frecuencia (GHz)', min: .6, max: 6, paso: .1, ini: 1 }], dib: v => { const l = 30 / v.f; return fis.svg(640, 300, fis.ln(20, 130, 620, 130, fis.L, 3) + fis.onda(20, 620, 130, 70, l * 12) + fis.ln(20, 240, Math.min(620, 20 + l * 12), 240, fis.K, 4) + fis.ln(20, 230, 20, 250, fis.K, 4) + fis.ln(Math.min(620, 20 + l * 12), 230, Math.min(620, 20 + l * 12), 250, fis.K, 4) + fis.t(20 + Math.min(300, l * 6), 278, 'λ = ' + l.toFixed(1) + ' cm'), 'Onda con su longitud marcada'); }, datos: v => [['Frecuencia (GHz)', v.f], ['Longitud de onda (cm)', 30 / v.f]], ok: v => Math.abs(30 / v.f - 12.5) < .01, sol: { f: 2.4 }, pista: 'La longitud en centímetros es 30 entre los gigahertz.', e: r`$f = \frac{c}{\lambda} = \frac{3.00 \times 10^8}{0.125} = 2.4$ GHz.` },
 { t: 'Encuentra el índice de refracción que reduce luz de 600 nm a 400 nm', guia: 'La frecuencia no cambia al entrar en el material.', ctl: [{ k: 'n', n: 'Índice de refracción', min: 1, max: 2.5, paso: .1, ini: 1 }], dib: v => { const L = 90, l = L / v.n, fase = 2 * Math.PI * 300 / L; return fis.svg(640, 300, fis.r(320, 20, 300, 240, { f: '#DCEAF2' }) + fis.onda(20, 320, 140, 60, L) + fis.onda(320, 620, 140, 60, l, { f: fase }) + fis.t(170, 285, 'vacío: 600 nm', { c: fis.G }) + fis.t(470, 285, 'material: ' + Math.round(600 / v.n) + ' nm'), 'Onda que entra en un material'); }, datos: v => [['Velocidad (10⁸ m/s)', 3 / v.n], ['Longitud de onda (nm)', 600 / v.n]], ok: v => Math.abs(v.n - 1.5) < 1e-6, sol: { n: 1.5 }, pista: 'Divide 600 entre 400.', e: r`$n = \frac{600}{400} = 1.5$, un valor típico del vidrio. La luz viaja ahí a $2.0 \times 10^8$ m/s.` },
 { t: 'Lleva la perilla a la región de los rayos X', guia: 'Cada paso multiplica la frecuencia. Observa la longitud de onda.', ctl: [{ k: 'k', n: 'Frecuencia: 10 elevado a', min: 6, max: 21, paso: .5, ini: 9 }], dib: v => { const Z = [['Radio', 6, 8.5], ['Micro', 8.5, 11.5], ['Infrarrojo', 11.5, 14.6], ['UV', 14.9, 16.5], ['Rayos X', 16.5, 19.5], ['Gamma', 19.5, 21]], X = k => 20 + (k - 6) * 40; return fis.svg(640, 260, Z.map(([n, a, b], i) => fis.r(X(a), 90, X(b) - X(a) - 2, 70, { f: v.k > a && v.k <= b ? fis.R : '#D9DADD' }) + fis.t((X(a) + X(b)) / 2, 132, n, { z: 17, h: 0, c: v.k > a && v.k <= b ? '#fff' : fis.K })).join('') + fis.r(X(14.6), 78, 10, 94, { f: '#2B2B2E' }) + fis.t(X(14.75), 205, 'luz visible', { z: 17 }) + fis.p(`M${X(v.k)} 84l-12 -26h24z`, { f: fis.R, c: fis.R }), 'Espectro con un indicador'); }, datos: v => [['Exponente de la frecuencia', v.k], ['Exponente de la longitud de onda (m)', 8.48 - v.k]], ok: v => v.k > 16.5 && v.k < 19.5, sol: { k: 18 }, pista: 'Los rayos X tienen longitudes cercanas al tamaño de un átomo: 10⁻¹⁰ m.', e: r`Cerca de $10^{18}$ Hz la longitud de onda es de 0.3 nm, comparable con los átomos. Por eso revelan la estructura de los cristales.` }]) },
{ nombre: "De la más larga a la más corta", insignia: "Archivista de ondas", resumen: "Ordena tecnologías por su longitud de onda.",
  guia: "Mayor longitud significa menor frecuencia y menor energía por fotón.",
  montar: ordenar([
  { "t": "Comunicaciones, de mayor a menor longitud de onda", "inicio": "Ondas largas", "fin": "Ondas cortas", "pista": "La radio AM usa ondas de cientos de metros.", "pasos": [ { "n": "Radio AM a 1 MHz", "e": "300 m." }, { "n": "Radio FM a 100 MHz", "e": "3 m." }, { "n": "Wifi a 2.4 GHz", "e": "12.5 cm." }, { "n": "Radar de auto a 77 GHz", "e": "3.9 mm." }, { "n": "Fibra óptica en infrarrojo a 1550 nm", "e": "1.55 µm." } ]
  },
  { "t": "Luz y más allá, de menor a mayor energía", "inicio": "Fotones menos energéticos", "fin": "Fotones más energéticos", "pista": "La energía crece con la frecuencia.", "pasos": [ { "n": "Cámara térmica infrarroja", "e": "Cerca de 10 µm." }, { "n": "Luz roja", "e": "Cerca de 700 nm." }, { "n": "Luz violeta", "e": "Cerca de 400 nm." }, { "n": "Lámpara ultravioleta de desinfección", "e": "Cerca de 250 nm." }, { "n": "Rayos X de una radiografía", "e": "Menos de 0.1 nm." } ]
  }
]) },
{ nombre: "Ondas con números", insignia: "Calculista de ondas", resumen: "Calcula longitudes, campos y tiempos.",
  guia: "Usa $c = 3.00 \\times 10^8$ m/s.",
  montar: calcular([
  { vista: "$f = 90$ MHz", "t":"Estación de radio","pide":"¿Cuál es su longitud de onda, en metros?","r":3.33,"tol":0.03,"pista":"$\\lambda = \\frac{c}{f}$.","e":"$\\frac{300}{90} \\approx 3.33$ m."},
  { vista: "Una onda tiene $E_0 = 150$ V/m.", "t":"Campo magnético","pide":"¿Cuánto vale $B_0$, en microteslas?","r":0.5,"tol":0.005,"pista":"$B_0 = \\frac{E_0}{c}$.","e":"$\\frac{150}{3 \\times 10^8} = 5.0 \\times 10^{-7}$ T."},
  { vista: "Una señal tarda 40 µs en ir y volver.", "t":"Eco de radar","pide":"¿A cuántos kilómetros está el objeto?","r":6,"tol":0.05,"pista":"Recorre la distancia dos veces.","e":"$\\frac{(3 \\times 10^8)(40 \\times 10^{-6})}{2} = 6000$ m."},
  { vista: "$E = 20\\cos(10\\pi x - \\omega t)$, en el SI", "t":"Lectura de una onda","pide":"¿Cuál es la longitud de onda, en metros?","r":0.2,"tol":0.002,"pista":"$k = \\frac{2\\pi}{\\lambda}$.","e":"$\\lambda = \\frac{2\\pi}{10\\pi} = 0.20$ m."}
]) },
{ nombre: "Reto final", insignia: "Maestría en ondas", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Relaciona siempre frecuencia, longitud y energía.",
  montar: cuestionario([
  { "q": "En el vacío, todas las ondas electromagnéticas tienen la misma:", "o": [ "Velocidad", "Frecuencia", "Longitud de onda", "Energía" ], "e": "$c = \\frac{1}{\\sqrt{\\mu_0\\eps_0}}$."
  },
  { "q": "La radiación ionizante se distingue por:", "o": [ "La energía de sus fotones", "Su velocidad", "Su color", "Su polarización" ], "e": "Cada fotón puede arrancar electrones."
  },
  { "q": "En una onda plana, el campo eléctrico y el magnético:", "o": [ "Van en fase", "Se alternan", "Son paralelos", "Tienen la misma magnitud" ], "e": "Alcanzan sus máximos juntos."
  },
  { "q": "Una antena receptora vertical capta mejor una onda:", "o": [ "Con polarización vertical", "Con polarización horizontal", "De cualquier polarización por igual", "Sin polarización" ], "e": "La polarización debe coincidir."
  },
  { "q": "Un satélite geoestacionario produce retraso en una llamada porque:", "o": [ "La señal recorre una gran distancia", "El vacío frena la onda", "La antena es pequeña", "Usa ondas lentas" ], "e": "Son unos 72,000 km de subida y bajada."
  },
  { "q": "Si la frecuencia se duplica, la longitud de onda en el vacío:", "o": [ "Baja a la mitad", "Se duplica", "No cambia", "Se cuadruplica" ], "e": "$\\lambda = \\frac{c}{f}$."
  }
]) }
  ]
});
