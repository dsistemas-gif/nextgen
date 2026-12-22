(() => {
  const { iniciar, cuestionario, clasificar, ordenar, respuesta, esc, subir } = INSUCO;
  /* Red en cuadrícula. En cada hora se protegen equipos y después avanza el contagio a los vecinos. */
  const CASOS = [
    { t: 'Laboratorio de cómputo', c: 6, r: 4, ini: [[0, 1]], srv: [5, 2], n: 2, lim: 12, sol: [[[3, 1], [3, 2]], [[3, 0], [3, 3]]] },
    { t: 'Oficinas con dos focos', c: 6, r: 5, ini: [[0, 0], [0, 4]], srv: [5, 2], n: 3, lim: 12, sol: [[[2, 0], [2, 4], [2, 2]], [[2, 1], [2, 3], [3, 2]]] },
    { t: 'Red central del hospital', c: 7, r: 4, ini: [[3, 1]], srv: [6, 3], n: 2, lim: 20, sol: [[[5, 1], [5, 0]], [[5, 2], [5, 3]]] }];
  const red = Object.assign((zona, api) => {
    let i = 0;
    const uno = () => {
      if (i >= CASOS.length) return api.terminar();
      const C = CASOS[i], id = (x, y) => y * C.c + x, tot = C.c * C.r; let intentos = 0, est, hora, sel, fin;
      api.parcial(i / 3);
      const vec = k => { const x = k % C.c, y = Math.floor(k / C.c); return [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < C.c && b < C.r).map(([a, b]) => id(a, b)); };
      const arma = () => { est = Array(tot).fill(0); C.ini.forEach(p => est[id(...p)] = 1); hora = 0; sel = []; fin = false; intentos++; zona.querySelector('.pie').innerHTML = ''; pinta(); };
      zona.innerHTML = `<div class="reto"><small>Red ${i + 1} de 3</small><strong>${esc(C.t)}</strong></div><p class="nota">Protege ${C.n} equipos por hora. Después, cada equipo infectado contagia a sus vecinos de arriba, abajo y los lados. Salva el servidor y no pases de ${C.lim} infectados.</p><div class="marc"></div><div class="malla" style="grid-template-columns:repeat(${C.c},1fr)"></div><p class="botones"><button class="btn avanza">Avanzar una hora</button> <button class="btn sec otra">Reiniciar red</button></p><div class="pie" aria-live="polite"></div>`;
      subir(zona);
      const m = zona.querySelector('.malla'), bot = zona.querySelector('.avanza');
      const pinta = () => {
        const inf = est.filter(e => e === 1).length;
        zona.querySelector('.marc').innerHTML = `<span>Hora <b>${hora}</b></span><span>Infectados <b>${inf}</b> de ${C.lim}</span><span>Protecciones <b>${sel.length}</b> de ${C.n}</span>`;
        m.innerHTML = est.map((e, k) => { const s = k === id(...C.srv), p = e === 2 || sel.includes(k); return `<button data-k="${k}" class="${e === 1 ? 'inf' : p ? 'prot' : ''} ${s ? 'srv' : ''}" ${e || fin ? 'disabled' : ''} aria-label="${s ? 'Servidor' : 'Equipo'} fila ${Math.floor(k / C.c) + 1}, columna ${k % C.c + 1}, ${e === 1 ? 'infectado' : p ? 'protegido' : 'sin proteger'}">${s ? 'SRV' : e === 1 ? '✕' : p ? '✓' : ''}</button>`; }).join('');
        m.querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (sel.includes(k)) sel = sel.filter(x => x !== k); else if (sel.length < C.n) sel.push(k); pinta(); m.querySelector(`[data-k="${k}"]`).focus(); });
      };
      bot.onclick = () => {
        if (fin === 'ok') { i++; return uno(); }
        if (fin) return;
        sel.forEach(k => est[k] = 2); sel = []; hora++;
        const nuevos = new Set(); est.forEach((e, k) => { if (e === 1) vec(k).forEach(v => { if (!est[v]) nuevos.add(v); }); }); nuevos.forEach(k => est[k] = 1);
        const inf = est.filter(e => e === 1).length, srv = est[id(...C.srv)] === 1, pie = zona.querySelector('.pie');
        const sigue = est.some((e, k) => e === 1 && vec(k).some(v => !est[v]));
        if (srv || inf > C.lim) { fin = 'mal'; pie.innerHTML = respuesta(false, srv ? 'El servidor se infectó' : 'El brote rebasó el límite', 'Proteger junto al foco suele llegar tarde. Forma una barrera un poco más adelante y ciérrala de lado a lado. Pulsa Reiniciar red.'); }
        else if (!sigue) { fin = 'ok'; api.sumar(intentos === 1 ? 20 : intentos < 4 ? 14 : 8); pie.innerHTML = respuesta(true, `Brote contenido con ${inf} infectados`, `${tot - inf} de ${tot} equipos siguen sanos. Los protegidos cortaron el camino hacia los demás.`); bot.textContent = i < 2 ? 'Siguiente red' : 'Terminar nivel'; }
        pinta(); if (fin === 'ok') zona.querySelector('.otra').hidden = true;
      };
      zona.querySelector('.otra').onclick = arma; arma();
    };
    uno();
  }, { max: 60, async prueba(z) { for (const C of CASOS) { const av = () => z.querySelector('.avanza').click(); for (const h of C.sol) { for (const [x, y] of h) z.querySelector(`.malla [data-k="${y * C.c + x}"]`).click(); av(); } for (let j = 0; j < 12 && !z.querySelector('.resp'); j++) av(); if (!z.querySelector('.resp.ok')) throw Error(C.t + ' ' + z.querySelector('.pie').textContent); av(); } } });
  iniciar({
    id: '5.3', unidad: 'Unidad V. Antivirus y malware', tema: 'Virus', titulo: 'Brote en la red',
    intro: 'Un contagio simulado avanza cada hora. Tus defensas alcanzan para pocos equipos. ¿Dónde las pones?',
    logro: 'Comprendes el ciclo de un virus y por qué actuar temprano vale tanto.',
    niveles: [
      { nombre: 'Fases del virus', insignia: 'Ciclo descifrado', resumen: 'Ubica nueve hechos en su fase.', guia: 'Infección, propagación o activación.', montar: clasificar([{ n: 'Infección', d: 'Entra al equipo' }, { n: 'Propagación', d: 'Se copia' }, { n: 'Activación', d: 'Ejecuta su carga' }], [
        { t: 'Alguien abre un programa contaminado', g: 0, e: 'El código se ejecuta por primera vez.' }, { t: 'Cada programa que se abre recibe una copia', g: 1, e: 'Suma anfitriones.' }, { t: 'Llega el día 13 y borra documentos', g: 2, e: 'Se cumplió la condición.' }, { t: 'Se habilitan macros de un archivo desconocido', g: 0, e: 'Es la puerta de entrada.' }, { t: 'Se copia en una carpeta compartida', g: 1, e: 'Busca nuevos equipos.' }, { t: 'Aparece un mensaje en todas las pantallas', g: 2, e: 'La carga se hizo visible.' }, { t: 'Permanece en memoria a la espera de otros archivos', g: 1, e: 'Es un virus residente.' }, { t: 'Se arranca el equipo con un disco contaminado', g: 0, e: 'Entra antes que el sistema operativo.' }]) },
      { nombre: 'Contén el brote', insignia: 'Barrera perfecta', resumen: 'Salva tres redes con recursos limitados.', guia: 'Toca los equipos que quieres proteger y avanza la hora. La marca SRV es el servidor.', montar: red },
      { nombre: 'Orden bajo presión', insignia: 'Cabeza fría', resumen: 'Ordena dos situaciones.', guia: 'Elige lo que sigue.', montar: ordenar([
        { t: 'Recibes un documento que pide habilitar macros', inicio: 'Abres el correo', fin: 'Riesgo resuelto', pista: 'La duda va antes que cualquier clic.', pasos: [{ n: 'Detenerte sin habilitar contenido', e: 'El virus aún no se ejecuta.' }, { n: 'Llamar a quien aparece como remitente', e: 'Usa un número que ya conocías.' }, { n: 'Pedir el contenido en PDF o .docx', e: 'Son formatos sin macros.' }, { n: 'Reportar el mensaje si era falso', e: 'Ayudas a proteger a los demás.' }] },
        { t: 'Un brote en la escuela', inicio: '11:00, ocho equipos con señales', fin: 'Clases normales', pista: 'Aislar no puede esperar a quien sabe más.', pasos: [{ n: 'Desconectar los equipos afectados', e: 'Frena el crecimiento.' }, { n: 'Avisar a soporte', e: 'Con hora y número de equipos.' }, { n: 'Identificar cómo entró', e: 'Sin eso volverá.' }, { n: 'Limpiar y actualizar todos los equipos', e: 'Los sanos también deben quedar protegidos.' }, { n: 'Dividir la red por áreas', e: 'Limita el próximo incidente.' }] }]) },
      { nombre: 'Matemáticas del contagio', insignia: 'Modelo dominado', resumen: 'Ocho preguntas sobre virus y crecimiento.', guia: 'Usa lápiz y papel.', montar: cuestionario([
        { q: 'Un brote de 1 equipo se duplica cada hora. ¿Cuántos hay a las 5 horas?', o: ['32', '10', '25', '64'], e: '2 elevado a la 5.' },
        { q: 'A las 12:00 están infectados los 64 equipos. ¿Cuándo eran 32?', o: ['A las 11:00', 'A las 6:00', 'A las 9:00', 'A las 10:30'], e: 'Se duplica cada hora, así que fue una hora antes.' },
        { q: '¿Qué necesita un virus que un gusano no necesita?', o: ['Un archivo anfitrión', 'Conexión a internet', 'Electricidad', 'Un antivirus'], e: 'El gusano es un programa completo.' },
        { q: 'Proteges a la mitad y el factor baja de 2 a 1.5. ¿Cuántos hay a las 6 horas, aproximadamente?', o: ['11', '32', '48', '9.5'], e: '1.5 elevado a la 6 es 11.4.' },
        { q: '¿Cómo se llama el periodo sin síntomas?', o: ['Latencia', 'Cuarentena', 'Firma', 'Parche'], e: 'Es el mejor momento para detectarlo.' },
        { q: '¿Qué hace un virus polimórfico?', o: ['Cambia su código en cada copia', 'Cambia de color', 'Solo infecta teléfonos', 'Se elimina solo'], e: 'Intenta evadir las firmas.' },
        { q: 'Un archivo infectado está guardado, sin abrir. ¿Ya actuó?', o: ['No, debe ejecutarse', 'Sí, siempre', 'Solo los lunes', 'Sí, si es grande'], e: 'Aun así, elimínalo: una función automática podría ejecutarlo.' },
        { q: 'Un vendedor promete detectar 100% de los virus. ¿Qué piensas?', o: ['Es una promesa imposible', 'Es normal', 'Conviene comprar dos', 'Es obligatorio por ley'], e: 'Cohen demostró que no puede existir un detector perfecto.' }]) }]
  });
})();
