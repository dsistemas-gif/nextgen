/* Actividad 5.5 · Taller de velocidad */
(({ actividad, FARO, consulta, clasificar, cuestionario, ordenar, simular, sql }) => {
const G=FARO+'CREATE INDEX idx_venta_fecha ON venta(fecha);CREATE INDEX idx_libro_precio ON libro(precio);CREATE INDEX idx_libro_titulo ON libro(titulo);';
actividad({ id: "5.5", unidad: "Unidad V. Diseño básico de bases de datos relacionales", tema: "Consideraciones básicas de rendimiento y optimización", titulo: "Taller de velocidad",
  intro: "Una consulta lenta no se adivina, se mide. Encuentra el verdadero cuello de botella.",
  logro: "Mides, reescribes condiciones y optimizas lo que más pesa.",
  niveles: [
['¿Usa el índice?','Lector de planes','Clasifica diez condiciones.','Existe un índice en cada columna mencionada. ¿La condición permite usarlo para ir directo a las filas?',clasificar(['Lo aprovecha|La columna está libre','No lo aprovecha|Obliga a recorrer'],[
["fecha >= '2026-10-01'",0,'Es un rango sobre la columna.'],
['MONTH(fecha) = 10',1,'La función debe calcularse fila por fila.'],
["correo = 'ana@faro.example'",0,'Es una igualdad directa.'],
['precio * 2 > 600',1,'La operación oculta la columna. Escribe precio > 300.'],
["titulo LIKE '%miedo'",1,'No se conoce el inicio, y el índice está ordenado por el inicio.'],
["titulo LIKE 'SQL%'",0,'El inicio se conoce.'],
['id_cliente IN (3, 8, 15)',0,'Son tres búsquedas directas.'],
["UPPER(ciudad) = 'PUEBLA'",1,'La función oculta la columna.'],
['precio BETWEEN 100 AND 200',0,'Es un rango.'],
['existencia + 5 < 10',1,'Pasa la operación al otro lado: existencia < 5.']])],
['Reescribe sin cambiar la respuesta','Afinador de consultas','Resuelve cuatro retos en una base real.','Cada consulta funciona, pero oculta la columna o trae de más. Reescríbela y conserva el resultado.',sql([
{t:'Libera la fecha',guia:'Ventas del 12 de octubre de 2026 en adelante, dentro de octubre. No uses funciones sobre fecha.',ini:"SELECT id_venta, fecha\nFROM venta\nWHERE strftime('%m', fecha) = '10' AND strftime('%d', fecha) >= '12';",sol:"SELECT id_venta, fecha\nFROM venta\nWHERE fecha >= '2026-10-12' AND fecha < '2026-11-01';",pista:"Escribe dos límites: desde '2026-10-12' y antes de '2026-11-01'.",e:'El rango va directo a la parte del índice que interesa.',base:G,usa:[[/^(?![\s\S]*\b(strftime|month|year|day|date|substr)\s*\()/i,'El resultado es correcto, pero todavía hay una función sobre la fecha.'],[/fecha\s*(>=?|between|=)/i,'Usa un rango sobre la columna fecha.']]},
{t:'Libera el precio',guia:'Libros cuyo precio con 16% de impuesto supera 400 pesos. Muestra titulo y precio. Deja la columna precio sola de un lado.',ini:'SELECT titulo, precio\nFROM libro\nWHERE precio * 1.16 > 400;',sol:'SELECT titulo, precio\nFROM libro\nWHERE precio > 400 / 1.16;',pista:'Pasa el 1.16 dividiendo al otro lado.',e:'La condición equivale a precio mayor que 344.83, y ahora usa el índice.',base:G,usa:[[/^(?![\s\S]*precio\s*\*)(?![\s\S]*\*\s*precio)/i,'El resultado es correcto, pero la columna sigue dentro de una operación.']]},
{t:'Pide menos',guia:'La portada solo muestra titulo y precio de los tres libros más caros. Trae únicamente eso.',ini:'SELECT *\nFROM libro\nORDER BY precio DESC;',sol:'SELECT titulo, precio\nFROM libro\nORDER BY precio DESC\nLIMIT 3;',pista:'Nombra dos columnas y agrega LIMIT.',e:'Con el índice en precio, el sistema se detiene en la tercera fila.',base:G,orden:true},
{t:'De N + 1 a una sola consulta',guia:'El programa pide las ventas y después, una por una, el nombre de cada cliente. Obtén id_venta y nombre en una sola consulta.',ini:'SELECT id_venta, id_cliente FROM venta;\nSELECT nombre FROM cliente WHERE id_cliente = 1;',sol:'SELECT v.id_venta, c.nombre\nFROM venta v\nJOIN cliente c ON c.id_cliente = v.id_cliente;',pista:'Une venta con cliente.',e:'Un viaje a la base en lugar de seis.',base:G,usa:[[/join|,\s*cliente/i,'Hazlo en una sola consulta con JOIN.']]}])],
['¿Cuál optimizo primero?','Ojo de cuello de botella','Elige prioridad en tres sistemas.','Multiplica tiempo por número de veces. Elige la consulta que más tiempo consume al día.',simular([
['Tienda en línea',[['Reporte nocturno',40,1],['Buscar producto',.08,90000],['Pantalla de pago',.3,2000]],1,'7 200 segundos al día: la búsqueda pesa más que todo lo demás junto.'],
['Escuela en semana de inscripción',[['Lista de materias',.5,6000],['Imprimir horario',2,900],['Cierre de semestre',600,1]],0,'3 000 segundos. El cierre es lento, pero ocurre una vez.'],
['Hospital',[['Tablero que se refresca solo',.2,43200],['Historia clínica',1.5,1200],['Respaldo',1800,1]],0,'8 640 segundos. Quizá basta con refrescarlo menos.']
].map(([t,q,k,e])=>({t,nota:'La base de datos trabaja todo el día. El tiempo está en segundos por ejecución.',e,sol:{q:'q'+k},g:[['q','Optimizar primero',q.map((x,i)=>['q'+i,x[0],x[1]+' s, '+x[2].toLocaleString('es-MX')+(x[2]==1?' vez':' veces')+' al día'])]],ver:s=>{const i=+s.q[1],T=q.map(x=>x[1]*x[2]);return{filas:[['Tiempo diario de la elegida',Math.round(T[i]).toLocaleString('es-MX')+' s'],['Parte del total',Math.round(T[i]/T.reduce((a,b)=>a+b)*100)+'%'],['¿Es la que más consume?',i==k?'Sí':'No',i==k,'Hay otra con mayor tiempo total. Multiplica segundos por veces.']]}}})))],
['Método en cinco pasos','Método riguroso','Ordena el proceso de optimización.','Sin una medición inicial no se puede comprobar nada.',ordenar([['De la queja a la solución','El sistema está lento','El cambio queda documentado','Primero se mide. Los cambios se hacen de uno en uno.',[['Medir tiempo por número de veces','Es la línea base.'],['Ver el plan con EXPLAIN','Muestra qué índice usa y cuántas filas revisa.'],['Suponer una causa','Por ejemplo, una función sobre la columna.'],['Cambiar una sola cosa','Si cambias tres, no sabrás cuál funcionó.'],['Comprobar tiempo y resultado','Más rápido y con la misma respuesta.']]]])],
['Reto final','Optimizador','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En EXPLAIN aparece type = ALL y key = NULL. ¿Qué significa?','Recorre toda la tabla sin usar un índice','Usa todos los índices','La consulta falló','La tabla está vacía','ALL es un recorrido completo.'],
['Una reescritura es más rápida, pero devuelve dos filas menos. ¿Qué es?','Un error: cambió la pregunta','Una mejora','Una vista','Un índice nuevo','Optimizar conserva el resultado.'],
['¿Qué es el problema N + 1?','Una consulta por cada fila obtenida en otra','Una tabla con una fila de más','Un índice de más','Un error de suma','Se resuelve con una reunión.'],
['¿Cuándo ayuda más un índice?','Cuando se necesita una parte pequeña de las filas','Cuando se leen todas','Cuando la tabla tiene cinco filas','Cuando no hay WHERE','Si se necesitan casi todas, recorrer la tabla puede ser mejor.'],
['¿Por qué cambiar una sola cosa a la vez?','Para saber qué produjo el efecto','Para tardar más','Porque MySQL solo permite un cambio','Para ahorrar papel','Es la única forma de aprender del resultado.'],
['Proponen comprar un servidor del doble. ¿Qué haces antes?','Medir y revisar las consultas que más consumen','Comprarlo','Borrar datos antiguos','Quitar las claves','Una consulta mal escrita seguirá mal en un servidor mayor.']])]
] });
})(BD);
