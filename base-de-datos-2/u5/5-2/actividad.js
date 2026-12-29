/* Actividad 5.2 · Cuatro formas de guardar */
(({ actividad, consulta, clasificar, cuestionario, simular, encontrar, ficha, lineas }) => {
const CP={s:['(sensor), hora','Una partición por sensor que crece sin límite',s=>1,0],sd:['(sensor, día), hora','1 440 lecturas por partición',s=>1,1],h:['(hora)','Cada lectura en su partición',s=>1440,1],d:['(día), hora','Todos los sensores del día en un solo nodo',s=>1,0]};
actividad({ id: "5.2", unidad: "Unidad V. Bases de datos NoSQL", tema: "Modelos de bases de datos NoSQL: clave-valor, documentos, columnas, grafos", titulo: "Cuatro formas de guardar",
  intro: "Dale cuatro formas distintas al mismo dato y descubre qué pregunta contesta cada una.",
  logro: "Eliges entre incrustar y referenciar, diseñas claves de partición y detectas documentos defectuosos.",
  niveles: [
['Modelo a la medida','Sastre de datos','Asigna un modelo a nueve necesidades.','Fíjate en la pregunta que se hará más veces.',clasificar(['Clave-valor|Una clave exacta','Documentos|Todo el objeto junto','Columnas anchas|Partición y tramo','Grafos|Caminos y vecinos'],[
['¿Quién es el dueño de la sesión 7f3a?',0,'Una clave, un valor.'],
['Muéstrame la ficha completa de este producto.',1,'Se lee entero de una vez.'],
['Lecturas del sensor de bodega entre las 8 y las 10.',2,'Una partición y un tramo ordenado.'],
['¿Qué cuentas comparten teléfono y domicilio con esta?',3,'Detección de fraude por relaciones.'],
['Los últimos 50 mensajes de una conversación.',2,'La conversación es la partición y la hora, el orden.'],
['¿Cuántos intentos lleva esta dirección en el último minuto?',0,'Un contador con vencimiento.'],
['Artículo de revista con secciones, fotos y autores.',1,'Estructura propia y anidada.'],
['La ruta más corta entre dos estaciones.',3,'Se recorren conexiones.'],
['Perfil de usuario con preferencias distintas en cada persona.',1,'Los campos varían.']])],
['Adentro o aparte','Diseñadora de documentos','Decide ocho casos.','Se incrusta lo que se lee junto, pertenece a uno y crece poco.',clasificar(['Incrustar|Dentro del documento','Referenciar|En otra colección'],[
['Las tres fotos de un producto.',0,'Pocas, propias y siempre visibles.'],
['Las 80 000 reseñas de un libro famoso.',1,'Crecen sin límite. Dentro quedan solo unas recientes.'],
['El domicilio de envío de un pedido.',0,'Pertenece a ese pedido y no debe cambiar.'],
['Los datos de una editorial que comparten 5 000 libros y cambian seguido.',1,'Es compartido: una copia evita contradicciones.'],
['Los ingredientes de una receta.',0,'Se leen con ella y son pocos.'],
['Los comentarios de una transmisión con miles por minuto.',1,'El documento crecería hasta el límite de 16 MB.'],
['La configuración de pantalla de un usuario.',0,'Uno a uno y pequeña.'],
['El chef que firma 9 000 recetas y puede cambiar de nombre.',1,'Copiarlo obligaría a actualizar 9 000 documentos.']])],
['La clave que reparte','Cartero de particiones','Elige la clave de partición de tres tablas.','Pregunta fija: lecturas de un sensor en un día. Un sensor envía una lectura por minuto durante años.',simular([
{t:'Lecturas por sensor y día',nota:'Busca una sola partición por consulta y un tamaño que no crezca sin límite.',e:'Una partición de 1 440 filas, ya ordenada por hora.',sol:{k:'sd'},g:[['k','PRIMARY KEY',Object.entries(CP).map(([k,v])=>[k,v[0]])]],ver:s=>{const c=CP[s.k];return{filas:[['Particiones que abre la consulta',String(c[2]())],['Qué ocurre',c[1]],['¿Buena clave?',s.k=='sd'?'Sí':'No',s.k=='sd',s.k=='s'?'Después de años, una partición tendría millones de filas.':s.k=='h'?'Habría que abrir 1 440 particiones.':'Un nodo recibiría todas las escrituras del día.']]}}},
{t:'Mensajes de una conversación',nota:'Pregunta fija: los últimos mensajes de un grupo. Hay grupos con millones de mensajes.',e:'La conversación localiza, el mes limita el tamaño y la fecha ordena.',sol:{k:'b'},g:[['k','PRIMARY KEY',[['a','(usuario), fecha'],['b','(conversación, mes), fecha'],['c','(mensaje)']]]],ver:s=>({filas:[['¿Los mensajes del grupo están juntos?',s.k=='b'?'Sí':'No',s.k=='b',s.k=='a'?'Quedan separados por autor.':'Cada mensaje queda en su propia partición.'],['¿Tamaño controlado?',s.k=='a'?'No':'Sí']]})},
{t:'Pedidos de un cliente',nota:'Pregunta fija: historial de un cliente, del más reciente al más antiguo. Un cliente hace unas decenas de pedidos.',e:'Pocas filas por cliente: no hace falta dividir más.',sol:{k:'a'},g:[['k','PRIMARY KEY',[['a','(cliente), fecha DESC'],['b','(estado), fecha DESC'],['c','(cliente, minuto), fecha DESC']]]],ver:s=>({filas:[['¿Una consulta, una partición?',s.k=='a'?'Sí':'No',s.k=='a',s.k=='b'?'Mezcla a todos los clientes y deja casi todo en «entregado».':'Dividir por minuto dispersa pocos pedidos en muchas particiones.']]})}])],
['Documentos enfermos','Doctora de documentos','Encuentra los defectos de dos documentos.','Toca las líneas mal diseñadas.',encontrar([
{t:'Un libro en la colección libro',html:lineas(['{ "_id": 103,','a:  "precio": "450 pesos",','  "titulo": "SQL sin miedo",','b:  "reseñas": [ … 80 000 elementos … ],','  "resumen": { "total": 80000, "promedio": 4.6 },','c:  "tarjeta_cliente": "4111 1111 1111 1111" }']),fallas:{a:{n:'Número guardado como texto',e:'No se puede comparar ni sumar. Se guarda 450 y la moneda aparte.'},b:{n:'Lista sin límite',e:'Cada lectura carga todo y se acerca al máximo de 16 MB.'},c:{n:'Dato sensible fuera de lugar',e:'No pertenece al libro y nunca debe guardarse así.'}},bien:'Este campo está bien.'},
{t:'Tres documentos de la misma colección',html:lineas(['{ "_id": 1, "nombre": "Ana", "ciudad": "Monterrey" }','a:{ "_id": 2, "Nombre": "Luis", "ciudad": "Saltillo" }','{ "_id": 3, "nombre": "Marta", "ciudad": "Monterrey", "alergias": ["nuez"] }','b:{ "_id": 4, "nombre": "Iván", "ciudad": { "n": "Puebla" } }']),fallas:{a:{n:'Otro nombre para el mismo campo',e:'Nombre y nombre son distintos. La búsqueda no encontrará a Luis.'},b:{n:'El mismo campo con otra forma',e:'Buscar ciudad: "Puebla" no lo encuentra.'}},bien:'Tener un campo adicional es válido en un esquema flexible.'}])],
['Reto final','Arquitecta de modelos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En NoSQL, el diseño comienza por:','Las consultas que se harán','La tercera forma normal','El logotipo','El tamaño del disco','Primero las preguntas y luego la forma.'],
['¿Qué decide la clave de partición?','En qué servidor viven las filas','El color del nodo','El idioma','La contraseña','La de agrupación decide el orden interno.'],
['Un almacén clave-valor es mala idea si:','Necesitas buscar por contenido','Conoces la clave','El dato caduca','Es una sesión','Sin la clave no hay forma directa de encontrarlo.'],
['Límite de un documento en MongoDB:','16 MB','1 KB','16 GB','No existe','Por eso las listas sin límite se guardan aparte.'],
['¿Cuándo es correcto copiar un dato que puede cambiar?','Cuando importa el valor de aquel momento','Siempre','Nunca','Cuando sobra disco','Por ejemplo, el domicilio al que ya se envió.'],
['Columnas anchas y almacén columnar son:','Cosas distintas','Sinónimos','Tipos de grafo','Versiones de Redis','El columnar guarda juntos los valores de cada columna para análisis.']])]
] });
})(BD);
