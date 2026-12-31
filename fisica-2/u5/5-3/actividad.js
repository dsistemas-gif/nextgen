/* Actividad 5.3: Rescata el transformador. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.3', unidad: "Unidad V. Circuitos de corriente alterna", tema: "Potencia en circuitos de corriente alterna", titulo: "Rescata el transformador",
  intro: "Un taller está a punto de comprar un transformador que no necesita. Usa capacitores y demuéstralo.",
  logro: "Distingues las tres potencias y corriges un factor de potencia bajo.",
  niveles: [
{ nombre: "Banco de capacitores", insignia: "Salvavidas de la subestación", resumen: "Agrega capacitores y observa el triángulo.",
  guia: "La base es la potencia activa. El lado vertical es la reactiva.",
  montar: laboratorio([{ t: 'Sube el factor de potencia de un motor a 0.95 o más, sin pasarte', guia: 'Motor de 953 W y 840 var, a 127 V y 60 Hz.', ctl: [{ k: 'C', n: 'Capacitancia (µF)', min: 0, max: 200, paso: 5, ini: 20 }], P: 953, Q: 840, u: 'W', q: v => 6.0805 * v.C, ok: (Q, fp) => Q >= 0 && fp >= .95, sol: { C: 100 }, pista: 'Cada 10 µF compensan unos 61 var.', e: r`Para llegar a 0.95 se necesitan cerca de 527 var, unos 87 µF. Con 100 µF se llega a 0.97.` },
 { t: 'Evita la sobrecarga: baja la potencia aparente a 45 kVA o menos', guia: 'El taller consume 40 kW y 40.8 kvar. No compenses de más.', ctl: [{ k: 'K', n: 'Capacitores (kvar)', min: 0, max: 60, paso: 2, ini: 6 }], P: 40, Q: 40.8, u: 'k', q: v => v.K, ok: (Q, fp, S) => Q >= 0 && S <= 45, sol: { K: 26 }, pista: 'Con 45 kVA y 40 kW caben cerca de 20 kvar.', e: r`$\sqrt{45^2 - 40^2} \approx 20.6$ kvar. Hay que compensar al menos 20.2 kvar. El transformador de 50 kVA vuelve a trabajar con holgura.` }
].map(o => { const c = v => { const Q = o.Q - o.q(v), S = Math.hypot(o.P, Q); return { Q, S, fp: o.P / S }; }, U = o.u === 'k' ? ['kvar', 'kVA'] : ['var', 'VA']; return { t: o.t, guia: o.guia, ctl: o.ctl, sol: o.sol, pista: o.pista, e: o.e, ok: v => { const q = c(v); return o.ok(q.Q, q.fp, q.S); }, datos: v => { const q = c(v); return [['Factor de potencia', q.fp], [`Reactiva (${U[0]})`, q.Q], [`Aparente (${U[1]})`, q.S]]; },
  dib: v => { const q = c(v), k = 300 / o.P, x = 110, y = 300, X = x + 300; return fis.svg(640, 420, fis.p(`M${x} ${y}H${X}V${y - o.Q * k}Z`, { c: '#B9BBC0', d: 1 }) + fis.p(`M${x} ${y}H${X}V${y - q.Q * k}Z`, { f: '#FDECEE', c: fis.R, w: 5 }) + fis.fl(X + 24, y - o.Q * k, X + 24, y - q.Q * k, fis.K, 5) + fis.t(X + 42, y - o.Q * k + 34, 'capacitores', { a: 'start' }) + fis.t(x + 150, y + 32 + (q.Q < 0 ? 84 : 0), 'potencia activa') + (q.Q < -.01 ? fis.t(540, y + 40, 'compensado de más', { c: fis.R }) : ''), 'Triángulo de potencias'); } }; }).concat([
 { t: 'Encuentra el desfase con el que la potencia promedio baja a la mitad', guia: 'El voltaje y la corriente eficaces no cambian.', ctl: [{ k: 'a', n: 'Desfase (grados)', min: 0, max: 90, paso: 5, ini: 0 }], dib: v => { const f = v.a * Math.PI / 180, g = t => Math.cos(f) - Math.cos(2 * t - f); return plano({ x: [-.1, 6.5], y: [-1.15, 2.25], w: 640, h: 380, px: Math.PI, py: 1, tx: x => x > 2 && x < 4 ? '½ ciclo' : '', alt: 'Potencia instantánea' }).area(t => Math.max(0, g(t)), 0, 6.283).area(t => Math.min(0, g(t)), 0, 6.283, { f: plano.K, o: .4 }).f(g, { de: 0, a: 6.283 }).seg(0, Math.cos(f), 6.283, Math.cos(f), { d: 1 }).txt(3.5, 2.05, 'gris: energía que regresa', { f: plano.G }).svg(); }, datos: v => [['Factor de potencia', Math.cos(v.a * Math.PI / 180)], ['Reactiva relativa', Math.sin(v.a * Math.PI / 180)]], ok: v => v.a === 60, sol: { a: 60 }, pista: 'Busca el ángulo cuyo coseno es 0.5.', e: r`$P = VI\cos\phi$ y $\cos 60° = 0.5$. A 90° la potencia promedio sería cero.` }])) },
{ nombre: "¿Qué potencia es?", insignia: "Analista de energía", resumen: "Identifica qué potencia describe cada frase.",
  guia: "Fíjate si hace trabajo, si va y viene, o si es el total que soporta el equipo.",
  montar: clasificar([
  { "n": "Activa", "d": "Se convierte en trabajo o calor"
  },
  { "n": "Reactiva", "d": "Va y viene para sostener campos"
  },
  { "n": "Aparente", "d": "Producto de voltaje y corriente"
  }
], [
  { "t": "El calor que entrega una plancha", "g": 0, "e": "Es energía que ya no regresa."
  },
  { "t": "Lo que registra en kWh el medidor de una casa", "g": 0, "e": "Suma potencia activa en el tiempo."
  },
  { "t": "$I^2R$ en el cable de un motor", "g": 0, "e": "Se disipa como calor."
  },
  { "t": "La energía que sostiene el campo de un motor sin carga", "g": 1, "e": "Oscila entre la fuente y la bobina."
  },
  { "t": "Lo que aporta un banco de capacitores", "g": 1, "e": "Compensa la parte inductiva."
  },
  { "t": "La capacidad de un transformador en kVA", "g": 2, "e": "Limita la corriente total."
  },
  { "t": "El número de VA en la caja de un respaldo de energía", "g": 2, "e": "Es mayor o igual que los watts."
  }
]) },
{ nombre: "Recibo inteligente", insignia: "Auditor energético", resumen: "Calcula potencias y corrientes.",
  guia: "$P = VI\\cos\\phi$ y $S^2 = P^2 + Q^2$.",
  montar: calcular([
  { vista: "$P = 600$ W, $S = 750$ VA", "t":"Factor de potencia","pide":"¿Cuál es el factor de potencia?","r":0.8,"tol":0.002,"pista":"Divide.","e":"$\\frac{600}{750} = 0.80$."},
  { vista: "El mismo equipo", "t":"Potencia reactiva","pide":"¿Cuánto vale $Q$, en var?","r":450,"tol":2,"pista":"$\\sqrt{S^2 - P^2}$.","e":"$\\sqrt{750^2 - 600^2} = 450$ var."},
  { vista: "Un motor de 2200 W trabaja a 220 V con factor de 0.80.", "t":"Corriente","pide":"¿Qué corriente toma, en amperes?","r":12.5,"tol":0.05,"pista":"$I = \\frac{P}{V \\cdot FP}$.","e":"$\\frac{2200}{(220)(0.80)} = 12.5$ A."},
  { vista: "La corriente baja de 10 A a 8 A.", "t":"Ahorro en cables","pide":"¿A qué porcentaje quedan las pérdidas del cable?","r":64,"tol":0.5,"pista":"Dependen de $I^2$.","e":"$0.8^2 = 0.64$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en potencia", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Pregunta si la energía se queda o regresa.",
  montar: cuestionario([
  { "q": "Una bobina ideal conectada a la red consume una potencia promedio de:", "o": [ "Cero", "$VI$", "$I^2X_L$", "$\\frac{V^2}{R}$" ], "e": "La energía que entra regresa."
  },
  { "q": "Un factor de potencia bajo obliga a:", "o": [ "Usar cables más gruesos", "Bajar la frecuencia", "Apagar motores", "Cambiar de tarifa siempre" ], "e": "La misma tarea pide más corriente."
  },
  { "q": "El capacitor de corrección se conecta:", "o": [ "En paralelo con el motor", "En serie con el motor", "En el neutro", "Después del medidor de agua" ], "e": "Así no altera el voltaje del motor."
  },
  { "q": "Compensar de más, con los motores apagados, provoca:", "o": [ "Un factor capacitivo y posible sobrevoltaje", "Ahorro adicional", "Mayor potencia activa", "Ningún efecto" ], "e": "El conjunto queda capacitivo."
  },
  { "q": "La unidad de la potencia reactiva es:", "o": [ "var", "W", "VA", "J" ], "e": "Volt-ampere reactivo."
  },
  { "q": "Un respaldo de 1000 VA con factor 0.6 alimenta hasta:", "o": [ "600 W", "1000 W", "1600 W", "400 W" ], "e": "$1000 \\times 0.6$."
  }
]) }
  ]
});
