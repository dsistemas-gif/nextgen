/* Actividad 1.3: Atrapa el flujo. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.3', unidad: "Unidad I. Electrostática", tema: "Ley de Gauss y aplicaciones", titulo: "Atrapa el flujo",
  intro: "Una superficie imaginaria puede contar cargas sin tocarlas. Aprende a colocarla en el lugar correcto.",
  logro: "Relacionas flujo y carga encerrada, y eliges la superficie gaussiana adecuada.",
  niveles: [
{ nombre: "Superficies inteligentes", insignia: "Constructor gaussiano", resumen: "Ajusta superficies para obtener el flujo pedido.",
  guia: "El flujo total solo depende de la carga que queda adentro.",
  montar: laboratorio([{ t: 'Ajusta el radio para que el flujo total sea cero', guia: 'Hay +3 a 1 m, −2 a 2 m, −1 a 3 m y +4 nC a 4 m del centro.', ctl: [{ k: 'R', n: 'Radio de la esfera (m)', min: .5, max: 4.5, paso: 1, ini: 1.5 }],
  dib: v => { const C = [[1, 3, .5], [2, -2, 2.4], [3, -1, 4], [4, 4, 5.7]]; return fis.svg(640, 420, fis.c(320, 210, v.R * 45, { c: fis.R, f: '#FDECEE', w: 4, d: 1 }) + C.map(([d, q, a]) => { const x = 320 + 45 * d * Math.cos(a), y = 210 - 45 * d * Math.sin(a); return fis.q(x, y, q, 15) + fis.t(x + 22, y + 7, (q > 0 ? '+' : '−') + Math.abs(q), { a: 'start' }); }).join(''), 'Esfera gaussiana alrededor de varias cargas'); },
  datos: v => { const q = [[1, 3], [2, -2], [3, -1], [4, 4]].reduce((a, [d, k]) => a + (d < v.R ? k : 0), 0); return [['Carga encerrada (nC)', q], ['Flujo (N·m²/C)', Math.round(q / 8.85e-3)]]; }, ok: v => v.R === 3.5, sol: { R: 3.5 }, pista: 'Suma las cargas de adentro hacia afuera hasta llegar a cero.', e: r`$3 - 2 - 1 = 0$. Con radio de 3.5 m la carga neta es cero, aunque el campo en la superficie no lo sea.` },
 { t: 'Inclina la ventana hasta que el flujo sea la mitad del máximo', guia: 'El ángulo se mide entre el campo y la normal de la ventana.', ctl: [{ k: 'a', n: 'Ángulo (grados)', min: 0, max: 90, paso: 5, ini: 0 }],
  dib: v => { const t = v.a * Math.PI / 180, dx = 100 * Math.sin(t), dy = 100 * Math.cos(t); let s = ''; for (let y = 60; y <= 300; y += 30) s += fis.fl(40, y, 600, y, '#F29AA0', 3); return fis.svg(640, 360, s + fis.ln(320 - dx, 180 + dy, 320 + dx, 180 - dy, fis.K, 10) + fis.fl(320, 180, 320 + 110 * Math.cos(t), 180 + 110 * Math.sin(t), fis.G, 5) + fis.t(320 + 128 * Math.cos(t), 186 + 128 * Math.sin(t), 'normal', { a: 'start', c: fis.G }), 'Ventana inclinada en un campo uniforme'); },
  datos: v => [['Ángulo', v.a], ['Flujo respecto al máximo', Math.cos(v.a * Math.PI / 180)]], ok: v => v.a === 60, sol: { a: 60 }, pista: 'Busca el ángulo cuyo coseno es 0.5.', e: r`$\Phi = EA\cos\theta$ y $\cos 60° = 0.5$.` },
 { t: 'Encuentra dónde es máximo el campo de una esfera metálica de 10 cm con 20 nC', guia: 'Mueve la distancia al centro y observa la curva.', ctl: [{ k: 'r', n: 'Distancia al centro (cm)', min: 2, max: 40, paso: 1, ini: 4 }],
  dib: v => plano({ x: [-1, 41], y: [-1.6, 21], w: 640, h: 380, px: 10, py: 5, alt: 'Campo de una esfera metálica en kN/C' }).banda(0, 10, 0, 21, { f: plano.G, o: .15 }).f(x => 1800 / x / x, { de: 10, a: 41 }).seg(0, 0, 10, 0, { s: plano.R, w: 5 }).seg(10, 0, 10, 18, { s: plano.R, d: 1 }).pt(v.r, v.r < 10 ? 0 : 1800 / v.r ** 2).txt(1, 19, 'metal').txt(20, 17, 'campo (kN/C)', { f: plano.R }).svg(),
  datos: v => [['Distancia (cm)', v.r], ['Campo (kN/C)', v.r < 10 ? 0 : 1800 / v.r ** 2]], ok: v => v.r === 10, sol: { r: 10 }, pista: 'Dentro del metal no hay campo. ¿Dónde empieza?', e: r`Adentro $E = 0$ porque no se encierra carga. En la superficie vale $\frac{(9 \times 10^9)(20 \times 10^{-9})}{0.10^2} = 18$ kN/C y después disminuye.` }]) },
{ nombre: "Elige la superficie", insignia: "Ojo de simetría", resumen: "Asigna la superficie gaussiana que conviene.",
  guia: "Busca una superficie donde el campo sea constante o no la atraviese.",
  montar: clasificar([
  { "n": "Esfera", "d": "Simetría alrededor de un punto"
  },
  { "n": "Cilindro", "d": "Simetría alrededor de una línea"
  },
  { "n": "Caja o prisma", "d": "Simetría de un plano"
  },
  { "n": "Ninguna sirve", "d": "Gauss es cierta, pero no permite despejar $E$"
  }
], [
  { "t": "Una carga puntual", "g": 0, "e": "El campo es igual a la misma distancia."
  },
  { "t": "Una esfera aislante cargada de manera uniforme", "g": 0, "e": "Tiene simetría esférica adentro y afuera."
  },
  { "t": "Un cable muy largo", "g": 1, "e": "El campo apunta en dirección radial."
  },
  { "t": "El espacio entre los conductores de un cable coaxial", "g": 1, "e": "Es un cilindro concéntrico."
  },
  { "t": "Una lámina muy extensa", "g": 2, "e": "El campo es perpendicular a la lámina."
  },
  { "t": "La superficie de un conductor plano grande", "g": 2, "e": "Una tapa queda afuera y la otra, dentro del metal."
  },
  { "t": "Un cubo pequeño con carga en sus ocho vértices", "g": 3, "e": "No hay superficie con campo constante."
  },
  { "t": "Un dipolo visto de cerca", "g": 3, "e": "El campo cambia de dirección en cada punto."
  }
]) },
{ nombre: "Cuenta el flujo", insignia: "Contador de flujo", resumen: "Resuelve problemas con la ley de Gauss.",
  guia: "Usa $\\eps_0 = 8.85 \\times 10^{-12}$ C²/(N·m²) y $k = 9 \\times 10^9$ N·m²/C².",
  montar: calcular([
  { vista: "Contiene $+17.7$ nC y $-8.85$ nC.", "t":"Caja cerrada","pide":"¿Cuál es el flujo total, en N·m²/C?","r":1000,"tol":5,"pista":"Suma las cargas y divide entre $\\eps_0$.","e":"$\\frac{8.85 \\times 10^{-9}}{8.85 \\times 10^{-12}} = 1000$."},
  { vista: "$\\lambda = 20$ nC/m, a 0.10 m", "t":"Cable largo","pide":"¿Cuánto mide el campo, en N/C?","r":3600,"tol":10,"pista":"$E = \\frac{2k\\lambda}{r}$.","e":"$\\frac{360}{0.10} = 3600$ N/C."},
  { vista: "$\\sigma = 17.7$ nC/m²", "t":"Lámina cargada","pide":"¿Cuánto mide el campo junto a la lámina, en N/C?","r":1000,"tol":5,"pista":"Para un plano, $E = \\frac{\\sigma}{2\\eps_0}$.","e":"$\\frac{17.7 \\times 10^{-9}}{17.7 \\times 10^{-12}} = 1000$ N/C."},
  { vista: "El flujo total es 600 N·m²/C.", "t":"Cubo con carga central","pide":"¿Cuánto atraviesa cada cara?","r":100,"tol":0.5,"pista":"Las seis caras son equivalentes.","e":"$\\frac{600}{6} = 100$."}
]) },
{ nombre: "Reto final", insignia: "Maestría en Gauss", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Pregunta siempre qué carga quedó adentro.",
  montar: cuestionario([
  { "q": "Si se duplica el radio de una esfera que rodea a una carga, el flujo:", "o": [ "No cambia", "Se duplica", "Se cuadruplica", "Baja a la mitad" ], "e": "El área crece cuatro veces y el campo baja a la cuarta parte."
  },
  { "q": "Una carga está afuera de una superficie cerrada. Su aporte al flujo total es:", "o": [ "Cero", "$\\frac{q}{\\eps_0}$", "$-\\frac{q}{\\eps_0}$", "Infinito" ], "e": "Las líneas que entran también salen."
  },
  { "q": "El campo de una lámina infinita:", "o": [ "No depende de la distancia", "Cae con $r^2$", "Cae con $r$", "Es cero" ], "e": "Es uniforme a cada lado."
  },
  { "q": "Una jaula de Faraday protege porque:", "o": [ "El campo interior de un conductor en equilibrio es cero", "El metal absorbe electrones", "El aire interior es aislante", "La jaula es pesada" ], "e": "Las cargas del metal se reacomodan."
  },
  { "q": "Si el flujo total es cero, podemos afirmar que:", "o": [ "La carga neta encerrada es cero", "No hay campo en la superficie", "No hay cargas cerca", "La superficie es esférica" ], "e": "El campo puede existir aunque el flujo neto se cancele."
  },
  { "q": "Dentro de una esfera aislante con carga uniforme, el campo:", "o": [ "Crece con la distancia al centro", "Es cero en todas partes", "Es constante", "Cae con $r^2$" ], "e": "La carga encerrada crece como $r^3$ y el área como $r^2$."
  }
]) }
  ]
});
