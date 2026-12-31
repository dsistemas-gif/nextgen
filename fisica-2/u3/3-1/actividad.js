/* Actividad 3.1: Enciende el foco. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '3.1', unidad: "Unidad III. Inducción electromagnética", tema: "Ley de inducción de Faraday y ley de Lenz", titulo: "Enciende el foco",
  intro: "No basta con tener un imán: hay que lograr que algo cambie. Enciende el foco con tus propias variaciones de flujo.",
  logro: "Calculas la fem inducida y reconoces qué cambio de flujo la produce.",
  niveles: [
{ nombre: "Central eléctrica de bolsillo", insignia: "Generador humano", resumen: "Ajusta la bobina y el ritmo para lograr el voltaje pedido.",
  guia: "El voltaje depende de la rapidez del cambio, no de la intensidad del campo.",
  montar: laboratorio([{ t: r`Enciende un LED de 3.0 V: el campo cambia 0.50 T en una bobina de 0.010 m²`, guia: 'Más vueltas o un cambio más rápido aumentan la fem.', ctl: [{ k: 'N', n: 'Vueltas', min: 50, max: 500, paso: 50, ini: 100 }, { k: 't', n: 'Duración del cambio (s)', min: .05, max: .5, paso: .05, ini: .4 }],
  dib: v => { const E = .005 * v.N / v.t, on = Math.abs(E - 3) < .01, m = Math.round(v.N / 25); let s = ''; for (let i = 0; i < m; i++) { const x = 330 - m * 4 + i * 8; s += fis.p(`M${x} 90A16 80 0 0 0 ${x} 250`, { c: '#B87333', w: 4 }); } s += fis.p('M330 250V300H540V214', { w: 3 }) + fis.c(540, 170, 38, { f: on ? '#F4525C' : E > 3 ? '#2B2B2E' : '#fff', c: fis.K }) + (on ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => fis.ln(540 + 48 * Math.cos(i * .785), 170 + 48 * Math.sin(i * .785), 540 + 66 * Math.cos(i * .785), 170 + 66 * Math.sin(i * .785), fis.R, 4)).join('') : ''); return fis.svg(640, 340, fis.iman(20, 147, 1) + fis.fl(30, 120, 30 + 8 / v.t + 20, 120, fis.K, 5) + s + fis.t(540, 330, E > 3.01 ? 'demasiado voltaje' : on ? 'encendido' : 'apagado', { c: on ? fis.R : fis.G }), 'Imán, bobina y LED'); },
  datos: v => [['Cambio de flujo por vuelta (mWb)', 5], ['Fem (V)', .005 * v.N / v.t]], ok: v => Math.abs(.005 * v.N / v.t - 3) < .01, sol: { N: 150, t: .25 }, pista: 'La fem es N por 0.005 entre el tiempo.', e: r`$\fem = N\frac{\Delta\Phi}{\Delta t}$. Con 150 vueltas en 0.25 s: $\frac{(150)(0.0050)}{0.25} = 3.0$ V. Hay varias soluciones.` },
 { t: 'Gira la bobina hasta el ángulo en que la fem es máxima', guia: 'La bobina gira a ritmo constante. Observa la curva del flujo y la de la fem.', ctl: [{ k: 'a', n: 'Ángulo (grados)', min: 0, max: 180, paso: 10, ini: 10 }],
  dib: v => plano({ x: [-8, 190], y: [-1.25, 1.35], w: 640, h: 380, px: 30, py: 1, alt: 'Flujo y fem según el ángulo' }).f(x => Math.cos(x * Math.PI / 180), { de: 0, a: 180, s: plano.K }).f(x => Math.sin(x * Math.PI / 180), { de: 0, a: 180 }).seg(v.a, -1.25, v.a, 1.25, { d: 1, s: plano.G }).pt(v.a, Math.cos(v.a * Math.PI / 180)).pt(v.a, Math.sin(v.a * Math.PI / 180), { f: plano.R }).txt(6, 1.12, 'flujo').txt(120, 1.05, 'fem', { f: plano.R }).svg(),
  datos: v => [['Flujo relativo', Math.cos(v.a * Math.PI / 180)], ['Fem relativa', Math.sin(v.a * Math.PI / 180)]], ok: v => v.a === 90, sol: { a: 90 }, pista: 'Busca dónde la curva del flujo es más inclinada.', e: 'A 90° el flujo es cero, pero cambia con la mayor rapidez. Por eso la fem es máxima.' },
 { t: r`Haz girar un generador hasta 12 V de pico. Tiene 100 vueltas de 0.020 m² en 0.10 T`, guia: 'La fem máxima crece con la velocidad de giro.', ctl: [{ k: 'w', n: 'Velocidad angular (rad/s)', min: 10, max: 120, paso: 10, ini: 20 }],
  dib: v => plano({ x: [-.01, .42], y: [-26, 28], w: 640, h: 380, px: .1, py: 12, alt: 'Señal del generador en el tiempo' }).seg(0, 12, .42, 12, { d: 1, s: plano.G }).f(t => .2 * v.w * Math.sin(v.w * t), { de: 0, n: 700 }).txt(.3, 13.5, 'meta: 12 V', { f: plano.G }).svg(),
  datos: v => [['Fem máxima (V)', .2 * v.w], ['Frecuencia (Hz)', v.w / 2 / Math.PI]], ok: v => v.w === 60, sol: { w: 60 }, pista: 'NBA vale 0.20. Multiplica por la velocidad angular.', e: r`$\fem_{max} = NBA\omega = 0.20 \times 60 = 12$ V. Al girar más rápido también aumenta la frecuencia.` }]) },
{ nombre: "¿Qué cambió?", insignia: "Observador de flujo", resumen: "Reconoce por qué hay o no hay inducción.",
  guia: "El flujo es $BA\\cos\\theta$. Puede cambiar cualquiera de los tres factores.",
  montar: clasificar([
  { "n": "Cambia $B$", "d": "El campo se hace más fuerte o más débil"
  },
  { "n": "Cambia $A$", "d": "El área del circuito aumenta o disminuye"
  },
  { "n": "Cambia $\\theta$", "d": "La bobina o el campo giran"
  },
  { "n": "No hay inducción", "d": "El flujo permanece constante"
  }
], [
  { "t": "Acercas un imán a una bobina fija", "g": 0, "e": "El campo en la bobina aumenta."
  },
  { "t": "Apagas un electroimán junto a una espira", "g": 0, "e": "El campo desaparece."
  },
  { "t": "Una barra se desliza sobre dos rieles", "g": 1, "e": "El circuito encierra cada vez más área."
  },
  { "t": "Aplastas una espira flexible dentro de un campo", "g": 1, "e": "El área disminuye."
  },
  { "t": "Un aerogenerador hace girar su bobina", "g": 2, "e": "El ángulo cambia de forma continua."
  },
  { "t": "Volteas la bobina dentro del campo terrestre", "g": 2, "e": "El flujo cambia de signo."
  },
  { "t": "Dejas un imán intenso quieto dentro de la bobina", "g": 3, "e": "Hay flujo, pero no cambia."
  },
  { "t": "Una espira rígida avanza sin girar dentro de un campo uniforme", "g": 3, "e": "El flujo es el mismo en todas partes."
  }
]) },
{ nombre: "Voltajes inducidos", insignia: "Calculista de Faraday", resumen: "Calcula fem, corriente y flujo.",
  guia: "Usa $\\fem = N\\frac{\\Delta\\Phi}{\\Delta t}$ y $\\fem = BLv$.",
  montar: calcular([
  { vista: "200 vueltas. El flujo por vuelta pasa de 6.0 mWb a 2.0 mWb en 0.10 s.", "t":"Bobina","pide":"¿Qué fem promedio aparece, en volts?","r":8,"tol":0.05,"pista":"El cambio de flujo es 4.0 mWb.","e":"$200 \\cdot \\frac{0.0040}{0.10} = 8.0$ V."},
  { vista: "$B = 0.40$ T, $L = 0.50$ m, $v = 6.0$ m/s", "t":"Barra en rieles","pide":"¿Cuál es la fem, en volts?","r":1.2,"tol":0.01,"pista":"$\\fem = BLv$.","e":"$(0.40)(0.50)(6.0) = 1.2$ V."},
  { vista: "La barra anterior cierra un circuito de 3.0 Ω.", "t":"Corriente","pide":"¿Cuánta corriente circula, en amperes?","r":0.4,"tol":0.005,"pista":"Aplica la ley de Ohm a 1.2 V.","e":"$\\frac{1.2}{3.0} = 0.40$ A."},
  { vista: "Espira de 0.20 m² en 0.50 T, con la normal a 60° del campo", "t":"Flujo inclinado","pide":"¿Cuánto flujo la atraviesa, en webers?","r":0.05,"tol":0.0005,"pista":"$\\Phi = BA\\cos\\theta$.","e":"$(0.50)(0.20)(0.5) = 0.050$ Wb."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Faraday", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Pregunta siempre: ¿el flujo cambia?",
  montar: cuestionario([
  { "q": "La fem inducida es proporcional a:", "o": [ "La rapidez de cambio del flujo", "El flujo", "El campo magnético", "La resistencia" ], "e": "La derivada del flujo."
  },
  { "q": "El signo menos de la ley de Faraday indica que:", "o": [ "El efecto se opone al cambio que lo produce", "La fem siempre es negativa", "La corriente es negativa", "El flujo disminuye" ], "e": "Es la ley de Lenz."
  },
  { "q": "Un estuche metálico de tarjeta bloquea el pago sin contacto porque:", "o": [ "Reduce el flujo variable en la antena", "Descarga la batería", "Refleja la luz", "Imanta la tarjeta" ], "e": "Las corrientes inducidas crean un campo opuesto."
  },
  { "q": "Si se duplican las vueltas y el cambio dura la mitad, la fem:", "o": [ "Se cuadruplica", "Se duplica", "No cambia", "Baja a la mitad" ], "e": "Cada cambio la duplica."
  },
  { "q": "¿Qué convierte un generador?", "o": [ "Energía mecánica en eléctrica", "Campo magnético en carga", "Calor en luz", "Voltaje en corriente" ], "e": "Exige trabajo mecánico por la ley de Lenz."
  },
  { "q": "La unidad weber equivale a:", "o": [ "V·s", "V/s", "A·m", "T/m²" ], "e": "Un cambio de 1 Wb/s induce 1 V."
  }
]) }
  ]
});
