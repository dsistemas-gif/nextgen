/* Actividad 2.1: Piloto de partículas. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.1', unidad: "Unidad II. Campos magnéticos estacionarios", tema: "Campo y fuerza magnéticos", titulo: "Piloto de partículas",
  intro: "Un campo magnético no acelera ni frena: desvía. Toma el volante de un protón y llévalo a su destino.",
  logro: "Predices la dirección de la fuerza magnética y calculas trayectorias y fuerzas sobre cables.",
  niveles: [
{ nombre: "Cabina de control", insignia: "Piloto certificado", resumen: "Ajusta los campos para guiar la partícula.",
  guia: "Las cruces indican un campo que entra en la pantalla.",
  montar: laboratorio([{ t: r`Haz que un protón a $2.0 \times 10^6$ m/s gire con un radio de 10 cm`, guia: 'Un campo más intenso cierra la curva.', ctl: [{ k: 'B', n: 'Campo B (T)', min: .05, max: .5, paso: .01, ini: .1 }],
  dib: v => { const r = 2.0875 / v.B, k = 11, R = r * k; return fis.svg(640, 420, fis.malla(640, 420, '#C9CBCF') + fis.p(`M320 70A110 110 0 1 0 320.1 70`, { c: fis.G, w: 3, d: 1 }) + `<clipPath id="pp"><rect width="640" height="420"/></clipPath><g clip-path="url(#pp)">` + fis.c(320, 290 - R, R, { c: fis.R, w: 5 }) + '</g>' + fis.fl(320, 290, 400, 290, fis.K, 5) + fis.q(320, 290, 1, 15) + fis.t(320, 400, 'La línea punteada es la meta', { c: fis.G }), 'Trayectoria circular de un protón'); },
  datos: v => [['Radio (cm)', 2.0875 / v.B], ['Radio pedido (cm)', 10]], ok: v => Math.abs(2.0875 / v.B - 10) < .3, sol: { B: .21 }, pista: 'El radio es mv/(qB). Con 0.10 T resulta casi el doble de lo pedido.', e: r`$r = \frac{mv}{qB}$. Con $m = 1.67 \times 10^{-27}$ kg y $B = 0.21$ T, $r \approx 9.9$ cm.` },
 { t: r`Deja pasar en línea recta solo a las partículas de $2.0 \times 10^5$ m/s`, guia: 'La fuerza eléctrica y la magnética deben cancelarse.', ctl: [{ k: 'E', n: 'Campo E (kV/m)', min: 10, max: 100, paso: 10, ini: 20 }, { k: 'B', n: 'Campo B (T)', min: .1, max: .5, paso: .1, ini: .3 }],
  dib: v => { const d = v.B * 200 - v.E, c = Math.max(-1, Math.min(1, d / 60)) * 130; return fis.svg(640, 340, fis.r(60, 20, 460, 14, { f: fis.R }) + fis.r(60, 306, 460, 14, { f: fis.K }) + `<g transform="translate(60 40)">${fis.malla(460, 260, '#C9CBCF')}</g>` + fis.r(560, 40, 14, 116, { f: fis.G }) + fis.r(560, 184, 14, 116, { f: fis.G }) + fis.p(`M20 170H60Q${300} 170 540 ${170 - c}`, { c: fis.R, w: 5 }) + fis.q(24, 170, 1, 13) + (Math.abs(d) < 1e-6 ? fis.fl(540, 170, 630, 170, fis.R, 5) : ''), 'Selector de velocidades'); },
  datos: v => [['Velocidad que pasa recta (10⁵ m/s)', v.E / v.B / 100], ['Velocidad pedida (10⁵ m/s)', 2]], ok: v => Math.abs(v.E / v.B - 200) < 1e-6, sol: { E: 40, B: .2 }, pista: 'La velocidad que pasa es E entre B.', e: r`$qE = qvB$ da $v = \frac{E}{B}$. Por ejemplo, $\frac{40,000}{0.20} = 2.0 \times 10^5$ m/s.` },
 { t: 'Haz flotar un cable de 20 cm que pesa 0.10 N dentro de un campo de 0.25 T', guia: 'La fuerza magnética debe igualar al peso.', ctl: [{ k: 'I', n: 'Corriente (A)', min: 0, max: 5, paso: .25, ini: .5 }],
  dib: v => { const F = .05 * v.I, y = 180 - Math.max(-90, Math.min(90, (F - .1) * 900)); return fis.svg(640, 340, fis.malla(640, 340, '#C9CBCF') + fis.ln(200, y, 440, y, '#B87333', 12) + fis.fl(290, y - 22, 350, y - 22, fis.K, 4) + fis.t(368, y - 14, 'I', { a: 'start' }) + fis.fl(320, y, 320, y - F * 700, fis.R, 7) + fis.fl(250, y + 6, 250, y + 76, fis.G, 7) + fis.t(238, y + 66, 'peso', { a: 'end', c: fis.G }), 'Cable con corriente en un campo magnético'); },
  datos: v => [['Fuerza magnética (N)', .05 * v.I], ['Peso (N)', .1]], ok: v => v.I === 2, sol: { I: 2 }, pista: 'F = BIL. Despeja la corriente.', e: r`$I = \frac{F}{BL} = \frac{0.10}{(0.25)(0.20)} = 2.0$ A.` }]) },
{ nombre: "¿Hacia dónde va?", insignia: "Mano derecha", resumen: "Decide la dirección de la fuerza magnética.",
  guia: "La velocidad va hacia la derecha. Usa la mano derecha e invierte el resultado si la carga es negativa.",
  montar: clasificar([
  { "n": "Arriba", "d": "En el plano de la pantalla"
  },
  { "n": "Abajo", "d": "En el plano de la pantalla"
  },
  { "n": "Sin fuerza", "d": "El producto vectorial es cero"
  }
], [
  { "t": "Protón hacia la derecha, campo que entra en la pantalla", "g": 0, "e": "Con la mano derecha, la palma empuja hacia arriba."
  },
  { "t": "Electrón hacia la derecha, campo que entra en la pantalla", "g": 1, "e": "Es lo contrario que con el protón."
  },
  { "t": "Protón hacia la derecha, campo que sale de la pantalla", "g": 1, "e": "Al invertir el campo se invierte la fuerza."
  },
  { "t": "Electrón hacia la derecha, campo que sale de la pantalla", "g": 0, "e": "Se invierten el campo y la carga: vuelve a ser arriba."
  },
  { "t": "Protón hacia la derecha, campo hacia la derecha", "g": 2, "e": "$\\v{v}$ y $\\v{B}$ son paralelos."
  },
  { "t": "Protón en reposo, campo que entra en la pantalla", "g": 2, "e": "Sin velocidad no hay fuerza magnética."
  },
  { "t": "Neutrón hacia la derecha, campo que entra en la pantalla", "g": 2, "e": "No tiene carga neta."
  }
]) },
{ nombre: "Fuerzas en números", insignia: "Calculista magnético", resumen: "Calcula fuerzas, radios y pares.",
  guia: "Revisa el ángulo entre velocidad y campo.",
  montar: calcular([
  { vista: "$q = 5.0$ µC, $v = 200$ m/s, $B = 0.30$ T, a 90°", "t":"Fuerza sobre una carga","pide":"¿Cuánto mide la fuerza, en milinewtons?","r":0.3,"tol":0.002,"pista":"$F = qvB$.","e":"$(5 \\times 10^{-6})(200)(0.30) = 3.0 \\times 10^{-4}$ N, que son 0.30 mN."},
  { vista: "Un cable de 0.50 m lleva 6.0 A a 30° de un campo de 0.40 T.", "t":"Con ángulo","pide":"¿Cuánto mide la fuerza, en newtons?","r":0.6,"tol":0.005,"pista":"$F = BIL\\sen\\theta$ y $\\sen 30° = 0.5$.","e":"$(0.40)(6.0)(0.50)(0.5) = 0.60$ N."},
  { vista: "100 vueltas de 0.020 m² con 1.5 A en 0.10 T", "t":"Par en una bobina","pide":"¿Cuál es el par máximo, en N·m?","r":0.3,"tol":0.002,"pista":"$\\tau = NIAB$.","e":"$(100)(1.5)(0.020)(0.10) = 0.30$ N·m."},
  { vista: "Una partícula gira con radio de 12 cm. El campo se triplica.", "t":"Cambio de radio","pide":"¿Cuál es el nuevo radio, en centímetros?","r":4,"tol":0.01,"pista":"El radio es inversamente proporcional a $B$.","e":"$\\frac{12}{3} = 4$ cm."}
]) },
{ nombre: "Reto final", insignia: "Maestría en fuerza magnética", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Recuerda: la fuerza es perpendicular a la velocidad.",
  montar: cuestionario([
  { "q": "El trabajo que realiza la fuerza magnética sobre una carga es:", "o": [ "Cero", "$qvBd$", "Positivo", "Negativo" ], "e": "La fuerza siempre es perpendicular al movimiento."
  },
  { "q": "Una partícula entra en diagonal a un campo uniforme. Su trayectoria es:", "o": [ "Una hélice", "Una recta", "Una parábola", "Un círculo cerrado" ], "e": "Avanza a lo largo del campo mientras gira."
  },
  { "q": "La unidad tesla equivale a:", "o": [ "N/(A·m)", "N·m/A", "V·m", "C/s" ], "e": "Sale de $F = BIL$."
  },
  { "q": "Los polos magnéticos:", "o": [ "Siempre aparecen en pares", "Pueden aislarse cortando un imán", "Son cargas eléctricas", "Solo existen en el hierro" ], "e": "Al cortar un imán aparecen dos imanes completos."
  },
  { "q": "Un selector de velocidades deja pasar las partículas con $v = \\frac{E}{B}$:", "o": [ "Sin importar su carga", "Solo si son positivas", "Solo si son ligeras", "Solo si están en reposo" ], "e": "La carga se cancela en la igualdad."
  },
  { "q": "Al medir un voltaje lateral en una lámina con corriente dentro de un campo se aprovecha:", "o": [ "El efecto Hall", "La ley de Gauss", "La jaula de Faraday", "La resonancia" ], "e": "El efecto Hall se usa en sensores de posición y corriente."
  }
]) }
  ]
});
