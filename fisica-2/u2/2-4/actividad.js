/* Actividad 2.4: Cables que se buscan. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.4', unidad: "Unidad II. Campos magnéticos estacionarios", tema: "Fuerza entre conductores paralelos", titulo: "Cables que se buscan",
  intro: "Dos cables con corriente se empujan o se atraen sin tocarse. En una subestación, esa fuerza puede doblar metal.",
  logro: "Predices si dos corrientes se atraen y calculas la fuerza por metro.",
  niveles: [
{ nombre: "Banco de barras", insignia: "Guardián de la subestación", resumen: "Ajusta corrientes y separación.",
  guia: "Mismo sentido: se atraen. Sentidos opuestos: se repelen.",
  montar: laboratorio([{ t: 'Logra 0.10 N/m entre dos cables con la misma corriente, a 2.0 cm', guia: 'La fuerza depende del producto de las corrientes.', ctl: [{ k: 'I', n: 'Corriente en cada cable (A)', min: 20, max: 200, paso: 10, ini: 40 }],
  F: v => 1e-5 * v.I ** 2, d: v => 2, sen: 1, meta: .1, u: 'N/m', ok: v => v.I === 100, sol: { I: 100 }, pista: 'Si duplicas las dos corrientes, la fuerza se cuadruplica.', e: r`$\frac{F}{L} = \frac{(2 \times 10^{-7})I^2}{0.020} = 0.10$ da $I = 100$ A.` },
 { t: 'Separa dos barras de 10 kA hasta que se repelan con 50 N/m', guia: 'Es un cortocircuito. Los soportes resisten 50 N por metro.', ctl: [{ k: 'd', n: 'Separación (cm)', min: 10, max: 60, paso: 5, ini: 10 }],
  F: v => 2000 / v.d, d: v => v.d / 6, sen: -1, meta: 50, u: 'N/m', ok: v => v.d === 40, sol: { d: 40 }, pista: 'La fuerza es inversamente proporcional a la separación.', e: r`$d = \frac{(2 \times 10^{-7})(10^4)^2}{50} = 0.40$ m. Por eso las barras de una subestación van separadas y con soportes firmes.` },
 { t: 'Haz levitar un cable de 0.050 N por metro sobre otro. Ambos llevan 50 A en sentidos opuestos', guia: 'La repulsión debe igualar al peso.', ctl: [{ k: 'd', n: 'Separación (mm)', min: 2, max: 20, paso: 1, ini: 4 }],
  F: v => .5 / v.d, d: v => v.d / 3, sen: -1, meta: .05, u: 'N/m', vert: 1, ok: v => v.d === 10, sol: { d: 10 }, pista: 'Con 5 mm la fuerza es 0.10 N/m.', e: r`$d = \frac{(2 \times 10^{-7})(50)^2}{0.050} = 0.010$ m. Si el cable baja, la repulsión aumenta y lo regresa: es un equilibrio estable en altura.` }
].map(o => ({ ...o, datos: v => [['Fuerza por metro (N/m)', o.F(v)], ['Fuerza buscada (N/m)', o.meta]],
  dib: v => { const g = (o.vert ? 20 : 40) + o.d(v) * 24, l0 = 20 + 70 * Math.min(1.6, Math.sqrt(o.F(v) / o.meta)), l = o.sen > 0 ? Math.min(l0, g - 6) : l0, s = -o.sen;
   if (o.vert) { const y = 280 - g * 1.2; return fis.svg(640, 340, fis.ln(60, 280, 580, 280, fis.K, 12) + fis.fl(280, 310, 360, 310, fis.K, 4) + fis.ln(60, y, 580, y, '#B87333', 9) + fis.fl(200, y - 18, 130, y - 18, '#B87333', 4) + fis.fl(320, y - 8, 320, Math.max(8, y - l), fis.R, 7) + fis.fl(440, y + 4, 440, y + 74, fis.G, 7) + fis.t(456, y + 60, 'peso', { a: 'start', c: fis.G }), 'Cable que levita sobre otro'); }
   const a = 320 - g, b = 320 + g, A = 160; return fis.svg(640, 320, [a, b].map(x => fis.c(x, A, 46, { c: fis.L, w: 2 }) + fis.c(x, A, 74, { c: fis.L, w: 2, d: 1 })).join('') + fis.fl(a, A, a - s * l, A, fis.R, 7) + fis.fl(b, A, b + s * l, A, fis.R, 7) + fis.sale(a, A, 17) + (o.sen > 0 ? fis.sale : fis.entra)(b, A, 17) + fis.t(320, 300, o.sen > 0 ? 'se atraen' : 'se repelen', { c: fis.R, z: 24 }), 'Dos cables paralelos en corte'); } }))) },
{ nombre: "Atracción o repulsión", insignia: "Lector de corrientes", resumen: "Decide qué ocurre entre cada par.",
  guia: "Fíjate en el sentido y también en si las corrientes son paralelas.",
  montar: clasificar([
  { "n": "Se atraen", "d": "Corrientes paralelas del mismo sentido"
  },
  { "n": "Se repelen", "d": "Corrientes paralelas de sentido opuesto"
  },
  { "n": "Fuerza neta nula", "d": "No hay corriente o los efectos se cancelan"
  }
], [
  { "t": "Dos vueltas vecinas de un solenoide", "g": 0, "e": "La corriente circula en el mismo sentido: la bobina se comprime."
  },
  { "t": "Dos cables conectados en paralelo a la misma terminal", "g": 0, "e": "Sus corrientes van en el mismo sentido."
  },
  { "t": "El cable de ida y el de regreso de una lámpara", "g": 1, "e": "Llevan la misma corriente en sentidos opuestos."
  },
  { "t": "Los lados opuestos de una espira rectangular", "g": 1, "e": "La espira tiende a abrirse."
  },
  { "t": "Las dos barras de alimentación durante un cortocircuito", "g": 1, "e": "Una lleva la corriente de ida y la otra, la de regreso."
  },
  { "t": "Un cable con 50 A y otro desconectado", "g": 2, "e": "Sin corriente en el segundo no hay fuerza."
  },
  { "t": "Un cable y un cable coaxial que lleva ida y vuelta", "g": 2, "e": "El campo exterior del coaxial es casi cero."
  }
]) },
{ nombre: "Protocolo de subestación", insignia: "Auditor de seguridad", resumen: "Encuentra los errores en estas notas de campo.",
  guia: "Revisa proporciones: ¿con la corriente o con su cuadrado?",
  montar: encontrar([
  { "t": "Notas sobre un cortocircuito", "html": "<p data-h=\"f1\">Si la corriente aumenta 10 veces, la fuerza aumenta 10 veces</p><p data-h=\"\" data-n=\"0\">La fuerza es mayor en barras más cercanas</p><p data-h=\"\" data-n=\"1\">La fuerza total crece con la longitud del tramo</p>", "notas": [ "Es inversamente proporcional a la separación.", "Se calcula por metro y se multiplica." ], "fallas": { "f1": { "n": "Olvidó el producto", "e": "Aumenta en ambas barras: 100 veces." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Notas de una demostración con papel aluminio", "html": "<p data-h=\"\" data-n=\"0\">Con corrientes del mismo sentido, las tiras se acercaron</p><p data-h=\"f1\">La tira con más corriente siente más fuerza</p><p data-h=\"f2\">Al invertir las dos corrientes, las tiras se repelieron</p>", "notas": [ "Se atraen." ], "fallas": { "f1": { "n": "Tercera ley", "e": "Las dos fuerzas miden lo mismo." }, "f2": { "n": "Un cambio de más", "e": "Si se invierten ambas, siguen en el mismo sentido y se atraen." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Notas sobre las unidades", "html": "<p data-h=\"\" data-n=\"0\">Desde 2019 el ampere se define a partir de la carga elemental</p><p data-h=\"f1\">La fuerza por metro se mide en teslas</p><p data-h=\"\" data-n=\"1\">Antes, el ampere se definía con la fuerza entre dos cables</p>", "notas": [ "Se fijó el valor de $e$.", "Era una definición mecánica." ], "fallas": { "f1": { "n": "Unidad equivocada", "e": "Se mide en N/m." } }, "bien": "Esa afirmación es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en corrientes paralelas", resumen: "Seis preguntas para cerrar el tema.",
  guia: "Usa $\\frac{F}{L} = \\frac{\\mu_0I_1I_2}{2\\pi d}$.",
  montar: cuestionario([
  { "q": "Dos cables con 100 A cada uno a 10 cm sienten por metro:", "o": [ "0.020 N", "0.20 N", "2.0 N", "0.0020 N" ], "e": "$\\frac{(2 \\times 10^{-7})(10^4)}{0.10} = 0.020$."
  },
  { "q": "Si la separación se duplica, la fuerza por metro:", "o": [ "Baja a la mitad", "Baja a la cuarta parte", "Se duplica", "No cambia" ], "e": "Es inversamente proporcional."
  },
  { "q": "Dos cables con sentidos opuestos:", "o": [ "Se repelen", "Se atraen", "Giran", "No interactúan" ], "e": "Entre ellos los campos se suman y empujan hacia afuera."
  },
  { "q": "Un cable lleva 20 A y otro 5 A. La fuerza sobre el primero es:", "o": [ "Igual a la del segundo", "Cuatro veces mayor", "Cuatro veces menor", "Dieciséis veces mayor" ], "e": "Acción y reacción."
  },
  { "q": "Al circular corriente por un resorte metálico colgado, este:", "o": [ "Se acorta", "Se alarga", "No cambia", "Se magnetiza para siempre" ], "e": "Sus vueltas se atraen."
  },
  { "q": "La fuerza entre los cables de una casa casi no se nota porque:", "o": [ "Las corrientes son pequeñas", "El plástico bloquea el campo", "El cobre no es magnético", "La corriente es continua" ], "e": "Con 10 A y 1 cm son apenas 2 mN por metro."
  }
]) }
  ]
});
