const { iniciar, cuestionario, clasificar, simulador, decidir, tabla, barra } = INSUCO;
const reparto = (t, nota, fun, cambios, e) => ({ t, nota, e, sol: Object.fromEntries(Object.entries(fun).map(([k, f]) => [k, 'ABC'[f[1]]])),
  grupos: Object.entries(fun).map(([k, f]) => ({ id: k, n: f[0], fila: 1, ops: ['A', 'B', 'C'].map(m => ({ k: m, n: 'Módulo ' + m })) })),
  evaluar(s) {
    const toca = cambios.map((c, i) => new Set(Object.keys(fun).filter(k => fun[k][1] === i && s[k]).map(k => s[k])).size);
    const mezcla = ['A', 'B', 'C'].filter(m => new Set(Object.keys(fun).filter(k => s[k] === m).map(k => fun[k][1])).size > 1), falta = Object.keys(fun).some(k => !s[k]);
    const peor = toca.findIndex(x => x > 1), ok = !falta && peor < 0 && !mezcla.length;
    return { ok, msg: peor >= 0 ? `Al cambiar ${cambios[peor].toLowerCase()} tocarías ${toca[peor]} módulos. Junta las funciones que dependen de esa decisión.` : `El módulo ${mezcla[0]} mezcla responsabilidades. Separa lo que cambia por razones distintas.`,
      vista: `<h3 style="margin-bottom:10px">Si mañana cambia…</h3>` + cambios.map((c, i) => barra(c, toca[i], 3, toca[i] + (toca[i] === 1 ? ' módulo' : ' módulos'), toca[i] > 1)).join('') + tabla([['Módulos con tareas mezcladas', mezcla.length ? mezcla.join(', ') : 'Ninguno', !mezcla.length]]) };
  } });
const est = [['cap', 'Capas'], ['rep', 'Repositorio'], ['tub', 'Tuberías y filtros'], ['eve', 'Eventos']];
const E1 = (t, nota, s, m, e) => ({ t, nota, e, sol: { s }, m: { s: m }, grupos: [{ id: 's', n: 'Estilo arquitectónico', fila: 1, ops: est }] });
iniciar({
  id: '6.1', unidad: 'Unidad VI. Diseño y arquitectura', tema: 'Módulos y dominio específico', titulo: 'Arquitecto de módulos',
  intro: 'Reparte responsabilidades, provoca un cambio para ver hasta dónde llega y elige el estilo de cuatro sistemas.',
  logro: 'Ya puedes dividir un sistema pensando en lo que cambiará.',
  niveles: [
    { nombre: '¿Interfaz o secreto?', insignia: 'Guardián de secretos', resumen: 'Decide qué muestra y qué oculta un módulo.', guia: 'La interfaz promete un resultado. Los detalles que pueden cambiar se ocultan.', montar: clasificar([{ n: 'Interfaz', d: 'Los demás lo conocen' }, { n: 'Secreto', d: 'Solo lo sabe el módulo' }], [
      { t: 'cobrar(folio, monto)', g: 0, e: 'Es lo que otros pueden pedir.' }, { t: 'El banco que procesa el cobro', g: 1, e: 'Puede cambiar sin avisar a nadie.' }, { t: 'El formato del archivo donde se guardan pedidos', g: 1, e: 'Si se oculta, un cambio toca un módulo.' }, { t: 'La respuesta: aprobado o rechazado', g: 0, e: 'Los demás la necesitan.' },
      { t: 'El orden en que se buscan los datos', g: 1, e: 'Se puede mejorar sin afectar el resultado.' }, { t: 'buscarPedido(folio)', g: 0, e: 'Dice qué hace, no cómo.' }]) },
    { nombre: 'Un cambio, un módulo', insignia: 'Contenedor de cambios', resumen: 'Reparte funciones en tres módulos.', guia: 'Coloca cada función en un módulo. Las barras muestran cuántos tendrías que modificar.', montar: simulador([
      reparto('Tienda en línea', 'Cada cambio debe quedarse en un solo módulo, y cada módulo debe tener un solo motivo para cambiar.', { lee: ['Leer pedido del archivo', 0], tar: ['Consultar tarifa por zona', 1], cob: ['Cobrar con el banco', 2], gua: ['Guardar pedido en el archivo', 0], ree: ['Reembolsar con el banco', 2], env: ['Calcular costo de envío', 1] }, ['El formato del archivo', 'Las tarifas de envío', 'El banco'], 'Las funciones se agrupan por la decisión que comparten, no por el orden en que se ejecutan.'),
      reparto('Clínica', 'Repite la estrategia con otras funciones.', { rec: ['Enviar recordatorio', 0], imp: ['Imprimir receta', 1], ver: ['Comprobar contraseña', 2], ava: ['Avisar cancelación', 0], rol: ['Revisar permisos', 2], for: ['Dar formato a la receta', 1] }, ['El servicio de mensajes', 'El formato de recetas', 'Las reglas de acceso'], 'Avisos, Recetas y Acceso: cada nombre explica su responsabilidad.')], { valor: 20 }) },
    { nombre: 'Elige el estilo', insignia: 'Estilista', resumen: 'Recomienda para cuatro sistemas.', guia: 'Fíjate en cómo viajan los datos.', montar: decidir([
      E1('Editor de audio que limpia, corta, ajusta y exporta', 'Cada paso recibe el resultado del anterior.', 'tub', 'Los datos pasan por transformaciones sucesivas.', 'Cada filtro se prueba y se reemplaza por separado.'),
      E1('Banca en línea con pantallas, reglas y datos', 'Las pantallas cambian a menudo; las reglas, poco.', 'cap', 'Hay tres niveles bien definidos.', 'Cada capa usa la inferior y se modifica sin afectar todo.'),
      E1('Compra que avisa a inventario, correo y puntos', 'Mañana habrá más áreas interesadas en saberlo.', 'eve', 'Alguien anuncia y otros reaccionan.', 'Agregar un interesado no modifica la compra.'),
      E1('Suite donde varios editores trabajan sobre los mismos planos', 'Todas las herramientas leen y escriben los mismos datos.', 'rep', 'El centro es un almacén compartido.', 'El repositorio une las herramientas. Hay que cuidarlo: es punto único de falla.')], { valor: 10 }) },
    { nombre: 'Reto final', insignia: 'Arquitecto', resumen: 'Ocho preguntas del tema.', guia: 'Piensa en el próximo cambio.', montar: cuestionario([
      { q: '¿Qué reúne la arquitectura de software?', o: ['Las decisiones más difíciles de revertir', 'Los colores del sitio', 'La lista de empleados', 'Los errores del mes'], e: 'Describe partes, relaciones y decisiones importantes.' },
      { q: '¿Qué propuso Parnas en 1972?', o: ['Dividir según las decisiones que pueden cambiar', 'Dividir según el orden de los pasos', 'No dividir', 'Dividir por número de líneas'], e: 'Cada módulo esconde una decisión.' },
      { q: '¿Qué es una arquitectura de referencia?', o: ['Un modelo abstracto que sirve para comparar', 'Un edificio famoso', 'Una copia de seguridad', 'Un lenguaje'], e: 'OSI, con siete capas, es un ejemplo.' },
      { q: 'Un compilador ilustra una arquitectura de dominio:', o: ['Genérica', 'De referencia', 'De tiempo real', 'Cliente/servidor'], e: 'El modelo surgió al estudiar compiladores reales.' },
      { q: '¿Qué capas separa AUTOSAR?', o: ['Aplicación, entorno de ejecución y software básico', 'Lunes, martes y miércoles', 'Cliente, cajero y gerente', 'Entrada, sótano y azotea'], e: 'Así una función se reutiliza en otro vehículo.' },
      { q: '¿Cuál es el primer nivel del modelo C4?', o: ['Contexto', 'Código', 'Componentes', 'Contenedores'], e: 'Muestra el sistema y su entorno.' },
      { q: '¿Qué problema trae una dependencia circular?', o: ['Dos módulos no pueden cambiar ni probarse por separado', 'El programa se ve redondo', 'Aumenta la cohesión', 'Ninguno'], e: 'Cada uno necesita al otro.' },
      { caso: 'El módulo «Varios» tiene 9,000 líneas y todos lo modifican.', q: '¿Qué conviene?', o: ['Separarlo poco a poco por responsabilidad', 'Reescribir todo en una noche', 'Agregarle más funciones', 'Cambiarle solo el nombre'], e: 'Se conserva la interfaz mientras los demás migran.' }]) }]
});
