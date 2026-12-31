/* Actividad 2.3: Taller de solenoides. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.3', unidad: "Unidad II. Campos magnéticos estacionarios", tema: "Ley de Ampere y aplicaciones", titulo: "Taller de solenoides",
  intro: "Con una trayectoria bien elegida, una suma infinita se vuelve una multiplicación. Ponte el overol y enrolla cobre.",
  logro: "Aplicas la ley de Ampere y diseñas solenoides para un campo dado.",
  niveles: [
{ nombre: "Mesa de devanado", insignia: "Maestro de bobinas", resumen: "Ajusta vueltas, longitud y trayectorias.",
  guia: "Dentro de un solenoide largo solo importan las vueltas por metro.",
  montar: laboratorio([{ t: 'Diseña un solenoide de 10 mT con 2.0 A, sin núcleo', guia: 'Se acepta un error de 3%.', ctl: [{ k: 'N', n: 'Vueltas', min: 100, max: 1000, paso: 50, ini: 300 }, { k: 'L', n: 'Longitud (cm)', min: 10, max: 50, paso: 5, ini: 30 }],
  dib: v => { const w = v.L * 10, x = 320 - w / 2, m = Math.min(60, Math.round(v.N / 12)); let s = ''; for (let i = 0; i < m; i++) { const u = x + w * (i + .5) / m; s += fis.p(`M${u} 90A16 80 0 0 0 ${u} 250`, { c: '#B87333', w: 3 }); } const B = 4e-7 * Math.PI * v.N / v.L * 100 * 2 * 1e3, k = Math.max(1, Math.min(7, Math.round(B / 2))); for (let i = 0; i < k; i++) { const y = 170 + (i - (k - 1) / 2) * 20; s += fis.fl(Math.max(6, x - 40), y, Math.min(632, x + w + 50), y, fis.R, 3.5); } return fis.svg(640, 320, s + fis.t(320, 300, B.toFixed(1) + ' mT', { z: 26, c: fis.R }), 'Solenoide con líneas de campo'); },
  datos: v => [['Vueltas por metro', v.N / v.L * 100], ['Campo (mT)', 4e-4 * Math.PI * v.N / v.L * 200]], ok: v => Math.abs(4e-4 * Math.PI * v.N / v.L * 200 - 10) < .3, sol: { N: 800, L: 20 }, pista: 'Necesitas cerca de 4000 vueltas por metro.', e: r`$n = \frac{B}{\mu_0I} \approx 3980$ vueltas por metro. Sirven 800 vueltas en 20 cm.` },
 { t: 'Encuentra dónde es máximo el campo de un cable de 2.0 mm de radio con 10 A', guia: 'La trayectoria de Ampere es un círculo. Su radio decide cuánta corriente encierra.', ctl: [{ k: 'r', n: 'Radio de la trayectoria (mm)', min: .5, max: 8, paso: .5, ini: .5 }],
  dib: v => plano({ x: [-.3, 8.4], y: [-.09, 1.15], w: 640, h: 380, px: 1, py: .25, alt: 'Campo de un cable grueso en mT' }).banda(0, 2, 0, 1.15, { f: '#B87333', o: .25 }).f(r => r < 2 ? r / 2 : 2 / r, { de: 0 }).pt(v.r, v.r < 2 ? v.r / 2 : 2 / v.r).txt(.2, 1.05, 'cobre').txt(4.5, .8, 'campo (mT)', { f: plano.R }).svg(),
  datos: v => [['Corriente encerrada (A)', v.r < 2 ? 10 * v.r * v.r / 4 : 10], ['Campo (mT)', v.r < 2 ? v.r / 2 : 2 / v.r]], ok: v => v.r === 2, sol: { r: 2 }, pista: 'Adentro crece y afuera disminuye.', e: r`Adentro $B$ crece con $r$ y afuera cae como $\frac{1}{r}$. El máximo está en la superficie: $\frac{(2 \times 10^{-7})(10)}{0.0020} = 1.0$ mT.` },
 { t: 'Coloca la menor trayectoria con campo cero alrededor de un cable coaxial', guia: 'El centro lleva 8 A hacia ti. El blindaje, de 4 a 5 mm, regresa 8 A.', ctl: [{ k: 'r', n: 'Radio de la trayectoria (mm)', min: 1, max: 8, paso: .5, ini: 2 }],
  dib: v => { const k = 24; return fis.svg(640, 420, fis.c(320, 210, 4.5 * k, { c: '#B9BBC0', w: k }) + fis.c(320, 210, k, { f: '#B87333', c: '#B87333' }) + fis.sale(320, 210, 14) + [0, 1, 2, 3, 4, 5].map(i => fis.entra(320 + 4.5 * k * Math.cos(i * Math.PI / 3), 210 + 4.5 * k * Math.sin(i * Math.PI / 3), 9)).join('') + fis.c(320, 210, v.r * k, { c: fis.R, w: 5, d: 1 }), 'Corte de un cable coaxial con trayectoria de Ampere'); },
  datos: v => { const i = v.r < 4 ? 8 : v.r < 5 ? 8 * (1 - (v.r * v.r - 16) / 9) : 0; return [['Corriente encerrada (A)', i], ['Campo (mT)', .2 * i / v.r]]; }, ok: v => v.r === 5, sol: { r: 5 }, pista: 'La corriente neta encerrada debe ser cero.', e: 'Al abarcar todo el blindaje, las corrientes suman cero y el campo exterior desaparece. Por eso el cable coaxial no interfiere con sus vecinos.' }]) },
{ nombre: "Receta de Ampere", insignia: "Estratega de trayectorias", resumen: "Ordena los pasos para aplicar la ley.",
  guia: "Primero se observa la simetría.",
  montar: ordenar([
  { "t": "Campo de un solenoide largo", "inicio": "Se conocen $n$ e $I$.", "fin": "Resultado: $B = \\mu_0nI$.", "pista": "Se empieza por imaginar la forma del campo.", "pasos": [ { "n": "Reconoce que el campo es uniforme adentro y casi cero afuera", "e": "Es la simetría que permite resolver." }, { "n": "Traza un rectángulo con un lado dentro y otro fuera", "e": "El lado interior mide $l$." }, { "n": "Evalúa la integral: solo aporta el lado interior, $Bl$", "e": "Los otros lados son perpendiculares o están donde el campo es cero." }, { "n": "Cuenta la corriente encerrada: $nlI$", "e": "Cada vuelta que cruza el rectángulo suma $I$." }, { "n": "Iguala y cancela $l$", "e": "$Bl = \\mu_0nlI$." } ]
  },
  { "t": "Campo fuera de un cable grueso", "inicio": "Lleva una corriente $I$.", "fin": "Resultado: $B = \\frac{\\mu_0I}{2\\pi r}$.", "pista": "La trayectoria debe tener la forma de las líneas de campo.", "pasos": [ { "n": "Traza un círculo concéntrico de radio $r$", "e": "El campo es constante sobre él." }, { "n": "Escribe la integral como $B(2\\pi r)$", "e": "$\\v{B}$ es paralelo a la trayectoria." }, { "n": "Determina la corriente encerrada: toda, $I$", "e": "El círculo rodea al cable completo." }, { "n": "Despeja $B$", "e": "Se divide entre $2\\pi r$." } ]
  }
]) },
{ nombre: "Diseño de electroimanes", insignia: "Diseñador de campos", resumen: "Calcula solenoides, toroides y corrientes.",
  guia: "Usa $\\mu_0 = 4\\pi \\times 10^{-7}$ T·m/A.",
  montar: calcular([
  { vista: "1500 vueltas por metro, 4.0 A", "t":"Solenoide","pide":"¿Cuánto mide el campo, en militeslas?","r":7.54,"tol":0.05,"pista":"$B = \\mu_0nI$.","e":"$(4\\pi \\times 10^{-7})(6000) = 7.54$ mT."},
  { vista: "El mismo solenoide con un núcleo de $\\mu_r = 100$", "t":"Con núcleo","pide":"¿Cuánto mide el campo, en teslas?","r":0.754,"tol":0.005,"pista":"El núcleo multiplica por $\\mu_r$ si no se satura.","e":"$7.54 \\text{ mT} \\times 100 = 0.754$ T."},
  { vista: "Una trayectoria rodea 5 A hacia afuera, 3 A hacia adentro y 4 A hacia afuera.", "t":"Corrientes encerradas","pide":"¿Cuál es la corriente neta, en amperes?","r":6,"tol":0.01,"pista":"Los sentidos opuestos se restan.","e":"$5 - 3 + 4 = 6$ A."},
  { vista: "Solenoide de 500 vueltas con radio de 1.0 cm", "t":"Longitud de alambre","pide":"¿Cuántos metros de alambre necesita?","r":31.4,"tol":0.3,"pista":"Cada vuelta mide $2\\pi r$.","e":"$500 \\times 0.0628 \\approx 31.4$ m."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Ampere", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Cuenta corrientes, no cables.",
  montar: cuestionario([
  { "q": "La ley de Ampere relaciona la circulación del campo magnético con:", "o": [ "La corriente encerrada", "La carga encerrada", "El área encerrada", "El voltaje" ], "e": "$\\oint \\v{B} \\cdot d\\v{l} = \\mu_0I_{enc}$."
  },
  { "q": "Si se duplican la longitud y las vueltas de un solenoide largo, su campo:", "o": [ "No cambia", "Se duplica", "Se cuadruplica", "Baja a la mitad" ], "e": "$n$ no cambia."
  },
  { "q": "El campo fuera de un toroide ideal es:", "o": [ "Cero", "Igual al interior", "Máximo", "El doble" ], "e": "La corriente neta encerrada es cero."
  },
  { "q": "Una trayectoria no encierra corriente. Entonces:", "o": [ "La circulación es cero, aunque haya campo", "No hay campo", "Hay carga adentro", "El campo es uniforme" ], "e": "Puede haber campo de corrientes externas."
  },
  { "q": "¿Por qué se usa hierro en un electroimán?", "o": [ "Multiplica el campo", "Reduce la corriente", "Es buen aislante", "Evita el calor" ], "e": "Sus dominios se alinean y refuerzan el campo."
  },
  { "q": "En un cable grueso con corriente uniforme, el campo en el eje es:", "o": [ "Cero", "Máximo", "Igual al de la superficie", "Infinito" ], "e": "No se encierra corriente."
  }
]) }
  ]
});
