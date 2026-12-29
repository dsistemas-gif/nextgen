/* Actividad 2.1 · Cazador de sustantivos */
(({ actividad, clasificar, cuestionario, encontrar, lineas }) => {
actividad({ id: "2.1", unidad: "Unidad II. Modelo Entidad-Relación", tema: "Conceptos básicos del modelo Entidad-Relación: entidades, atributos y relaciones", titulo: "Cazador de sustantivos",
  intro: "Escucha a tres dueños de negocio y convierte sus palabras en entidades, atributos y relaciones.",
  logro: "Traduces una entrevista en un modelo y sabes dónde vive cada dato.",
  niveles: [
['Caza en la entrevista','Cazador de sustantivos','Clasifica doce palabras de un taller de bicicletas.','«Los ciclistas traen su bicicleta. Un mecánico la repara y cambia refacciones. Anotamos fecha, color, rodada y cuántas piezas usó. El local es azul».',clasificar(['Entidad|Tiene datos propios y muchos casos','Atributo|Es un valor que describe','Relación|Es un verbo que une','Descartar|El negocio no necesita guardarlo'],[
['Ciclista',0,'Hay muchos y cada uno tiene nombre y teléfono.'],
['Bicicleta',0,'Cada una tiene marca, color y rodada.'],
['Color de la bicicleta',1,'Es un valor de la bicicleta.'],
['Trae',2,'Une al ciclista con su bicicleta.'],
['El local es azul',3,'No ayuda a contestar ninguna pregunta del taller.'],
['Reparación',0,'Tiene fecha, costo y mecánico. Es una entidad sin cuerpo.'],
['Rodada',1,'Describe a la bicicleta.'],
['Mecánico',0,'Interesa saber quién reparó y cuánto trabajó.'],
['Usa refacciones',2,'Une la reparación con las piezas.'],
['Fecha de la reparación',1,'Describe a la reparación.'],
['Refacción',0,'Tiene clave, nombre y precio.'],
['El dueño tomó café',3,'Es parte de la charla, no del negocio.']])],
['¿Dónde vive el dato?','Buena puntería','Coloca nueve datos en su lugar.','Pregunta de qué depende el dato. Si depende de la pareja, pertenece a la relación.',clasificar(['En la bicicleta|No cambia con cada visita','En la reparación|Propio de esa visita','En la refacción|Propio de la pieza','En la relación usa|Depende de la reparación y la pieza'],[
['Número de serie del cuadro',0,'Acompaña a la bicicleta toda su vida.'],
['Cuántas cámaras se cambiaron ese día',3,'Depende de la reparación y de la pieza a la vez.'],
['Kilometraje al llegar',1,'Cambia en cada visita y así se conserva el historial.'],
['Nombre de la pieza',2,'Es igual en todas las reparaciones.'],
['Diagnóstico',1,'Se escribe en cada visita.'],
['Precio que se cobró por esa pieza ese día',3,'Es propio de esa pieza en esa reparación.'],
['Marca',0,'Describe a la bicicleta.'],
['Precio de lista actual',2,'Es el precio vigente de la pieza.'],
['Fecha de entrega',1,'Pertenece a la visita.']])],
['Revisión de modelos','Ojo de analista','Encuentra seis errores en dos modelos.','Cada línea describe una parte del modelo. Toca las que tengan un error.',encontrar([
{t:'Modelo de una biblioteca',html:lineas(['ENTIDAD libro: id_libro, título, páginas','a:ENTIDAD título: título','ENTIDAD persona: id_persona, nombre, correo','b:ENTIDAD préstamo: fecha_salida, fecha_regreso','persona REALIZA préstamo','c:préstamo LIBRO','préstamo INCLUYE ejemplar']),fallas:{a:{n:'Atributo disfrazado de entidad',e:'El título solo es un valor del libro. No tiene características propias.'},b:{n:'Falta el identificador',e:'Puede haber varios préstamos el mismo día. Se necesita algo que los distinga.'},c:{n:'Relación sin verbo',e:'Nadie sabe leerla. Una relación se nombra con un verbo.'}},bien:'Esa línea está bien planteada.'},
{t:'Modelo de un gimnasio',html:lineas(['ENTIDAD socio: id_socio, nombre','a:ENTIDAD gimnasio: nombre, domicilio del único local','ENTIDAD clase: id_clase, nombre, cupo','b:clase tiene el atributo hora_de_llegada_del_socio','socio ASISTE A clase, con fecha','c:ENTIDAD Ana: nombre, peso']),fallas:{a:{n:'Entidad de una sola fila',e:'Si solo existe un local, no hay nada que distinguir.'},b:{n:'Dato en el lugar equivocado',e:'La llegada depende del socio y de la clase. Pertenece a la relación.'},c:{n:'Instancia en lugar de tipo',e:'Ana es un caso de la entidad socio, no una entidad.'}},bien:'Esa línea está bien planteada.'}])],
['Reto final','Modelista','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En una escuela, «Matemáticas I» es:','Una instancia de la entidad materia','Un tipo de entidad','Un atributo de alumno','Una relación','Materia es el tipo. Matemáticas I es uno de sus casos.'],
['¿Cuál es una entidad débil?','El asiento 12 de un autobús','El autobús','El conductor','La ruta','El número 12 se repite en todos los autobuses. Solo se identifica junto con el suyo.'],
['La palabra «ciudad» sería entidad si:','Se guarda el costo de envío de cada ciudad','Es un texto corto','Aparece en mayúsculas','Hay pocos clientes','Si tiene características propias que interesan, deja de ser un simple valor.'],
['¿Dónde se guarda la calificación de un alumno en una materia?','En la relación entre alumno y materia','En alumno','En materia','En la escuela','Un alumno tiene muchas calificaciones y una materia también. Depende de la pareja.'],
['¿Cuál es una regla de negocio?','Todo préstamo dura como máximo siete días','El sistema usa MySQL','La pantalla es roja','El archivo pesa 2 MB','Limita los datos y proviene de cómo trabaja la organización.'],
['¿Cómo se comprueba que un modelo sirve?','Se recorre con las preguntas del negocio','Se cuentan sus entidades','Se compara con otro negocio','Se imprime en grande','Si una pregunta importante no puede contestarse, falta algo.']])]
] });
})(BD);
