/* Actividad 6.4: Sala de control. Física II, Universidad INSUCO. */
const { iniciar, cuestionario, clasificar, ordenar, encontrar, laboratorio, calcular } = INSUCO;
const r = String.raw;

iniciar({
  id: '6.4', unidad: "Unidad VI. Aplicaciones avanzadas del electromagnetismo", tema: "Aplicaciones del electromagnetismo en la medicina y la industria", titulo: "Sala de control",
  intro: "Estás a cargo de una sala con equipos que curan, funden y separan. Cada perilla cuenta.",
  logro: "Calculas frecuencias y dosis, y eliges tecnología con criterios de seguridad.",
  niveles: [
{ nombre: "Consola de equipos", insignia: "Responsable de sala", resumen: "Ajusta equipos médicos con precisión.",
  guia: "Verifica siempre dos cosas: que funcione y que sea seguro.",
  montar: laboratorio([{ t: 'Sintoniza las antenas de una resonancia de 1.5 T', guia: 'El hidrógeno responde a 42.58 MHz por cada tesla.', ctl: [{ k: 'f', n: 'Frecuencia (MHz)', min: 20, max: 130, paso: 1, ini: 30 }], dib: v => plano({ x: [18, 132], y: [-.09, 1.2], w: 640, h: 360, px: 20, py: .5, alt: 'Respuesta del hidrógeno según la frecuencia en MHz' }).f(f => 1 / Math.hypot(1, 25 * (f / 63.87 - 63.87 / f)), { n: 900 }).pt(v.f, 1 / Math.hypot(1, 25 * (v.f / 63.87 - 63.87 / v.f))).txt(80, 1.05, 'señal del hidrógeno', { f: plano.R }).svg(), datos: v => [['Frecuencia (MHz)', v.f], ['Señal relativa', 1 / Math.hypot(1, 25 * (v.f / 63.87 - 63.87 / v.f))]], ok: v => v.f === 64, sol: { f: 64 }, pista: 'Multiplica 42.58 por 1.5.', e: r`$f = (42.58)(1.5) \approx 63.9$ MHz: ondas de radio, no ionizantes.` },
 { t: 'Ajusta el campo de radio para una absorción de 1.9 a 2.0 W/kg', guia: 'Tejido con conductividad de 0.80 S/m y densidad de 1000 kg/m³. En este ejercicio el límite es 2.0 W/kg.', ctl: [{ k: 'E', n: 'Campo eficaz (V/m)', min: 10, max: 100, paso: 1, ini: 20 }], dib: v => { const s = .0008 * v.E ** 2, h = Math.min(230, s * 60); return fis.svg(640, 330, fis.r(270, 40, 100, 240, { c: fis.K, w: 4, r: 10 }) + fis.r(274, 278 - h, 92, h, { f: s > 2 ? fis.R : '#F29AA0' }) + fis.ln(240, 158, 400, 158, fis.K, 4) + fis.t(414, 165, 'límite: 2.0 W/kg', { a: 'start' }) + fis.t(320, 316, s.toFixed(2) + ' W/kg', { z: 24, c: s > 2 ? fis.R : fis.K }), 'Medidor de absorción'); }, datos: v => [['Campo (V/m)', v.E], ['Absorción (W/kg)', .0008 * v.E ** 2]], ok: v => { const s = .0008 * v.E ** 2; return s >= 1.9 && s <= 2.0001; }, sol: { E: 50 }, pista: 'La absorción depende del cuadrado del campo.', e: r`$SAR = \frac{\sigma_cE^2}{\rho}$. Con 50 V/m: $\frac{(0.80)(2500)}{1000} = 2.0$ W/kg.` },
 { t: 'Marca la línea de seguridad donde el campo baja a 0.5 mT o menos', guia: 'El imán produce 1.0 mT a 4.0 m y el campo cae con el cubo de la distancia. Busca la menor distancia segura.', ctl: [{ k: 'r', n: 'Distancia (m)', min: 1, max: 8, paso: .1, ini: 3 }], dib: v => { const k = 36, B = 64 / v.r ** 3; return fis.svg(640, 340, fis.c(120, 170, v.r * k, { c: B <= .5 ? '#1c6e3d' : fis.R, w: 5, d: 1 }) + fis.r(70, 120, 100, 100, { f: '#D9DADD', c: fis.K, w: 4, r: 50 }) + fis.r(104, 154, 32, 32, { f: fis.K, r: 16 }) + fis.t(500, 160, (B > 10 ? B.toFixed(0) : B.toFixed(2)) + ' mT', { z: 34, c: B <= .5 ? '#1c6e3d' : fis.R }) + fis.t(500, 195, 'a ' + v.r.toFixed(1) + ' m', { c: fis.G }), 'Línea de seguridad alrededor de un imán'); }, datos: v => [['Distancia (m)', v.r], ['Campo (mT)', 64 / v.r ** 3]], ok: v => Math.abs(v.r - 5.1) < 1e-6, sol: { r: 5.1 }, pista: 'Resuelve 64/r³ = 0.5 y redondea hacia el lado seguro.', e: r`$r = \sqrt[3]{128} \approx 5.04$ m. Al redondear hacia afuera, 5.1 m. En seguridad nunca se redondea hacia el peligro.` }]) },
{ nombre: "¿Qué ley trabaja aquí?", insignia: "Integrador", resumen: "Relaciona cada equipo con el principio que lo hace funcionar.",
  guia: "Todo el curso cabe en esta tabla.",
  montar: clasificar([
  { "n": "Fuerza eléctrica", "d": "Cargas que se atraen o se repelen"
  },
  { "n": "Fuerza magnética", "d": "Imanes y corrientes que empujan"
  },
  { "n": "Inducción", "d": "Un flujo variable crea corriente"
  },
  { "n": "Ondas", "d": "Energía que viaja en los campos"
  }
], [
  { "t": "Pintura en polvo que se adhiere a un auto", "g": 0, "e": "Las partículas cargadas buscan la pieza conectada a tierra."
  },
  { "t": "Un precipitador que atrapa el polvo de una chimenea", "g": 0, "e": "El polvo cargado va hacia las placas."
  },
  { "t": "Un separador que retira clavos del grano", "g": 1, "e": "Un imán atrae al hierro."
  },
  { "t": "Un medidor que mide el flujo de sangre por el voltaje lateral", "g": 1, "e": "Los iones se desvían en un campo magnético."
  },
  { "t": "El temple superficial de un engrane", "g": 2, "e": "Las corrientes parásitas calientan la orilla."
  },
  { "t": "La estimulación magnética transcraneal", "g": 2, "e": "Un pulso magnético induce corriente en el tejido."
  },
  { "t": "Una radiografía", "g": 3, "e": "Usa ondas de muy alta frecuencia."
  },
  { "t": "La esterilización con rayos gamma", "g": 3, "e": "Los fotones dañan el ADN de los microbios."
  }
]) },
{ nombre: "Auditoría de seguridad", insignia: "Guardián de la sala", resumen: "Encuentra los errores en cada protocolo.",
  guia: "Un error aquí puede costar una vida.",
  montar: encontrar([
  { "t": "Protocolo de una sala de resonancia", "html": "<p data-h=\"f1\">Al terminar el turno el imán está apagado y se puede entrar con herramientas</p><p data-h=\"\" data-n=\"0\">Se pregunta por implantes y marcapasos antes de entrar</p><p data-h=\"f2\">En la puerta se coloca un extintor común de acero</p>", "notas": [ "Pueden moverse, calentarse o fallar." ], "fallas": { "f1": { "n": "Imán siempre activo", "e": "El imán superconductor sigue encendido." }, "f2": { "n": "Proyectil", "e": "Debe ser no magnético." } }, "bien": "Esa medida es correcta."
  },
  { "t": "Folleto para pacientes", "html": "<p data-h=\"f1\">La resonancia usa rayos X de baja dosis</p><p data-h=\"\" data-n=\"0\">El ruido se debe a las bobinas de gradiente</p><p data-h=\"\" data-n=\"1\">En una radiografía se limita la dosis</p>", "notas": [ "Vibran por las fuerzas magnéticas al cambiar la corriente.", "Los rayos X son ionizantes." ], "fallas": { "f1": { "n": "Radiación equivocada", "e": "Usa un campo magnético y ondas de radio." } }, "bien": "Esa afirmación es correcta."
  },
  { "t": "Reglas de un taller de inducción", "html": "<p data-h=\"\" data-n=\"0\">No se usan anillos ni relojes metálicos</p><p data-h=\"f1\">Como no hay flama, no hay riesgo de quemadura</p><p data-h=\"\" data-n=\"1\">La frecuencia se elige según la profundidad de temple</p>", "notas": [ "El campo también los calienta.", "A mayor frecuencia, capa más delgada." ], "fallas": { "f1": { "n": "Riesgo invisible", "e": "La pieza puede superar cientos de grados." } }, "bien": "Esa medida es correcta."
  }
]) },
{ nombre: "Reto final", insignia: "Maestría en aplicaciones", resumen: "Seis preguntas para cerrar el curso.",
  guia: "Une principio, número y seguridad.",
  montar: cuestionario([
  { "q": "En la resonancia magnética, los gradientes sirven para:", "o": [ "Localizar de dónde viene la señal", "Calentar al paciente", "Reducir el ruido", "Generar rayos X" ], "e": "La frecuencia depende de la posición."
  },
  { "q": "A 3.0 T, la frecuencia del hidrógeno es cercana a:", "o": [ "128 MHz", "64 MHz", "43 MHz", "300 MHz" ], "e": "$42.58 \\times 3$."
  },
  { "q": "La sala de resonancia es una jaula de Faraday para:", "o": [ "Bloquear señales de radio externas", "Contener rayos X", "Evitar temblores", "Enfriar el imán" ], "e": "La señal del cuerpo es muy débil."
  },
  { "q": "Un horno de microondas calienta sobre todo porque:", "o": [ "El agua absorbe energía del campo", "El plato emite calor", "El aire se ioniza", "Los rayos son ionizantes" ], "e": "El campo alterno agita moléculas polares."
  },
  { "q": "¿Por qué un imán superconductor mantiene su campo sin fuente?", "o": [ "Su resistencia es cero", "Es un imán permanente", "Usa baterías", "Tiene núcleo de hierro" ], "e": "No hay pérdidas $I^2R$."
  },
  { "q": "Antes de recomendar una tecnología, conviene revisar:", "o": [ "Principio, intensidad, frecuencia y seguridad", "Solo el precio", "Solo la marca", "Solo el tamaño" ], "e": "Es la mirada completa del curso."
  }
]) }
  ]
});
