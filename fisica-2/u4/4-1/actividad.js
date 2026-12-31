/* Actividad 4.1: El puente invisible. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.1', unidad: "Unidad IV. Ecuaciones de Maxwell y ondas electromagnéticas", tema: "Corriente de desplazamiento", titulo: "El puente invisible",
  intro: "Entre las placas de un capacitor no cruza ningún electrón y, aun así, el campo magnético no nota la diferencia.",
  logro: "Calculas la corriente de desplazamiento y decides cuándo un material conduce o aísla.",
  niveles: [
{ nombre: "Pantalla táctil", insignia: "Afinador de sensores", resumen: "Ajusta capacitancia, posición y frecuencia.",
  guia: "La corriente de desplazamiento existe donde el campo eléctrico cambia.",
  montar: laboratorio([{ t: 'Calibra el sensor para que un dedo produzca de 3 a 4 µA', guia: 'La señal es de 3.3 V a 200 kHz. La capacitancia depende de qué tan cerca está el dedo.', ctl: [{ k: 'C', n: 'Capacitancia del dedo (pF)', min: .1, max: 2, paso: .1, ini: .2 }],
  dib: v => { const y = 200 - 60 / v.C ** .5, on = 4.147 * v.C >= 3 && 4.147 * v.C <= 4; let s = ''; for (let i = 0; i < 5; i++) s += fis.ln(270 + i * 25, 222, 270 + i * 25, y + 14, '#F29AA0', 3, 1); return fis.svg(640, 340, fis.p(`M255 ${y - 60}Q255 ${y + 12} 320 ${y + 12}Q385 ${y + 12} 385 ${y - 60}V-80H255Z`, { f: '#F1D5C4', c: '#C9987E' }) + s + fis.r(120, 226, 400, 14, { f: '#BFD7E6' }) + fis.r(250, 246, 140, 12, { f: on ? fis.R : fis.G }) + fis.t(320, 292, on ? 'toque detectado' : 4.147 * v.C > 4 ? 'señal excesiva: toques falsos' : 'señal insuficiente', { c: on ? fis.R : fis.G }), 'Dedo sobre una pantalla capacitiva'); },
  datos: v => [['Capacitancia (pF)', v.C], ['Corriente (µA)', 4.147 * v.C]], ok: v => 4.147 * v.C >= 3 && 4.147 * v.C <= 4, sol: { C: .8 }, pista: 'La corriente es proporcional a la capacitancia: unos 4.1 µA por picofarad.', e: r`$I = \omega CV = 2\pi(2 \times 10^5)(0.8 \times 10^{-12})(3.3) \approx 3.3$ µA.` },
 { t: 'Encuentra el punto entre las placas donde el campo magnético es máximo', guia: 'Las placas circulares tienen 5 cm de radio y se cargan con 2.0 A.', ctl: [{ k: 'r', n: 'Distancia al eje (cm)', min: .5, max: 15, paso: .5, ini: 1.5 }], dib: v => plano({ x: [-.4, 15.5], y: [-.7, 9.5], w: 640, h: 380, px: 5, py: 2, alt: 'Campo magnético en microteslas según la distancia al eje' }).banda(0, 5, 0, 9.5, { f: plano.G, o: .15 }).f(r => r < 5 ? 1.6 * r : 40 / r, { de: 0 }).pt(v.r, v.r < 5 ? 1.6 * v.r : 40 / v.r).txt(.3, 8.6, 'entre placas').txt(8, 7, 'campo (µT)', { f: plano.R }).svg(), datos: v => [['Corriente de desplazamiento encerrada (A)', 2 * Math.min(1, (v.r / 5) ** 2)], ['Campo (µT)', v.r < 5 ? 1.6 * v.r : 40 / v.r]], ok: v => v.r === 5, sol: { r: 5 }, pista: 'Adentro crece mientras se encierre más campo variable.', e: r`En el borde se encierra toda la corriente: $\frac{(2 \times 10^{-7})(2.0)}{0.050} = 8.0$ µT. Es la misma curva que en un cable grueso.` },
 { t: 'Encuentra la frecuencia en que el agua de mar conduce y desplaza por igual', guia: 'La razón entre las dos corrientes debe quedar entre 0.95 y 1.05.', ctl: [{ k: 'f', n: 'Frecuencia (MHz)', min: 100, max: 2000, paso: 10, ini: 200 }], dib: v => { const q = 887.7 / v.f, a = q / (1 + q); return fis.svg(640, 300, fis.r(60, 110, 520 * a, 70, { f: fis.K }) + fis.r(60 + 520 * a, 110, 520 * (1 - a), 70, { f: fis.R }) + fis.ln(320, 90, 320, 200, fis.G, 3, 1) + fis.t(60, 90, 'Conducción', { a: 'start' }) + fis.t(580, 90, 'Desplazamiento', { a: 'end', c: fis.R }) + fis.t(320, 245, q > 1.05 ? 'se parece más a un conductor' : q < .95 ? 'se parece más a un dieléctrico' : 'en equilibrio', { c: fis.G }), 'Comparación de las dos corrientes'); }, datos: v => [['Conducción entre desplazamiento', 887.7 / v.f], ['Frecuencia (MHz)', v.f]], ok: v => Math.abs(887.7 / v.f - 1) <= .05, sol: { f: 890 }, pista: 'La razón es inversamente proporcional a la frecuencia.', e: r`$\frac{\sigma_c}{\omega\eps} = 1$ cerca de 890 MHz, con $\sigma_c = 4$ S/m y $\eps_r = 81$.` }]) },
{ nombre: "¿Qué corriente es?", insignia: "Inspector de Maxwell", resumen: "Distingue conducción de desplazamiento.",
  guia: "Pregúntate si se mueven cargas a través del punto o si solo cambia el campo.",
  montar: clasificar([
  { "n": "Conducción", "d": "Cargas que atraviesan el material"
  },
  { "n": "Desplazamiento", "d": "Campo eléctrico que cambia"
  },
  { "n": "Ninguna", "d": "Ni cargas en movimiento ni campo variable"
  }
], [
  { "t": "La corriente en el cable de una lámpara", "g": 0, "e": "Los electrones se desplazan por el cobre."
  },
  { "t": "Los iones que se mueven en una batería", "g": 0, "e": "También son cargas en movimiento."
  },
  { "t": "El espacio entre las placas de un capacitor que se carga", "g": 1, "e": "El campo aumenta."
  },
  { "t": "El vacío por donde pasa una señal de radio", "g": 1, "e": "Su campo eléctrico oscila."
  },
  { "t": "El vidrio entre tu dedo y el sensor de una pantalla", "g": 1, "e": "El campo alterno cruza el aislante."
  },
  { "t": "El aire entre las placas de un capacitor cargado y desconectado", "g": 2, "e": "El campo es constante."
  },
  { "t": "Un bloque de plástico neutro en reposo", "g": 2, "e": "No hay campo que cambie."
  }
]) },
{ nombre: "El argumento de Maxwell", insignia: "Reparador de leyes", resumen: "Reconstruye el razonamiento paso a paso.",
  guia: "Primero aparece la contradicción y después la solución.",
  montar: ordenar([
  { "t": "Por qué la ley de Ampere necesitaba otro término", "inicio": "Un capacitor se carga con corriente $I$.", "fin": "Las dos superficies dan el mismo resultado.", "pista": "Se eligen dos superficies con el mismo borde.", "pasos": [ { "n": "Una superficie plana corta el cable: encierra $I$", "e": "La ley original predice un campo." }, { "n": "Otra superficie pasa entre las placas: encierra cero", "e": "La ley original predice que no hay campo." }, { "n": "Se observa que entre las placas cambia el flujo eléctrico", "e": "Es lo único que ocurre ahí." }, { "n": "Se define $I_d = \\eps_0\\frac{d\\Phi_E}{dt}$", "e": "Tiene unidades de ampere." }, { "n": "Se comprueba que $I_d = I$", "e": "La contradicción desaparece." } ]
  },
  { "t": "Corriente de desplazamiento en un capacitor de placas", "inicio": "Se conocen $C$ y $\\frac{dV}{dt}$.", "fin": "Resultado: $I_d = C\\frac{dV}{dt}$.", "pista": "Se pasa del voltaje al flujo.", "pasos": [ { "n": "Escribe el campo: $E = \\frac{V}{d}$", "e": "Es uniforme entre las placas." }, { "n": "Multiplica por el área: $\\Phi_E = \\frac{VA}{d}$", "e": "Es el flujo eléctrico." }, { "n": "Deriva y multiplica por $\\eps_0$", "e": "$\\eps_0\\frac{A}{d}\\frac{dV}{dt}$." }, { "n": "Reconoce la capacitancia $\\frac{\\eps_0A}{d}$", "e": "Es la definición de $C$." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en desplazamiento", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Busca qué está cambiando.",
  montar: cuestionario([
  { "q": "La corriente de desplazamiento se mide en:", "o": [ "Amperes", "Metros", "Volts", "Coulombs" ], "e": "Equivale a una corriente en sus efectos."
  },
  { "q": "Un capacitor se carga con 0.5 A. Entre sus placas, la corriente de desplazamiento total es:", "o": [ "0.5 A", "0 A", "1 A", "0.25 A" ], "e": "Iguala a la del cable."
  },
  { "q": "¿Qué aportó Maxwell a la ley de Ampere?", "o": [ "El efecto de un flujo eléctrico variable", "El signo negativo", "La carga del electrón", "Los polos magnéticos" ], "e": "El término $\\mu_0\\eps_0\\frac{d\\Phi_E}{dt}$."
  },
  { "q": "Un capacitor bloquea la corriente continua porque, una vez cargado:", "o": [ "Su campo ya no cambia", "Se rompe", "Se calienta", "Pierde su carga" ], "e": "Sin cambio no hay desplazamiento."
  },
  { "q": "Con $C = 10$ µF y un voltaje que cambia a 200 V/s, la corriente es:", "o": [ "2.0 mA", "20 mA", "0.2 mA", "2.0 A" ], "e": "$I = C\\frac{dV}{dt}$."
  },
  { "q": "Dos pistas vecinas de un circuito se interfieren más cuando la señal:", "o": [ "Cambia más rápido", "Es constante", "Tiene menor voltaje", "Está más lejos" ], "e": "La corriente de desplazamiento crece con la rapidez del cambio."
  }
]) }
  ]
});
