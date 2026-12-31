/* Actividad 4.4: Navega con luz. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.4', unidad: "Unidad IV. Ecuaciones de Maxwell y ondas electromagnéticas", tema: "Energía y momento de las ondas electromagnéticas", titulo: "Navega con luz",
  intro: "La luz calienta, ilumina y también empuja. Diseña una nave que viaje sin combustible.",
  logro: "Calculas intensidad, campo y presión de radiación.",
  niveles: [
{ nombre: "Astillero solar", insignia: "Capitán de vela solar", resumen: "Ajusta distancia, área y material.",
  guia: "La intensidad cae con el cuadrado de la distancia.",
  montar: laboratorio([{ t: 'Aléjate de una antena de 100 W hasta que la intensidad baje a 1.0 mW/m²', guia: 'Supón que emite igual en todas direcciones. Se acepta de 0.95 a 1.00.', ctl: [{ k: 'r', n: 'Distancia (m)', min: 10, max: 150, paso: 5, ini: 30 }], dib: v => { let s = ''; for (let i = 1; i < 7; i++) s += fis.p(`M${60 + i * 80 * Math.cos(.7)} ${170 - i * 80 * Math.sin(.7)}A${i * 80} ${i * 80} 0 0 1 ${60 + i * 80 * Math.cos(.7)} ${170 + i * 80 * Math.sin(.7)}`, { c: fis.R, w: 6 / i, o: Math.max(.25, 1 - i * .12) }); return fis.svg(640, 340, s + fis.ln(60, 170, 60, 300, fis.K, 8) + fis.c(60, 165, 12, { f: fis.K }) + fis.c(70 + v.r * 3.6, 170, 13, { f: '#fff', w: 5 }) + fis.t(70 + v.r * 3.6, 215, v.r + ' m'), 'Antena y observador'); }, datos: v => [['Intensidad (mW/m²)', 1e5 / (4 * Math.PI * v.r ** 2)], ['Campo E₀ (V/m)', Math.sqrt(754 * 100 / (4 * Math.PI * v.r ** 2))]], ok: v => { const i = 1e5 / (4 * Math.PI * v.r ** 2); return i <= 1 && i >= .95; }, sol: { r: 90 }, pista: 'A 45 m la intensidad es cerca de 4 mW/m². ¿Y al doble?', e: r`$r = \sqrt{\frac{P}{4\pi I}} \approx 89$ m. Al duplicar la distancia, la intensidad baja a la cuarta parte.` },
 { t: r`Diseña una vela con una aceleración de $1.0 \times 10^{-4}$ m/s²`, guia: 'La vela es un espejo cerca de la Tierra. Se acepta un error de 3%.', ctl: [{ k: 'A', n: 'Área (m²)', min: 10, max: 200, paso: 10, ini: 40 }, { k: 'm', n: 'Masa (kg)', min: 2, max: 20, paso: 1, ini: 10 }], dib: v => { const l = Math.sqrt(v.A) * 9, a = 9.07e-2 * v.A / v.m; let s = ''; for (let y = 50; y <= 290; y += 40) s += fis.fl(20, y, 200, y, '#F29AA0', 4); return fis.svg(640, 340, s + fis.p(`M330 ${170 - l}L${330 + l * .35} 170L330 ${170 + l}L${330 - l * .35} 170Z`, { f: '#D9DADD', c: fis.K }) + fis.r(326, 170 - 6 - v.m, 12 + v.m * 1.6, 12 + v.m * 2, { f: fis.K }) + fis.fl(400, 170, 400 + Math.min(220, a * 110), 170, fis.R, 8), 'Vela solar empujada por la luz'); }, datos: v => [['Fuerza (mN)', 9.07e-3 * v.A], ['Aceleración (10⁻⁴ m/s²)', 9.07e-2 * v.A / v.m]], ok: v => Math.abs(9.07e-2 * v.A / v.m - 1) < .03, sol: { A: 110, m: 10 }, pista: 'Necesitas unos 11 m² por cada kilogramo.', e: r`$a = \frac{2IA}{cm}$ con $I = 1361$ W/m². Con 110 m² y 10 kg resulta $1.0 \times 10^{-4}$ m/s²: 8.6 m/s más cada día.` },
 { t: 'Elige la reflectividad para que la presión sea 1.5 veces la de una superficie negra', guia: 'Lo que se absorbe empuja una vez. Lo que se refleja empuja dos.', ctl: [{ k: 'p', n: 'Reflectividad', min: 0, max: 1, paso: .1, ini: .1 }], dib: v => { const c = Math.round(43 + v.p * 200); return fis.svg(640, 320, fis.r(400, 40, 40, 240, { f: `rgb(${c},${c},${c})`, c: fis.K, w: 3 }) + fis.fl(60, 120, 390, 120, fis.R, 10) + (v.p > .01 ? fis.fl(390, 190, 390 - 330 * v.p, 190, '#F29AA0', 3 + 7 * v.p) : '') + fis.fl(446, 160, 446 + 85 * (1 + v.p), 160, fis.K, 8) + fis.t(220, 95, 'llega', { c: fis.R }) + fis.t(220, 235, 'se refleja', { c: fis.G }) + fis.t(530, 130, 'empuje'), 'Luz que incide en una superficie'); }, datos: v => [['Presión relativa', 1 + v.p], ['Fracción absorbida', 1 - v.p]], ok: v => Math.abs(v.p - .5) < 1e-6, sol: { p: .5 }, pista: 'La presión relativa es 1 más la reflectividad.', e: r`$P_{rad} = (1 + \rho_r)\frac{I}{c}$. Con una reflectividad de 0.5 resulta 1.5 veces $\frac{I}{c}$.` }]) },
{ nombre: "¿Cómo cambia?", insignia: "Maestro de proporciones", resumen: "Predice qué le ocurre a la intensidad.",
  guia: "$I = \\frac{P}{4\\pi r^2}$ e $I$ es proporcional a $E_0^2$.",
  montar: clasificar([
  { "n": "Se duplica", "d": "Multiplicada por 2"
  },
  { "n": "Se cuadruplica", "d": "Multiplicada por 4"
  },
  { "n": "Baja a la cuarta parte", "d": "Multiplicada por 0.25"
  },
  { "n": "Baja a la mitad", "d": "Multiplicada por 0.5"
  }
], [
  { "t": "La potencia de la fuente se duplica", "g": 0, "e": "Es directamente proporcional."
  },
  { "t": "El mismo láser se concentra en la mitad del área", "g": 0, "e": "La misma potencia en menos espacio."
  },
  { "t": "El campo eléctrico se duplica", "g": 1, "e": "Depende de $E_0^2$."
  },
  { "t": "Te acercas a la mitad de la distancia", "g": 1, "e": "Inverso del cuadrado."
  },
  { "t": "Te alejas al doble de la distancia", "g": 2, "e": "La energía cubre cuatro veces más área."
  },
  { "t": "El campo magnético de la onda baja a la mitad", "g": 2, "e": "Depende también de $B_0^2$."
  },
  { "t": "Un filtro absorbe la mitad de la potencia", "g": 3, "e": "La otra mitad pasa."
  }
]) },
{ nombre: "Energía que viaja", insignia: "Contador de fotones", resumen: "Calcula intensidades, campos y fuerzas.",
  guia: "Usa $\\mu_0c = 377$ Ω y $c = 3.00 \\times 10^8$ m/s.",
  montar: calcular([
  { vista: "Emite 40 W de luz por igual en todas direcciones.", "t":"Foco","pide":"¿Qué intensidad hay a 2.0 m, en W/m²?","r":0.796,"tol":0.01,"pista":"$I = \\frac{P}{4\\pi r^2}$.","e":"$\\frac{40}{4\\pi(4.0)} \\approx 0.80$ W/m²."},
  { vista: "$I = 0.60$ W/m²", "t":"Campo a partir de la intensidad","pide":"¿Cuánto vale $E_0$, en V/m?","r":21.3,"tol":0.3,"pista":"$E_0 = \\sqrt{2(377)I}$.","e":"$\\sqrt{452} \\approx 21.3$ V/m."},
  { vista: "Un láser de 6.0 W se refleja en un espejo.", "t":"Empuje de un láser","pide":"¿Qué fuerza ejerce, en nanonewtons?","r":40,"tol":0.5,"pista":"$F = \\frac{2P}{c}$.","e":"$\\frac{12}{3 \\times 10^8} = 4.0 \\times 10^{-8}$ N."},
  { vista: "1000 W/m² durante 5 h, sobre 2.0 m² con 20% de eficiencia", "t":"Panel solar","pide":"¿Cuánta energía entrega, en kWh?","r":2,"tol":0.02,"pista":"Multiplica potencia, tiempo y eficiencia.","e":"$1000 \\times 2.0 \\times 0.20 \\times 5 = 2000$ Wh."}
]) },
{ nombre: "Reto final", insignia: "Maestría en energía radiante", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Distingue energía, intensidad y presión.",
  montar: cuestionario([
  { "q": "El vector de Poynting se mide en:", "o": [ "W/m²", "J", "N/C", "V·m" ], "e": "Es potencia por unidad de área."
  },
  { "q": "La luz puede empujar porque:", "o": [ "Transporta momento", "Tiene masa", "Está cargada", "Calienta el aire" ], "e": "$p = \\frac{U}{c}$."
  },
  { "q": "En una onda en el vacío, la energía se reparte:", "o": [ "Por igual entre los dos campos", "Solo en el eléctrico", "Solo en el magnético", "Según la frecuencia" ], "e": "Las dos densidades son iguales."
  },
  { "q": "Un espejo recibe, respecto a una superficie negra, una fuerza:", "o": [ "Dos veces mayor", "Igual", "La mitad", "Cuatro veces mayor" ], "e": "La luz invierte su momento."
  },
  { "q": "A 10 m de una antena hay 8 mW/m². A 20 m habrá:", "o": [ "2 mW/m²", "4 mW/m²", "1 mW/m²", "16 mW/m²" ], "e": "$\\frac{8}{4}$."
  },
  { "q": "El Sol calienta la Tierra a través del vacío porque:", "o": [ "La energía viaja en los campos", "El vacío conduce calor", "El aire llega al Sol", "Las partículas chocan" ], "e": "No se necesita materia."
  }
]) }
  ]
});
