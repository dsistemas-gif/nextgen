/* Actividad 5.5 · Arquitecto de datos */
(({ actividad, clasificar, cuestionario, simular, sql, barra }) => {
const M=[['sql','MySQL'],['kv','Redis'],['doc','MongoDB'],['col','Cassandra'],['gra','Grafo']];const neg=(t,nota,it,e)=>({t,nota,e,sol:Object.fromEntries(it.map(([k,,m])=>[k,m])),g:it.map(([k,n])=>[k,n,M]),ver:s=>({filas:it.map(([k,n,m,x])=>[n,M.find(o=>o[0]==s[k])[1],s[k]==m,n+': '+x]).concat([['Motores que mantener',String(new Set(it.map(([k])=>s[k])).size)]])})});
const quo=(t,nota,N,meta,sol,m,e)=>({t,nota:nota+` Hay ${N} copias.`,e,sol,g:[['w','W: copias que confirman la escritura',Array.from({length:N},(_,i)=>[String(i+1),String(i+1)])],['r','R: copias que se consultan al leer',Array.from({length:N},(_,i)=>[String(i+1),String(i+1)])]],ver:s=>{const w=+s.w,r=+s.r,ok=meta(w,r);return{html:barra('R + W',r+w,2*N,(r+w)+' de '+N+' + 1 necesarias',r+w<=N),filas:[['¿Lee siempre lo último?',r+w>N?'Sí':'No'],['Caídas que tolera al escribir',String(N-w)],['Caídas que tolera al leer',String(N-r)],['¿Cumple lo pedido?',ok?'Sí':'No',ok,m]]}}});
actividad({ id: "5.5", unidad: "Unidad V. Bases de datos NoSQL", tema: "Casos de uso de bases de datos NoSQL", titulo: "Arquitecto de datos",
  intro: "Diseña sistemas con varios motores, calcula quórums y logra que la venta siga cuando algo se cae.",
  logro: "Asignas un registro oficial, calculas R + W > N y planeas qué hacer ante cada falla.",
  niveles: [
['Cuatro negocios','Arquitecto políglota','Asigna un motor a cada necesidad.','Usa solo los motores que hagan falta.',simular([
neg('Librería El Faro','40 pedidos por hora, carrito que caduca y reseñas con forma variable.',[['a','Pedidos y existencias','sql','hay reglas, relaciones y dinero.'],['b','Carrito y sesión','kv','una clave exacta con vencimiento.'],['c','Reseñas','doc','se leen completas y tienen campos variables.']],'Tres motores, cada uno con un motivo.'),
neg('Red de monitoreo de ríos','60 000 sensores que miden cada 10 segundos. Las cuentas de usuario tienen permisos y contratos.',[['a','Lecturas de sensores','col','escritura continua que se lee por tramos.'],['b','Contratos y usuarios','sql','hay relaciones y reglas.']],'6 000 escrituras por segundo justifican las columnas anchas.'),
neg('Aseguradora contra fraude','Pólizas con reglas estrictas y búsqueda de redes de personas que comparten teléfonos y domicilios.',[['a','Pólizas y pagos','sql','son transacciones con reglas.'],['b','Redes sospechosas','gra','importan los caminos entre personas.']],'El grafo se reconstruye desde los datos oficiales.'),
neg('Papelería de barrio','30 ventas al día, 400 productos iguales en estructura y una computadora.',[['a','Ventas','sql','son datos relacionados.'],['b','Productos','sql','todos tienen los mismos campos.'],['c','Clientes','sql','se relacionan con las ventas.']],'Un solo motor. La sencillez también es una decisión técnica.')])],
['Calcula el quórum','Maestro del quórum','Configura tres sistemas replicados.','Si R + W > N, la lectura siempre incluye una copia al día.',simular([
quo('Reseñas confiables','Queremos leer siempre lo último y tolerar una caída al leer y al escribir.',3,(w,r)=>w+r>3&&w<=2&&r<=2,{w:'2',r:'2'},'Busca R + W > 3 sin exigir las tres copias en ninguna operación.','2 + 2 = 4, mayor que 3, y tolera una copia caída.'),
quo('Contador de visitas','Solo importa la velocidad: aceptar con una copia y leer de una copia.',3,(w,r)=>w==1&&r==1,{w:'1',r:'1'},'Lo más rápido es pedir una sola respuesta.','Puede leer un número atrasado, y aquí no importa.'),
quo('Configuración que casi nunca cambia','Se lee miles de veces por segundo: que baste una copia al leer y que siempre sea la última versión.',5,(w,r)=>r==1&&w+r>5,{w:'5',r:'1'},'Si R es 1, ¿cuántas deben confirmar la escritura para superar 5?','Lectura rapidísima, pero ninguna escritura mientras falte una copia.')])],
['Se cae un motor','Plan B','Elige la respuesta ante ocho sucesos.','Distingue la fuente oficial de las copias que pueden reconstruirse.',clasificar(['Detener esa función|Es el registro oficial','Seguir con alternativa|Es una copia o un lujo','Reintentar después|El cambio espera su turno'],[
['MySQL no responde y alguien quiere pagar.',0,'Sin el registro oficial no se confirma una venta.'],
['Redis se reinició y los carritos están vacíos.',1,'Se vuelve a armar; molesta, pero no se pierde una venta pagada.'],
['El buscador no recibió un producto nuevo.',2,'La fila queda en pendiente_envio.'],
['El servicio de recomendaciones está caído.',1,'Se muestran los más vendidos.'],
['MongoDB está caído y la página muestra reseñas.',1,'Se oculta la sección.'],
['La confirmación de envío falló por un corte de red.',2,'El proceso repite el envío y debe ser idempotente.'],
['No se puede comprobar la existencia del último ejemplar.',0,'Se evita vender dos veces.'],
['El sensor perdió la señal durante 10 minutos.',2,'Guarda sus lecturas y las reenvía.']])],
['Reto final','Directora de arquitectura','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuántos sistemas tienen la última palabra sobre un dato?','Uno','Todos','Dos, por seguridad','Ninguno','Los demás son copias.'],
['¿Por qué es frágil escribir en dos bases desde el programa?','Si falla la segunda, quedan distintas','Porque gasta teclado','Porque está prohibido','Porque se duplica el usuario','Es mejor propagar desde una tabla de pendientes.'],
['Con N = 3, W = 3 y R = 1, si cae una copia:','Se puede leer, pero no escribir','No pasa nada','Se puede escribir, pero no leer','Se borra todo','La escritura exige las tres.'],
['12 sensores con una lectura por minuto son 17 280 filas al día. Conviene:','La base relacional que ya existe','Un clúster de Cassandra','Un grafo','No guardarlas','Son 0.2 escrituras por segundo.'],
['Cada motor adicional también agrega:','Respaldos, monitoreo, seguridad y capacitación','Solo velocidad','Menos trabajo','Nada','Un equipo pequeño no puede sostener cinco bases.'],
['El proceso que propaga cambios debe ser idempotente porque:','Puede enviar dos veces el mismo cambio','Es más elegante','Usa menos memoria','Lo pide MySQL','Un reintento no debe duplicar efectos.']])]
] });
})(BD);
