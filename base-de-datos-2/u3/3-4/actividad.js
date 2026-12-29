/* Actividad 3.4 · Parte la tabla */
(({ actividad, consulta, clasificar, cuestionario, simular, sql }) => {
const PT=[['p2024','2024','366'],['p2025','2025','365'],['p2026','2026','269'],['pmax','después','0']];const poda=(t,q,sol,e,m)=>({t,previo:consulta(q),e,sol:{p:sol},g:[['p','Particiones que se leen',PT.map(([k,a,f])=>[k,k,a+': '+f+' mil filas']),true]],ver:s=>{const ok=[...s.p].sort().join()==[...sol].sort().join();return{filas:[['Miles de filas por leer',String(s.p.reduce((a,k)=>a+ +PT.find(x=>x[0]==k)[2],0))],['¿Coincide con el plan?',ok?'Sí':'No',ok,m]]}}});
const RB=`CREATE TABLE venta_m (id INTEGER PRIMARY KEY, fecha TEXT NOT NULL, total INT NOT NULL);
INSERT INTO venta_m VALUES (1,'2026-08-04',300),(2,'2026-08-19',450),(3,'2026-09-02',220),(4,'2026-09-15',180),(5,'2026-09-30',600),(6,'2026-10-01',390),(7,'2026-10-20',540);
CREATE TABLE resumen_mes (mes TEXT PRIMARY KEY, ventas INT NOT NULL, total INT NOT NULL);
`;
actividad({ id: "3.4", unidad: "Unidad III. Optimización de consultas y rendimiento", tema: "Optimización del esquema de la base de datos: desnormalización y particionamiento", titulo: "Parte la tabla",
  intro: "Cambia la forma de las tablas sin perder la verdad de los datos.",
  logro: "Predices la poda, juzgas redundancias y mantienes un resumen que cuadra.",
  niveles: [
['¿Qué se abre?','Podador de tablas','Predice las particiones de cuatro consultas.','La tabla venta_part está dividida por año según fecha. Marca solo las particiones que se leerán.',simular([
poda('Ventas de mayo de 2026',"SELECT SUM(total) FROM venta_part\nWHERE fecha >= '2026-05-01' AND fecha < '2026-06-01'",['p2026'],'Hay poda: solo un año.','Mayo de 2026 vive en una sola partición.'),
poda('Un cliente, sin fecha','SELECT SUM(total) FROM venta_part\nWHERE id_cliente = 500',['p2024','p2025','p2026','pmax'],'Sin fecha en la condición no hay poda: el cliente puede estar en cualquiera.','La condición no incluye la columna de partición.'),
poda('Temporada de invierno',"SELECT SUM(total) FROM venta_part\nWHERE fecha BETWEEN '2025-12-15' AND '2026-01-15'",['p2025','p2026'],'El periodo cruza dos años.','Revisa el año de cada extremo.'),
poda('Un día exacto de un cliente',"SELECT * FROM venta_part\nWHERE id_cliente = 500 AND fecha = '2024-03-08'",['p2024'],'La fecha permite la poda; dentro de la partición, un índice por cliente termina el trabajo.','Basta una igualdad sobre la fecha.')])],
['¿Vale la pena repetir?','Juez de redundancias','Juzga ocho decisiones.','Pregunta si es el mismo hecho repetido y quién lo mantendrá.',clasificar(['Conviene|Se midió y tiene dueño','No conviene|Riesgo sin beneficio','No es redundancia|Es otro hecho'],[
['Tabla con ventas por mes cerrado, comparada cada noche con el detalle.',0,'El pasado no cambia y se verifica.'],
['precio_unitario en el renglón de venta.',2,'Es el precio cobrado ese día.'],
['Copiar el teléfono del cliente en cada pedido «por si acaso».',1,'Nadie lo actualizará y nadie lo pidió.'],
['Total guardado en la venta, calculado por un disparador, en un tablero que se consulta sin parar.',0,'Mucha lectura y un responsable claro.'],
['Guardar edad y fecha de nacimiento.',1,'La edad queda mal en el siguiente cumpleaños.'],
['El domicilio al que se envió un paquete, aunque el cliente después se mude.',2,'Es el domicilio de aquel envío.'],
['Duplicar una tabla que nadie ha medido, porque se siente lenta.',1,'Primero se prueba con consulta e índice.'],
['Contador de reseñas dentro del libro, recalculado cada madrugada.',0,'Tiene proceso de corrección.']])],
['Un resumen que cuadra','Contador de meses','Crea, comprueba y repara un resumen.','venta_m tiene siete ventas. SUBSTR(fecha, 1, 7) obtiene el mes, como 2026-09.',sql([
{t:'Llena el resumen',guia:'Inserta en resumen_mes, por cada mes, la cantidad de ventas y el total.',base:RB,ini:'INSERT INTO resumen_mes\nSELECT ',sol:'INSERT INTO resumen_mes\nSELECT SUBSTR(fecha, 1, 7), COUNT(*), SUM(total)\nFROM venta_m\nGROUP BY SUBSTR(fecha, 1, 7);',pista:'Tres columnas: el mes, COUNT(*) y SUM(total), agrupadas por mes.',e:'Tres filas contestan lo que antes exigía recorrer todo.',ver:'SELECT * FROM resumen_mes'},
{t:'¿Dónde no cuadra?',guia:'Alguien registró una venta atrasada y el resumen de septiembre no se enteró. Muestra mes, total del resumen y total real, solo del mes que difiere.',base:RB+"INSERT INTO resumen_mes SELECT SUBSTR(fecha,1,7), COUNT(*), SUM(total) FROM venta_m GROUP BY 1; INSERT INTO venta_m VALUES (8,'2026-09-28',250);",ini:'SELECT r.mes, r.total, SUM(v.total) AS real\nFROM resumen_mes r\nJOIN venta_m v ON SUBSTR(v.fecha, 1, 7) = r.mes\nGROUP BY r.mes, r.total\n',sol:'SELECT r.mes, r.total, SUM(v.total) AS real\nFROM resumen_mes r\nJOIN venta_m v ON SUBSTR(v.fecha, 1, 7) = r.mes\nGROUP BY r.mes, r.total\nHAVING r.total <> SUM(v.total);',pista:'Agrega HAVING para comparar r.total con SUM(v.total).',e:'Faltan 250 pesos en septiembre: 1 000 contra 1 250.'},
{t:'Repara sin duplicar',guia:'Corrige septiembre con REPLACE INTO, calculando de nuevo desde venta_m. Así puede repetirse sin daño.',base:RB+"INSERT INTO resumen_mes SELECT SUBSTR(fecha,1,7), COUNT(*), SUM(total) FROM venta_m GROUP BY 1; INSERT INTO venta_m VALUES (8,'2026-09-28',250);",ini:'REPLACE INTO resumen_mes\n',sol:"REPLACE INTO resumen_mes\nSELECT SUBSTR(fecha, 1, 7), COUNT(*), SUM(total)\nFROM venta_m\nWHERE SUBSTR(fecha, 1, 7) = '2026-09'\nGROUP BY SUBSTR(fecha, 1, 7);",pista:'El mismo SELECT del primer reto, filtrado a septiembre.',e:'Reemplazar por el valor calculado es idempotente: repetirlo da lo mismo.',ver:'SELECT * FROM resumen_mes',usa:[[/select/i,'Calcula el valor con SELECT en lugar de escribirlo a mano.']]}])],
['Reto final','Urbanista de datos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué necesita una consulta para que haya poda?','Una condición sobre la columna de partición','Un ORDER BY','Una función','Un alias','Sin ella se leen todas las partes.'],
['¿Qué es más rápido para eliminar un año completo?','DROP PARTITION','DELETE fila por fila','UPDATE','SELECT','En el libro: 0.018 contra 1.19 segundos.'],
['Límite de una tabla particionada en InnoDB:','No admite claves foráneas','No admite fechas','Solo acepta 10 filas','No permite índices','La columna de partición también debe estar en toda clave única.'],
['Repartir filas entre servidores distintos es:','Fragmentar o sharding','Normalizar','Podar','Enmascarar','Es el último recurso por su complejidad.'],
['Antes de desnormalizar hay que:','Medir después de probar consulta e índice','Comprar otro servidor','Borrar claves foráneas','Quitar los respaldos','Y escribir quién mantendrá la copia.'],
['¿Qué riesgo tiene una tabla de resumen?','Quedar atrasada respecto al detalle','No poder leerse','Bloquear el teclado','Eliminar índices','Por eso se programa su verificación.']])]
] });
})(BD);
