/* Actividad 3.1 · Estudio de modulación */
(({ actividad, cuestionario, simular, laboratorio, tabla, svg, txt, rec, cur, PUNT, num, R, K, G, L, P }) => {
const W = 2 * Math.PI, voz = u => Math.sin(W * 2 * u);
const am = v => { const A = v.a / 10, m = v.m / v.a; const e = u => A * (1 + m * voz(u)); return svg(480, 240, cur(voz, 10, 40, 460, 24, '#77797f', 3) + cur(u => e(u) * Math.sin(W * 40 * u), 10, 155, 460, 38, K, 2, '', 1600) + cur(u => Math.abs(e(u)), 10, 155, 460, 38, R, 3, PUNT) + cur(u => -Math.abs(e(u)), 10, 155, 460, 38, R, 3, PUNT)) + tabla([['Índice de modulación', num(m, 2), m <= 1], ['Potencia útil', num(m * m / 2 / (1 + m * m / 2) * 100, 0) + '%'], ['Lo que oye un receptor sencillo', m > 1 ? 'Voz deformada' : 'Voz fiel', m <= 1]]); };
const fm = v => { const B = 2 * (v.d + v.f), I = u => (1 - Math.cos(W * 2 * u)) / (W * 2); return svg(480, 200, cur(u => .9 * Math.sin(W * (30 * u + v.d / 6 * I(u))), 10, 50, 460, 40, K, 2, '', 1800) + rec(240 - 100, 120, 200, 46, P, L) + rec(240 - B / 2, 120, B, 46, B > 200 ? R : '#77797f') + txt(240, 149, num(B, 0) + ' kHz', { f: '#fff', b: 800 }) + txt(240, 188, 'Canal asignado: 200 kHz', { z: 14, f: G })) + tabla([['Desviación', v.d + ' kHz'], ['Audio máximo', v.f + ' kHz'], ['Ancho con la regla de Carson', num(B, 0) + ' kHz', B <= 200]]); };
const sonAM = v => { const m = v.m / v.a; return { f: t => { const e = Math.abs(1 + m * Math.sin(W * 330 * t)) - 1; return e / Math.max(.3, m); }, seg: 1 }; };
const vista = (t, e) => ({ t: '¿Qué modulación es?', previo: svg(480, 130, cur(voz, 10, 30, 460, 20, '#77797f', 3) + cur(t, 10, 90, 460, 34, K, 2, '', 1800)), nota: 'Arriba, el mensaje. Abajo, la portadora modulada.', e: e[1], sol: { m: e[0] }, g: [['m', 'Tu respuesta', [['AM', 'AM', 'Cambia la altura'], ['FM', 'FM', 'Cambia el ritmo'], ['BLU', 'Sin modular', 'Portadora constante']]]], ver: s => ({ filas: [['¿Coincide con la onda?', s.m == e[0] ? 'Sí' : 'No', s.m == e[0], 'Observa si cambia la altura o la separación entre crestas.']] }) });
actividad({ id: "3.1", unidad: "Unidad III. Modulación y multiplexación", tema: "Modulación analógica (AM, FM, PM)", titulo: "Estudio de modulación",
  intro: "Enciende tu estudio: sube la voz a una portadora, cuida que no se deforme y mide el espacio que ocupa.",
  logro: "Ajustas AM y FM, calculas su ancho de banda y las reconoces a simple vista.",
  niveles: [
['Cabina de AM','Operador de cabina','Ajusta el índice en dos transmisiones.','Índice = amplitud de la voz ÷ amplitud de la portadora. La línea roja es la envolvente que sigue el receptor.',laboratorio([
{t:'Lleva la potencia útil al máximo sin deformar la voz.',guia:'La portadora se queda en 10 V.',c:[['a','Portadora',5,10,1,10,'V'],['m','Amplitud de la voz',1,15,1,3,'V']],ver:am,son:sonAM,meta:v=>v.a!=10?'Regresa la portadora a 10 V.':v.m>10?'Hay sobremodulación: la envolvente cambió de forma.':v.m==10||'Todavía puedes aprovechar más la potencia.',sol:{a:10,m:10},pista:'El límite del índice es 1.',e:'Con índice de 1, solo un tercio de la potencia lleva información.'},
{t:'La portadora bajó a 6 V. Consigue un índice de 0.5.',guia:'Primero ajusta la portadora.',c:[['a','Portadora',5,10,1,10,'V'],['m','Amplitud de la voz',1,15,1,10,'V']],ver:am,son:sonAM,meta:v=>v.a!=6?'La portadora debe quedar en 6 V.':v.m==3||'El índice no es 0.5.',sol:{a:6,m:3},pista:'¿Cuánto es la mitad de 6 V?',e:'3 ÷ 6 = 0.5.'}])],
['Cabina de FM','Productora de FM','Ajusta la desviación en dos estaciones.','Regla de Carson: B ≈ 2 (desviación + audio máximo).',laboratorio([
{t:'Transmite audio de 15 kHz con la mayor desviación que quepa en 200 kHz.',guia:'Cada paso de desviación es de 5 kHz.',c:[['d','Desviación',5,120,5,20,'kHz'],['f','Audio máximo',3,15,1,15,'kHz']],ver:fm,meta:v=>v.f!=15?'El audio debe llegar a 15 kHz.':v.d>85?'Invades el canal vecino.':v.d==85||'Aún queda espacio.',sol:{d:85,f:15},pista:'200 ÷ 2 − 15.',e:'2 (85 + 15) = 200 kHz. Las estaciones usan 75 kHz para dejar un margen.'},
{t:'Un radio de dos vías debe caber en 16 kHz con voz de 3 kHz.',guia:'Las comunicaciones profesionales usan canales angostos.',c:[['d','Desviación',1,20,1,15,'kHz'],['f','Audio máximo',3,15,1,8,'kHz']],ver:fm,meta:v=>v.f!=3?'La voz necesita solo 3 kHz.':v.d==5||(v.d>5?'Ocupa más de 16 kHz.':'Puedes usar más desviación y ganar calidad.'),sol:{d:5,f:3},pista:'16 ÷ 2 − 3.',e:'2 (5 + 3) = 16 kHz.'}])],
['¿Qué onda es?','Ojo clínico','Reconoce tres ondas.','Mira la altura y la separación entre crestas.',simular([
vista(u=>(.55+.4*voz(u))*Math.sin(W*40*u),['AM','La altura copia al mensaje y el ritmo es constante.']),
vista(u=>.9*Math.sin(W*(34*u+9*(1-Math.cos(W*2*u))/(W*2)*2)),['FM','La altura es constante; las crestas se juntan cuando el mensaje sube.']),
vista(u=>.8*Math.sin(W*36*u),['BLU','No cambia nada: el mensaje no está en la onda.'])])],
['Reto final','Ingeniero de estudio','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Una estación de AM transmite audio de hasta 5 kHz. Ocupa:','10 kHz','5 kHz','180 kHz','2.5 kHz','B = 2 × 5.'],
['Con índice mayor de 1, un receptor sencillo entrega:','Voz deformada','Voz más clara','Silencio siempre','Dos estaciones','La envolvente ya no copia al mensaje.'],
['La envolvente va de 9 V a 3 V. El índice es:','0.5','0.33','3','6','(9 − 3) ÷ (9 + 3) = 0.5.'],
['La FM resiste mejor el ruido porque:','La información no está en la amplitud','Usa menos ancho de banda','Viaja más rápido','No necesita antena','El ruido altera sobre todo la amplitud.'],
['La aviación conserva AM en voz porque:','Permite notar que dos hablan a la vez','Es más moderna','No usa portadora','Tiene mejor sonido','En FM, la señal más fuerte ocultaría a la otra.'],
['Una estación sube su desviación de 75 a 120 kHz con audio de 15. Ocupa:','270 kHz','180 kHz','135 kHz','240 kHz','2 (120 + 15) = 270 kHz: invade a la vecina.']])]
] });
})(TEL);
