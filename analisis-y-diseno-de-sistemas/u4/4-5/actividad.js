(() => {
const { actividad, cuestionario, simular, barra } = DIN;
actividad({ id: '4.5', unidad: 'Unidad IV. Bases de datos para marketing', tema: 'Herramientas de gestión', titulo: 'Guardián de la base',
  intro: 'Tienes las llaves de todos los datos. Reparte permisos, planea respaldos y elige el gestor adecuado.',
  logro: 'Aplicas el mínimo privilegio y diseñas respaldos que sirven.',
  niveles: [
    ['Las llaves justas', 'Mínimo privilegio', 'Asigna permisos a tres personas.', 'Marca solo los permisos que cada tarea necesita.', (() => {
      const P = [['pr', 'Leer pedidos'], ['cr', 'Leer contactos'], ['cu', 'Modificar contactos'], ['kr', 'Leer campañas'], ['bo', 'Borrar tablas']], N = Object.fromEntries(P);
      const caso = (t, nota, req, e) => ({ t, nota, e, sol: { p: req }, g: [['p', 'Permisos', P, true]], ver: s => {
        const falta = req.filter(x => !s.p.includes(x)), sobra = s.p.filter(x => !req.includes(x));
        return { html: barra('Riesgo si roban su cuenta', s.p.length, 5, s.p.includes('bo') ? 'Muy alto' : s.p.some(x => x[0] === 'c') ? 'Expone datos personales' : 'Bajo', sobra.length > 0), filas: [['Puede hacer su trabajo', falta.length ? 'No' : 'Sí', !falta.length, 'Le falta: ' + falta.map(x => N[x].toLowerCase()).join(', ') + '.'], ['Permisos de más', sobra.length ? String(sobra.length) : 'Ninguno', !sobra.length, 'No necesita: ' + sobra.map(x => N[x].toLowerCase()).join(', ') + '.']] }; } });
      return simular([
        caso('Practicante de análisis', 'Suma ventas por campaña. No contacta a nadie.', ['pr', 'kr'], 'No necesita ver el correo de ninguna persona.'),
        caso('Atención a clientes', 'Consulta pedidos y corrige correos mal escritos.', ['pr', 'cr', 'cu'], 'Puede corregir contactos, pero no ver presupuestos de campaña.'),
        caso('Aplicación que envía correos', 'Lee la campaña y la lista de contactos con permiso.', ['cr', 'kr'], 'Un programa también recibe solo los permisos de su tarea.')]); })()],
    ['A prueba de desastres', 'Respaldo confiable', 'Resuelve cuatro encargos.', 'RPO es cuántos datos aceptas perder. RTO es cuánto tiempo puedes estar sin servicio.', (() => {
      const F = [['60', 'Cada hora'], ['1440', 'Cada noche'], ['10080', 'Cada semana']], L = [['m', 'En el mismo disco'], ['o', 'En otra región, cifrada']], T = [['s', 'Restaurar una copia cada mes'], ['n', 'Confiar en que funciona']], tx = m => m >= 1440 ? m / 1440 + (m === 1440 ? ' día' : ' días') : m / 60 + ' hora';
      const resp = (t, nota, rpo, f, e) => ({ t, nota, e, sol: { f, l: 'o', t: 's' }, g: [['f', 'Frecuencia', F], ['l', 'Dónde se guarda', L], ['t', 'Comprobación', T]], ver: s => ({ filas: [['Pérdida máxima', tx(+s.f), +s.f <= rpo, 'Se perderían más datos de los aceptados.'], ['Costo razonable', s.f === f ? 'Sí' : 'Revisar', s.f === f, 'Respaldas con más frecuencia de la que este negocio necesita.'], ['Si falla el disco', s.l === 'o' ? 'La copia se salva' : 'Se pierde todo', s.l === 'o', 'La copia vive en el disco que falló.'], ['¿Se sabe si abre?', s.t === 's' ? 'Sí' : 'No', s.t === 's', 'Un respaldo sin probar es solo una esperanza.']] }) });
      const gest = (t, nota, bien, mal, e) => ({ t, nota, e, sol: { g: bien }, g: [['g', 'Gestor', [['my', 'MySQL administrado en la nube'], ['li', 'SQLite'], ['mo', 'MongoDB']]]], ver: s => ({ filas: [['Se ajusta al caso', mal[s.g] ? 'No' : 'Sí', !mal[s.g], mal[s.g]]] }) });
      return simular([
        resp('Tienda en línea', 'Acepta perder como máximo una hora de pedidos.', 60, '60', 'RPO de una hora exige copias cada hora.'),
        resp('Catálogo de un museo', 'Cambia dos veces al mes y acepta perder una semana.', 10080, '10080', 'No todos los negocios necesitan la misma frecuencia.'),
        gest('Pedidos de tres sucursales a la vez', 'Reglas estrictas, muchas personas escribiendo y un equipo pequeño que no quiere administrar servidores.', 'my', { li: 'Es un archivo local. No está pensado para muchas sucursales escribiendo a la vez.', mo: 'Los pedidos tienen estructura fija y relaciones: conviene uno relacional.' }, 'El proveedor actualiza y respalda. Los permisos siguen siendo tu responsabilidad.'),
        gest('Notas dentro de una aplicación de teléfono', 'Una sola persona, sin conexión a internet.', 'li', { my: 'Necesita un servidor y conexión.', mo: 'También necesita un servidor. Es demasiado para unas notas.' }, 'SQLite guarda la base en un archivo dentro del teléfono.')]); })()],
    ['Reto final', 'Datos a salvo', 'Seis preguntas del subtema.', 'Piensa en el peor día posible.', cuestionario([
      ['¿Qué es DBeaver?', 'Una herramienta para administrar bases', 'Un gestor de bases', 'Un lenguaje', 'Un respaldo', 'El gestor es el que guarda los datos.'],
      ['¿Qué dice la regla 3-2-1?', 'Tres copias, dos medios, una fuera del lugar', 'Tres bases, dos usuarios, una clave', 'Tres horas, dos días, un mes', 'Tres tablas por base', 'Falta agregar: y se prueban.'],
      ['Último respaldo a las 3:00 y falla a las 11:00. ¿Qué se pierde?', '8 horas de datos', '3 horas de datos', 'Nada', '11 horas de datos', 'Se pierde lo ocurrido desde la última copia.'],
      ['El servicio volvió dos horas después de la falla. ¿Con qué se compara?', 'Con el RTO', 'Con el RPO', 'Con el ROAS', 'Con el CAC', 'El RTO mide el tiempo sin servicio.'],
      ['Contratas una base en la nube. ¿Quién responde por los permisos?', 'Tu empresa', 'El proveedor siempre', 'Nadie', 'El navegador', 'La responsabilidad sobre los datos no se transfiere.'],
      ['¿Qué permiso basta para consultar?', 'SELECT', 'DELETE', 'DROP', 'Todos', 'Mínimo privilegio.']])]] });
})();
