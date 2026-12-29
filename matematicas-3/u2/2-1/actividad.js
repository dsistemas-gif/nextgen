/* Actividad 2.1: Fábrica de rectángulos. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '2.1', unidad: "Unidad II. Integral definida y Teorema Fundamental del Cálculo", tema: "Concepto de la integral definida", titulo: "Fábrica de rectángulos",
  intro: "Un área curva se puede fabricar con rectángulos. Con pocos queda mal. Con muchos se vuelve casi perfecta. ¿Cuántos necesitas?",
  logro: "Entiendes la integral definida como el límite de una suma.",
  niveles: [
{ nombre: "Ajusta la producción", insignia: "Jefe de planta", resumen: "Usa suficientes rectángulos para la precisión pedida.",
  guia: "Observa cómo cambia el error cuando mueves los controles.",
  montar: laboratorio([{ t: r`Aproxima $\int_0^3 x^2\,dx = 9$ con un error menor que 0.5`, guia: 'Los rectángulos toman la altura del extremo derecho.', ctl: [{ k: 'n', n: 'Número de rectángulos', min: 1, max: 60, paso: 1, ini: 4 }],
  dib: v => { const g = plano({ x: [-.3, 3.3], y: [-.6, 10], w: 640, h: 420, px: 1, py: 2, alt: 'Rectángulos bajo una parábola' }), h = 3 / v.n; for (let i = 0; i < v.n; i++) g.rect(i * h, (i + 1) * h, ((i + 1) * h) ** 2, { w: v.n > 30 ? .7 : 1.5 }); return g.f(x => x * x, { s: plano.K }).svg(); },
  datos: v => { let s = 0; for (let i = 1; i <= v.n; i++) s += (3 * i / v.n) ** 2 * 3 / v.n; return [['Suma', s], ['Error', s - 9]]; }, ok: v => { let s = 0; for (let i = 1; i <= v.n; i++) s += (3 * i / v.n) ** 2 * 3 / v.n; return s - 9 < .5; }, sol: { n: 40 }, pista: 'Al duplicar los rectángulos el error baja casi a la mitad.', e: r`Con $n$ rectángulos la suma es $\frac{27}{n^3} \cdot \frac{n(n + 1)(2n + 1)}{6}$. Desde $n = 28$ el error es menor que 0.5.` },
 { t: r`Aproxima $\int_0^4 (4x - x^2)\,dx \approx 10.667$ con error menor que 0.1 y solo 10 rectángulos`, guia: 'Ahora también eliges dónde se mide la altura: 0 es el extremo izquierdo, 0.5 el punto medio y 1 el derecho.', ctl: [{ k: 'n', n: 'Número de rectángulos', min: 2, max: 10, paso: 1, ini: 4 }, { k: 'p', n: 'Punto de medición', min: 0, max: 1, paso: .5, ini: 1 }],
  dib: v => { const g = plano({ x: [-.4, 4.4], y: [-.4, 4.8], w: 640, h: 420, px: 1, py: 1, alt: 'Rectángulos bajo una curva' }), h = 4 / v.n, f = x => 4 * x - x * x; for (let i = 0; i < v.n; i++) g.rect(i * h, (i + 1) * h, f((i + v.p) * h)); return g.f(f, { s: plano.K }).svg(); },
  datos: v => { let s = 0; for (let i = 0; i < v.n; i++) { const x = (i + v.p) * 4 / v.n; s += (4 * x - x * x) * 4 / v.n; } return [['Suma', s], ['Error', s - 32 / 3]]; }, ok: v => { let s = 0; for (let i = 0; i < v.n; i++) { const x = (i + v.p) * 4 / v.n; s += (4 * x - x * x) * 4 / v.n; } return Math.abs(s - 32 / 3) < .1; }, sol: { n: 8, p: .5 }, pista: 'No basta con más rectángulos. Cambia el punto de medición.', e: 'El punto medio compensa lo que sobra con lo que falta. Con 8 rectángulos el error es 0.083.' },
 { t: 'Encierra la distancia entre dos sumas que difieran menos de 1.5 m', guia: 'La velocidad de un robot es 10 − t²/4 metros por segundo, durante 6 s. La suma izquierda se pasa y la derecha se queda corta.', ctl: [{ k: 'n', n: 'Número de intervalos', min: 1, max: 60, paso: 1, ini: 3 }],
  dib: v => { const g = plano({ x: [-.5, 6.6], y: [-.8, 11], w: 640, h: 420, px: 1, py: 2, alt: 'Sumas superior e inferior' }), h = 6 / v.n, f = t => 10 - t * t / 4, w = v.n > 30 ? .7 : 1.5; for (let i = 0; i < v.n; i++) g.rect(i * h, (i + 1) * h, f(i * h), { w, o: .3 }).rect(i * h, (i + 1) * h, f((i + 1) * h), { f: plano.K, s: plano.K, w, o: .2 }); return g.f(f, { s: plano.K }).svg(); },
  datos: v => { const h = 6 / v.n, f = t => 10 - t * t / 4; let a = 0, b = 0; for (let i = 0; i < v.n; i++) { a += f(i * h) * h; b += f((i + 1) * h) * h; } return [['Suma derecha', b], ['Suma izquierda', a], ['Diferencia', a - b]]; }, ok: v => 54 / v.n < 1.5, sol: { n: 40 }, pista: 'La diferencia es (10 − 1) por el ancho de cada intervalo.', e: r`La diferencia es $9 \cdot \frac{6}{n} = \frac{54}{n}$. Con más de 36 intervalos es menor que 1.5. La distancia exacta es 42 m.` }]) },
{ nombre: "Sumas con datos", insignia: "Contador de área", resumen: "Calcula sumas sin conocer la fórmula de la función.",
  guia: "Multiplica cada altura por el ancho del intervalo.",
  montar: calcular([
  { vista: "Velocidades cada 2 s: 3, 5, 6 y 4 m/s.", "t":"Lecturas de un sensor","pide":"Suma izquierda de la distancia, en metros","r":28,"tol":0.001,"pista":"Hay tres intervalos de 2 s. La última lectura no se usa.","e":"$2(3 + 5 + 6) = 28$ m."},
  { vista: "Velocidades cada 2 s: 3, 5, 6 y 4 m/s.", "t":"Otra estimación","pide":"Suma derecha de la distancia, en metros","r":30,"tol":0.001,"pista":"Ahora no se usa la primera lectura.","e":"$2(5 + 6 + 4) = 30$ m."},
  { vista: "$\\sum_{k=1}^{4} (2k + 1)$", grande: 1, "t":"Notación sigma","pide":"¿Cuánto vale?","r":24,"tol":0.001,"pista":"Sustituye $k = 1, 2, 3, 4$ y suma.","e":"$3 + 5 + 7 + 9 = 24$."},
  { vista: () => plano({x:[-1,7],y:[-3,4],w:600,h:380,px:1,py:1,alt:'Recta que va de (0, 3) a (6, menos 3)'}).area(x=>3-x,0,3).area(x=>3-x,3,6,{f:plano.K}).f(x=>3-x,{de:0,a:6}).svg(), "t":"Área con signo","pide":"¿Cuánto vale la integral de 0 a 6?","r":0,"tol":0.001,"pista":"Un triángulo está arriba del eje y el otro abajo.","e":"Los triángulos miden $4.5$ y cuentan con signos opuestos."}
]) },
{ nombre: "Arma la definición", insignia: "Arquitecto", resumen: "Pon en orden las ideas de la integral definida.",
  guia: "Primero se corta, luego se mide, después se suma y al final se toma el límite.",
  montar: ordenar([
  { "t": "Define $\\int_a^b f(x)\\,dx$", "inicio": "La función es continua en el intervalo.", "fin": "El límite existe y no depende de los puntos elegidos.", "pista": "Todo empieza por cortar el intervalo.", "pasos": [ { "n": "Divide $[a, b]$ en $n$ partes de ancho $\\Delta x$", "e": "$\\Delta x = \\frac{b - a}{n}$." }, { "n": "Elige un punto $x_k$ en cada parte", "e": "Puede ser cualquiera." }, { "n": "Multiplica altura por ancho: $f(x_k)\\Delta x$", "e": "Es el área de un rectángulo, con signo." }, { "n": "Suma los $n$ productos", "e": "Es una suma de Riemann." }, { "n": "Toma el límite cuando $n \\to \\infty$", "e": "El ancho tiende a cero." } ]
  },
  { "t": "Calcula $\\int_0^2 x^2\\,dx$ con la definición", "inicio": "Usa los extremos derechos.", "fin": "Resultado: $\\frac{8}{3}$.", "pista": "Primero se escriben el ancho y los puntos.", "pasos": [ { "n": "Escribe $\\Delta x = \\frac{2}{n}$ y $x_k = \\frac{2k}{n}$", "e": "Son los extremos derechos." }, { "n": "Forma el producto: $\\frac{4k^2}{n^2} \\cdot \\frac{2}{n} = \\frac{8k^2}{n^3}$", "e": "Altura por ancho." }, { "n": "Suma: $\\frac{8}{n^3} \\cdot \\frac{n(n + 1)(2n + 1)}{6}$", "e": "Se usa la fórmula de la suma de cuadrados." }, { "n": "Toma el límite: $\\frac{8 \\cdot 2}{6}$", "e": "El cociente $\\frac{n(n + 1)(2n + 1)}{n^3}$ tiende a 2." } ]
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en sumas", resumen: "Seis preguntas sobre el significado de la integral.",
  guia: "Piensa en unidades: altura por ancho.",
  montar: cuestionario([
  { "q": "Si $v$ está en km/h y $t$ en horas, $\\int_0^3 v\\,dt$ se mide en:", "o": [ "Kilómetros", "Kilómetros por hora", "Horas", "Kilómetros cuadrados" ], "e": "Altura por ancho: $\\frac{km}{h} \\cdot h$."
  },
  { "q": "Si $f$ es creciente, la suma izquierda:", "o": [ "Subestima la integral", "Sobrestima la integral", "Es siempre exacta", "Es siempre cero" ], "e": "En cada intervalo toma la altura menor."
  },
  { "q": "$\\int_a^b f(x)\\,dx$ es:", "o": [ "Un número", "Una familia de funciones", "Una función de $x$", "Una pendiente" ], "e": "La variable $x$ desaparece al evaluar."
  },
  { "q": "Una integral definida negativa indica que:", "o": [ "Hay más área bajo el eje que sobre él", "Hubo un error", "La función decrece", "El intervalo es negativo" ], "e": "Las alturas negativas restan."
  },
  { "q": "¿Cuál suma aproxima $\\int_0^1 x^3\\,dx$ con cuatro extremos derechos?", "o": [ "$\\sum_{k=1}^{4} \\p{\\frac{k}{4}}^3 \\cdot \\frac{1}{4}$", "$\\sum_{k=1}^{4} k^3$", "$\\sum_{k=0}^{3} \\p{\\frac{k}{4}}^3 \\cdot \\frac{1}{4}$", "$\\sum_{k=1}^{4} \\p{\\frac{k}{4}}^3$" ], "e": "El ancho es $\\frac{1}{4}$ y los puntos son $\\frac{k}{4}$."
  },
  { "q": "$\\int_{-3}^{3} \\sqrt{9 - x^2}\\,dx$ se obtiene sin límites porque la región es:", "o": [ "Un semicírculo", "Un triángulo", "Un cuadrado", "Un trapecio" ], "e": "El radio es 3 y el área es $\\frac{9\\pi}{2}$."
  }
]) }
  ]
});
