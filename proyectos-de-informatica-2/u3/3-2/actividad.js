/* Actividad 3.2 · Menos páginas */
(({ actividad, calcular, consulta, clasificar, cuestionario, ordenar, simular, sql, barra }) => {
const I2=[['iu','(id_usuario, inicio)'],['ui','(inicio, id_usuario)'],['b','(id_bici, inicio)'],['o','(id_origen, inicio)'],['c','(costo)']];
const ix=(q,k,e,m)=>({t:q,e,nota:'Elige el índice que descarta más y entrega el orden pedido.',sol:{k},g:[['k','Índice',I2]],ver:s=>({filas:[['Columnas del índice',I2.find(x=>x[0]==s.k)[1],s.k==k,m]]})});
actividad({ id: "3.2", unidad: "Unidad III. Administración de bases de datos relacionales", tema: "Optimización de consultas y rendimiento", titulo: "Menos páginas",
  intro: "Una pantalla lee 9 346 páginas para mostrar diez renglones. Encuentra el trabajo inútil y elimínalo.",
  logro: "Lees un plan, ordenas las columnas de un índice y escribes condiciones que lo aprovechan.",
  niveles: [
['Señales del plan','Lectora de planes','Interpreta ocho señales.','Decide si la señal muestra un problema, un buen camino o falta de información.',clasificar(['Trabajo de más|Se lee lo que no sirve','Buen camino|Se llega directo','Falta información|El planificador se equivoca'],[
['Seq Scan … Rows Removed by Filter: 999950',0,'Leyó un millón y conservó 50.'],['Index Scan, Buffers: shared hit=13',1,'Tocó 13 páginas.'],['Estima 10 filas y aparecen 480 000.',2,'Conviene ejecutar ANALYZE.'],['Seq Scan sobre una tabla de 5 filas.',1,'En una tabla mínima, leerla toda es lo más barato.'],['Ordena 400 000 filas para entregar 10.',0,'Un índice en ese orden lo evita.'],['Se cargó un millón de filas y nadie actualizó las estadísticas.',2,'Las estimaciones describen la tabla vieja.'],['date(inicio) calculada en cada fila.',0,'La función oculta la columna al índice.'],['Index Only Scan, Heap Fetches: 0',1,'Todo salió del índice.']])],
['El directorio correcto','Arquitecta de índices','Elige el índice de cinco consultas.','Primero las columnas de igualdad; después, orden o rango.',simular([
ix('WHERE id_usuario = 4820 ORDER BY inicio DESC LIMIT 10','iu','Localiza a la persona y encuentra sus viajes ya ordenados.','¿Qué columna se compara con igual?'),
ix('WHERE id_bici = 7 ORDER BY inicio','b','Igualdad en id_bici y luego orden.','La condición habla de una bicicleta.'),
ix('WHERE id_origen = 4 AND inicio >= … AND inicio < …','o','Igualdad en la estación y rango en la fecha.','La estación se compara con igual; la fecha es un rango.'),
ix('ORDER BY costo DESC LIMIT 5','c','El índice se recorre al revés y entrega los cinco primeros.','Solo se pide un orden, sin filtro.'),
ix('WHERE inicio >= … AND inicio < … (toda la red, un día)','ui','El rango de fechas queda junto al principio.','La única condición es la fecha.')])],
['La cuenta del trabajo','Contadora de páginas','Resuelve cinco cálculos.','Una página mide 8 KB. Escribe solo el número.',calcular([
['Consultas por segundo','<p>Una consulta tarda <b>28</b> ms y un procesador atiende una a la vez.</p>','¿Cuántas caben completas en 1 000 ms?',35,'1 000 ÷ 28, y descarta la que no termina.','35 completas; en promedio, unas 36 por segundo.',1],
['Datos recorridos',barra('Páginas leídas',9346,9346,'9 346'),'¿Cuántos MB son? Usa 1 024 KB = 1 MB y redondea.',73,'9 346 × 8 ÷ 1 024','73 MB: la tabla entera para mostrar diez renglones.',.6],
['Lo útil','<p>De <b>1 000 000</b> de filas se conservaron <b>50</b>.</p>','¿Cuántas se leyeron para descartarlas?',999950,'Resta.','Es el número que aparece en Rows Removed by Filter.'],
['Una hora escondida','<p>Consulta de <b>40</b> ms que se ejecuta <b>90 000</b> veces al día.</p>','¿Cuántos segundos suma?',3600,'40 × 90 000 ÷ 1 000','3 600 segundos: una hora diaria.'],
['Después del índice','<p>Bajó de <b>9 346</b> a <b>13</b> páginas.</p>','¿Cuántas veces menos lee? Redondea.',719,'9 346 ÷ 13','Unas 719 veces menos lectura con el mismo equipo.',1]])],
['Reescribe y comprueba','Cirujana de consultas','Mejora tres instrucciones.','El resultado debe ser idéntico; lo que cambia es el camino.',sql([
{t:'Descubre la columna',guia:"Suma el costo de los viajes que empezaron el 5 de octubre de 2026, sin aplicar una función a inicio.",ini:"SELECT SUM(costo) FROM viaje\nWHERE date(inicio) = '2026-10-05';",sol:"SELECT SUM(costo) FROM viaje WHERE inicio >= '2026-10-05' AND inicio < '2026-10-06';",pista:"inicio >= '2026-10-05' AND inicio < '2026-10-06'",e:'59 pesos, ahora con una condición que puede usar un índice.',usa:[[/^(?![\s\S]*(date\s*\(|substr\s*\(|like))/i,'El total es correcto, pero la función o el LIKE sigue ocultando la columna. Escribe un rango.'],[/inicio\s*(>=|<|between)/i,'Compara inicio con un rango.']]},
{t:'El índice del historial',guia:'Crea el índice historial sobre viaje para buscar por persona y ordenar por fecha.',ini:'CREATE INDEX historial ON viaje (inicio, id_usuario);',sol:'CREATE INDEX historial ON viaje (id_usuario, inicio);',pista:'Primero la columna que se compara con igual.',e:'Con el orden contrario, la persona quedaría dispersa por todas las fechas.',ver:"SELECT group_concat(name) FROM pragma_index_info('historial')"},
{t:'Un índice sobre la expresión',guia:"La portada busca con LOWER(zona) = 'centro'. Crea el índice zona_min sobre esa expresión en estacion.",ini:'CREATE INDEX zona_min ON estacion (zona);',sol:'CREATE INDEX zona_min ON estacion (LOWER(zona));',pista:'Dentro del paréntesis escribe LOWER(zona).',e:'El índice guarda justo lo que la consulta compara.',ver:"SELECT name FROM sqlite_master WHERE type='index' AND name='zona_min' AND lower(sql) LIKE '%lower%zona%'"}])],
['Reto final','Optimizadora','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Por qué las páginas leídas son una medida estable?','No dependen de qué tan ocupado esté el equipo','Siempre son 13','Las decide el usuario','No cambian con un índice','El tiempo varía entre ejecuciones; el trabajo, casi no.'],
['Crear once índices sin leer el plan provocó:','Escrituras más lentas y la misma lectura','Lecturas instantáneas','Menos espacio usado','Más seguridad','Cada índice se actualiza en cada escritura.'],
['VACUUM dejó la tabla en 110 MB porque:','Marca el espacio para reutilizarlo, no encoge el archivo','Falló','Borró filas vigentes','No había filas muertas','REPACK sí la compactó.'],
['¿Qué consulta se atiende primero?','La que suma más tiempo total','La más larga de escribir','La más nueva','La que usa más tablas','Importan el tiempo y la frecuencia.'],
['En producción, CREATE INDEX CONCURRENTLY sirve para:','No detener las escrituras','Ahorrar disco','Crear dos índices','Evitar permisos','Tarda más, pero el servicio sigue.'],
['Una mejora se demuestra con:','El plan anterior y el nuevo, con el mismo resultado','Una opinión','Un servidor mayor','Un índice más','Si el resultado cambia, no es una mejora.']])]
] });
})(BD);
