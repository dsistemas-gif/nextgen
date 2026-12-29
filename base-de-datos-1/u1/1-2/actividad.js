/* Actividad 1.2 · Museo de los datos */
(({ actividad, consulta, clasificar, cuestionario, ordenar, simular }) => {
actividad({ id: "1.2", unidad: "Unidad I. Introducción a las bases de datos y los SGBD", tema: "Evolución y tipos de bases de datos", titulo: "Museo de los datos",
  intro: "Recorre seis décadas de bases de datos y aprende a elegir la adecuada para cada negocio.",
  logro: "Ubicas cada tipo de base de datos en su época y eliges con argumentos.",
  niveles: [
['Línea del tiempo','Cronista','Ordena dos secuencias históricas.','Toca el hecho más antiguo y continúa hasta el más reciente.',ordenar([
['La historia larga','Años sesenta','Hoy','Piensa qué necesitaba existir antes. SQL no pudo aparecer antes que las tablas.',[['Bases jerárquicas como IMS','Organizaban los datos en forma de árbol, con un solo padre por hijo.'],['Codd publica el modelo relacional','Fue en 1970. Separó qué se pide de cómo se localiza.'],['Nace SEQUEL, antecesor de SQL','Se presentó en 1974 en IBM.'],['Oracle vende el primer producto comercial con SQL','Ocurrió en 1979.'],['Se difunde el movimiento NoSQL','Desde 2009 responde a sitios con millones de usuarios.']]],
['Los problemas que empujaron cada cambio','Primer problema','Último problema','Primero hubo que guardar, luego preguntar con facilidad y después crecer.',[['Los archivos sueltos se contradicen','Dio origen a las primeras bases de datos.'],['Hay que conocer el camino físico de cada dato','El modelo relacional ocultó ese camino.'],['Un solo servidor ya no alcanza','NoSQL facilitó repartir los datos.'],['Hay que buscar por significado y no por palabra exacta','Las bases vectoriales comparan listas de números.']]]])],
['Relaciona tipo y uso','Coleccionista','Asigna diez situaciones a su tipo.','Fíjate en la forma de los datos y en la pregunta que se hará.',clasificar(['Relacional|Tablas con reglas','Documental|Documentos de forma variable','Clave-valor|Un dato por su clave','De grafos|Nodos y conexiones','Vectorial|Búsqueda por parecido'],[
['Facturas que deben cuadrar al centavo',0,'Hay dinero y reglas estrictas entre tablas.'],
['Fichas de productos con características distintas cada una',1,'Una lámpara y una camisa no comparten campos.'],
['Sesión de un usuario que caduca en una hora',2,'Se busca por su clave y dura poco.'],
['Rutas de contagio entre personas',3,'Lo importante son las conexiones.'],
['Encontrar fotos parecidas a una foto',4,'Se comparan vectores, no palabras.'],
['Calificaciones, alumnos y materias',0,'Son datos con relaciones y reglas claras.'],
['Contador de visitas de cada página',2,'Una clave por página y un número.'],
['Quién conoce a quién en una red profesional',3,'Se recorren enlaces de varios pasos.'],
['Respuestas de formularios que cambian cada mes',1,'La forma varía de un documento a otro.'],
['Hallar párrafos que hablen de lo mismo con otras palabras',4,'El significado se representa con vectores.']])],
['Asesora a cuatro negocios','Consultoría','Elige tipo y cantidad de sistemas.','Elige el tipo principal y cuántos sistemas conviene administrar. Observa el costo.',simular([
['Consultorio con agenda, pacientes y cobros',0,1,'Hay reglas entre paciente, cita y pago. Un solo sistema relacional basta.','Tres personas atienden el negocio y nadie es especialista.'],
['Videojuego que guarda la partida de cada jugador',2,1,'Se lee y escribe siempre por la clave del jugador, muy rápido.','Dos millones de jugadores. Cada partida se consulta solo por su clave.'],
['Tienda en línea grande con cobros y carritos',0,2,'Lo relacional cobra y lo rápido guarda carritos. Dos sistemas se justifican por el volumen.','Tiene equipo técnico propio, 80 000 pedidos diarios y carritos que caducan en horas.'],
['Investigación de fraude entre cuentas conectadas',3,1,'La pregunta es quién se conecta con quién, a varios pasos de distancia.','Se buscan cadenas de transferencias entre cuentas.']
].map(([t,tipo,n,e,nota])=>({t,nota,e,sol:{t:'k'+tipo,n:'n'+n},g:[['t','Tipo principal',[['k0','Relacional'],['k1','Documental'],['k2','Clave-valor'],['k3','De grafos']]],['n','¿Cuántos sistemas?',[['n1','Uno'],['n2','Dos, uno para cada tarea'],['n3','Uno distinto por cada módulo','Cinco módulos']]]],ver:s=>{const c={n1:1,n2:2,n3:5}[s.n];return{filas:[['Respaldos que vigilar',c],['¿El tipo responde la pregunta principal?',s.t=='k'+tipo?'Sí':'No',s.t=='k'+tipo,'Relee la nota: ¿hay reglas y dinero, una clave única o conexiones?'],['¿La cantidad se justifica?',c==n?'Sí':'No',c==n,c>n?'Son más sistemas de los que el negocio necesita o puede cuidar.':'Con ese volumen y esos usos, un solo sistema mezcla cargas muy distintas.']]}}})))],
['Reto final','Historia dominada','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué diferencia al modelo de red del jerárquico?','Un registro puede tener varios padres','Usa tablas','No guarda relaciones','Solo funciona por internet','En el jerárquico cada hijo tiene un solo padre. El de red permitió varios.'],
['¿Qué es la independencia de los datos?','Poder cambiar cómo se guardan sin reescribir los programas','Que cada persona tenga su copia','Que los datos no tengan dueño','Que no haya relaciones','El sistema se encarga del camino físico, y los programas solo dicen qué quieren.'],
['Una base que guarda documentos y también tablas indica que:','Las fronteras entre tipos se mezclan','Está mal diseñada','Es jerárquica','No puede usar SQL','MySQL y PostgreSQL guardan documentos JSON, y varios NoSQL adoptaron lenguajes parecidos a SQL.'],
['¿Qué significa escalar horizontalmente?','Repartir la carga entre más servidores','Comprar un servidor con más memoria','Agregar columnas','Ordenar las filas','Más equipos es horizontal. Un equipo más potente es vertical.'],
['Un negocio pequeño quiere cinco tipos de bases «por si acaso». ¿Qué conviene recordar?','Cada sistema necesita respaldo, actualización y personal','Cinco siempre es mejor que una','NoSQL es gratis','Se pueden mezclar sin costo','La combinación de tipos se paga con administración. Se justifica solo si resuelve algo.'],
['¿Cuál es la mejor razón para elegir un tipo de base?','La forma de los datos, sus reglas y las preguntas','La popularidad en redes','Que sea la más nueva','Que no use SQL','La elección parte del problema. La moda no guarda relación con él.']])]
] });
})(BD);
