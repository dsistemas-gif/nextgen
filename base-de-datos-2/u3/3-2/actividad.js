/* Actividad 3.2 · Reescribe y gana */
(({ actividad, FARO, calcular, consulta, clasificar, cuestionario, ordenar, simular, encontrar, sql, barra }) => {
const nof=[/^(?![\s\S]*\b(year|month|strftime|substr)\s*\()/i,'La columna sigue dentro de una función. Compara con un rango.'];const PLAN=q=>'EXPLAIN QUERY PLAN '+q;
actividad({ id: "3.2", unidad: "Unidad III. Optimización de consultas y rendimiento", tema: "Estrategias de optimización de consultas: reescritura de consultas, uso de índices", titulo: "Reescribe y gana",
  intro: "Libera columnas atrapadas en funciones y elige índices que dejen todo servido.",
  logro: "Reescribes condiciones, diseñas índices compuestos y conservas intacto el resultado.",
  niveles: [
['¿Puede usar el índice?','Libera la columna','Clasifica diez condiciones.','Hay un índice en la columna de cada condición. Decide si sirve para ir directo a las filas.',clasificar(['Aprovechable|El índice lleva directo','No aprovechable|Se revisa fila por fila'],[
['YEAR(fecha) = 2026',1,'Hay que calcular el año de cada fila.'],
["fecha >= '2026-01-01' AND fecha < '2027-01-01'",0,'Es un tramo continuo del índice.'],
["nombre LIKE 'ruiz%'",0,'El inicio del texto está definido.'],
["nombre LIKE '%ruiz'",1,'El índice ordena por el inicio, no por el final.'],
['total * 1.16 > 500',1,'La operación está sobre la columna.'],
['total > 500 / 1.16',0,'La operación pasó al valor.'],
['telefono = 8112345678, con telefono de tipo VARCHAR',1,'Cada texto se convierte a número antes de comparar.'],
["telefono = '8112345678'",0,'Los tipos coinciden.'],
['id_cliente = 500',0,'Igualdad directa.'],
["UPPER(correo) = 'ANA@FARO.EXAMPLE'",1,'La función esconde la columna.']])],
['Mismo resultado, mejor camino','Reescritora veloz','Reescribe tres consultas en una base real.','Se compara el resultado y la forma. El resultado no debe cambiar.',sql([
{t:'Ventas de octubre',guia:'Reescribe la condición como un rango de fechas, sin funciones sobre la columna.',ini:'SELECT id_venta, fecha\nFROM venta\nWHERE YEAR(fecha) = 2026 AND MONTH(fecha) = 10;',sol:"SELECT id_venta, fecha\nFROM venta\nWHERE fecha >= '2026-10-01' AND fecha < '2026-11-01';",pista:"fecha >= el primer día del mes y fecha < el primer día del mes siguiente.",e:'El extremo final abierto incluye el día 31 completo, aunque la columna tuviera hora.',usa:[nof,[/fecha\s*(>|<|between)/i,'Usa un rango sobre fecha.']]},
{t:'Despeja la columna',guia:'Con IVA de 16%, busca los libros cuyo precio final supera 400. Deja precio sola de un lado.',ini:'SELECT id_libro, precio\nFROM libro\nWHERE precio * 1.16 > 400;',sol:'SELECT id_libro, precio\nFROM libro\nWHERE precio > 400 / 1.16;',pista:'Pasa el 1.16 al otro lado, dividiendo.',e:'La división se hace una sola vez y no por cada fila.',usa:[[/^(?![\s\S]*precio\s*\*)/i,'Precio todavía se multiplica en cada fila.']]},
{t:'Solo importa si existe',guia:'Muestra el nombre de los clientes que nunca han comprado. Cambia NOT IN por NOT EXISTS.',ini:'SELECT nombre\nFROM cliente\nWHERE id_cliente NOT IN (SELECT id_cliente FROM venta);',sol:'SELECT c.nombre\nFROM cliente c\nWHERE NOT EXISTS (SELECT 1 FROM venta v WHERE v.id_cliente = c.id_cliente);',pista:'Dentro de EXISTS, relaciona v.id_cliente con c.id_cliente.',e:'Si la subconsulta tuviera un nulo, NOT IN no devolvería a nadie. NOT EXISTS no sufre ese problema.',usa:[[/not\s+exists/i,'Usa NOT EXISTS.']]}])],
['Diseña el índice','Arquitecto de índices','Elige el índice de cuatro consultas.','Guía: igualdad, después orden y al final rango. Si contiene todo lo pedido, cubre la consulta. Los porcentajes son ilustrativos.',simular([
['Últimas 5 compras de un cliente','SELECT fecha, total … WHERE id_cliente = 500 ORDER BY fecha DESC LIMIT 5','c',[['a','(fecha)',60,'Recorre fechas de todos los clientes.'],['b','(id_cliente)',12,'Encuentra al cliente, pero falta ordenar y visitar la tabla.'],['c','(id_cliente, fecha, total)',1],['d','(total, fecha, id_cliente)',100,'La igualdad quedó en el último lugar.']],'Llega al cliente, ya ordenado y con el total incluido.'],
['Suma de un mes','SELECT SUM(total) … WHERE fecha >= ? AND fecha < ?','b',[['a','(fecha)',40,'Encuentra el tramo, pero visita la tabla por cada total.'],['b','(fecha, total)',5],['c','(total, fecha)',100,'El rango no está en la primera columna.'],['d','(id_cliente)',100,'La consulta no filtra por cliente.']],'Índice de cobertura: no se visita la tabla. En el libro bajó de 73 a 9.9 ms.'],
['Pedidos pendientes por antigüedad','SELECT id … WHERE estado = \'pendiente\' ORDER BY fecha','a',[['a','(estado, fecha)',2],['b','(fecha, estado)',100,'Recorre todas las fechas para encontrar los pendientes.'],['c','(estado)',15,'Falta ordenar por fecha.'],['d','(fecha)',100,'Pasa también por los pedidos entregados.']],'Igualdad primero y orden después: sale ordenado sin trabajo adicional.'],
['Sucursal y rango de total','SELECT id … WHERE sucursal = 3 AND total > 900','d',[['a','(total)',45,'Trae ventas grandes de todas las sucursales.'],['b','(total, sucursal)',45,'Empieza por el rango y no aprovecha bien la igualdad.'],['c','(sucursal)',30,'Lee toda la sucursal y revisa cada total.'],['d','(sucursal, total)',3]],'La igualdad fija el lugar y el rango recorre un tramo.']
].map(([t,q,k,o,e])=>({t,e,sol:{i:k},previo:consulta(q),g:[['i','Índice',o.map(x=>[x[0],x[1]])]],ver:s=>{const x=o.find(y=>y[0]==s.i);return{html:barra('Trabajo relativo',x[2],100,x[2]+' de 100',s.i!=k),filas:[['¿Es la mejor opción?',s.i==k?'Sí':'No',s.i==k,x[3]]]}}})))],
['Reto final','Velocista de SQL','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué es un índice de cobertura?','El que contiene todo lo que la consulta pide','El que cubre todas las tablas','El de la clave primaria','El que protege con contraseña','EXPLAIN lo muestra como Using index.'],
['LIMIT 20 OFFSET 80000 es lento porque:','Lee y descarta 80 000 filas','Devuelve 80 000 filas','No usa SELECT','Bloquea la tabla','La paginación por clave va directo.'],
['¿Cuándo usar UNION ALL?','Cuando no puede haber repetidos o no importan','Siempre que haya texto','Nunca','Para borrar filas','Evita comparar para quitar duplicados.'],
['¿Qué precio tienen los índices?','Espacio y escrituras más lentas','Resultados distintos','Menos filas en la tabla','Ninguno','En el libro ocupaban casi el doble que los datos.'],
['Una reescritura es válida si:','Devuelve lo mismo con menos trabajo','Es más corta','Usa mayúsculas','No tiene WHERE','Primero se compara el resultado y luego el tiempo.'],
['«Filtra en WHERE y no en HAVING» conviene cuando:','La condición no depende del grupo','Hay un COUNT en la condición','No hay tabla','La consulta usa LIMIT','Se descartan filas antes de agrupar.']])]
] });
})(BD);
