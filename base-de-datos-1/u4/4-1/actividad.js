/* Actividad 4.1 · Habla SQL */
(({ actividad, consulta, clasificar, cuestionario, ordenar, sql }) => {
actividad({ id: "4.1", unidad: "Unidad IV. Introducción al lenguaje SQL", tema: "Introducción al lenguaje SQL: historia y estándares", titulo: "Habla SQL",
  intro: "Da tus primeras órdenes a una base de datos real que funciona dentro de tu navegador.",
  logro: "Reconoces las familias de SQL y lees una consulta como una oración.",
  niveles: [
['Cinco familias','Clasificador SQL','Clasifica diez instrucciones.','Pregúntate qué cambia: la estructura, los datos, los permisos o nada.',clasificar(['Definición|Cambia la estructura','Manipulación|Cambia los datos','Consulta|Solo lee','Permisos|Quién puede','Transacciones|Confirma o deshace'],[
['CREATE TABLE autor (...)',0,'Crea una tabla nueva.'],
['SELECT titulo FROM libro',2,'Solo lee.'],
['GRANT SELECT ON faro.* TO caja',3,'Da permiso de lectura.'],
["UPDATE libro SET precio = 199",1,'Modifica valores.'],
['COMMIT',4,'Confirma los cambios.'],
['ALTER TABLE cliente ADD activo BOOLEAN',0,'Agrega una columna: cambia la estructura.'],
['DELETE FROM cliente WHERE id_cliente = 6',1,'Elimina filas, no la tabla.'],
['ROLLBACK',4,'Deshace los cambios sin confirmar.'],
['DROP TABLE promocion',0,'Elimina la tabla completa.'],
['REVOKE DELETE ON faro.* FROM caja',3,'Retira un permiso.']])],
['Arma la oración','Buena sintaxis','Ordena las partes de dos consultas.','Elige la parte que se escribe primero. Recuerda que se escribe en un orden y se evalúa en otro.',ordenar([
['«Títulos de Ciencia, del más caro al más barato»','Se escribe','La consulta está lista','Se escribe primero qué se muestra, después de dónde, qué filas y en qué orden.',[['SELECT titulo','Qué se muestra.'],['FROM libro','De qué tabla.'],['WHERE id_categoria = 2','Qué filas.'],['ORDER BY precio DESC','En qué orden.'],[';','Fin de la instrucción.']]],
['La misma consulta, como la evalúa el sistema','Empieza a evaluar','Entrega el resultado','El sistema necesita saber de qué tabla se trata antes que cualquier otra cosa.',[['FROM: toma la tabla','Empieza por el origen.'],['WHERE: descarta filas','Filtra una por una.'],['SELECT: toma las columnas','Hasta aquí elige qué mostrar.'],['ORDER BY: ordena','Es lo último.']]]])],
['Tus primeras líneas','Hola, base de datos','Ejecuta cuatro consultas reales.','Escribe la consulta y ejecútala. Puedes equivocarte: la base se reinicia en cada intento.',sql([
{t:'Conoce la tabla categoria',guia:'Muestra todas las columnas y todas las filas de categoria.',ini:'',sol:'SELECT * FROM categoria;',pista:'El asterisco significa todas las columnas.',e:'Cuatro categorías. Poesía existe aunque no tenga libros.'},
{t:'Solo dos columnas',guia:'Muestra el nombre y la ciudad de todos los clientes, en ese orden.',ini:'SELECT ',sol:'SELECT nombre, ciudad FROM cliente;',pista:'Separa las columnas con una coma.',e:'Elegir columnas es una proyección.'},
{t:'Corrige la consulta',guia:'Esta consulta tiene tres errores de escritura. Debe mostrar título y precio de los libros de menos de 300 pesos.',ini:'SELEC titulo precio\nFROM libros\nWHERE precio < 300;',sol:'SELECT titulo, precio\nFROM libro\nWHERE precio < 300;',pista:'Revisa SELECT, la coma entre columnas y el nombre de la tabla.',e:'El mensaje de error señala dónde se detuvo el analizador.'},
{t:'Ordena por precio',guia:'Muestra título y precio de todos los libros, del más caro al más barato.',ini:'SELECT titulo, precio\nFROM libro\n',sol:'SELECT titulo, precio\nFROM libro\nORDER BY precio DESC;',pista:'ORDER BY ordena y DESC invierte el orden.',e:'SQL sin miedo encabeza la lista con 450 pesos.',orden:true}])],
['Reto final','Hablante de SQL','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué significa que SQL sea declarativo?','Describes el resultado y el sistema decide los pasos','Escribes cada paso','Solo sirve para declarar tablas','No admite errores','El optimizador elige el camino.'],
['¿Qué organismo adoptó el primer estándar de SQL en 1986?','ANSI','Oracle','La Universidad INSUCO','NASA','ISO lo adoptó un año después, en 1987.'],
['¿Por qué una consulta puede fallar al cambiar de SGBD?','Cada fabricante agrega su propio dialecto','SQL cambia cada día','Las tablas caducan','Los SGBD no usan SQL','El núcleo es común, pero hay funciones y cláusulas propias.'],
["En WHERE ciudad = Puebla falta algo. ¿Qué es?",'Comillas simples: \'Puebla\'','Un asterisco','Un paréntesis','Nada','Sin comillas, el sistema busca una columna llamada Puebla.'],
['¿Cuál instrucción pertenece a DDL?','CREATE','INSERT','SELECT','COMMIT','Define la estructura.'],
['¿Cuál es una buena costumbre al leer una consulta ajena?','Empezar por FROM','Empezar por el último renglón','Ejecutarla sin leer','Borrar los comentarios','FROM dice de qué datos se habla, y el resto se entiende mejor.']])]
] });
})(BD);
