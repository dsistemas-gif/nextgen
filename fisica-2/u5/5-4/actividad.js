/* Actividad 5.4: De la central a tu casa. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '5.4', unidad: "Unidad V. Circuitos de corriente alterna", tema: "Transformadores", titulo: "De la central a tu casa",
  intro: "Un transformador no crea energía: cambia corriente por voltaje. Úsalo para que la electricidad llegue lejos.",
  logro: "Calculas relaciones de vueltas, pérdidas de transmisión y eficiencia.",
  niveles: [
{ nombre: "Red eléctrica en miniatura", insignia: "Operador de red", resumen: "Ajusta vueltas, voltaje y carga.",
  guia: "Más voltaje significa menos corriente para la misma potencia.",
  montar: laboratorio([{ t: 'Obtén 12 V a partir de 120 V con un primario de 1000 vueltas', guia: 'Los voltajes guardan la misma proporción que las vueltas.', ctl: [{ k: 'N', n: 'Vueltas del secundario', min: 20, max: 300, paso: 10, ini: 200 }], dib: v => { let s = fis.p('M200 60H440V300H200ZM250 110V250H390V110Z', { f: '#B9BBC0', c: fis.K }); s = s.replace('<path ', '<path fill-rule="evenodd" '); for (let i = 0; i < 12; i++) s += fis.ln(192, 118 + i * 11, 258, 118 + i * 11, fis.K, 6); const m = Math.max(1, Math.round(v.N / 20)); for (let i = 0; i < m; i++) s += fis.ln(382, 180 + (i - (m - 1) / 2) * 8.6, 448, 180 + (i - (m - 1) / 2) * 8.6, fis.R, 5); return fis.svg(640, 350, s + fis.t(100, 175, '120 V', { z: 28 }) + fis.t(100, 205, '1000 vueltas', { z: 17, c: fis.G }) + fis.t(545, 175, (v.N * .12).toFixed(1) + ' V', { z: 28, c: fis.R }) + fis.t(545, 205, v.N + ' vueltas', { z: 17, c: fis.G }), 'Transformador con sus dos devanados'); }, datos: v => [['Voltaje de salida (V)', .12 * v.N], ['Relación de vueltas', 1000 / v.N]], ok: v => v.N === 100, sol: { N: 100 }, pista: 'Cada vuelta aporta 0.12 V.', e: r`$N_2 = N_1\frac{V_2}{V_1} = 1000 \cdot \frac{12}{120} = 100$ vueltas.` },
 { t: 'Lleva 10 kW por una línea de 2.0 Ω y pierde 1% o menos', guia: 'Eleva el voltaje antes de transmitir.', ctl: [{ k: 'V', n: 'Voltaje de transmisión (V)', min: 200, max: 5000, paso: 100, ini: 400 }], dib: v => { const p = Math.min(100, 2e6 / v.V ** 2); return fis.svg(640, 300, fis.p('M70 220V120l30 -20v20l30 -20v20l30 -20v120z', { f: fis.K }) + fis.p('M480 220V150l45 -36l45 36v70z', { f: p < 1.01 ? '#F4525C' : '#D9DADD' }) + fis.ln(165, 130, 480, 160, p > 20 ? fis.R : p > 1.01 ? '#F29AA0' : fis.G, 3 + Math.min(16, 3000 / v.V)) + fis.t(320, 110, (1e4 / v.V).toFixed(1) + ' A', { z: 24 }) + fis.t(320, 265, 'se pierde ' + p.toFixed(1) + '%', { c: p > 1.01 ? fis.R : fis.K, z: 24 }), 'Línea de transmisión entre una central y una casa'); }, datos: v => [['Corriente (A)', 1e4 / v.V], ['Pérdidas (W)', 2 * (1e4 / v.V) ** 2]], ok: v => 2 * (1e4 / v.V) ** 2 <= 100, sol: { V: 1500 }, pista: 'La corriente debe bajar a unos 7 A.', e: r`$I = \frac{P}{V}$ y la pérdida es $I^2R$. Con 1500 V circulan 6.7 A y se pierden 89 W, menos de 1%.` },
 { t: 'Encuentra la carga con la que este adaptador es más eficiente', guia: 'Entrega hasta 60 W. Pierde 1.5 W fijos en el núcleo y 2.5 W en el cobre a plena carga.', ctl: [{ k: 'x', n: 'Carga (fracción de la nominal)', min: .1, max: 1, paso: .025, ini: .2 }], dib: v => { const g = x => 100 * 60 * x / (60 * x + 1.5 + 2.5 * x * x); return plano({ x: [-.03, 1.06], y: [77, 96], w: 640, h: 380, px: .25, py: 5, alt: 'Eficiencia en porcentaje según la carga' }).f(g, { de: .08 }).pt(v.x, g(v.x)).txt(.35, 90, 'eficiencia (%)', { f: plano.R }).svg(); }, datos: v => [['Pérdida en el núcleo (W)', 1.5], ['Pérdida en el cobre (W)', 2.5 * v.x ** 2], ['Eficiencia (%)', 6000 * v.x / (60 * v.x + 1.5 + 2.5 * v.x ** 2)]], ok: v => Math.abs(v.x - .775) < .03, sol: { x: .775 }, pista: 'El máximo ocurre cuando las dos pérdidas son iguales.', e: r`$2.5x^2 = 1.5$ da $x \approx 0.77$. Ahí la eficiencia es de 93.9%.` }]) },
{ nombre: "Viaje de la energía", insignia: "Despachador de energía", resumen: "Ordena el recorrido y el diseño.",
  guia: "El voltaje sube una vez y baja por etapas.",
  montar: ordenar([
  { "t": "De la central a tu contacto", "inicio": "El agua mueve una turbina.", "fin": "Conectas tu computadora.", "pista": "Primero se genera, después se eleva.", "pasos": [ { "n": "El generador produce unos miles de volts", "e": "Es la ley de Faraday con una bobina que gira." }, { "n": "Un transformador eleva el voltaje", "e": "La corriente disminuye." }, { "n": "La línea de transmisión recorre grandes distancias", "e": "Las pérdidas son pequeñas." }, { "n": "Una subestación reduce el voltaje para la ciudad", "e": "Llega a las colonias." }, { "n": "El transformador del poste entrega 127 V", "e": "Es el voltaje de tu casa." } ]
  },
  { "t": "Diseño de un transformador pequeño", "inicio": "Se conocen voltajes, potencia y núcleo.", "fin": "Se comprueba la temperatura.", "pista": "El núcleo limita el flujo.", "pasos": [ { "n": "Elige un campo máximo que no sature el núcleo", "e": "Un valor común en acero es cercano a 1 T." }, { "n": "Calcula las vueltas del primario", "e": "$V = 4.44fNBA$." }, { "n": "Obtén las del secundario con la relación de voltajes", "e": "$\\frac{N_2}{N_1} = \\frac{V_2}{V_1}$." }, { "n": "Elige el calibre del alambre según cada corriente", "e": "El de menor voltaje lleva más corriente." } ]
  }
]) },
{ nombre: "Cuentas de transformador", insignia: "Diseñador de transformadores", resumen: "Calcula voltajes, corrientes e impedancias.",
  guia: "Supón transformadores ideales.",
  montar: calcular([
  { vista: "Recibe 120 V y entrega 6 V con 5 A.", "t":"Corriente del primario","pide":"¿Qué corriente toma el primario, en amperes?","r":0.25,"tol":0.002,"pista":"La potencia es la misma en ambos lados.","e":"$\\frac{30}{120} = 0.25$ A."},
  { vista: "Primario de 400 vueltas a 100 V", "t":"Vueltas","pide":"¿Cuántas vueltas dan 25 V?","r":100,"tol":0.5,"pista":"Usa la proporción.","e":"$400 \\cdot \\frac{25}{100} = 100$."},
  { vista: "Relación de vueltas 5 a 1, con carga de 8 Ω", "t":"Impedancia reflejada","pide":"¿Qué resistencia se ve desde el primario, en ohms?","r":200,"tol":1,"pista":"Multiplica por $a^2$.","e":"$25 \\times 8 = 200$ Ω."},
  { vista: "Se transmiten 20 kW a 2000 V por una línea de 3 Ω.", "t":"Pérdidas","pide":"¿Cuánta potencia se pierde, en watts?","r":300,"tol":1,"pista":"Primero calcula la corriente: 10 A.","e":"$10^2 \\times 3 = 300$ W."}
]) },
{ nombre: "Reto final", insignia: "Maestría en transformadores", resumen: "Seis preguntas para cerrar el tema.",
  guia: "La potencia nunca aumenta.",
  montar: cuestionario([
  { "q": "Un transformador necesita corriente alterna porque:", "o": [ "El flujo debe cambiar", "La continua es más cara", "El núcleo es de hierro", "La alterna no calienta" ], "e": "Sin cambio de flujo no hay fem."
  },
  { "q": "Si el voltaje sube 10 veces, la corriente ideal:", "o": [ "Baja 10 veces", "Sube 10 veces", "No cambia", "Baja 100 veces" ], "e": "$V_1I_1 = V_2I_2$."
  },
  { "q": "Las pérdidas en el núcleo:", "o": [ "Existen aun sin carga", "Dependen de $I^2$", "Son cero en vacío", "Solo aparecen con continua" ], "e": "Dependen del voltaje y la frecuencia, no de la carga."
  },
  { "q": "El núcleo se fabrica con láminas para:", "o": [ "Reducir corrientes parásitas", "Hacerlo más ligero", "Aumentar el voltaje", "Aislar el primario" ], "e": "Interrumpen las trayectorias circulares."
  },
  { "q": "Un transformador de aislamiento con $N_1 = N_2$ sirve para:", "o": [ "Separar eléctricamente dos circuitos", "Elevar el voltaje", "Ahorrar energía", "Cambiar la frecuencia" ], "e": "El secundario no tiene referencia a tierra."
  },
  { "q": "Duplicar el voltaje de transmisión reduce las pérdidas a:", "o": [ "La cuarta parte", "La mitad", "La octava parte", "Cero" ], "e": "La corriente baja a la mitad."
  }
]) }
  ]
});
