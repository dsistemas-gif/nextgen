/* Actividad 6.1: ¿Tiene tope?. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.1', unidad: "Unidad VI. Introducción a las series", tema: "Conceptos básicos de series", titulo: "¿Tiene tope?",
  intro: "Sumar infinitos números puede dar un resultado finito. O puede crecer para siempre, tan despacio que nadie lo nota.",
  logro: "Distingues entre los términos y las sumas parciales, y eliges el criterio correcto.",
  niveles: [
{ nombre: "Suma sin parar", insignia: "Contador infinito", resumen: "Observa a dónde van las sumas parciales.",
  guia: "Cada barra es una suma parcial. Lo que importa es si las barras tienen tope.",
  montar: laboratorio([{ t: r`Acércate a $\sum_{k=0}^{\infty} \p{\frac{1}{2}}^k = 2$ con un error menor que 0.01`, guia: 'Elige cuántos términos sumar.', ctl: [{ k: 'n', n: 'Número de términos', min: 1, max: 16, paso: 1, ini: 3 }], dib: v => { const g = plano({ x: [0, 17], y: [-.15, 2.4], w: 640, h: 380, px: 2, py: 1, alt: 'Sumas parciales' }); for (let i = 1; i <= v.n; i++) g.rect(i - .4, i + .4, 2 - 2 ** (1 - i)); return g.seg(0, 2, 17, 2, { d: 1 }).svg(); }, datos: v => [['Suma parcial', 2 - 2 ** (1 - v.n)], ['Error', (2 ** (1 - v.n)).toFixed(5)]], ok: v => 2 ** (1 - v.n) < .01, sol: { n: 9 }, pista: 'Cada término nuevo reduce el error a la mitad.', e: r`Con $n$ términos el error es $\frac{1}{2^{n-1}}$. Desde $n = 8$ es menor que 0.01.` },
 { t: r`Elige la razón r para que $1 + r + r^2 + r^3 + \dots = 4$`, guia: 'La línea punteada marca el 4.', ctl: [{ k: 'r', n: 'Razón r', min: 0, max: .95, paso: .05, ini: .2 }], dib: v => { const g = plano({ x: [0, 21], y: [-.3, 7], w: 640, h: 380, px: 2, py: 1, alt: 'Sumas parciales de una serie geométrica' }); let s = 0; for (let i = 1; i <= 20; i++) { s += v.r ** (i - 1); g.rect(i - .4, i + .4, s); } return g.seg(0, 4, 21, 4, { d: 1 }).svg(); }, datos: v => [['r', v.r], ['Suma infinita', 1 / (1 - v.r)]], ok: v => Math.abs(1 / (1 - v.r) - 4) < 1e-6, sol: { r: .75 }, pista: 'La suma es 1/(1 − r).', e: r`$\frac{1}{1 - r} = 4$ da $r = \frac{3}{4}$.` },
 { t: 'Haz que la serie armónica pase de 4', guia: 'Se suma 1 + 1/2 + 1/3 + 1/4 y así sucesivamente.', ctl: [{ k: 'n', n: 'Número de términos', min: 1, max: 60, paso: 1, ini: 5 }], dib: v => { const g = plano({ x: [0, 62], y: [-.3, 5.2], w: 640, h: 380, px: 10, py: 1, alt: 'Sumas parciales de la serie armónica' }); let s = 0; for (let i = 1; i <= v.n; i++) { s += 1 / i; g.rect(i - .4, i + .4, s, { w: .6 }); } return g.seg(0, 4, 62, 4, { d: 1 }).svg(); }, datos: v => { let s = 0; for (let i = 1; i <= v.n; i++) s += 1 / i; return [['Suma parcial', s], ['Último término', 1 / v.n]]; }, ok: v => { let s = 0; for (let i = 1; i <= v.n; i++) s += 1 / i; return s > 4; }, sol: { n: 40 }, pista: 'Crece cada vez más despacio. Sigue sumando.', e: 'Hacen falta 31 términos. Para pasar de 10 se necesitan 12,367. Crece muy despacio, pero no tiene tope.' }]) },
{ nombre: "Elige el criterio", insignia: "Perito", resumen: "Escoge la herramienta más directa.",
  guia: "Primero comprueba si el término general tiende a cero.",
  montar: clasificar([
  { "n": "Término general", "d": "No tiende a cero, así que diverge"
  },
  { "n": "Serie geométrica", "d": "Cada término se multiplica por la misma razón"
  },
  { "n": "Serie $p$ o comparación", "d": "Se parece a $\\frac{1}{n^p}$"
  },
  { "n": "Criterio de la razón", "d": "Hay factoriales o potencias mezcladas"
  }
], [
  { "t": "$\\sum \\frac{n}{2n + 1}$", "g": 0, "e": "El término tiende a $\\frac{1}{2}$."
  },
  { "t": "$\\sum \\cos\\p{\\frac{1}{n}}$", "g": 0, "e": "El término tiende a 1."
  },
  { "t": "$\\sum 5\\p{\\frac{2}{3}}^n$", "g": 1, "e": "La razón es $\\frac{2}{3}$ y converge."
  },
  { "t": "$\\sum \\frac{3^n}{4^{n+1}}$", "g": 1, "e": "La razón es $\\frac{3}{4}$ y converge."
  },
  { "t": "$\\sum \\frac{1}{n^2 + 3}$", "g": 2, "e": "Es menor que $\\frac{1}{n^2}$ y converge."
  },
  { "t": "$\\sum \\frac{1}{\\sqrt{n}}$", "g": 2, "e": "$p = \\frac{1}{2}$ y diverge."
  },
  { "t": "$\\sum \\frac{2^n}{n!}$", "g": 3, "e": "El cociente es $\\frac{2}{n + 1} \\to 0$ y converge."
  },
  { "t": "$\\sum \\frac{n^2}{5^n}$", "g": 3, "e": "El cociente tiende a $\\frac{1}{5}$ y converge."
  }
]) },
{ nombre: "Pasos falsos", insignia: "Auditor de series", resumen: "Encuentra conclusiones que no se sostienen.",
  guia: "Toca las líneas que ningún teorema respalda.",
  montar: encontrar([
  { "t": "Análisis de $\\sum \\frac{1}{n}$", "html": "<p data-h=\"\" data-n=\"0\">$\\frac{1}{n} \\to 0$</p><p data-h=\"f1\">Como los términos tienden a cero, converge</p>", "notas": [ "El límite es correcto." ], "fallas": { "f1": { "n": "El criterio no funciona al revés", "e": "Que tiendan a cero es necesario, pero no suficiente. La armónica diverge." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Análisis de $1 - 1 + 1 - 1 + \\dots$", "html": "<p data-h=\"\" data-n=\"0\">Las sumas parciales son $1, 0, 1, 0, \\dots$</p><p data-h=\"f1\">La suma es $\\frac{1}{2}$, porque es el promedio</p><p data-h=\"\" data-n=\"1\">El término general no tiende a cero</p>", "notas": [ "Se alternan.", "Basta con eso para saber que diverge." ], "fallas": { "f1": { "n": "Las sumas parciales no tienen límite", "e": "La serie diverge." } }, "bien": "Esa línea es correcta."
  },
  { "t": "Análisis de $\\sum \\frac{1}{n^2}$ con el criterio de la razón", "html": "<p data-h=\"\" data-n=\"0\">El cociente $\\p{\\frac{n}{n + 1}}^2$ tiende a 1</p><p data-h=\"f1\">Como el límite es 1, diverge</p>", "notas": [ "El límite es correcto." ], "fallas": { "f1": { "n": "Con límite 1 el criterio no decide", "e": "Es una serie $p$ con $p = 2$ y converge." } }, "bien": "Esa línea es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en series", resumen: "Seis preguntas de concepto y cálculo.",
  guia: "No confundas la sucesión de términos con la de sumas.",
  montar: cuestionario([
  { "q": "Una serie converge cuando:", "o": [ "Sus sumas parciales tienen un límite finito", "Sus términos son positivos", "Sus términos son menores que 1", "Tiene pocos términos" ], "e": "La suma infinita es el límite de las sumas parciales."
  },
  { "q": "$\\sum_{k=0}^{\\infty} \\p{\\frac{1}{3}}^k$ vale:", "o": [ "$\\frac{3}{2}$", "$\\frac{1}{3}$", "$3$", "$\\frac{1}{2}$" ], "e": "$\\frac{1}{1 - 1/3}$."
  },
  { "q": "El decimal $0.777\\dots$ es igual a:", "o": [ "$\\frac{7}{9}$", "$\\frac{7}{10}$", "$\\frac{77}{100}$", "$\\frac{7}{99}$" ], "e": "$\\frac{7/10}{1 - 1/10} = \\frac{7}{9}$."
  },
  { "q": "$\\sum \\frac{1}{n^p}$ converge si:", "o": [ "$p > 1$", "$p \\ge 1$", "$p < 1$", "$p > 0$" ], "e": "Es la misma frontera que la integral impropia."
  },
  { "q": "La serie $\\sum \\frac{(-1)^{n+1}}{n}$:", "o": [ "Converge, pero no absolutamente", "Converge absolutamente", "Diverge", "Vale cero" ], "e": "Los términos se alternan y bajan a cero."
  },
  { "q": "Un paciente toma 100 mg al día y su cuerpo conserva 20 % de un día a otro. A largo plazo, justo después de cada dosis tendrá:", "o": [ "125 mg", "100 mg", "120 mg", "500 mg" ], "e": "$\\frac{100}{1 - 0.2} = 125$."
  }
]) }
  ]
});
