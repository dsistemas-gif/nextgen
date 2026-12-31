/* Actividad 4.2: El detective de Maxwell. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '4.2', unidad: "Unidad IV. Ecuaciones de Maxwell y ondas electromagnéticas", tema: "Ecuaciones de Maxwell en forma integral y diferencial", titulo: "El detective de Maxwell",
  intro: "Cuatro ecuaciones explican casi toda la tecnología que usas. Reúne pistas y descubre cuál actúa en cada caso.",
  logro: "Interpretas las cuatro ecuaciones y verificas si un campo es posible.",
  niveles: [
{ nombre: "Fábrica de campos posibles", insignia: "Verificador de campos", resumen: "Ajusta un campo para que cumpla las ecuaciones.",
  guia: "La divergencia mide cuánto brota. El rotacional mide cuánto gira.",
  montar: laboratorio([{ t: r`Ajusta $a$ para que $\v{B} = (ax, 2y, -5z)$ pueda ser un campo magnético`, guia: 'Todo campo magnético real tiene divergencia cero. El dibujo muestra el plano xy.', ctl: [{ k: 'a', n: 'Valor de a', min: -4, max: 5, paso: 1, ini: 0 }], f: v => [v.a, 0, 0, 2], datos: v => [['Divergencia', v.a + 2 - 5]], ok: v => v.a === 3, sol: { a: 3 }, pista: 'Suma los tres coeficientes.', e: r`$\nabla \cdot \v{B} = a + 2 - 5 = 0$ da $a = 3$. Lo que se abre en $x$ y $y$ se compensa con lo que entra en $z$.` },
 { t: r`Ajusta el campo $\v{E} = (\alpha x, 0, 0)$ para una densidad de carga de 8.85 nC/m³`, guia: 'Usa la ley de Gauss en forma diferencial. El control está en unidades de 1000 V/m².', ctl: [{ k: 'a', n: 'α (kV/m²)', min: -2, max: 3, paso: .5, ini: 2 }], f: v => [v.a * 1.6, 0, 0, 0], datos: v => [['Divergencia (V/m²)', 1000 * v.a], ['Densidad de carga (nC/m³)', 8.85 * v.a]], ok: v => v.a === 1, sol: { a: 1 }, pista: 'ρ es ε₀ por la divergencia.', e: r`$\rho = \eps_0\alpha = (8.85 \times 10^{-12})(1000) = 8.85 \times 10^{-9}$ C/m³. Donde el campo brota hay carga positiva.` },
 { t: r`Haz que $\v{E} = (-by, 3x, 0)$ no tenga rotacional: un campo electrostático`, guia: 'El rotacional en z es 3 + b. Un campo de cargas en reposo no gira.', ctl: [{ k: 'b', n: 'Valor de b', min: -5, max: 5, paso: 1, ini: 3 }], f: v => [0, -v.b, 3, 0], datos: v => [['Rotacional en z', 3 + v.b]], ok: v => v.b === -3, sol: { b: -3 }, pista: 'Busca el valor que anula 3 + b.', e: r`Con $b = -3$ el campo es $(3y, 3x, 0)$ y su rotacional es cero. Con otro valor, haría falta un campo magnético variable.` }
].map(o => ({ ...o, dib: v => { const [a, b, c, d] = o.f(v); let s = fis.ln(20, 200, 620, 200, fis.L, 2) + fis.ln(320, 10, 320, 390, fis.L, 2); for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) { const x = i * .5, y = j * .5, u = a * x + b * y, w = c * x + d * y, X = 320 + i * 66, Y = 200 - j * 74, k = 8.5; s += Math.hypot(u, w) < .05 ? fis.c(X, Y, 3, { f: fis.G, c: fis.G }) : fis.fl(X - u * k / 2, Y + w * k / 2, X + u * k / 2, Y - w * k / 2, fis.R, 4); } return fis.svg(640, 400, s, 'Mapa de flechas del campo'); } }))) },
{ nombre: "¿Quién fue?", insignia: "Detective de campos", resumen: "Asigna cada fenómeno a su ecuación.",
  guia: "Pregunta qué se necesita: una carga, un cambio o una corriente.",
  montar: clasificar([
  { "n": "Gauss eléctrica", "d": "Las cargas producen campo eléctrico"
  },
  { "n": "Gauss magnética", "d": "No hay polos aislados"
  },
  { "n": "Faraday", "d": "Un campo magnético variable produce campo eléctrico"
  },
  { "n": "Ampere-Maxwell", "d": "Corrientes y campos eléctricos variables producen campo magnético"
  }
], [
  { "t": "Una nube cargada crea un campo hacia el suelo", "g": 0, "e": "La fuente es la carga."
  },
  { "t": "El campo dentro de un metal en equilibrio es cero", "g": 0, "e": "No hay carga neta en el interior."
  },
  { "t": "Al cortar un imán aparecen dos imanes completos", "g": 1, "e": "Los polos siempre vienen en pares."
  },
  { "t": "Las líneas de un imán siempre se cierran", "g": 1, "e": "El flujo neto es cero."
  },
  { "t": "Una bicicleta enciende su lámpara al pedalear", "g": 2, "e": "Un imán gira junto a una bobina."
  },
  { "t": "Una estufa de inducción calienta la olla", "g": 2, "e": "El campo variable induce corrientes."
  },
  { "t": "Un electroimán levanta un auto", "g": 3, "e": "La corriente produce el campo."
  },
  { "t": "Aparece campo magnético entre las placas de un capacitor que se carga", "g": 3, "e": "Es la corriente de desplazamiento."
  }
]) },
{ nombre: "Apuntes sospechosos", insignia: "Editor de ecuaciones", resumen: "Encuentra los errores en estos apuntes.",
  guia: "Revisa signos, fuentes y significado.",
  montar: encontrar([
  { "t": "Apuntes sobre la forma integral", "html": "<p data-h=\"\" data-n=\"0\">$\\oint \\v{B} \\cdot d\\v{A} = 0$ vale para cualquier superficie cerrada</p><p data-h=\"f1\">$\\oint \\v{E} \\cdot d\\v{l} = 0$ siempre</p><p data-h=\"\" data-n=\"1\">El flujo eléctrico neto depende de la carga encerrada</p>", "notas": [ "Es la ley de Gauss magnética.", "Es la ley de Gauss." ], "fallas": { "f1": { "n": "Olvidó a Faraday", "e": "Solo si no hay flujo magnético variable." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Apuntes sobre la forma diferencial", "html": "<p data-h=\"\" data-n=\"0\">La divergencia mide si un campo brota de un punto</p><p data-h=\"f1\">El rotacional mide la magnitud del campo</p><p data-h=\"f2\">Donde hay carga positiva, la divergencia de $\\v{E}$ es negativa</p>", "notas": [ "Como el agua de una fuente." ], "fallas": { "f1": { "n": "Confundió conceptos", "e": "Mide cuánto gira alrededor de un punto." }, "f2": { "n": "Signo invertido", "e": "Es positiva: el campo sale." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Apuntes sobre las ondas", "html": "<p data-h=\"\" data-n=\"0\">Un campo eléctrico variable produce un campo magnético</p><p data-h=\"\" data-n=\"1\">En el vacío pueden existir campos sin cargas cerca</p><p data-h=\"f1\">Sin el término de Maxwell, las ondas serían más rápidas</p>", "notas": [ "Es el término de Maxwell.", "Se sostienen uno al otro." ], "fallas": { "f1": { "n": "No habría ondas", "e": "Ese término es indispensable para que se propaguen." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en Maxwell", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Traduce cada ecuación a una frase.",
  montar: cuestionario([
  { "q": "¿Cuáles ecuaciones usan superficies cerradas?", "o": [ "Las dos de Gauss", "Faraday y Ampere", "Solo Gauss eléctrica", "Todas" ], "e": "Hablan de fuentes."
  },
  { "q": "La divergencia de $(2x, -y, 3z)$ es:", "o": [ "4", "6", "0", "$-6$" ], "e": "$2 - 1 + 3$."
  },
  { "q": "Si se descubriera un monopolo magnético, habría que corregir:", "o": [ "$\\nabla \\cdot \\v{B} = 0$", "$\\nabla \\cdot \\v{E} = \\frac{\\rho}{\\eps_0}$", "La ley de Ohm", "La carga del electrón" ], "e": "Tendría una fuente a la derecha."
  },
  { "q": "¿Qué ecuación explica un transformador?", "o": [ "Faraday", "Gauss eléctrica", "Gauss magnética", "Coulomb" ], "e": "El flujo variable induce voltaje en el secundario."
  },
  { "q": "La forma diferencial conviene para:", "o": [ "Simular campos en computadora", "Medir la carga de un cable", "Evitar las derivadas", "Resolver solo casos esféricos" ], "e": "Se aplica punto por punto."
  },
  { "q": "En una onda plana, la ley de Faraday conduce a:", "o": [ "$E_0 = cB_0$", "$E_0 = B_0$", "$B_0 = cE_0$", "$E_0B_0 = 1$" ], "e": "$\\frac{E_0}{B_0} = \\frac{\\omega}{k} = c$."
  }
]) }
  ]
});
