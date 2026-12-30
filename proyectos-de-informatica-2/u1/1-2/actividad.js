/* Actividad 1.2 · Sigue la solicitud */
(({ actividad, svg, consulta, clasificar, cuestionario, ordenar, simular, sql, consola }) => {
const dibujo=on=>svg(360,70,[['tel','Teléfono'],['app','Aplicación'],['bd','Base']].map(([k,n],i)=>`<rect x="${4+i*124}" y="14" width="104" height="42" rx="9" fill="${k==on?'#e30613':'#2b2b2e'}"/><text x="${56+i*124}" y="40" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${n}</text>`+(i?`<path d="M${i*124-14} 35h16" stroke="#5f6166" stroke-width="4"/>`:'')).join(''));
const av=(t,nota,c,a,e)=>({t,nota,e,sol:{c,a},g:[['c','¿Dónde buscas primero?',[['tel','En el dispositivo o su red'],['app','En lo compartido: aplicación o enlace con la base'],['bd','En una consulta o tabla de la base']]],['a','Primera acción',[['uno','Probar con otro teléfono'],['reg','Revisar los registros del servidor'],['plan','Pedir el plan de esa consulta']]]],ver:s=>({html:dibujo(s.c),filas:[['¿Lugar probable?',s.c==c?'Sí':'No',s.c==c,'Pregúntate a cuántas personas afecta.'],['¿La acción lo comprueba?',s.a==a?'Sí':'No',s.a==a,'Busca la prueba más directa para ese lugar.']]})});
actividad({ id: "1.2", unidad: "Unidad I. Introducción a los sistemas de bases de datos", tema: "Arquitectura de sistemas de bases de datos", titulo: "Sigue la solicitud",
  intro: "Acompaña el toque de un botón desde el teléfono hasta el disco y descubre dónde se rompió el camino.",
  logro: "Reconoces niveles, capas y componentes, y ubicas una falla a partir de sus síntomas.",
  niveles: [
['El viaje de una solicitud','Guía de rutas','Ordena dos recorridos.','Piensa qué debe ocurrir antes de cada paso.',ordenar([
['Dana toca Desbloquear','Del teléfono al disco','La puerta se abre','Primero la aplicación debe comprobar quién es.',[['El teléfono envía la solicitud','Viaja cifrada por la red.'],['La aplicación comprueba la sesión','Solo sigue si Dana está autorizada.'],['La aplicación envía SQL a la base','La contraseña de la base vive en el servidor.'],['La base registra el viaje y confirma','El cambio ya está protegido.'],['El candado recibe la orden','La persona ve el resultado.']]],
['Dentro del SGBD','La consulta llega al servidor','Las filas salen','No se puede planear lo que aún no se entiende.',[['Analizar la escritura y los permisos','Se consulta el catálogo.'],['Comparar planes y elegir el de menor costo','Lo hace el planificador.'],['Ejecutar el plan paso a paso','El ejecutor pide las filas.'],['Leer páginas de memoria o de disco','Si ya están en memoria, se evita la lectura.']]]])],
['Tres niveles','Cartógrafa de niveles','Ubica ocho elementos.','Externo es lo que ve un grupo. Conceptual es la estructura de toda la organización. Físico es cómo se guarda.',clasificar(['Externo|Lo que ve cada grupo','Conceptual|Tablas y reglas','Físico|Archivos e índices'],[
['El mapa de bicicletas libres.',0,'Es una vista para las personas usuarias.'],
['Un viaje pertenece a una sola persona.',1,'Es una regla de toda la organización.'],
['Un índice sobre la fecha.',2,'Cambia el acceso, no el significado.'],
['La lista de fallas que ve el taller.',0,'Es otra mirada a los mismos datos.'],
['Páginas de 8 KB.',2,'Es la unidad de almacenamiento.'],
['La tabla estacion con su clave primaria.',1,'Forma parte del esquema lógico.'],
['Pasar los archivos a un disco más rápido.',2,'La independencia física evita cambiar consultas.'],
['Una vista sin nombres para quien analiza.',0,'Reduce lo que ese grupo puede ver.']])],
['Algo falló','Médica de sistemas','Diagnostica cuatro averías.','Usa el síntoma para decidir dónde buscar.',simular([
av('Solo Teo no puede entrar','Las demás personas usan el servicio sin problema.','tel','uno','Si afecta a una persona, empieza por su equipo o su conexión.'),
av('Nadie puede desbloquear desde las 7:02','Todos los teléfonos muestran el mismo error.','app','reg','Una falla simultánea apunta a una pieza compartida.'),
av('El mapa abre, pero el reporte mensual tarda dos minutos','Lo demás responde normal.','bd','plan','Una sola consulta lenta se estudia con su plan.'),
av('Después de actualizar la aplicación, todos ven un error','La base responde bien desde la consola de administración.','app','reg','La base funciona: el cambio reciente está en la aplicación.')])],
['Una vista para cada quien','Arquitecta de vistas','Construye el nivel externo con SQL.','Una vista es una consulta guardada con nombre.',sql([
{t:'El mapa, con ceros incluidos',guia:'Crea la vista mapa con dos columnas: nombre de la estación y libres (cuántas bicicletas disponibles tiene). Parque Norte debe aparecer con 0.',ini:"CREATE VIEW mapa AS\nSELECT e.nombre, COUNT(b.id_bici) AS libres\nFROM estacion e JOIN bicicleta b\n  ON b.id_estacion = e.id_estacion AND b.estado = 'disponible'\nGROUP BY e.nombre;",sol:"CREATE VIEW mapa AS\nSELECT e.nombre, COUNT(b.id_bici) AS libres\nFROM estacion e LEFT JOIN bicicleta b\n  ON b.id_estacion = e.id_estacion AND b.estado = 'disponible'\nGROUP BY e.nombre;",pista:'Cambia el tipo de JOIN para conservar todas las estaciones.',e:'Una estación vacía es la noticia más importante del mapa.',ver:'SELECT nombre, libres FROM mapa'},
{t:'Solo para el taller',guia:'Crea la vista pendientes con id_bici, modelo y falla de los reportes sin resolver.',ini:'CREATE VIEW pendientes AS\n',sol:'CREATE VIEW pendientes AS\nSELECT b.id_bici, b.modelo, r.falla\nFROM reporte r JOIN bicicleta b ON b.id_bici = r.id_bici\nWHERE r.resuelto = FALSE;',pista:'Une reporte con bicicleta y filtra resuelto = FALSE.',e:'El taller no necesita ver personas ni cobros.',ver:'SELECT id_bici, modelo, falla FROM pendientes'}])],
['Reto final','Arquitecta de datos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué permite crear un índice sin modificar la aplicación?','La independencia física','La independencia lógica','El navegador','La vista','El nivel físico cambia sin afectar a los superiores.'],
['En tres capas, un teléfono robado contiene la contraseña de la base:','No, la conoce solo el servidor de aplicaciones','Sí, siempre','Solo si es nuevo','Solo por la noche','Es una razón para no conectar clientes directo a la base.'],
['¿Qué es la instancia de una base?','Su contenido en un momento','Su lista de tablas','Su contraseña','Su fabricante','El esquema cambia poco; la instancia, todo el tiempo.'],
['¿Quién decide si usar un índice?','El planificador','El teclado','La vista','El usuario final','Compara costos estimados.'],
['¿Para qué sirve el registro de escritura anticipada?','Para no perder lo confirmado si hay un apagón','Para dibujar gráficas','Para crear cuentas','Para traducir SQL','Anota el cambio antes de modificar las tablas.'],
['25 equipos comparten la misma cuenta directa a la base. ¿Riesgo principal?','No se sabe quién hizo cada cosa y es difícil revocar','Que haya pocas mesas','Que el SQL sea corto','Que falten monitores','Una baja obliga a cambiar la clave en todos.']])]
] });
})(BD);
