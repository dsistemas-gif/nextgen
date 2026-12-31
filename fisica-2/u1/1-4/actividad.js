/* Actividad 1.4: Montaña de volts. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.4', unidad: "Unidad I. Electrostática", tema: "Potencial eléctrico, energía y capacitancia", titulo: "Montaña de volts",
  intro: "El potencial es como la altura en una montaña: las cargas positivas ruedan cuesta abajo. Explora el paisaje.",
  logro: "Relacionas campo y potencial, y diseñas capacitores con la capacitancia pedida.",
  niveles: [
{ nombre: "Taller de capacitores", insignia: "Ingeniero de placas", resumen: "Ajusta placas, voltajes y posiciones.",
  guia: "Observa cómo responde cada medida al cambiar un control a la vez.",
  montar: laboratorio([{ t: 'Logra un campo de 6.0 kV/m entre las placas', guia: 'El campo es el voltaje dividido entre la separación.', ctl: [{ k: 'V', n: 'Voltaje (V)', min: 3, max: 24, paso: 3, ini: 6 }, { k: 'd', n: 'Separación (mm)', min: .5, max: 5, paso: .5, ini: 4 }],
  dib: v => { const a = 320 - v.d * 40, b = 320 + v.d * 40, E = v.V / v.d, m = Math.max(2, Math.min(11, Math.round(E))); let s = ''; for (let i = 0; i < m; i++) { const y = 50 + 220 * (i + .5) / m; s += fis.fl(a + 14, y, b - 12, y, fis.R, 3); } return fis.svg(640, 320, s + fis.r(a - 10, 40, 20, 240, { f: fis.R }) + fis.r(b - 10, 40, 20, 240, { f: fis.K }) + fis.t(a, 306, v.V + ' V', { c: fis.R }) + fis.t(b, 306, '0 V'), 'Capacitor de placas con líneas de campo'); },
  datos: v => [['Voltaje (V)', v.V], ['Campo (kV/m)', v.V / v.d]], ok: v => Math.abs(v.V / v.d - 6) < 1e-9, sol: { V: 12, d: 2 }, pista: 'Un volt por milímetro equivale a 1 kV/m.', e: r`$E = \frac{V}{d}$. Por ejemplo, $\frac{12 \text{ V}}{2.0 \text{ mm}} = 6.0$ kV/m. Hay varias soluciones.` },
 { t: r`Construye un capacitor de 2.0 a 2.2 nF con plástico de $\eps_r = 3$`, guia: 'Más área aumenta la capacitancia. Más separación la reduce.', ctl: [{ k: 'A', n: 'Área (cm²)', min: 100, max: 1000, paso: 50, ini: 100 }, { k: 'd', n: 'Espesor (mm)', min: .1, max: 1, paso: .1, ini: .8 }],
  dib: v => { const w = Math.sqrt(v.A) * 12, h = 20 + v.d * 110, x = 320 - w / 2, y = 180 - h / 2, k = 60; const pl = (y, f) => fis.p(`M${x} ${y}l${k} -34h${w}l-${k} 34z`, { f, c: '#fff', w: 2 }); return fis.svg(640, 340, pl(y + h, fis.K) + fis.p(`M${x} ${y + 4}v${h - 8}h${w}l${k} -34v${-(h - 8)}l-${k} 34z`, { f: '#D9DADD', c: '#fff', w: 1, o: .8 }) + pl(y, fis.R) + fis.t(320, 325, 'C = ' + (2.655 * v.A / v.d / 1000).toFixed(2) + ' nF'), 'Capacitor con dieléctrico'); },
  datos: v => [['Área (cm²)', v.A], ['Capacitancia (nF)', 2.655e-3 * v.A / v.d]], ok: v => { const c = 2.655e-3 * v.A / v.d; return c >= 2 && c <= 2.2; }, sol: { A: 400, d: .5 }, pista: 'Prueba con 400 cm² y cambia el espesor.', e: r`$C = \frac{\eps_r\eps_0A}{d}$. Con 400 cm² y 0.5 mm resultan 2.12 nF.` },
 { t: r`Encuentra el punto de potencial cero entre $+2$ nC y $-1$ nC`, guia: 'Están separadas 30 cm. El potencial es un número con signo: se suma, no se descompone.', ctl: [{ k: 'x', n: 'Distancia a la carga positiva (cm)', min: 4, max: 27, paso: 1, ini: 8 }],
  dib: v => plano({ x: [-2, 32], y: [-420, 620], w: 640, h: 380, px: 5, py: 200, alt: 'Potencial entre dos cargas de signo opuesto' }).f(x => 1800 / x - 900 / (30 - x), { de: 1, a: 29 }).seg(v.x, -420, v.x, 620, { s: plano.G, d: 1 }).pt(v.x, 1800 / v.x - 900 / (30 - v.x)).txt(9, 480, 'potencial (V)', { f: plano.R }).svg(),
  datos: v => [['Potencial (V)', 1800 / v.x - 900 / (30 - v.x)], ['Posición (cm)', v.x]], ok: v => v.x === 20, sol: { x: 20 }, pista: 'Iguala 2/x con 1/(30 − x).', e: r`$\frac{2}{x} = \frac{1}{30 - x}$ da $x = 20$ cm. Ahí el potencial es cero, pero el campo no.` }]) },
{ nombre: "Pasos de un cálculo", insignia: "Estratega de potencial", resumen: "Ordena los pasos de cada solución.",
  guia: "Decide qué se necesita conocer antes de cada paso.",
  montar: ordenar([
  { "t": "Capacitancia de un capacitor nuevo", "inicio": "Se conoce la forma de los conductores.", "fin": "La capacitancia depende solo de la geometría y del material.", "pista": "Primero se supone una carga.", "pasos": [ { "n": "Supón cargas $+Q$ y $-Q$ en los conductores", "e": "Es una cantidad de apoyo que después se cancela." }, { "n": "Calcula el campo con la ley de Gauss", "e": "La simetría permite despejar $E$." }, { "n": "Integra el campo para obtener $V$", "e": "$V = \\int E\\,dr$ de un conductor al otro." }, { "n": "Divide: $C = \\frac{Q}{V}$", "e": "La carga supuesta desaparece." } ]
  },
  { "t": "Energía de dos capacitores en serie", "inicio": "Son de 3 µF y 6 µF, conectados a 12 V.", "fin": "Resultado: 144 µJ.", "pista": "En serie se suman los inversos.", "pasos": [ { "n": "Calcula la capacitancia equivalente: 2 µF", "e": "$\\frac{(3)(6)}{9} = 2$." }, { "n": "Obtén la carga común: 24 µC", "e": "$Q = CV$. En serie es igual en ambos." }, { "n": "Calcula los voltajes: 8 V y 4 V", "e": "El menor capacitor toma el mayor voltaje." }, { "n": "Suma las energías: 96 µJ y 48 µJ", "e": "$\\frac{1}{2}QV$ en cada uno." } ]
  }
]) },
{ nombre: "Energía almacenada", insignia: "Banquero de joules", resumen: "Calcula potencial, capacitancia y energía.",
  guia: "Cuida los prefijos: 1 µF son $10^{-6}$ F.",
  montar: calcular([
  { vista: "Una carga de 3.0 µC se mueve entre dos puntos con 200 V de diferencia.", "t":"Trabajo","pide":"¿Cuánto trabajo se realiza, en microjoules?","r":600,"tol":1,"pista":"$W = qV$.","e":"$3.0 \\times 200 = 600$ µJ."},
  { vista: "Un capacitor de 200 µF se carga a 300 V.", "t":"Flash","pide":"¿Cuántos joules guarda?","r":9,"tol":0.05,"pista":"$U = \\frac{1}{2}CV^2$.","e":"$\\frac{1}{2}(2.0 \\times 10^{-4})(90,000) = 9.0$ J."},
  { vista: "Dos capacitores de 10 µF", "t":"En serie","pide":"¿Cuál es la capacitancia equivalente, en µF?","r":5,"tol":0.01,"pista":"En serie el resultado es menor que cada uno.","e":"$\\frac{(10)(10)}{20} = 5$ µF."},
  { vista: "$q = 4.0$ nC, $r = 0.12$ m", "t":"Potencial de una carga","pide":"¿Cuál es el potencial, en volts?","r":300,"tol":1,"pista":"$V = \\frac{kq}{r}$, sin cuadrado.","e":"$\\frac{36}{0.12} = 300$ V."}
]) },
{ nombre: "Reto final", insignia: "Maestría en potencial", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Distingue lo que tiene dirección de lo que no.",
  montar: cuestionario([
  { "q": "El potencial eléctrico es:", "o": [ "Un escalar", "Un vector", "Una fuerza", "Una carga" ], "e": "Es energía por unidad de carga: un número con signo."
  },
  { "q": "Moverse por una superficie equipotencial requiere:", "o": [ "Cero trabajo eléctrico", "Trabajo máximo", "Una corriente", "Un dieléctrico" ], "e": "La diferencia de potencial es cero."
  },
  { "q": "Si se duplica el voltaje de un capacitor, su energía:", "o": [ "Se cuadruplica", "Se duplica", "No cambia", "Baja a la mitad" ], "e": "Depende de $V^2$."
  },
  { "q": "Introducir un dieléctrico en un capacitor desconectado:", "o": [ "Reduce el voltaje", "Aumenta la carga", "Aumenta el voltaje", "Elimina el campo" ], "e": "La carga se conserva y $C$ aumenta."
  },
  { "q": "El campo eléctrico apunta hacia donde el potencial:", "o": [ "Disminuye", "Aumenta", "Es constante", "Es cero" ], "e": "$E = -\\frac{dV}{dx}$."
  },
  { "q": "Dos capacitores iguales en paralelo, comparados con uno solo, guardan al mismo voltaje:", "o": [ "El doble de energía", "La mitad", "Lo mismo", "El cuádruple" ], "e": "Las áreas se suman."
  }
]) }
  ]
});
