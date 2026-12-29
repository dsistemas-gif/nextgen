/* Actividad 4.5 · La tienda que se cuida sola */
(({ actividad, FARO, clasificar, cuestionario, ordenar, sql }) => {
const AV=FARO+'CREATE TABLE aviso_resurtido (id_libro INT PRIMARY KEY, existencia INT NOT NULL);';const CG=`CREATE TABLE socio (id_socio INT PRIMARY KEY, nombre VARCHAR(40), cuota INT NOT NULL);
CREATE TABLE cargo (id INTEGER PRIMARY KEY, id_socio INT NOT NULL, periodo CHAR(7) NOT NULL, monto INT NOT NULL, UNIQUE (id_socio, periodo));
INSERT INTO socio VALUES (1,'Lía',500),(2,'Teo',500),(3,'Pam',650),(4,'Rey',500);
INSERT INTO cargo (id_socio, periodo, monto) VALUES (1,'2026-03',500),(2,'2026-03',500);`;
actividad({ id: "4.5", unidad: "Unidad IV. Procedimientos almacenados, triggers y funciones", tema: "Aplicaciones de procedimientos, triggers y funciones en la automatización de tareas", titulo: "La tienda que se cuida sola",
  intro: "Deja la librería funcionando sola: elige herramientas, combina disparadores y repite procesos sin duplicar nada.",
  logro: "Seleccionas procedimiento, disparador, función o evento y escribes tareas idempotentes.",
  niveles: [
['La herramienta justa','Jefe de taller','Reparte diez tareas.','¿Alguien lo pide, ocurre con cada cambio, es un cálculo o depende de la hora?',clasificar(['Procedimiento|Alguien lo pide','Disparador|Con cada cambio','Función|Un cálculo','Evento|A cierta hora','Aplicación|Sistemas externos'],[
['Registrar una devolución completa.',0,'Es una operación con varios pasos.'],
['Anotar quién cambia un precio.',1,'Debe ocurrir siempre.'],
['Obtener el precio con descuento por volumen.',2,'Un valor reutilizable.'],
['Archivar ventas antiguas cada madrugada.',3,'Depende del calendario.'],
['Enviar el ticket por correo.',4,'La base no debe esperar a otro sistema.'],
['Bajar la existencia al insertar un renglón.',1,'Consecuencia automática del cambio.'],
['Avisar cada mañana qué falta en el almacén.',3,'Tiene horario.'],
['Cerrar la caja cuando la encargada lo solicita.',0,'Lo pide una persona.'],
['Calcular los días de atraso de un préstamo.',2,'Entrada, fórmula y salida.'],
['Consultar el tipo de cambio en un servicio web.',4,'Depende de internet.']])],
['Repítelo sin miedo','Guardiana de la idempotencia','Escribe tres tareas que puedan repetirse.','Cada tarea se prueba dos veces. El resultado debe ser el mismo.',sql([
{t:'Aviso de resurtido',guia:'Guarda en aviso_resurtido el id y la existencia de los libros con menos de 5 ejemplares. La tarea debe poder repetirse.',base:AV,ini:'INSERT INTO aviso_resurtido\nSELECT id_libro, existencia FROM libro WHERE existencia < 5;\n-- segunda ejecución\nINSERT INTO aviso_resurtido\nSELECT id_libro, existencia FROM libro WHERE existencia < 5;',sol:'REPLACE INTO aviso_resurtido\nSELECT id_libro, existencia FROM libro WHERE existencia < 5;\n-- segunda ejecución\nREPLACE INTO aviso_resurtido\nSELECT id_libro, existencia FROM libro WHERE existencia < 5;',pista:'Cambia INSERT INTO por REPLACE INTO en las dos ejecuciones.',e:'Dos avisos: 104 y 105, sin importar cuántas veces corra.',ver:'SELECT * FROM aviso_resurtido',usa:[[/replace\s+into[\s\S]*replace\s+into/i,'Usa REPLACE en las dos ejecuciones.']]},
{t:'Limpia los avisos viejos',guia:'El libro 104 ya tiene 20 ejemplares, pero su aviso sigue ahí. Elimina los avisos de libros con 5 o más.',base:AV+'INSERT INTO aviso_resurtido VALUES (104,0),(105,3); UPDATE libro SET existencia = 20 WHERE id_libro = 104;',ini:'DELETE FROM aviso_resurtido\n',sol:'DELETE FROM aviso_resurtido\nWHERE id_libro IN (SELECT id_libro FROM libro WHERE existencia >= 5);',pista:'WHERE id_libro IN (SELECT … de los libros con existencia >= 5).',e:'Ahora la lista coincide con la realidad.',ver:'SELECT * FROM aviso_resurtido'},
{t:'El gimnasio que cobró dos veces',guia:'El proceso de marzo se detuvo después de cobrar a Lía y Teo. Genera los cargos de 2026-03 que faltan sin duplicar los existentes. En SQLite se escribe INSERT OR IGNORE; en MySQL, INSERT IGNORE u ON DUPLICATE KEY UPDATE.',base:CG,ini:"INSERT INTO cargo (id_socio, periodo, monto)\nSELECT id_socio, '2026-03', cuota FROM socio;",sol:"INSERT OR IGNORE INTO cargo (id_socio, periodo, monto)\nSELECT id_socio, '2026-03', cuota FROM socio;",pista:'La restricción UNIQUE ya existe. Solo cambia la primera línea.',e:'Se agregaron Pam y Rey. UNIQUE (id_socio, periodo) impide el doble cargo aunque alguien olvide la regla.',ver:'SELECT id_socio, periodo, monto FROM cargo'}])],
['Turno de noche','Orquestadora','Ordena la madrugada de la librería.','Cada proceso depende del anterior.',ordenar([
['De 20:30 a 8:00','Se cierra la tienda','Se abre la tienda','Primero se cierra el día, después se protege, se archiva y al final se comprueba.',[['Cierre de caja con el procedimiento del día','Fija los totales.'],['Respaldo completo','Protege el día antes de mover datos.'],['Aviso de resurtido','Usa las existencias finales.'],['Archivo de ventas antiguas por lotes','Con respaldo y sin retener bloqueos largos.'],['Revisión de que todo se ejecutó','Un proceso que no corrió no avisa por sí mismo.']]],
['Un lote bien hecho','5 millones de filas por archivar','Archivo completo','Copia antes de borrar.',[['START TRANSACTION','Cada lote es una unidad pequeña.'],['Copiar 5 000 filas al archivo','Primero se asegura la copia.'],['Borrar esas mismas 5 000 filas','Solo las que ya se copiaron.'],['COMMIT','Se sueltan los bloqueos.'],['Registrar cuántas filas se movieron','Permite reanudar y comprobar.'],['Repetir hasta que no queden filas','El siguiente lote empieza donde terminó este.']]]])],
['Reto final','Arquitecto del turno nocturno','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Una tarea es idempotente si:','Repetirla deja el mismo resultado','Corre una sola vez','No usa tablas','Es muy rápida','Permite reintentar sin daño.'],
['¿Cuál es idempotente?','Reemplazar el total del día por el valor calculado','Sumar las ventas al total','Insertar otro aviso cada vez','Aumentar 1 al contador','Las demás cambian con cada repetición.'],
['¿Por qué se trabaja por lotes?','Para no retener bloqueos por mucho tiempo','Para gastar más disco','Porque MySQL solo mueve 5 000 filas','Para evitar índices','También facilita reanudar.'],
['El aviso más olvidado es el que dice que:','El proceso no se ejecutó','El proceso terminó','Hay una venta','Hay una tabla','Si el programador está apagado, nadie reporta un error.'],
['¿Qué comando muestra los eventos de MySQL?','SHOW EVENTS','SHOW CLOCK','EXPLAIN','SHOW GRANTS','Revisa además la fecha de la última ejecución.'],
['Todo proceso automático debe tener:','Registro, aviso y una persona responsable','Tres servidores','Una contraseña compartida','Un disparador por tabla','Lo que nadie vigila deja de funcionar sin que se note.']])]
] });
})(BD);
