/* Actividad 3.4 · Fábrica de tablas */
(({ actividad, calcular, clasificar, cuestionario, simular }) => {
const fab=(t,nota,o,e)=>({t,nota,e,sol:{t:o.filter(x=>x[2]).map(x=>x[0])},g:[['t','Tablas del esquema',o.map(x=>[x[0],x[1]]),true]],ver:s=>{const m=o.find(x=>!x[2]&&s.t.includes(x[0])),f=o.find(x=>x[2]&&!s.t.includes(x[0])&&!o.some(y=>y[4]==x[0]&&s.t.includes(y[0])));return{html:'<ul>'+o.filter(x=>s.t.includes(x[0])).map(x=>'<li>'+x[1]+'</li>').join('')+'</ul>',filas:[['Tablas elegidas',s.t.length],['¿Todas son correctas?',m?'No':'Sí',!m,m?m[3]:''],['¿Está completo?',f||m?'No':'Sí',!f&&!m,f?'Falta representar: '+f[3]+'.':'Corrige primero la tabla equivocada.']]}}});
actividad({ id: "3.4", unidad: "Unidad III. Modelo relacional", tema: "Transformación de un modelo Entidad-Relación a un modelo relacional", titulo: "Fábrica de tablas",
  intro: "Pon en marcha la fábrica: entra un diagrama, salen tablas listas para construirse.",
  logro: "Conviertes un DER en un esquema relacional completo.",
  niveles: [
['Banda de clasificación','Línea de montaje','Decide el destino de diez elementos.','Para cada elemento del diagrama elige en qué se convierte.',clasificar(['Tabla nueva|Tendrá su propia clave','Columna|Se agrega a su tabla','Clave foránea|La PK viaja','Nada|No se guarda'],[
['Entidad fuerte proveedor',0,'Cada entidad fuerte es una tabla.'],
['Atributo simple peso de un producto',1,'Es una columna de producto.'],
['Relación N:M entre receta e ingrediente',0,'Necesita una tabla puente.'],
['Relación 1:N entre sucursal y empleado',2,'id_sucursal viaja a empleado.'],
['Atributo derivado antigüedad',3,'Se calcula con la fecha de ingreso.'],
['Atributo multivaluado teléfonos de proveedor',0,'Una fila por teléfono, con la clave del proveedor.'],
['Código postal, parte de un domicilio',1,'Cada parte útil es una columna.'],
['Entidad débil asiento de una sala',0,'Es una tabla cuya clave combina sala y número.'],
['Relación 1:1 entre auto y su póliza vigente',2,'La clave viaja a la tabla que siempre participa y se marca como única.'],
['Total de un pedido con sus renglones guardados',3,'Se suma al consultar.']])],
['Arma el esquema','Producción completa','Construye tres esquemas.','La PK aparece entre corchetes y la FK después de una flecha. Marca las tablas correctas.',simular([
fab('Biblioteca: socio, libro y préstamo','Un socio pide muchos libros y un libro lo piden muchos socios. El mismo socio puede repetir un libro otro día.',[['s','socio([id_socio], nombre)',1,'la entidad socio'],['l','libro([id_libro], titulo)',1,'la entidad libro'],['p','prestamo([id_prestamo], fecha, → id_socio, → id_libro)',1,'la relación entre socio y libro'],['p2','prestamo([id_socio, id_libro])',0,'Con esa clave nadie podría repetir un libro otro día.','p'],['l2','libro([id_libro], titulo, → id_socio)',0,'Eso convierte la N:M en 1:N y borra el préstamo anterior.','l']],'Se necesita una clave propia, o agregar la fecha, para permitir préstamos repetidos.'),
fab('Edificio: departamento y habitantes','Cada habitante vive en un departamento. Un departamento puede tener varios teléfonos.',[['d','departamento([id_depto], piso)',1,'la entidad departamento'],['h','habitante([id_habitante], nombre, → id_depto)',1,'la entidad habitante con su conexión'],['t','telefono([→ id_depto, numero])',1,'el atributo multivaluado teléfono'],['d2','departamento([id_depto], piso, → id_habitante)',0,'La FK va del lado muchos: en habitante.','d'],['d3','departamento([id_depto], piso, telefono1, telefono2)',0,'Las columnas numeradas fallan con el tercer teléfono.','d']],'La 1:N lleva la clave a habitante y el multivaluado sale a su tabla.'),
fab('Receta: ingredientes y cantidades','Una receta usa muchos ingredientes, cada uno en cierta cantidad. El costo total se calcula.',[['r','receta([id_receta], nombre)',1,'la entidad receta'],['i','ingrediente([id_ingrediente], nombre, costo_unidad)',1,'la entidad ingrediente'],['u','usa([→ id_receta, → id_ingrediente], cantidad)',1,'la relación con su cantidad'],['i2','ingrediente([id_ingrediente], nombre, costo_unidad, cantidad)',0,'La cantidad cambia en cada receta: depende de la pareja.','i'],['r2','receta([id_receta], nombre, costo_total)',0,'El costo total es derivado y se quedaría viejo al cambiar un precio.','r']],'Tres tablas. La cantidad vive en la tabla puente.')])],
['Cuenta las tablas','Cálculo de planta','Resuelve cuatro cálculos.','Suma entidades, relaciones N:M y atributos multivaluados. Las 1:N y 1:1 no crean tablas.',calcular([
['Taller mecánico','<p>4 entidades fuertes, 3 relaciones 1:N, 1 relación N:M.</p>','¿Cuántas tablas resultan?',5,'Las 1:N solo agregan claves foráneas.','4 + 1 = 5.'],
['Festival de música','<p>5 entidades fuertes, 1 entidad débil, 2 relaciones N:M y 1 atributo multivaluado.</p>','¿Cuántas tablas resultan?',9,'La entidad débil también tiene su tabla.','5 + 1 + 2 + 1 = 9.'],
['Claves que viajan','<p>4 entidades, 3 relaciones 1:N y 1 relación N:M. Ninguna es recursiva.</p>','¿Cuántas columnas FK hay en total?',5,'Cada 1:N aporta una. Cada N:M aporta dos.','3 + 2 = 5.'],
['Lo que no se guarda','<p>Una entidad tiene 6 atributos simples, 1 compuesto con 4 partes útiles y 2 derivados.</p>','¿Cuántas columnas tendrá su tabla?',10,'Los derivados no se guardan y el compuesto aporta sus partes.','6 + 4 = 10.']])],
['Reto final','Jefe de planta','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['La cardinalidad mínima es 1. ¿Qué lleva la clave foránea?','NOT NULL','NULL','DEFAULT 0','CASCADE siempre','Si la relación es obligatoria, la FK no puede quedar vacía.'],
['¿Cuál es la clave de la tabla de una entidad débil?','La clave del dueño junto con su identificador parcial','Solo su identificador parcial','Ninguna','El nombre','El asiento 12 solo se distingue junto con su sala.'],
['En una relación 1:1, ¿en qué tabla conviene la FK?','En la de participación total, para evitar nulos','En las dos','En una tercera tabla','En ninguna','Toda póliza tiene auto, pero no todo auto tiene póliza. La FK va en póliza.'],
['¿Qué lleva la tabla puente además de las dos claves?','Los atributos de la relación','Los nombres de ambas entidades','Un total','Nada, nunca','Cantidad, fecha o calificación pertenecen a la pareja.'],
['Un DER con un atributo compuesto «nombre» (nombre y apellidos) se convierte en:','Dos columnas','Una tabla','Una clave foránea','Un índice','Cada parte útil ocupa una columna.'],
['Un practicante resolvió una N:M con una sola FK. ¿Qué ocurrirá?','Cada asociación nueva reemplazará a la anterior','Se duplicarán las tablas','No se podrá consultar','Nada','Una sola columna solo recuerda una pareja.']])]
] });
})(BD);
