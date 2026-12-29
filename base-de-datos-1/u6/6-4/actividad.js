/* Actividad 6.4 · La media clave */
(({ actividad, clasificar, cuestionario, simular, sql }) => {
const UNO="CREATE TABLE venta_1fn (folio INT, id_libro INT, fecha TEXT, id_cliente INT, cliente TEXT, titulo TEXT, cantidad INT, precio INT, PRIMARY KEY (folio, id_libro)); INSERT INTO venta_1fn VALUES (1001,101,'2026-10-03',1,'Ana Ruiz','Mareas de sal',1,220),(1001,103,'2026-10-03',1,'Ana Ruiz','SQL sin miedo',1,450),(1002,102,'2026-10-05',2,'Luis Soto','Átomos en casa',2,310),(1003,105,'2026-10-05',1,'Ana Ruiz','Redes para todos',1,390),(1004,103,'2026-10-12',3,'Marta Gil','SQL sin miedo',1,450),(1004,101,'2026-10-12',3,'Marta Gil','Mareas de sal',1,220);";
const DOS=UNO+"CREATE TABLE venta AS SELECT DISTINCT folio, fecha, id_cliente, cliente FROM venta_1fn; CREATE TABLE libro AS SELECT DISTINCT id_libro, titulo FROM venta_1fn; CREATE TABLE detalle_venta AS SELECT folio, id_libro, cantidad, precio FROM venta_1fn;";
actividad({ id: "6.4", unidad: "Unidad VI. Introducción a la normalización", tema: "Segunda Forma Normal (2FN)", titulo: "La media clave",
  intro: "Si te basta la mitad de la clave para conocer un dato, ese dato vive en la tabla equivocada.",
  logro: "Detectas dependencias parciales y descompones sin perder información.",
  niveles: [
['¿A qué tabla va?','Mudanza ordenada','Reparte diez atributos.','Tabla de un festival con clave (artista, escenario, dia). Pregunta cuál parte de la clave basta para conocer cada dato.',clasificar(['Tabla artista|Basta el artista','Tabla escenario|Basta el escenario','Tabla día|Basta el día','Se queda|Necesita toda la clave'],[
['Hora de inicio de la presentación',3,'Depende de quién, dónde y qué día.'],
['Género musical del artista',0,'No cambia con el escenario.'],
['Capacidad del escenario',1,'Es del lugar.'],
['Pronóstico del clima',2,'Depende solo del día.'],
['País del artista',0,'Es propio del artista.'],
['Patrocinador del escenario',1,'No depende de quién toque.'],
['Asistentes a esa presentación',3,'Es un dato de la combinación.'],
['Precio de la entrada general de ese día',2,'La entrada vale para todos los escenarios.'],
['Pago acordado por esa presentación',3,'Puede variar entre presentaciones.'],
['Metros cuadrados del escenario',1,'Describe el lugar.']])],
['Descompón con SQL','Cirujano de tablas','Resuelve cinco retos en una base real.','La tabla venta_1fn tiene la clave (folio, id_libro). Obtén cada tabla nueva y comprueba que no perdiste nada.',sql([
{t:'La tabla de libros',guia:'Muestra id_libro y titulo sin repetidos, a partir de venta_1fn.',ini:'SELECT id_libro, titulo\nFROM venta_1fn;',sol:'SELECT DISTINCT id_libro, titulo\nFROM venta_1fn;',pista:'DISTINCT elimina las filas repetidas.',e:'Cuatro libros. SQL sin miedo y Mareas de sal se escribían dos veces.',base:UNO},
{t:'La tabla de ventas',guia:'Muestra sin repetidos folio y todo lo que depende solo de él, en este orden: fecha, id_cliente y cliente.',ini:'',sol:'SELECT DISTINCT folio, fecha, id_cliente, cliente\nFROM venta_1fn;',pista:'Usa DISTINCT con cuatro columnas.',e:'Cuatro ventas en lugar de seis filas.',base:UNO},
{t:'¿Título repetido para un libro?',guia:'Comprueba que id_libro → titulo: muestra los id_libro que tengan más de un título distinto. No debe salir ninguno.',ini:'SELECT id_libro\nFROM venta_1fn\nGROUP BY id_libro\nHAVING ',sol:'SELECT id_libro\nFROM venta_1fn\nGROUP BY id_libro\nHAVING COUNT(DISTINCT titulo) > 1;',pista:'Cuenta títulos distintos dentro de cada grupo.',e:'Cero filas: los datos no contradicen la dependencia.',base:UNO,usa:[[/count\s*\(\s*distinct\s+titulo/i,'Usa COUNT(DISTINCT titulo) para comprobar la dependencia.']]},
{t:'Reconstruye la original',guia:'Ya existen venta, libro y detalle_venta. Reúnelas para mostrar folio, id_libro, cliente, titulo y cantidad.',ini:'SELECT d.folio, d.id_libro, v.cliente, l.titulo, d.cantidad\nFROM detalle_venta d\n',sol:'SELECT d.folio, d.id_libro, v.cliente, l.titulo, d.cantidad\nFROM detalle_venta d\nJOIN venta v ON v.folio = d.folio\nJOIN libro l ON l.id_libro = d.id_libro;',pista:'Une detalle_venta con venta por folio y con libro por id_libro.',e:'Seis filas, igual que antes: la descomposición no perdió información.',base:DOS},
{t:'Adiós a una anomalía',guia:'Registra el libro 107, Haikus, que nadie ha comprado. Antes era imposible.',ini:'',sol:"INSERT INTO libro (id_libro, titulo) VALUES (107, 'Haikus');",pista:'Ahora libro es una tabla independiente.',e:'La anomalía de inserción desapareció.',base:DOS,ver:'SELECT * FROM libro'}])],
['¿Cumple la 2FN?','Juez de tablas','Dictamina tres tablas.','Decide si cumple y cuál es la razón.',simular([
['ciudad(id_ciudad, nombre, estado, poblacion)','Clave: id_ciudad.','si','simple','Con una sola columna en la clave no puede haber dependencia parcial.'],
['proyecto_empleado(proyecto, empleado, horas, nombre_empleado)','Clave: (proyecto, empleado).','no','parcial','empleado → nombre_empleado. El nombre se repite en cada proyecto.'],
['nota(alumno, materia, periodo, calificacion)','Clave: (alumno, materia, periodo).','si','completa','La calificación necesita las tres partes.']
].map(([t,nota,c,r,e])=>({t,nota,e,sol:{c,r},g:[['c','¿Está en 2FN?',[['si','Sí'],['no','No']]],['r','Razón',[['simple','La clave tiene una sola columna'],['completa','Todo depende de la clave completa'],['parcial','Un atributo depende de una parte de la clave']]]],ver:s=>({filas:[['¿Dictamen correcto?',s.c==c?'Sí':'No',s.c==c,'Pregunta por cada atributo no clave si le basta una parte.'],['¿La razón corresponde?',s.r==r?'Sí':'No',s.r==r,'Observa cuántas columnas tiene la clave y de cuáles depende cada dato.']]})})))],
['Reto final','Segunda forma','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuándo puede existir una dependencia parcial?','Cuando la clave es compuesta','Cuando la clave tiene una columna','Cuando no hay clave foránea','Cuando la tabla es grande','Con una columna no hay mitades.'],
['En (receta, ingrediente) la columna calorias_por_gramo del ingrediente:','Incumple la 2FN','Está bien colocada','Es una clave foránea','Es derivada de la receta','Depende solo de ingrediente.'],
['¿Dónde queda el precio cobrado de cada libro en cada venta?','En detalle_venta','En libro','En venta','En cliente','Depende de la venta y del libro.'],
['Al reunir las tablas nuevas aparecen más filas que en la original. ¿Qué pasó?','La descomposición fue incorrecta','Es normal','Faltó un índice','La base creció','Una descomposición sin pérdida reconstruye exactamente la original.'],
['¿Con qué instrucción se obtiene la tabla de una dependencia parcial?','SELECT DISTINCT de esa parte de la clave y lo que determina','DELETE','DROP TABLE','ORDER BY','Es una proyección sin repetidos.'],
['En (jugador, partido, goles, estadio), ¿qué se separa?','partido con estadio','goles con jugador','jugador con partido','Nada','partido → estadio es una dependencia parcial.']])]
] });
})(BD);
