/* Actividad 2.2 · Mesa de diseño */
(({ actividad, COLIBRI, clasificar, cuestionario, simular, dos, encontrar, ficha, sql, cliente }) => {
actividad({ id: "2.2", unidad: "Unidad II. Bases de datos y SQL", tema: "Diseño de Bases de Datos.", titulo: "Mesa de diseño",
  intro: "Escucha a tres clientes, descubre sus relaciones y repara tablas que prometen dolores de cabeza.",
  logro: "Pasas de un relato a un diseño con cada dato en su lugar.",
  niveles: [
['¿Uno o muchos?','Lectora de relaciones','Clasifica ocho relaciones.','Pregunta en los dos sentidos antes de responder.',clasificar(['Uno a uno|Una pareja','Uno a muchos|Clave foránea del lado de muchos','Muchos a muchos|Necesita tabla intermedia'],[
['Una campaña y sus prospectos registrados',1,'Cada registro pertenece a una campaña.'],
['Prospectos y etiquetas',2,'Una persona tiene varias etiquetas y cada etiqueta, varias personas.'],
['Un usuario y su configuración de pantalla',0,'Cada quien tiene una sola.'],
['Estudiantes y materias',2,'La tabla intermedia puede guardar la calificación.'],
['Un cliente y sus facturas',1,'La factura lleva la clave del cliente.'],
['Productos y pedidos',2,'El renglón del pedido es la tabla intermedia.'],
['Una sucursal y sus empleados, si cada quien trabaja en una',1,'La clave de la sucursal va en empleado.'],
['Un empleado y su credencial vigente',0,'Una credencial por persona.']])],
['Tablas enfermas','Cirujana de tablas','Encuentra los defectos de dos tablas.','Toca las columnas o datos que causarán problemas.',encontrar([
{t:'Tabla prospecto de un sistema anterior',html:ficha([['id','nombre','a:etiquetas','b:telefono1, telefono2','c:nombre_campana'],['1','Ana','a:cliente,mayoreo','b:81..., vacío','c:Feria del café'],['2','Luis','a:estudiante','b:844..., vacío','c:Feria del cafe']]),fallas:{a:{n:'Varios valores en una casilla',e:'No se puede validar ni buscar bien. Va en una tabla intermedia.'},b:{n:'Columnas repetidas',e:'¿Y si alguien tiene tres teléfonos? Conviene una tabla aparte.'},c:{n:'Dato que pertenece a otra tabla',e:'Ya hay dos formas de escribir la misma campaña. Usa id_campana.'}},bien:'Esta columna sí describe a la persona.'},
{t:'Tabla pago',html:ficha([['id_pago','a:monto FLOAT','fecha DATE','b:ciudad_sucursal','id_cliente'],['1','a:0.1 + 0.2','2026-10-01','b:Monterrey','7']]),fallas:{a:{n:'Dinero en FLOAT',e:'Guarda aproximaciones. Usa DECIMAL(10,2).'},b:{n:'Depende de la sucursal',e:'Si la sucursal se muda habrá contradicciones. Basta su clave.'}},bien:'Está en su lugar y con el tipo correcto.'}])],
['Une dos mundos','Constructora de puentes','Crea y usa la tabla intermedia.','Trabaja con la base de Colibrí.',sql([
{t:'Campañas y ciudades',guia:'Una campaña llega a varias ciudades y una ciudad recibe varias campañas. La tabla ciudad ya existe. Crea campana_ciudad con las dos claves, clave primaria compuesta y ambas claves foráneas.',base:COLIBRI+"CREATE TABLE ciudad (id_ciudad INTEGER PRIMARY KEY, nombre TEXT NOT NULL UNIQUE); INSERT INTO ciudad VALUES (1,'Monterrey'),(2,'Saltillo');",ini:'CREATE TABLE campana_ciudad (\n  id_campana INT NOT NULL,\n  id_ciudad INT NOT NULL );',sol:'CREATE TABLE campana_ciudad (\n  id_campana INT NOT NULL,\n  id_ciudad INT NOT NULL,\n  PRIMARY KEY (id_campana, id_ciudad),\n  FOREIGN KEY (id_campana) REFERENCES campana(id_campana),\n  FOREIGN KEY (id_ciudad) REFERENCES ciudad(id_ciudad) );',pista:'PRIMARY KEY (id_campana, id_ciudad) impide repetir la pareja.',e:'La pareja identifica a la fila: no hace falta otra columna.',pruebas:[['Acepta Posada en Saltillo','INSERT INTO campana_ciudad VALUES (4,2)',false],['Rechaza la misma pareja','INSERT INTO campana_ciudad VALUES (4,2)',true],['Rechaza la campaña 77','INSERT INTO campana_ciudad VALUES (77,1)',true],['Rechaza la ciudad 50','INSERT INTO campana_ciudad VALUES (1,50)',true]]},
{t:'¿Quiénes son de mayoreo?',guia:'Muestra el nombre de los prospectos con la etiqueta mayoreo. Necesitas unir tres tablas.',ini:"SELECT p.nombre\nFROM prospecto p\n",sol:"SELECT p.nombre\nFROM prospecto p\nJOIN prospecto_etiqueta pe ON pe.id_prospecto = p.id_prospecto\nJOIN etiqueta e ON e.id_etiqueta = pe.id_etiqueta\nWHERE e.nombre = 'mayoreo';",pista:'Pasa por la tabla intermedia: prospecto, prospecto_etiqueta y etiqueta.',e:'Si puedes responder la pregunta, el diseño funciona.'}])],
['Decide el diseño','Arquitecta de datos','Resuelve cuatro casos.','Elige dónde vive el dato y con qué tipo.',simular([
['El precio que se cobró en una venta, aunque el producto cambie después.','ven','dec','El precio cobrado es un hecho de esa venta: se copia a propósito.'],
['Las alergias de un paciente que acude a muchas citas.','per','tab','Dependen de la persona y pueden ser varias.'],
['La fecha y la hora de un clic.','ven','fec','Es un dato del suceso.'],
['El correo de contacto de un cliente.','per','tex','Describe a la persona.']].map(([t,a,b,e])=>({t,e,sol:{a,b},g:[['a','Pertenece',[['per','A la persona o cosa'],['ven','Al suceso (venta, clic)']]],['b','Se guarda como',[['dec','DECIMAL(10,2)'],['fec','DATETIME'],['tex','VARCHAR con UNIQUE'],['tab','Tabla relacionada']]]],ver:s=>({filas:[['¿Lugar correcto?',s.a==a?'Sí':'No',s.a==a,'Pregunta: ¿cambia con cada suceso o acompaña siempre a la persona?'],['¿Forma correcta?',s.b==b?'Sí':'No',s.b==b,'Piensa si es dinero, momento, texto o varios valores.']]})})))],
['Reto final','Diseño que perdura','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En uno a muchos, la clave foránea se coloca:','En la tabla del lado de muchos','En la tabla del lado de uno','En las dos','En una tabla nueva','Cada prospecto recuerda su campaña.'],
['ON DELETE CASCADE en prospecto_etiqueta provoca que:','Al borrar el prospecto se borren sus asignaciones','Se borre la etiqueta','No se pueda borrar nada','Se borre la campaña','La etiqueta permanece para otras personas.'],
['Tercera forma normal, en una frase:','Ningún dato depende de otro que no sea la clave','Todo en una tabla','Tres tablas por base','Un índice por columna','Por eso la ciudad va con la sucursal.'],
['¿Cómo compruebas que un diseño sirve?','Respondiendo preguntas reales del negocio','Contando las tablas','Midiendo el archivo','Cambiando colores','Si falta un dato, aparece ahí.'],
['Los cambios de estructura en producción se hacen:','Con archivos numerados guardados en Git','A mano y de memoria','Solo los viernes','Borrando y creando todo','Son las migraciones.'],
['Escribir «cliente,estudiante» en una casilla viola:','La primera forma normal','La clave primaria','La ley','Nada','Una casilla, un valor.']])]
] });
})(PR);
