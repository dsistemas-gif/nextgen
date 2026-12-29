/* Actividad 3.2 · La llave correcta */
(({ actividad, clasificar, cuestionario, simular, rejilla }) => {
const llave=(t,nota,cols,filas,minimas,e)=>({t,nota,e,sol:{c:minimas[0]},g:[['c','Columnas de la clave',cols.map(c=>[c,c]),true]],ver:s=>{const ix=s.c.map(c=>cols.indexOf(c)),v=filas.map(f=>ix.map(i=>f[i]).join('|')),rep=v.map(x=>v.filter(y=>y==x).length>1),n=rep.filter(Boolean).length,ok=!n,sobra=ok&&s.c.length>1&&s.c.some(c=>{const j=s.c.filter(x=>x!=c).map(x=>cols.indexOf(x)),w=filas.map(f=>j.map(i=>f[i]).join('|'));return new Set(w).size==w.length}),valida=minimas.some(m=>m.length==s.c.length&&m.every(x=>s.c.includes(x)));return{html:rejilla(cols,filas,i=>rep[i]),filas:[['Filas que se confunden',n,ok,'Las filas en rosa tienen la misma clave. Agrega o cambia una columna.'],['¿Es mínima?',ok?(sobra?'No':'Sí'):'Aún no aplica',ok?!sobra:undefined,'Identifica cada fila, pero sobra una columna: es superclave, no candidata.'],...(ok&&!sobra?[['¿Seguirá sirviendo mañana?',valida?'Sí':'No',valida,'Funciona con estas filas por casualidad. Lee las reglas: podrían repetirse.']]:[])]}}});
actividad({ id: "3.2", unidad: "Unidad III. Modelo relacional", tema: "Claves: primaria, foránea, candidata", titulo: "La llave correcta",
  intro: "Prueba combinaciones hasta que ninguna fila se confunda con otra y conecta tablas con la llave correcta.",
  logro: "Encuentras claves candidatas, eliges la primaria y reconoces las foráneas.",
  niveles: [
['Abre la cerradura','Cerrajero','Descubre la clave de tres tablas.','Marca columnas. Las filas que se confunden aparecen en rosa. Busca la combinación mínima que respete las reglas.',simular([
llave('Calificaciones','Un alumno cursa varias materias y puede recursar en otro periodo.',['alumno','materia','periodo','nota'],[[1,'BD1','2026-1',6],[1,'BD1','2026-2',9],[1,'MAT','2026-1',8],[2,'BD1','2026-1',9],[2,'MAT','2026-1',7]],[['alumno','materia','periodo']],'Alumno, materia y periodo. La nota sirve en algunas filas por casualidad, pero puede repetirse.'),
llave('Funciones de cine','En una sala solo cabe una función a la vez. La misma película se proyecta en varias salas a la misma hora.',['sala','inicio','pelicula','idioma'],[[1,'16:00','Faro','ESP'],[2,'16:00','Faro','SUB'],[1,'19:00','Mareas','ESP'],[2,'19:00','Faro','ESP'],[3,'19:00','Faro','ESP']],[['sala','inicio']],'La sala y la hora de inicio identifican la función.'),
llave('Habitaciones de una cadena','Cada hotel numera sus habitaciones desde 101. El código de puerta es irrepetible en toda la cadena.',['hotel','numero','puerta','tipo'],[['Norte',101,'N-77','doble'],['Norte',102,'N-78','doble'],['Sur',101,'S-12','sencilla'],['Sur',102,'S-13','doble']],[['puerta'],['hotel','numero']],'Hay dos claves candidatas: puerta, y la pareja hotel y número. Puede elegirse cualquiera y la otra se protege con UNIQUE.')])],
['¿Qué clase de clave es?','Llavero completo','Clasifica diez ejemplos.','Piensa si identifica a su propia fila, si apunta a otra tabla o si solo evita duplicados.',clasificar(['Primaria|Identifica la fila','Alterna|Candidata no elegida','Foránea|Apunta a otra tabla','No es clave|No identifica ni conecta'],[
['id_libro en la tabla libro',0,'Es el identificador oficial.'],
['id_categoria en la tabla libro',2,'Apunta a categoria.'],
['nombre en categoria, obligatorio e irrepetible',1,'Podría identificar, pero se eligió id_categoria.'],
['ciudad en cliente',3,'Se repite y no apunta a ninguna tabla.'],
['id_cliente en la tabla venta',2,'Apunta a cliente y puede repetirse.'],
['La pareja id_venta, id_libro en detalle_venta',0,'Es una primaria compuesta.'],
['id_jefe en empleado, que guarda el número de otro empleado',2,'Es una foránea que apunta a su misma tabla.'],
['CURP obligatoria en una tabla que usa id_alumno como primaria',1,'Es única y obligatoria, aunque no se eligió.'],
['precio en libro',3,'Dos libros pueden costar lo mismo.'],
['folio en una tabla de facturas',0,'Identifica cada factura.']])],
['Elige y conecta','Conexión segura','Resuelve tres decisiones de diseño.','Elige la clave primaria y qué hacer con las demás.',simular([
['Paquetería','El socio reutiliza sus números de guía cada año.',[['a','Número de guía','Depende de un tercero y se repetirá.'],['b','id_paquete propio',''],['c','Nombre del destinatario','Hay personas homónimas.']],'b','ua','Una clave propia no depende de las reglas de otro. La combinación socio, guía y año queda protegida.','UNIQUE sobre (socio, guía, año)'],
['Inscripción a talleres','Una persona no puede inscribirse dos veces al mismo taller. Otras tablas apuntarán a la inscripción.',[['a','Persona','Una persona toma varios talleres.'],['b','id_inscripcion',''],['c','Taller','Un taller tiene muchas personas.']],'b','ua','La clave corta facilita las conexiones y la regla UNIQUE evita duplicados.','UNIQUE sobre (persona, taller)'],
['Catálogo de monedas','Los códigos MXN, USD y EUR son internacionales, cortos, obligatorios y estables.',[['a','Código de tres letras',''],['b','Nombre de la moneda','Puede escribirse de varias formas.'],['c','Tipo de cambio de hoy','Cambia todos los días.']],'a','un','Una clave natural corta y estable puede ser primaria. No hace falta inventar otra.','UNIQUE sobre el tipo de cambio']
].map(([t,nota,o,k,u,e,un])=>({t,nota,e,sol:{p:k,u},g:[['p','Clave primaria',o.map(x=>[x[0],x[1]])],['u','Regla adicional',[['ua',un],['un','Ninguna, basta la primaria']]]],ver:s=>{const x=o.find(y=>y[0]==s.p);return{filas:[['Clave elegida',x[1]],['¿Es estable e irrepetible?',s.p==k?'Sí':'No',s.p==k,x[2]],['¿Se evitan los duplicados reales?',s.u==u?'Sí':'No',s.u==u,u=='ua'?'Sin regla adicional podrían guardarse dos filas del mismo hecho.':'Esa regla prohibiría dos monedas con el mismo valor, y eso sí puede ocurrir.']]}}})))],
['Reto final','Llave maestra','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['{id_cliente, ciudad} identifica a cada cliente. ¿Qué es?','Una superclave que no es mínima','Una clave candidata','Una clave foránea','Un dominio','Sobra ciudad. Al quitarla, id_cliente sigue identificando.'],
['¿Puede repetirse el valor de una clave foránea?','Sí, si la relación es de uno a muchos','No, nunca','Solo si es texto','Solo si es nula','Ana aparece en dos ventas, y es correcto.'],
['¿Por qué conviene una clave primaria estable?','Porque otras tablas guardan copias de su valor','Porque ocupa menos color','Porque se imprime','Porque así puede ser nula','Cambiarla obligaría a actualizar todas las filas que apuntan a ella.'],
['En detalle_venta la clave es (id_venta, id_libro). ¿Puede repetirse id_venta?','Sí, lo que no se repite es la pareja','No','Solo una vez','Solo si el libro es nulo','Una venta tiene varios renglones, uno por libro.'],
['¿Qué tabla es la hija?','La que contiene la clave foránea','La que se creó primero','La que tiene menos filas','La que no tiene clave','La hija apunta al padre.'],
['¿Cuántas claves primarias puede tener una tabla?','Una, que puede incluir varias columnas','Tantas como columnas','Dos','Ninguna, siempre','Las candidatas pueden ser varias. La primaria es una.']])]
] });
})(BD);
