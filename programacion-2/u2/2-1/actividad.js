/* Actividad 2.1 · La base que dice no */
(({ actividad, clasificar, cuestionario, dos, sql }) => {
actividad({ id: "2.1", unidad: "Unidad II. Bases de datos y SQL", tema: "Fundamentos de Bases de Datos Relacionales", titulo: "La base que dice no",
  intro: "Entrena a una base para que diga que no: provoca rechazos y ponle las reglas que le faltan.",
  logro: "Usas claves y restricciones para que los datos equivocados no entren.",
  niveles: [
['¿Qué regla faltó?','Médica de datos','Relaciona ocho errores con su restricción.','Cada fila mala entró porque nadie se lo impidió.',clasificar(['UNIQUE|No repetir','FOREIGN KEY|Debe existir en otra tabla','CHECK|Debe cumplir una condición','NOT NULL|Es obligatorio'],[
['Ana aparece dos veces en la misma campaña.',0,'UNIQUE (correo, id_campana) lo impide sin importar el orden.'],
['Un prospecto pertenece a la campaña 77, que no existe.',1,'La clave foránea exige que la campaña exista.'],
['Una campaña tiene presupuesto de -500.',2,'CHECK (presupuesto >= 0).'],
['Hay un prospecto sin correo: no se le puede escribir.',3,'El correo es indispensable.'],
['Dos campañas se llaman «Buen Fin» y nadie sabe cuál es cuál.',0,'El nombre debe ser único.'],
['El descuento de un cupón es de 340 por ciento.',2,'CHECK (descuento BETWEEN 0 AND 100).'],
['Se borró una campaña y quedaron tres prospectos huérfanos.',1,'La integridad referencial evita el borrado.'],
['Una visita se registró sin fecha.',3,'Sin fecha no sirve para medir.']])],
['La base responde','Provocadora de rechazos','Escribe SQL en una base real.','La base vive en tu navegador. Puedes equivocarte sin miedo: cada intento empieza de cero.',sql([
{t:'Un prospecto válido',guia:"Registra a Leo Mar, con correo leo@correo.example, en la campaña 2. No escribas el id: la base lo asigna.",ini:"INSERT INTO prospecto (nombre, correo, id_campana)\nVALUES ('Leo Mar', 'leo@correo.example', 77);",sol:"INSERT INTO prospecto (nombre, correo, id_campana)\nVALUES ('Leo Mar', 'leo@correo.example', 2);",pista:'Ejecuta primero lo que está escrito y lee por qué se rechaza.',e:'La campaña 77 no existía. La clave foránea evitó un prospecto huérfano.',ver:'SELECT nombre, correo, id_campana FROM prospecto'},
{t:'Agrega la regla que falta',guia:"Crea la tabla cupon con: codigo de texto como clave primaria, descuento entero obligatorio entre 1 y 90, e id_campana obligatorio que apunte a campana.",ini:'CREATE TABLE cupon (\n  codigo VARCHAR(20),\n  descuento INT,\n  id_campana INT );',sol:'CREATE TABLE cupon (\n  codigo VARCHAR(20) PRIMARY KEY,\n  descuento INT NOT NULL CHECK (descuento BETWEEN 1 AND 90),\n  id_campana INT NOT NULL,\n  FOREIGN KEY (id_campana) REFERENCES campana(id_campana) );',pista:'Necesitas PRIMARY KEY, NOT NULL, CHECK y FOREIGN KEY ... REFERENCES.',e:'Cuatro reglas que ningún programa podrá saltarse.',pruebas:[['Acepta CAFE10 con 10 por ciento',"INSERT INTO cupon VALUES ('CAFE10',10,2)",false],['Rechaza un código repetido',"INSERT INTO cupon VALUES ('CAFE10',20,3)",true],['Rechaza 340 por ciento',"INSERT INTO cupon VALUES ('LOCO',340,2)",true],['Rechaza la campaña 77',"INSERT INTO cupon VALUES ('NADA',10,77)",true],['Rechaza un cupón sin descuento',"INSERT INTO cupon VALUES ('VACIO',NULL,2)",true]]}])],
['Todo o nada','Guardiana de transacciones','Agrupa dos cambios que son un solo hecho.','Usa START TRANSACTION y COMMIT.',sql([
{t:'Presupuesto que se mueve',guia:'Pasa 2 000 pesos del presupuesto de Buen Fin (3) a Posada (4), en una sola transacción confirmada.',ini:'START TRANSACTION;\n\nCOMMIT;',sol:'START TRANSACTION;\nUPDATE campana SET presupuesto = presupuesto - 2000 WHERE id_campana = 3;\nUPDATE campana SET presupuesto = presupuesto + 2000 WHERE id_campana = 4;\nCOMMIT;',pista:'Son dos UPDATE: uno resta y otro suma. Cada uno con su WHERE.',e:'La suma de presupuestos sigue siendo 51 000. Nada se perdió en el camino.',ver:'SELECT id_campana, presupuesto FROM campana',usa:[[/(start\s+transaction|begin)/i,'Abre la transacción.'],[/commit/i,'Falta confirmar con COMMIT.']]}])],
['Reto final','Integridad a toda prueba','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Por qué la base debe rechazar duplicados si el programa ya revisa?','Dos peticiones simultáneas pueden pasar la revisión','Para que haya más errores','Porque el programa es lento','No es necesario','UNIQUE decide en un solo lugar.'],
['Una clave foránea apunta a:','La clave primaria de otra tabla','Cualquier columna de texto','Otra base','El nombre del servidor','Así se forma la relación.'],
['El error 1452 de MySQL indica:','Una referencia a algo que no existe','Un valor repetido','Falta de memoria','Contraseña incorrecta','El 1062 es el de duplicados.'],
['De 9 400 correos entraron 6 100 con UNIQUE. Significa que:','3 300 estaban repetidos','Se perdieron personas','La base falló','Faltó memoria','El número correcto era menor desde el principio.'],
['La idea principal de Codd fue:','Decir qué datos se quieren y no cómo buscarlos','Guardar todo en un archivo','Eliminar las claves','Usar solo números','De ahí nació SQL.'],
['Crear un prospecto y asignarle etiqueta debe ser:','Una transacción','Dos trabajos sin relación','Un archivo','Una vista','Si falla la segunda parte, no debe quedar la primera.']])]
] });
})(PR);
