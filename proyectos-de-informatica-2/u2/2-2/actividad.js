/* Actividad 2.2 · Un hogar para cada hecho */
(({ actividad, clasificar, cuestionario, ordenar, simular, sql }) => {
const TALLER=`CREATE TABLE hoja (folio INT, bici INT, mecanico TEXT, telefono TEXT, refaccion TEXT, cantidad INT, precio INT);
INSERT INTO hoja VALUES (71,205,'Rita','555-0101','Balata',2,120),(71,205,'Rita','555-0101','Cable',1,45),(72,205,'Rita','555-0101','Batería',1,1800),(73,203,'Hugo','555-0102','Llanta',1,260);`;
const SEP=`CREATE TABLE mecanico (id_mecanico INT PRIMARY KEY, nombre TEXT, telefono TEXT);
CREATE TABLE orden (folio INT PRIMARY KEY, bici INT, id_mecanico INT REFERENCES mecanico(id_mecanico));
CREATE TABLE orden_refaccion (folio INT REFERENCES orden(folio), refaccion TEXT, cantidad INT, precio INT, PRIMARY KEY (folio, refaccion));
INSERT INTO mecanico VALUES (1,'Rita','555-0101'),(2,'Hugo','555-0102');
INSERT INTO orden VALUES (71,205,1),(72,205,1),(73,203,2);
INSERT INTO orden_refaccion VALUES (71,'Balata',2,120),(71,'Cable',1,45),(72,'Batería',1,1800),(73,'Llanta',1,260);`;
actividad({ id: "2.2", unidad: "Unidad II. Diseño de bases de datos relacionales", tema: "Normalización de bases de datos", titulo: "Un hogar para cada hecho",
  intro: "La hoja del taller tiene tres teléfonos para la misma mecánica. Dale a cada hecho un solo hogar.",
  logro: "Detectas anomalías y dependencias, y compruebas una descomposición sin pérdida.",
  niveles: [
['¿Qué anomalía es?','Caza anomalías','Clasifica nueve problemas.','Insertar, actualizar y borrar fallan de maneras distintas.',clasificar(['Inserción|No puedo registrar algo','Actualización|Quedan versiones distintas','Borrado|Pierdo un dato ajeno'],[
['Rita cambia de teléfono y solo se corrige en 40 de 214 filas.',1,'Ahora hay dos teléfonos válidos en apariencia.'],['No puedo dar de alta a una mecánica que aún no repara nada.',0,'Su existencia depende de una orden.'],['Borro la única orden de Hugo y pierdo su teléfono.',2,'El teléfono no tenía que ver con la orden.'],['La sala dice 80 lugares en unas funciones y 64 en otras.',1,'La capacidad se repetía por función.'],['No puedo registrar una sala nueva hasta programar una película.',0,'La sala necesita su propia tabla.'],['Cancelo el último curso y desaparece el correo de la profesora.',2,'Curso y profesora son hechos distintos.'],['El precio de catálogo tiene tres valores para la misma refacción.',1,'Falta un solo lugar para el precio vigente.'],['No puedo guardar una categoría sin productos.',0,'Se mezcló categoría con producto.'],['Al quitar el pedido se pierde la dirección del cliente.',2,'La dirección vivía solo en el pedido.']])],
['La forma que falla','Inspectora de formas','Diagnostica cinco tablas.','Elige la primera forma normal que no se cumple y el arreglo.',simular([
['orden (folio, refacciones = «Balata; Cable»)','1','fil','Una celda guardaba dos hechos.'],
['detalle (folio, refacción, cantidad, fecha_del_folio), clave: folio y refacción','2','par','La fecha depende solo del folio, una parte de la clave.'],
['orden (folio, mecánico, teléfono_mecánico), clave: folio','3','tra','El teléfono depende del mecánico, no del folio.'],
['funcion (sala, hora, película, capacidad_sala), clave: sala y hora','2','par','La capacidad depende solo de la sala.'],
['viaje (id_viaje, id_estacion, zona_estacion), clave: id_viaje','3','tra','La zona depende de la estación.']].map(([t,f,a,e])=>({t,e,sol:{f,a},g:[['f','No cumple',[['1','1FN'],['2','2FN'],['3','3FN']]],['a','Arreglo',[['fil','Una fila por valor'],['par','Separar lo que depende de parte de la clave'],['tra','Separar lo que depende de otro atributo']]]],ver:s=>({filas:[['¿Forma correcta?',s.f==f?'Sí':'No',s.f==f,'¿Hay listas? ¿La clave tiene varias columnas? ¿Hay una cadena?'],['¿Arreglo correcto?',s.a==a?'Sí':'No',s.a==a,'El arreglo debe atacar esa dependencia.']]})})))],
['La cadena de decisiones','Normalizadora','Ordena el trabajo.','Cada forma supone que la anterior se cumple.',ordenar([['Lleva la hoja del taller a 3FN','Una hoja con listas y repeticiones','Tablas comprobadas','No puedes buscar dependencias si aún hay listas en las celdas.',[['Separar las listas en filas','Primera forma normal.'],['Escribir las dependencias funcionales','Son reglas del negocio.'],['Apartar lo que depende de parte de la clave','Segunda forma normal.'],['Cortar las cadenas entre atributos','Tercera forma normal.'],['Reconstruir la hoja con JOIN','Demuestra que nada se perdió.']]]])],
['Prueba con SQL','Notaria de datos','Comprueba y aprovecha el diseño nuevo.','Primero verás el daño en la hoja original; después trabajarás con las tablas separadas.',sql([
{t:'Encuentra lo repetido',guia:'En hoja, muestra cada mecánico y cuántas veces aparece su teléfono.',base:TALLER,ini:'SELECT * FROM hoja;',sol:'SELECT mecanico, COUNT(telefono) FROM hoja GROUP BY mecanico;',pista:'Agrupa por mecanico y usa COUNT(telefono).',e:'Rita aparece tres veces con solo dos órdenes.'},
{t:'Reconstruye la hoja',guia:'Reúne las tres tablas y muestra folio, nombre, refaccion y cantidad. Deben salir las cuatro filas.',base:SEP,ini:'SELECT o.folio, m.nombre\nFROM orden o\n',sol:'SELECT o.folio, m.nombre, d.refaccion, d.cantidad FROM orden o JOIN mecanico m ON m.id_mecanico = o.id_mecanico JOIN orden_refaccion d ON d.folio = o.folio;',pista:'Une mecanico por id_mecanico y orden_refaccion por folio.',e:'La descomposición no perdió información.'},
{t:'Total por orden',guia:'Muestra folio y total (cantidad por precio, sumado) de cada orden.',base:SEP,ini:'',sol:'SELECT folio, SUM(cantidad * precio) FROM orden_refaccion GROUP BY folio;',pista:'SUM(cantidad * precio) y GROUP BY folio.',e:'285, 1 800 y 260 pesos.'},
{t:'Un cambio, una fila',guia:'Cambia el teléfono de Rita a 555-0199.',base:SEP,ini:'',sol:"UPDATE mecanico SET telefono = '555-0199' WHERE id_mecanico = 1;",pista:'Actualiza mecanico, no las órdenes.',e:'Una sola fila corrige todas sus órdenes.',ver:'SELECT * FROM mecanico'}])],
['Reto final','Guardiana de la 3FN','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['A → B significa que:','A cada valor de A le corresponde un solo valor de B','A es mayor que B','B se borra con A','A y B son iguales','Es una dependencia funcional.'],
['¿Las dependencias se deducen con mirar diez filas?','No, son reglas que confirma el negocio','Sí, siempre','Solo si hay colores','Solo con índices','Diez filas pueden coincidir por casualidad.'],
['Una tabla con clave de una sola columna cumple 1FN. Entonces:','También cumple 2FN','Cumple 3FN siempre','No tiene filas','Necesita dos claves','No puede haber dependencia de una parte de la clave.'],
['¿Dónde se repiten datos a propósito?','En un almacén para análisis','En la clave primaria','En el catálogo','En ningún lugar','Es una decisión con razón escrita.'],
['El precio cobrado y el precio de catálogo son:','Dos hechos distintos','El mismo dato repetido','Un error de 1FN','Una clave','Uno es histórico y el otro, vigente.'],
['¿Qué demuestra que no hubo pérdida?','Que el JOIN devuelve las filas originales','Que hay más tablas','Que pesa menos','Que no hay nulos','Es la comprobación definitiva.']])]
] });
})(BD);
