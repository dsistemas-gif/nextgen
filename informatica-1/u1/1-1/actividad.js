(() => {
  const { iniciar, cuestionario, clasificar, respuesta, barajar, subir, esc } = INSUCO;

  /* Nivel 1: localizar piezas en la placa. d = figura SVG de cada pieza */
  const c = (x, y, w, h) => `<rect class="z" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#e9e9eb" stroke="#fff" stroke-width="2"/>`;
  const rot = (x, y, t) => `<g class="rotulo"><rect x="${x - t.length * 5.6 - 8}" y="${y - 15}" width="${t.length * 11.2 + 16}" height="28" rx="6" fill="#1c6e3d"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${t}</text></g>`;
  const PIEZAS = [
    { id: 'cpu', n: 'Zócalo y procesador', q: 'Aquí se ejecutan las instrucciones de todos los programas.', e: 'El procesador va en el zócalo, casi siempre cerca de la memoria para acortar el recorrido de los datos.', s: c(170, 60, 190, 190) + '<rect x="205" y="95" width="120" height="120" rx="4" fill="#b9bbc0" stroke="#8a8c91" stroke-width="2" pointer-events="none"/>', r: [265, 155] },
    { id: 'ram', n: 'Memoria RAM', q: 'Guarda lo que estás usando y se vacía al apagar.', e: 'Son ranuras largas y paralelas, junto al procesador. Aquí hay dos módulos instalados.', s: '<rect class="z" x="432" y="42" width="166" height="230" rx="8" fill="#55585e" stroke="#fff" stroke-width="2"/>' + [0, 1, 2, 3].map(i => `<rect x="${442 + i * 39}" y="52" width="26" height="210" rx="4" fill="${i % 2 ? '#e9e9eb' : '#e30613'}" pointer-events="none"/>`).join(''), r: [515, 155] },
    { id: 'pcie', n: 'Ranura PCIe x16', q: 'Aquí conectarías una tarjeta gráfica dedicada.', e: 'Es la ranura de expansión más larga. Ofrece 16 carriles de datos para la tarjeta gráfica.', s: c(100, 318, 330, 36), r: [265, 336] },
    { id: 'm2', n: 'SSD M.2', q: 'Almacenamiento rápido y permanente, atornillado directamente a la placa.', e: 'La ranura M.2 aloja un SSD delgado que no necesita cables. Conserva los datos sin energía.', s: c(100, 392, 250, 44) + [0, 1, 2].map(i => `<rect x="${118 + i * 66}" y="402" width="50" height="24" rx="3" fill="#3a3c41" pointer-events="none"/>`).join(''), r: [225, 414] },
    { id: 'chip', n: 'Chipset', q: 'Coordina la comunicación entre el procesador y los puertos, discos y ranuras.', e: 'El chipset define buena parte de las funciones y conexiones disponibles en la placa.', s: c(480, 335, 116, 116) + '<rect x="502" y="357" width="72" height="72" rx="4" fill="#77797f" pointer-events="none"/>', r: [538, 393] },
    { id: 'pila', n: 'Pila del reloj', q: 'Mantiene la fecha y la hora cuando el equipo está desconectado.', e: 'Es una pila de botón, por lo general CR2032. Si el reloj se atrasa cada vez que desconectas el equipo, sospecha de ella.', s: '<circle class="z" cx="408" cy="466" r="28" fill="#d9dadd" stroke="#fff" stroke-width="2"/><circle cx="408" cy="466" r="18" fill="none" stroke="#8a8c91" stroke-width="2" pointer-events="none"/>', r: [408, 466] },
    { id: 'atx', n: 'Conector de alimentación', q: 'Por aquí entra la energía que envía la fuente de poder.', e: 'El conector principal suele tener 24 pines y está cerca del borde de la placa.', s: c(622, 110, 40, 200) + Array.from({ length: 24 }, (_, i) => `<rect x="${629 + (i % 2) * 15}" y="${119 + (i / 2 | 0) * 15.6}" width="10" height="10" rx="2" fill="#3a3c41" pointer-events="none"/>`).join(''), r: [548, 298] },
    { id: 'sata', n: 'Puertos SATA', q: 'Aquí se conectan con cable los discos duros y los SSD de 2.5 pulgadas.', e: 'Los puertos SATA sirven para unidades que no se montan sobre la placa.', s: '<rect class="z" x="512" y="492" width="148" height="92" rx="6" fill="#55585e" stroke="#fff" stroke-width="2"/>' + [0, 1, 2, 3].map(i => `<path d="M${522 + (i % 2) * 68} ${502 + (i / 2 | 0) * 38}h58v32h-58z M${530 + (i % 2) * 68} ${512 + (i / 2 | 0) * 38}h40v5h-40z" fill="#e9e9eb" fill-rule="evenodd" pointer-events="none"/>`).join(''), r: [586, 538] },
    { id: 'ext', n: 'Conectores externos', q: 'Puertos que quedan a la vista: USB, red, audio y video.', e: 'Este bloque asoma por la parte trasera del gabinete y permite conectar los periféricos.', s: '<rect class="z" x="24" y="52" width="66" height="212" rx="6" fill="#55585e" stroke="#fff" stroke-width="2"/>' + [0, 1, 2, 3].map(i => `<rect x="33" y="${62 + i * 50}" width="48" height="42" rx="4" fill="#e9e9eb" pointer-events="none"/>`).join(''), r: [122, 286] }
  ];
  const localizar = (zona, api) => {
    const orden = barajar(PIEZAS); let i = 0, intentos = 0, espera = false;
    zona.innerHTML = `<div class="lab placa-lab"><div id="q"></div><svg class="placa" viewBox="0 0 690 610" role="group" aria-label="Tarjeta madre con nueve piezas"><rect width="690" height="610" rx="16" fill="#3a3c41"/><g stroke="#4d5056" stroke-width="3" fill="none"><path d="M360 120H432M360 150H432M360 180H432M265 250V318M400 354V392H480M350 414H480M596 420H640V492M200 436V560H420"/><path d="M100 480H330M100 520H330"/></g>${PIEZAS.map((p, k) => `<g data-p="${p.id}" tabindex="0" role="button" aria-label="Pieza ${k + 1}">${p.s}${rot(...p.r, p.n)}</g>`).join('')}</svg></div>`;
    const q = zona.querySelector('#q');
    const preguntar = extra => { q.innerHTML = `<div class="reto"><small>Pieza ${i + 1} de ${orden.length}. Toca en la placa la pieza descrita</small><strong>${esc(orden[i].q)}</strong></div>${extra || ''}`; };
    const tocar = g => {
      if (espera || g.classList.contains('hecha')) return;
      const p = orden[i];
      if (g.dataset.p === p.id || intentos === 1) {
        const ok = g.dataset.p === p.id; if (ok) api.sumar(intentos ? 5 : 10);
        zona.querySelector(`[data-p=${p.id}]`).classList.add('hecha'); espera = true;
        preguntar(respuesta(ok, ok ? p.n : 'Era: ' + p.n, p.e) + `<button class="btn" style="margin-bottom:16px">${i + 1 < orden.length ? 'Siguiente pieza' : 'Terminar nivel'}</button>`);
        const b = q.querySelector('.btn'); b.onclick = () => { i++; intentos = 0; espera = false; api.parcial(i / orden.length); i < orden.length ? preguntar() : api.terminar(); }; b.focus({ preventScroll: true }); subir(q);
      } else { intentos++; preguntar(respuesta(false, 'Esa pieza es: ' + PIEZAS.find(x => x.id === g.dataset.p).n, 'Te queda un intento.')); subir(q); }
    };
    zona.querySelectorAll('[data-p]').forEach(g => { g.onclick = () => tocar(g); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tocar(g); } }; });
    preguntar();
  };

  /* Nivel 3: armar equipos. Los precios son ilustrativos. */
  const PARTES = {
    cpu: { n: 'Procesador', o: [['Básico, 4 núcleos', 1800, 1], ['Medio, 6 núcleos', 3200, 2], ['Alto, 12 núcleos', 7500, 3]] },
    ram: { n: 'Memoria RAM', o: [['8 GB', 700, 1], ['16 GB', 1300, 2], ['32 GB', 2500, 4]] },
    ssd: { n: 'Almacenamiento', o: [['HDD de 1 TB', 900, 1], ['SSD SATA de 512 GB', 1000, 4], ['SSD NVMe de 1 TB', 1700, 8]] },
    gpu: { n: 'Gráficos', o: [['Integrados', 0, 1], ['Tarjeta dedicada media', 4500, 4], ['Tarjeta dedicada alta', 9500, 7]] }
  }, BASE = 3000;
  const CLIENTES = [
    { n: 'Rocío, contadora', p: 'Uso hojas de cálculo grandes, facturación y diez pestañas del navegador. Hoy mi equipo se congela.', b: 9000, r: { cpu: 2, ram: 2, ssd: 4, gpu: 1 }, e: 'Un perfil de oficina exigente se beneficia de 16 GB y un SSD. La tarjeta gráfica no le aporta nada.' },
    { n: 'Iván, editor de video', p: 'Edito video en 4K y mis archivos son enormes. Necesito que la vista previa no se trabe.', b: 20000, r: { cpu: 3, ram: 4, ssd: 8, gpu: 4 }, e: 'El video aprovecha muchos núcleos, mucha memoria, almacenamiento veloz y una GPU dedicada.' },
    { n: 'Cafetería La Esquina', p: 'Solo usaré un programa de punto de venta. Debe abrir rápido y costar poco.', b: 6700, r: { cpu: 1, ram: 1, ssd: 4, gpu: 1 }, e: 'Para una sola tarea ligera, el SSD marca la diferencia. Pagar más núcleos sería desperdicio.' }
  ];
  const $m = v => '$' + v.toLocaleString('es-MX');
  const taller = (zona, api) => {
    let i = 0;
    const cliente = () => {
      if (i >= CLIENTES.length) return api.terminar();
      const C = CLIENTES[i], sel = { cpu: 0, ram: 0, ssd: 0, gpu: 0 }; let pruebas = 0;
      api.parcial(i / CLIENTES.length);
      zona.innerHTML = `<div class="reto"><small>Cliente ${i + 1} de ${CLIENTES.length}: ${esc(C.n)}</small><strong>${esc(C.p)}</strong></div><div class="lab"><div>${Object.entries(PARTES).map(([k, P]) => `<div class="grupo"><h3>${P.n}</h3><div class="ops" style="margin:0;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${P.o.map((o, j) => `<button class="op" data-c="${k}" data-j="${j}" aria-pressed="false"><b>${o[0]}</b><small>${$m(o[1])}</small></button>`).join('')}</div></div>`).join('')}</div><div class="panel"><div class="fila" style="justify-content:space-between"><span>Total con placa, gabinete y fuente (${$m(BASE)})</span><span class="total"></span></div><p class="nota">Presupuesto: ${$m(C.b)}</p><div class="out"><p>Elige las piezas y prueba el equipo. Consigues 30 puntos si lo logras a la primera, 20 a la segunda y 10 después.</p></div><button class="btn probar">Probar el equipo</button></div></div>`;
      const total = () => BASE + Object.entries(sel).reduce((a, [k, j]) => a + PARTES[k].o[j][1], 0);
      const act = () => {
        zona.querySelectorAll('[data-c]').forEach(b => { const s = sel[b.dataset.c] == b.dataset.j; b.classList.toggle('sel', s); b.setAttribute('aria-pressed', s); });
        const t = zona.querySelector('.total'); t.textContent = $m(total()); t.classList.toggle('mal', total() > C.b);
      };
      zona.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { sel[b.dataset.c] = +b.dataset.j; act(); });
      zona.querySelector('.probar').onclick = () => {
        pruebas++;
        const uso = Object.keys(PARTES).map(k => ({ k, n: PARTES[k].n, u: C.r[k] / PARTES[k].o[sel[k]][2] }));
        const peor = uso.reduce((a, b) => b.u > a.u ? b : a), pasa = peor.u <= 1, cabe = total() <= C.b;
        const barras = uso.map(x => `<div class="med ${x.u > 1 ? 'mal' : ''}"><div><span>${x.n}</span><span>${x.u > 1 ? 'Insuficiente' : x.u < .5 ? 'Sobrado' : 'Adecuado'}</span></div><span class="riel"><i style="width:${Math.min(100, x.u * 100)}%"></i></span></div>`).join('');
        const out = zona.querySelector('.out');
        if (pasa && cabe) {
          api.sumar(pruebas === 1 ? 30 : pruebas === 2 ? 20 : 10);
          out.innerHTML = '<p class="nota">Carga de cada componente al trabajar</p>' + barras + respuesta(true, 'Equipo entregado', C.e);
          zona.querySelectorAll('[data-c]').forEach(b => b.disabled = true);
          const b = zona.querySelector('.probar'); b.textContent = i + 1 < CLIENTES.length ? 'Siguiente cliente' : 'Terminar nivel'; b.onclick = () => { i++; cliente(); scrollTo(0, 0); };
        } else out.innerHTML = '<p class="nota">Carga de cada componente al trabajar</p>' + barras + respuesta(false, pasa ? 'Funciona, pero se pasa del presupuesto' : 'Cuello de botella: ' + peor.n, pasa ? 'Busca una pieza sobrada y elige una más económica.' : 'Mejora primero esa pieza. Las demás tendrán que esperarla.' + (cabe ? '' : ' También rebasaste el presupuesto.'));
      };
      act();
    };
    cliente();
  };

  const G = [{ n: 'Entrada', d: 'Introduce datos' }, { n: 'Salida', d: 'Presenta resultados' }, { n: 'Entrada y salida', d: 'Envía y recibe' }, { n: 'Almacenamiento', d: 'Conserva datos' }];
  iniciar({
    id: '1.1', unidad: 'Unidad I. Introducción', tema: 'Componentes del hardware', titulo: 'Taller de hardware',
    intro: 'Hoy trabajas en un taller de cómputo. Reconoce las piezas, clasifica los dispositivos y arma el equipo correcto para cada cliente.',
    logro: 'Reconoces las piezas de un equipo y sabes justificar una compra. Ya puedes pasar al subtema 1.2.',
    niveles: [
      { nombre: 'Encuentra la pieza', insignia: 'Ojo de técnico', resumen: 'Localiza nueve componentes en una tarjeta madre.', guia: 'Lee la descripción y toca la pieza correcta. Tienes dos intentos: 10 puntos en el primero y 5 en el segundo.', max: 90, montar: localizar },
      { nombre: 'Clasifica el dispositivo', insignia: 'Mente ordenada', resumen: 'Decide hacia dónde viaja la información.', guia: 'Piensa en el dispositivo respecto a la computadora: ¿introduce datos, muestra resultados, hace ambas cosas o los conserva?', max: 60, montar: clasificar(G, [
        { t: 'Micrófono', g: 0, e: 'Convierte el sonido en datos que entran a la computadora.' },
        { t: 'Lector de huella', g: 0, e: 'Captura la huella y la envía para compararla.' },
        { t: 'Escáner', g: 0, e: 'Digitaliza un documento en papel.' },
        { t: 'Sensor de temperatura', g: 0, e: 'Mide una magnitud física y la envía como dato.' },
        { t: 'Bocinas', g: 1, e: 'Convierten datos en sonido.' },
        { t: 'Proyector', g: 1, e: 'Muestra la imagen que envía la computadora.' },
        { t: 'Impresora sin escáner', g: 1, e: 'Pasa los datos al papel. Solo presenta resultados.' },
        { t: 'Pantalla táctil', g: 2, e: 'Muestra la imagen y también detecta tus dedos.' },
        { t: 'Audífonos con micrófono', g: 2, e: 'Reproducen sonido y capturan tu voz.' },
        { t: 'Multifuncional', g: 2, e: 'Imprime, que es salida, y escanea, que es entrada.' },
        { t: 'Memoria USB', g: 3, e: 'Se conecta en el mismo puerto que un ratón, pero su función es conservar archivos.' },
        { t: 'Disco duro externo', g: 3, e: 'Guarda datos de forma permanente fuera del equipo.' }]) },
      { nombre: 'Arma el equipo', insignia: 'Asesor de compras', resumen: 'Atiende a tres clientes con presupuesto limitado.', guia: 'Elige las piezas para cada cliente y prueba el equipo. Los precios son ilustrativos. El reto es cumplir la tarea sin rebasar el presupuesto.', max: 90, montar: taller },
      { nombre: 'Reto contra reloj', insignia: 'Reflejos de silicio', resumen: 'Ocho preguntas con 30 segundos cada una.', guia: 'Elige la mejor respuesta antes de que se vacíe la barra. Si lo prefieres, puedes jugar sin tiempo.', max: 80, montar: cuestionario([
        { q: '¿Qué hace la CPU después de captar una instrucción?', o: ['La decodifica', 'La imprime', 'La guarda en el SSD', 'La borra de la RAM'], e: 'El ciclo es captar, decodificar, ejecutar y guardar.' },
        { q: '¿Cuál de estas memorias es la más rápida?', o: ['Los registros', 'La caché L3', 'La RAM', 'El SSD NVMe'], e: 'Los registros están dentro del núcleo y responden en menos de un nanosegundo.' },
        { q: 'Se fue la luz y perdiste un texto sin guardar. ¿Por qué?', o: ['Estaba en la RAM, que es volátil', 'La ROM se borró', 'El SSD pierde datos sin energía', 'El procesador lo eliminó'], e: 'La RAM necesita energía para conservar su contenido.' },
        { caso: 'El disco HDD está al 100%, la CPU al 25% y la memoria al 50%.', q: '¿Qué mejora tendrá más efecto?', o: ['Cambiar el HDD por un SSD', 'Un procesador más rápido', 'Más memoria RAM', 'Una tarjeta gráfica'], e: 'El almacenamiento limita al sistema. Mejorar otra pieza casi no se notaría.' },
        { q: '¿Qué explica el cuello de botella de Von Neumann?', o: ['La CPU espera datos que viajan por el mismo camino desde la memoria', 'El monitor muestra pocos colores', 'El teclado es más lento que la persona', 'La fuente entrega poca energía'], e: 'Instrucciones y datos comparten la memoria y el camino hacia la CPU.' },
        { q: 'Un disco de 1 TB aparece como 931 GB en Windows. ¿Qué pasó?', o: ['Fabricante y Windows usan unidades distintas', 'El disco está dañado', 'Un virus ocupa espacio', 'Faltan 69 GB por activar'], e: 'El fabricante cuenta en potencias de 10 y Windows en potencias de 2.' },
        { q: '¿Qué pieza decide qué procesadores puedes instalar?', o: ['La tarjeta madre, por su zócalo', 'El monitor', 'El SSD', 'La tarjeta de sonido'], e: 'El zócalo y el chipset de la placa definen la compatibilidad.' },
        { q: '¿Para qué trabajo conviene más una GPU dedicada?', o: ['Modelado 3D', 'Redactar cartas', 'Enviar correos', 'Capturar facturas'], e: 'La GPU realiza miles de operaciones a la vez, justo lo que pide el 3D.' }], { segundos: 30 }) }
    ]
  });
})();
