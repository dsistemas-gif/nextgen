/* Actividad 1.3: Centro de lanzamiento. Matemáticas III, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '1.3', unidad: "Unidad I. Introducción a la integral indefinida", tema: "Aplicaciones de la integral indefinida", titulo: "Centro de lanzamiento",
  intro: "Todo lanzamiento nace de una aceleración constante. Al integrarla dos veces sabrás exactamente dónde va a caer.",
  logro: "Pasas de la aceleración a la trayectoria y resuelves ecuaciones separables.",
  niveles: [
{ nombre: "Da en el blanco", insignia: "Artillero de precisión", resumen: "Ajusta velocidad y ángulo.",
  guia: "La gravedad es 9.8 m/s² y no hay resistencia del aire. La curva roja sale de integrar la aceleración dos veces.",
  montar: laboratorio([{ t: 'Haz que el balón caiga a 40 m, con un margen de 1 m', guia: 'El balón sale del suelo.', ctl: [{ k: 'v', n: 'Velocidad (m/s)', min: 10, max: 30, paso: 1, ini: 12 }, { k: 'a', n: 'Ángulo (grados)', min: 15, max: 75, paso: 5, ini: 30 }],
  dib: v => { const c = v.a * Math.PI / 180; return plano({ x: [0, 60], y: [-1, 26], w: 640, h: 330, px: 10, py: 5, alt: 'Trayectoria del balón' }).seg(39, 0, 41, 0, { w: 12 }).f(x => { const y = x * Math.tan(c) - 4.9 * x * x / (v.v * Math.cos(c)) ** 2; return y < -.3 ? NaN : y; }).svg(); },
  datos: v => [['Alcance (m)', v.v ** 2 * Math.sin(v.a * Math.PI / 90) / 9.8], ['Altura máxima (m)', (v.v * Math.sin(v.a * Math.PI / 180)) ** 2 / 19.6]], ok: v => Math.abs(v.v ** 2 * Math.sin(v.a * Math.PI / 90) / 9.8 - 40) <= 1, sol: { v: 20, a: 45 }, pista: 'A 45 grados se logra el mayor alcance con la misma velocidad.', e: r`El alcance es $\frac{v_0^2\sen(2\theta)}{g}$. Con 20 m/s y 45° da $40.8$ m.` },
 { t: 'Pasa el muro de 8 m y cae a 30 m, con un margen de 1.5 m', guia: 'El muro está a 15 m del punto de lanzamiento.', ctl: [{ k: 'v', n: 'Velocidad (m/s)', min: 10, max: 30, paso: 1, ini: 20 }, { k: 'a', n: 'Ángulo (grados)', min: 15, max: 75, paso: 5, ini: 25 }],
  dib: v => { const c = v.a * Math.PI / 180; return plano({ x: [0, 60], y: [-1, 26], w: 640, h: 330, px: 10, py: 5, alt: 'Trayectoria sobre un muro' }).banda(14.6, 15.4, 0, 8, { f: plano.K, o: 1 }).seg(28.5, 0, 31.5, 0, { w: 12 }).f(x => { const y = x * Math.tan(c) - 4.9 * x * x / (v.v * Math.cos(c)) ** 2; return y < -.3 ? NaN : y; }).svg(); },
  datos: v => { const c = v.a * Math.PI / 180; return [['Alcance (m)', v.v ** 2 * Math.sin(2 * c) / 9.8], ['Altura sobre el muro (m)', 15 * Math.tan(c) - 4.9 * 225 / (v.v * Math.cos(c)) ** 2]]; },
  ok: v => { const c = v.a * Math.PI / 180; return Math.abs(v.v ** 2 * Math.sin(2 * c) / 9.8 - 30) <= 1.5 && 15 * Math.tan(c) - 4.9 * 225 / (v.v * Math.cos(c)) ** 2 > 8; }, sol: { v: 17, a: 50 }, pista: 'Necesitas un ángulo mayor que 45 grados para ganar altura sin alargar el tiro.', e: 'Con 17 m/s y 50° el balón pasa a unos 8.6 m sobre el muro y cae a 29 m.' },
 { t: 'Encesta: el aro está a 4.6 m y a 3.05 m de altura', guia: 'La pelota sale de la mano a 2 m y debe llegar al aro de bajada, con un margen de 10 cm.', ctl: [{ k: 'v', n: 'Velocidad (m/s)', min: 5, max: 12, paso: .25, ini: 6 }, { k: 'a', n: 'Ángulo (grados)', min: 40, max: 65, paso: 5, ini: 45 }],
  dib: v => { const c = v.a * Math.PI / 180; return plano({ x: [0, 7], y: [0, 6], w: 600, h: 500, px: 1, py: 1, alt: 'Tiro de baloncesto' }).seg(4.35, 3.05, 4.85, 3.05, { w: 6 }).seg(5, 2.8, 5, 4, { w: 6 }).f(x => 2 + x * Math.tan(c) - 4.9 * x * x / (v.v * Math.cos(c)) ** 2).pt(0, 2).svg(); },
  datos: v => { const c = v.a * Math.PI / 180; return [['Altura al llegar al aro (m)', 2 + 4.6 * Math.tan(c) - 4.9 * 21.16 / (v.v * Math.cos(c)) ** 2]]; },
  ok: v => { const c = v.a * Math.PI / 180; return Math.abs(2 + 4.6 * Math.tan(c) - 4.9 * 21.16 / (v.v * Math.cos(c)) ** 2 - 3.05) <= .1 && Math.tan(c) - 9.8 * 4.6 / (v.v * Math.cos(c)) ** 2 < 0; }, sol: { v: 7.5, a: 50 }, pista: 'Prueba con 50 grados y mueve poco a poco la velocidad.', e: r`Con 7.5 m/s y 50° la altura en $x = 4.6$ es $3.02$ m, y la pelota ya va bajando.` }]) },
{ nombre: "Cada variable a su lado", insignia: "Separador", resumen: "Ordena la solución de dos ecuaciones separables.",
  guia: "Separa, integra, despeja y usa la condición inicial.",
  montar: ordenar([
  { "t": "Resuelve $y' = 2xy$ con $y(0) = 5$", "inicio": "La razón de cambio depende de $x$ y de $y$.", "fin": "Resultado: $y = 5e^{x^2}$.", "pista": "Primero todas las $y$ deben quedar de un lado.", "pasos": [ { "n": "Separa: $\\frac{1}{y}\\,dy = 2x\\,dx$", "e": "Cada variable queda con su diferencial." }, { "n": "Integra: $\\ln\\abs{y} = x^2 + C$", "e": "Basta una constante." }, { "n": "Despeja: $y = Ae^{x^2}$", "e": "La constante $A$ reúne a $e^C$ y al signo." }, { "n": "Usa $y(0) = 5$: $A = 5$", "e": "Porque $e^0 = 1$." } ]
  },
  { "t": "Enfriamiento: $T' = -0.1(T - 20)$ con $T(0) = 80$", "inicio": "El ambiente está a 20 °C.", "fin": "Resultado: $T = 20 + 60e^{-0.1t}$.", "pista": "Divide entre $T - 20$ para separar.", "pasos": [ { "n": "Separa: $\\frac{1}{T - 20}\\,dT = -0.1\\,dt$", "e": "El tiempo queda a la derecha." }, { "n": "Integra: $\\ln(T - 20) = -0.1t + C$", "e": "El objeto está más caliente que el ambiente." }, { "n": "Aplica exponencial: $T - 20 = Ae^{-0.1t}$", "e": "Se elimina el logaritmo." }, { "n": "Despeja: $T = 20 + Ae^{-0.1t}$", "e": "La temperatura tiende a 20." }, { "n": "Usa $T(0) = 80$: $A = 60$", "e": "Es la diferencia inicial con el ambiente." } ]
  }
]) },
{ nombre: "De la aceleración a la posición", insignia: "Navegante inercial", resumen: "Calcula cantidades a partir de su razón de cambio.",
  guia: "Integra y usa el dato inicial para hallar la constante.",
  montar: calcular([
  { vista: "$v(t) = 3t^2 + 2$ $s(0) = 1$", grande: 1, "t":"Posición","pide":"¿Cuánto vale $s(2)$?","r":13,"tol":0.001,"pista":"$s(t) = t^3 + 2t + C$.","e":"$C = 1$ y $s(2) = 8 + 4 + 1 = 13$."},
  { vista: "Un auto va a 20 m/s y frena a 4 m/s².", "t":"Frenado","pide":"¿Cuántos metros avanza antes de parar?","r":50,"tol":0.001,"pista":"Primero encuentra el momento en que $v = 20 - 4t$ llega a cero.","e":"Para en 5 s. $s = 20(5) - 2(5)^2 = 50$ m."},
  { vista: "Una pelota sale del suelo a 14 m/s hacia arriba, con $g = 9.8$ m/s².", "t":"Tiro vertical","pide":"¿Qué altura máxima alcanza, en metros?","r":10,"tol":0.01,"pista":"La velocidad $14 - 9.8t$ se anula arriba.","e":"$t = \\frac{14}{9.8}$ y la altura es $\\frac{14^2}{19.6} = 10$ m."},
  { vista: "$C'(q) = 40 + 0.1q$ pesos por pieza, con costo fijo de §3,000.", "t":"Costo total","pide":"¿Cuántos pesos cuesta producir 100 piezas?","r":7500,"tol":0.5,"pista":"$C(q) = 40q + 0.05q^2 + 3000$.","e":"$4000 + 500 + 3000 = 7500$ pesos."}
]) },
{ nombre: "Reto final", insignia: "Maestría en modelos", resumen: "Seis preguntas de aplicación.",
  guia: "Identifica qué razón conoces y qué cantidad buscas.",
  montar: cuestionario([
  { "q": "En una ecuación diferencial la incógnita es:", "o": [ "Una función", "Un número", "Un ángulo", "Una integral definida" ], "e": "Se busca una función que cumpla la relación con su derivada."
  },
  { "q": "¿Para qué sirve la condición inicial?", "o": [ "Para calcular la constante $C$", "Para derivar dos veces", "Para eliminar la variable $x$", "Para comprobar unidades" ], "e": "Elige una sola curva dentro de la familia."
  },
  { "q": "La solución de $y' = 3y$ con $y(0) = 2$ es:", "o": [ "$y = 2e^{3x}$", "$y = 3e^{2x}$", "$y = 2 + 3x$", "$y = e^{3x} + 2$" ], "e": "La razón es proporcional a la cantidad."
  },
  { "q": "En un tiro parabólico sin aire, la velocidad horizontal:", "o": [ "Es constante", "Disminuye hasta cero", "Aumenta 9.8 m/s cada segundo", "Vale cero arriba" ], "e": "La gravedad solo actúa en vertical."
  },
  { "q": "¿Cuál ecuación es separable?", "o": [ "$y' = xy^2$", "$y' = x + y$", "$y' = x^2 + y^2$", "$y' = \\sen(x + y)$" ], "e": "Se puede escribir $\\frac{1}{y^2}\\,dy = x\\,dx$."
  },
  { "q": "Para obtener la posición a partir de la aceleración hay que integrar:", "o": [ "Dos veces", "Una vez", "Tres veces", "Ninguna, se deriva" ], "e": "Aparecen dos constantes: velocidad y posición iniciales."
  }
]) }
  ]
});
