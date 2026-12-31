/* Actividad 1.2: Explorador de campos. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.2', unidad: "Unidad I. Electrostática", tema: "Campo eléctrico y distribuciones de carga", titulo: "Explorador de campos",
  intro: "El campo eléctrico existe aunque no haya nadie para sentirlo. Usa tu sonda para volverlo visible.",
  logro: "Calculas campos de cargas puntuales, interpretas sus líneas y distingues campo de fuerza.",
  niveles: [
{ nombre: "Sonda de campo", insignia: "Cartógrafo eléctrico", resumen: "Mide y ajusta campos eléctricos.",
  guia: "La sonda marca la magnitud y la dirección del campo en su posición.",
  montar: laboratorio([{ t: r`Con una carga de $+9$ nC, aleja la sonda hasta que el campo sea la cuarta parte del que hay a 10 cm`, guia: 'A 10 cm el campo mide 8100 N/C.', ctl: [{ k: 'r', n: 'Distancia de la sonda (cm)', min: 10, max: 40, paso: 1, ini: 10 }],
  dib: v => { const x = 90 + v.r * 11, E = 8100 / (v.r / 10) ** 2; return fis.svg(640, 260, fis.lineas([[90, 130, 1]], 640, 260, 12, fis.L) + fis.q(90, 130, 1, 22) + fis.fl(x, 130, x + 8 + E / 75, 130, fis.R, 7) + fis.c(x, 130, 9, { f: '#fff' }) + fis.t(x, 175, v.r + ' cm'), 'Carga positiva y sonda de campo'); },
  datos: v => [['Campo (N/C)', 810000 / v.r ** 2], ['Campo buscado (N/C)', 2025]], ok: v => v.r === 20, sol: { r: 20 }, pista: 'El campo cae con el cuadrado de la distancia.', e: r`Al doble de distancia, $\frac{1}{2^2}$ del campo: $\frac{8100}{4} = 2025$ N/C a 20 cm.` },
 { t: 'Cambia la carga derecha hasta que todas las líneas de la izquierda terminen en ella o en el infinito de forma simétrica: un dipolo', guia: 'En un dipolo las dos cargas miden lo mismo y tienen signo opuesto.', ctl: [{ k: 'q', n: 'Carga derecha (nC). La izquierda es +2', min: -3, max: 3, paso: 1, ini: 1 }],
  dib: v => fis.svg(640, 340, fis.lineas(v.q ? [[210, 170, 2], [430, 170, v.q]] : [[210, 170, 2]], 640, 340, 16) + fis.q(210, 170, 1) + fis.q(430, 170, Math.sign(v.q)) + fis.t(210, 215, '+2 nC') + fis.t(430, 215, (v.q > 0 ? '+' : v.q < 0 ? '−' : '') + Math.abs(v.q) + ' nC'), 'Líneas de campo de dos cargas'),
  datos: v => [['Carga total (nC)', 2 + v.q], ['Carga derecha (nC)', v.q]], ok: v => v.q === -2, sol: { q: -2 }, pista: 'La carga total de un dipolo es cero.', e: 'Con −2 nC, cada línea que sale de la carga positiva encuentra lugar en la negativa. El dibujo es simétrico.' },
 { t: r`Haz flotar una gota de $3.2 \times 10^{-15}$ kg con carga de $-3.2 \times 10^{-19}$ C`, guia: 'Usa g = 10 m/s². La fuerza eléctrica debe igualar al peso.', ctl: [{ k: 'E', n: 'Campo hacia abajo (kN/C)', min: 20, max: 200, paso: 10, ini: 40 }],
  dib: v => { let s = fis.r(80, 30, 480, 16, { f: fis.R }) + fis.r(80, 294, 480, 16, { f: fis.K }); for (let x = 120; x < 560; x += 80) s += fis.fl(x, 52, x, 60 + v.E * 1.1, '#F29AA0', 3); const y = 170 - Math.max(-90, Math.min(90, (v.E - 100) * 1.2)), up = v.E * .8; return fis.svg(640, 340, s + fis.fl(320, y, 320, y - up * .8, fis.R, 6) + fis.fl(320, y, 320, y + 64, fis.G, 6) + fis.q(320, y, -1, 14) + fis.t(340, y - 24, 'eléctrica', { a: 'start', c: fis.R }) + fis.t(340, y + 46, 'peso', { a: 'start', c: fis.G }), 'Gota cargada entre dos placas'); },
  datos: v => [['Fuerza eléctrica (10⁻¹⁴ N)', .032 * v.E], ['Peso (10⁻¹⁴ N)', 3.2]], ok: v => v.E === 100, sol: { E: 100 }, pista: 'Iguala |q|E con mg.', e: r`$E = \frac{mg}{\abs{q}} = \frac{3.2 \times 10^{-14}}{3.2 \times 10^{-19}} = 10^5$ N/C. La gota es negativa: con el campo hacia abajo, la fuerza va hacia arriba.` }]) },
{ nombre: "Mapas con errores", insignia: "Inspector de líneas", resumen: "Encuentra las afirmaciones falsas sobre cada mapa.",
  guia: "Toca la línea que contradice las reglas del campo eléctrico.",
  montar: encontrar([
  { "t": "Un estudiante describe el campo de una carga positiva", "html": "<p data-h=\"\" data-n=\"0\">Las líneas salen de la carga hacia afuera</p><p data-h=\"\" data-n=\"1\">Donde las líneas están más juntas, el campo es más intenso</p><p data-h=\"f1\">Dos líneas se cruzan en un punto cercano a la carga</p>", "notas": [ "El campo apunta hacia donde empujaría a una carga positiva.", "La densidad de líneas representa la magnitud." ], "fallas": { "f1": { "n": "Líneas que se cruzan", "e": "En cada punto hay una sola dirección del campo." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Descripción de un conductor cargado en equilibrio", "html": "<p data-h=\"f1\">Adentro del metal el campo es muy intenso</p><p data-h=\"\" data-n=\"0\">La carga se acumula en la superficie</p><p data-h=\"f2\">El campo es menor en las puntas</p>", "notas": [ "Las cargas iguales se alejan entre sí." ], "fallas": { "f1": { "n": "Campo dentro del conductor", "e": "Es cero. Si no lo fuera, las cargas seguirían moviéndose." }, "f2": { "n": "Efecto de las puntas", "e": "En las puntas la carga se concentra y el campo es mayor." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Un electrón entra en una región con campo hacia la derecha", "html": "<p data-h=\"f1\">El electrón siente una fuerza hacia la derecha</p><p data-h=\"\" data-n=\"0\">Si el campo es uniforme, su aceleración es constante</p><p data-h=\"\" data-n=\"1\">La fuerza se calcula con $F = \\abs{q}E$</p>", "notas": [ "$a = \\frac{qE}{m}$.", "La dirección se decide con el signo." ], "fallas": { "f1": { "n": "Signo olvidado", "e": "Su carga es negativa: la fuerza va a la izquierda." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Campos en números", insignia: "Lector de campos", resumen: "Calcula campos de cargas y de distribuciones.",
  guia: "Usa $k = 9 \\times 10^9$ N·m²/C².",
  montar: calcular([
  { vista: "$q = 2.0$ nC, $r = 0.10$ m", "t":"Carga puntual","pide":"¿Cuánto mide el campo, en N/C?","r":1800,"tol":5,"pista":"$E = \\frac{kq}{r^2}$ y $kq = 18$.","e":"$\\frac{18}{0.010} = 1800$ N/C."},
  { vista: "$+1$ nC y $-1$ nC separadas 0.20 m", "t":"Punto medio de un dipolo","pide":"¿Cuánto mide el campo en el centro, en N/C?","r":1800,"tol":5,"pista":"Los dos campos apuntan hacia la carga negativa y se suman.","e":"Cada una aporta $\\frac{9}{0.010} = 900$. Total: 1800 N/C."},
  { vista: "$Q = 5.0$ nC, $L = 0.30$ m, a $d = 0.20$ m del extremo", "t":"Barra sobre su eje","pide":"¿Cuánto mide el campo, en N/C?","r":450,"tol":2,"pista":"$E = \\frac{kQ}{d(d + L)}$.","e":"$\\frac{45}{(0.20)(0.50)} = 450$ N/C."},
  { vista: "Una carga de 4.0 µC está en un campo de 5000 N/C.", "t":"Fuerza sobre una carga","pide":"¿Qué fuerza siente, en milinewtons?","r":20,"tol":0.1,"pista":"$F = qE$.","e":"$(4.0 \\times 10^{-6})(5000) = 0.020$ N, que son 20 mN."}
]) },
{ nombre: "Reto final", insignia: "Maestría en campos", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Imagina la carga de prueba positiva.",
  montar: cuestionario([
  { "q": "El campo eléctrico en un punto se mide en:", "o": [ "N/C", "C/N", "J", "N·m" ], "e": "Es fuerza entre carga, equivalente a volts por metro."
  },
  { "q": "Si se coloca una carga de prueba el doble de grande, el campo de la fuente:", "o": [ "No cambia", "Se duplica", "Baja a la mitad", "Se cuadruplica" ], "e": "El campo depende de la fuente, no de quien lo mide."
  },
  { "q": "En el punto medio entre dos cargas positivas iguales, el campo es:", "o": [ "Cero", "Máximo", "El doble del de una", "Vertical" ], "e": "Los dos campos se cancelan."
  },
  { "q": "Muy lejos de una barra cargada, su campo se parece al de:", "o": [ "Una carga puntual", "Un plano infinito", "Un dipolo", "Un conductor neutro" ], "e": "De lejos, el tamaño ya no importa."
  },
  { "q": "¿Cómo se obtiene el campo de una distribución continua?", "o": [ "Sumando el aporte de cada trozo con una integral", "Dividiendo la carga entre el volumen", "Usando solo la carga central", "Multiplicando por la longitud" ], "e": "Cada trozo aporta $dE$ y se suma como vector."
  },
  { "q": "Los herrajes de alta tensión son redondeados para:", "o": [ "Evitar campos intensos en puntas", "Ahorrar metal", "Aumentar la corriente", "Reflejar la luz" ], "e": "En las puntas el campo se concentra y el aire puede conducir."
  }
]) }
  ]
});
