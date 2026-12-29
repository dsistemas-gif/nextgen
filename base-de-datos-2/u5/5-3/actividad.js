/* Actividad 5.3 · Tres consolas */
(({ actividad, consulta, clasificar, cuestionario, carrera, consola }) => {
const LIB={libro:[{_id:101,titulo:'Mareas de sal',categoria:'Novela',precio:220,existencia:12,etiquetas:['mar','familia']},{_id:102,titulo:'Átomos en casa',categoria:'Ciencia',precio:310,existencia:5},{_id:103,titulo:'SQL sin miedo',categoria:'Tecnología',precio:450,existencia:8,formato:{tipo:'digital',mb:14}},{_id:105,titulo:'Redes para todos',categoria:'Tecnología',precio:390,existencia:3},{_id:106,titulo:'Cielo profundo',categoria:'Ciencia',precio:275,existencia:7,formato:{tipo:'digital',mb:22},etiquetas:['espacio']}]};
actividad({ id: "5.3", unidad: "Unidad V. Bases de datos NoSQL", tema: "Ejemplos de SGBD NoSQL: MongoDB, Cassandra, Redis", titulo: "Tres consolas",
  intro: "Tres consolas en tu navegador: guarda sesiones en Redis, busca en MongoDB y pregunta bien en Cassandra.",
  logro: "Escribes comandos básicos de Redis y MongoDB y reconoces qué consultas acepta Cassandra.",
  niveles: [
['Consola de Redis','Operadora de Redis','Escribe comandos en una consola de práctica.','La consola imita los comandos del libro y no se conecta a ningún servidor. Un comando por renglón.',consola([
{motor:'redis',t:'Sesión de 30 minutos',guia:'Guarda en la clave sesion:9b1c el valor iris, con vencimiento de 1800 segundos.',ini:'SET sesion:9b1c iris',sol:'SET sesion:9b1c iris EX 1800',pista:'EX y los segundos van al final del SET.',e:'La sesión se borrará sola. Nadie tiene que programar la limpieza.'},
{motor:'redis',t:'El carrito de Luis',guia:'En el hash carrito:2 ya hay una pieza del libro 103. Agrega 2 piezas del 105, suma 1 pieza al 103 y muestra todo el carrito.',previo:'HSET carrito:2 103 1',sol:'HSET carrito:2 105 2\nHINCRBY carrito:2 103 1\nHGETALL carrito:2',pista:'HSET para agregar, HINCRBY para sumar y HGETALL para mostrar.',e:'Todo el carrito vive en una sola clave.',salida:true},
{motor:'redis',t:'¿Quién llegó primero?',guia:'La caja 1 ya apartó la oferta. Intenta apartar oferta:103 para caja2 solo si no existe, por 30 segundos.',previo:'SET oferta:103 caja1 NX EX 30',sol:'SET oferta:103 caja2 NX EX 30',pista:'Es el mismo comando que usó la caja 1, con su nombre.',e:'Respondió (nil): la clave ya existía. NX resuelve la carrera sin bloqueos.',usa:[[/\bNX\b/i,'Usa NX para no quitarle el lugar a la caja 1.']],salida:true},
{motor:'redis',t:'Los más vistos',guia:'En el conjunto ordenado vistos, suma 5 puntos al miembro 106 y muestra los dos primeros lugares con sus puntos.',previo:'ZADD vistos 12 103\nZADD vistos 9 101\nZADD vistos 8 106',sol:'ZINCRBY vistos 5 106\nZREVRANGE vistos 0 1 WITHSCORES',pista:'ZINCRBY clave puntos miembro. Después ZREVRANGE vistos 0 1 WITHSCORES.',e:'El 106 pasó al primer lugar con 13. La clasificación se mantiene ordenada sola.',salida:true}])],
['Consola de MongoDB','Buscadora de documentos','Consulta y cambia documentos.','Escribe la instrucción completa: db.libro.find({ … }).',consola([
{motor:'mongo',t:'Categoría y precio',guia:'Encuentra los libros de Tecnología con precio menor que 400.',previo:LIB,ini:'db.libro.find({ categoria: "Tecnología" })',sol:'db.libro.find({ categoria: "Tecnología", precio: { $lt: 400 } })',pista:'Agrega precio: { $lt: 400 } dentro del mismo filtro.',e:'Dos condiciones separadas por coma significan «y».'},
{motor:'mongo',t:'Solo lo necesario',guia:'De los libros digitales (formato.tipo), muestra solo titulo y precio, sin _id.',previo:LIB,ini:'',sol:'db.libro.find({ "formato.tipo": "digital" }, { titulo: 1, precio: 1, _id: 0 })',pista:'El campo interno va entre comillas: "formato.tipo". La segunda parte elige los campos.',e:'Los documentos sin formato simplemente no cumplen el filtro.'},
{motor:'mongo',t:'Los más caros',guia:'Muestra los dos libros de mayor precio, del más caro al más barato.',previo:LIB,ini:'db.libro.find({})',sol:'db.libro.find({}).sort({ precio: -1 }).limit(2)',pista:'sort con -1 ordena de mayor a menor.',e:'Primero se ordena y después se corta.',orden:true},
{motor:'mongo',t:'Vende uno, si hay',guia:'Descuenta 1 a la existencia del libro 103, solo si su existencia es mayor que 0.',previo:LIB,ini:'db.libro.updateOne({ _id: 103 }, { })',sol:'db.libro.updateOne({ _id: 103, existencia: { $gt: 0 } }, { $inc: { existencia: -1 } })',pista:'$inc con -1, y la condición $gt en el filtro.',e:'La comprobación y el cambio ocurren en un solo paso, como en 1.3.',usa:[[/\$inc/,'Usa $inc para que la base calcule.'],[/\$gte?\s*:/,'Agrega la condición de existencia al filtro.']]}])],
['Pregúntale bien a Cassandra','Traductor de CQL','Decide qué consultas acepta.','Tabla: PRIMARY KEY ((sensor, dia), hora), con hora descendente.',clasificar(['La acepta|Usa la partición completa','La rechaza|Exigiría abrir muchas particiones'],[
["WHERE sensor = 'bodega' AND dia = '2026-10-05'",0,'Una partición.'],
['WHERE grados > 23',1,'grados no forma parte de la clave.'],
["WHERE sensor = 'bodega' AND dia = '2026-10-05' AND hora >= '08:00'",0,'Un tramo ordenado de una partición.'],
["WHERE sensor = 'bodega'",1,'Falta dia: la partición necesita las dos columnas.'],
["WHERE dia = '2026-10-05' AND hora = '09:00'",1,'Falta el sensor.'],
["WHERE sensor = 'sala' AND dia = '2026-10-05' LIMIT 1",0,'Devuelve la lectura más reciente.'],
["WHERE sensor = 'bodega' AND dia = '2026-10-05' AND grados > 23",1,'grados no es parte de la clave. Se crea otra tabla o se filtra en el programa.'],
["WHERE sensor = 'bodega' AND dia IN ('2026-10-05', '2026-10-06')",0,'Dos particiones conocidas.']])],
['Reto final','Políglota de datos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Dónde vive principalmente la información de Redis?','En memoria','En papel','En el navegador','Solo en disco','Por eso responde rápido y su tamaño es limitado.'],
['Insertar dos veces la misma clave en Cassandra:','Reemplaza la fila sin avisar','Da error 1062','Crea dos filas','Borra la tabla','Una inserción también actualiza.'],
['Cassandra sugiere ALLOW FILTERING. Conviene:','Pensar en una tabla para esa pregunta','Agregarlo siempre','Reiniciar','Cambiar a Redis','Es la señal de un diseño que no previó la consulta.'],
['Los boletos pagados deben guardarse en:','Una base durable','Una caché sin persistencia','La memoria del navegador','Un archivo temporal','El apartado sí puede vivir en Redis con vencimiento.'],
['¿Qué ventaja da updateOne con $inc?','El servidor calcula con el valor vigente','Es más corto','Crea una copia','Evita el filtro','No hay lectura y escritura separadas.'],
['TTL -1 en Redis significa que la clave:','Existe y no vence','No existe','Venció ayer','Tiene error','-2 indica que no existe.']])]
] });
})(BD);
