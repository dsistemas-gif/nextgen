/* Actividad 4.3 · Fábrica de funciones */
(({ actividad, calcular, consulta, clasificar, cuestionario, simular }) => {
const cam=(orden,p,n)=>{const c=orden=='bien'?[[10,.15],[5,.1]]:[[5,.1],[10,.15]];const f=c.find(x=>n>=x[0]);return Math.round(p*(1-(f?f[1]:0))*100)/100};const m2=v=>v.toFixed(2);
actividad({ id: "4.3", unidad: "Unidad IV. Procedimientos almacenados, triggers y funciones", tema: "Funciones definidas por el usuario", titulo: "Fábrica de funciones",
  intro: "Entra a la fábrica: sigue un valor por la función y descubre dónde fallan los bordes.",
  logro: "Trazas funciones, eliges casos de prueba y decides cuándo no conviene una función.",
  niveles: [
['Sigue el valor','Operario de funciones','Calcula cuatro salidas.','Regla: de 5 a 9 piezas, 10% de descuento; de 10 en adelante, 15%.',calcular([
['precio_con_descuento(220, 5)','<p class="mono">IF p_piezas >= 10 THEN 0.15<br>ELSEIF p_piezas >= 5 THEN 0.10</p>','¿Qué devuelve?',198,'5 piezas ya entran al primer descuento.','220 × 0.90 = 198.00.'],
['precio_con_descuento(220, 10)','<p>10 piezas exactas.</p>','¿Qué devuelve?',187,'La primera condición se cumple.','220 × 0.85 = 187.00.'],
['precio_con_descuento(180, 4)','<p>4 piezas.</p>','¿Qué devuelve?',180,'Ninguna condición se cumple.','Sin descuento: 180.00.'],
['Dentro de una consulta','<p class="mono">SELECT 9 * precio_con_descuento(310, 9);</p>','¿Qué devuelve?',2511,'Primero la función y después la multiplicación.','310 × 0.90 = 279 por 9 son 2 511.']])],
['Prueba de bordes','Cazador de bordes','Encuentra el valor que delata el error.','Una de las funciones pregunta primero por 5 o más. Elige las piezas que muestran la diferencia.',simular([
['Condiciones en orden equivocado','La función defectuosa pregunta primero «¿5 o más?» y después «¿10 o más?». Precio: 100.',[4,7,10],n=>cam('bien',100,n),n=>cam('mal',100,n),'10','Con 4 y 7 ambas coinciden. En 10 una da 85 y la otra 90. Por eso se prueban los bordes.'],
['Mayor que o mayor o igual que','La función defectuosa usa p_piezas > 5 en lugar de >= 5. Precio: 100.',[3,5,8],n=>cam('bien',100,n),n=>n>=10?85:n>5?90:100,'5','Solo el 5 exacto muestra el error.'],
['Sin COALESCE','total_cliente suma las compras. A la versión defectuosa le falta COALESCE. Elige el cliente que lo demuestra.',['Ana','Marta','Iván'],n=>({Ana:1060,Marta:1220,'Iván':0})[n],n=>({Ana:1060,Marta:1220,'Iván':null})[n],'Iván','Iván no tiene compras: la suma de nada es nulo, no cero.']].map(([t,nota,o,A,B,k,e])=>({t,nota,e,sol:{n:k},g:[['n','Caso de prueba',o.map(x=>[String(x),String(x)])]],ver:s=>{const v=o.find(x=>String(x)==s.n),a=A(v),b=B(v),z=x=>x===null?'NULL':m2(x);return{filas:[['Resultado esperado',z(a)],['Función defectuosa',z(b)],['¿El caso delata el error?',a!==b?'Sí':'No',a!==b,'Las dos dan lo mismo. Ese caso no sirve para descubrir el defecto.']]}}})))],
['Función o procedimiento','Clasificadora de rutinas','Decide nueve necesidades.','Una función calcula un valor. Un procedimiento realiza una operación.',clasificar(['Función|Calcula y devuelve un valor','Procedimiento|Realiza una operación','Ninguna|Conviene otra solución'],[
['Calcular la edad a partir de la fecha de nacimiento.',0,'Un valor que se usa en muchas consultas.'],
['Registrar una inscripción con sus materias.',1,'Escribe en varias tablas dentro de una transacción.'],
['Usar un cálculo en WHERE sobre un millón de filas cada minuto.',2,'Una columna generada con índice evita ejecutar la función por fila.'],
['Obtener la comisión de una venta.',0,'Fórmula reutilizable.'],
['Cancelar un pedido y devolver la existencia.',1,'Es una operación con COMMIT.'],
['Traer el nombre de la categoría para 40 000 productos.',2,'Un JOIN lo resuelve de una vez, sin 40 000 consultas escondidas.'],
['Convertir pesos a centavos en varios reportes.',0,'Entrada, salida y nada más.'],
['Devolver tres resultados: total, impuesto y folio.',1,'Usa parámetros OUT.'],
['Rechazar un porcentaje mayor que 100.',2,'Es trabajo de CHECK.']])],
['Reto final','Directora de fábrica','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuántos valores devuelve una función en MySQL?','Uno','Ninguno','Tantos como filas','Dos','RETURN entrega un solo valor.'],
['DETERMINISTIC promete que:','La misma entrada da el mismo resultado','Terminará rápido','No tiene errores','Usa tablas','NOW() rompería esa promesa.'],
['¿Qué puede causar el error 1418 al crear una función?','No declarar su comportamiento con la bitácora activa','Escribirla en minúsculas','Tener dos parámetros','Usar RETURN','Declara DETERMINISTIC, NO SQL o READS SQL DATA.'],
['En el libro, la condición con función sobre un millón de filas tardó 4.2 s y la fórmula directa:','0.19 s','8 s','4.2 s','1 minuto','La función se llamó una vez por fila.'],
['¿Qué piezas se prueban en la regla de 5 y 10?','4, 5, 9 y 10','Solo 7','1 000','Ninguna','Los errores viven en los bordes.'],
['¿Qué función no puede hacer en MySQL?','Confirmar una transacción','Sumar','Usar IF','Recibir parámetros','COMMIT y ROLLBACK pertenecen a procedimientos.']])]
] });
})(BD);
