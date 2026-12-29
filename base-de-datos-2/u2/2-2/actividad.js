/* Actividad 2.2 · El diario del servidor */
(({ actividad, clasificar, cuestionario, ordenar, simular, esc }) => {
const O=[['n','Nada'],['r','Rehacer'],['d','Deshacer']];const bit=(t,l,s,e,dif)=>({t,previo:'<div class="mono" style="font-size:14px;margin-bottom:12px">'+l.map((v,i)=>`<div style="padding:3px 6px;${/CHECK|CAÍDA/.test(v)?'background:var(--rosa);font-weight:700':''}">${i+1}. ${esc(v)}</div>`).join('')+'</div>',nota:dif?'Estrategia diferida: nada llegó a la base antes de confirmar.':'Estrategia inmediata: los cambios pueden llegar a disco antes de confirmar.',e,sol:s,g:Object.keys(s).map(k=>[k,k,dif?[['n','Nada'],['r','Rehacer']]:O]),ver:x=>({filas:Object.keys(s).map(k=>[k,O.find(o=>o[0]==x[k])[1],x[k]==s[k],k+': '+(s[k]=='n'?(dif?'nunca confirmó y sus cambios no llegaron a la base.':'confirmó antes del punto de control.'):s[k]=='r'?'busca su COMMIT después del punto de control.':'no aparece su COMMIT.')])})});
actividad({ id: "2.2", unidad: "Unidad II. Recuperación y seguridad de bases de datos", tema: "Técnicas de recuperación: bitácora, puntos de control, recuperación diferida e inmediata", titulo: "El diario del servidor",
  intro: "El servidor se cayó. Lee su diario y decide qué se rehace, qué se deshace y qué ya estaba a salvo.",
  logro: "Interpretas una bitácora con punto de control y ordenas la recuperación a un instante.",
  niveles: [
['Lee el diario','Lector de bitácoras','Decide el destino de cada transacción.','Lee la bitácora y elige una acción por transacción.',simular([
bit('Caída con tres transacciones',['T1 inicia','T1 cambia A: 10 → 15','T1 COMMIT','CHECKPOINT','T2 inicia','T2 cambia B: 7 → 9','T3 inicia','T2 COMMIT','T3 cambia C: 4 → 1','CAÍDA'],{T1:'n',T2:'r',T3:'d'},'T1 ya estaba en disco. T2 confirmó después del punto de control. T3 nunca confirmó.'),
bit('Una transacción cruza el punto de control',['T1 inicia','T2 inicia','T1 cambia A: 5 → 6','CHECKPOINT','T2 cambia B: 1 → 2','T1 COMMIT','T3 inicia','T3 cambia D: 8 → 0','T4 inicia','T4 cambia E: 3 → 4','T4 COMMIT','CAÍDA'],{T1:'r',T2:'d',T3:'d',T4:'r'},'T1 empezó antes, pero confirmó después del punto de control. T2 y T3 quedaron pendientes.'),
bit('El mismo suceso con estrategia diferida',['CHECKPOINT','T5 inicia','T5 cambia A: 6 → 9','T6 inicia','T6 cambia B: 2 → 8','T5 COMMIT','CAÍDA'],{T5:'r',T6:'n'},'En la diferida no hay nada que deshacer: T6 nunca tocó la base.',1)])],
['Volver a la hora exacta','Viajera del tiempo','Ordena dos procedimientos.','Un paso fuera de lugar puede repetir el error.',ordenar([
['Recuperar después de un DELETE equivocado','Error detectado','Tienda abierta','Primero evita que siga creciendo el daño y trabaja en una copia.',[['Detener las escrituras','Así no se mezclan ventas nuevas con datos incompletos.'],['Restaurar el último respaldo en otro servidor','El original se conserva como evidencia.'],['Buscar en el binlog la posición del DELETE','Marca dónde detenerse.'],['Reaplicar el binlog hasta justo antes del DELETE','Regresan los cambios buenos.'],['Comparar conteos y totales','Se comprueba antes de abrir.'],['Dirigir la tienda a la base recuperada','El servicio vuelve.']]],
['Las tres pasadas de ARIES','Servidor reinicia','Base consistente','Primero se entiende, después se repite y al final se corrige.',[['Análisis de la bitácora desde el punto de control','Averigua qué transacciones estaban activas.'],['Rehacer toda la historia','Deja la base como en el instante de la caída.'],['Deshacer lo que quedó sin confirmar','Revierte los cambios pendientes.']]]])],
['Tres bitácoras','Archivista de MySQL','Relaciona ocho tareas con su bitácora.','Cada una existe por una razón distinta.',clasificar(['redo log|Rehace tras una caída','undo log|Deshace y ofrece versiones','binlog|Replica y vuelve a un instante'],[
['Atender un ROLLBACK.',1,'Contiene los valores anteriores.'],
['Enviar los cambios a una réplica.',2,'La réplica repite esos cambios.'],
['Recuperar un COMMIT que no llegó a los archivos de datos.',0,'El registro llegó antes que el dato.'],
['Mostrar una versión anterior a quien está leyendo.',1,'Es la base de MVCC.'],
['Reaplicar las ventas de la mañana después de restaurar.',2,'Se hace con mysqlbinlog.'],
['Garantizar que COMMIT sobreviva a un apagón.',0,'COMMIT espera a que ese registro esté en disco.'],
['Averiguar en qué posición se ejecutó un DELETE.',2,'mysqlbinlog lo muestra en orden.'],
['Revertir lo que dejó pendiente una caída.',1,'Se usan los valores anteriores.']])],
['Reto final','Cronista del servidor','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué ordena la regla WAL?','El registro llega a disco antes que el dato','El dato llega antes que el registro','Todo se guarda al cerrar','Se escribe solo de noche','Así siempre hay con qué rehacer o deshacer.'],
['¿Para qué sirve el punto de control?','Para no leer toda la historia al recuperar','Para autorizar usuarios','Para guardar contraseñas','Para borrar la bitácora sin leerla','La lectura empieza ahí.'],
['T8 confirmó antes del punto de control. Tras la caída:','No requiere nada','Se deshace','Se rehace','Se pregunta al cliente','Sus cambios ya estaban en los archivos.'],
['¿Qué estrategia nunca necesita deshacer?','La diferida','La inmediata','ARIES','Ninguna necesita rehacer','Nada llega a la base antes de confirmar.'],
['Una empresa pone innodb_flush_log_at_trx_commit en 2 y se va la luz. Riesgo:','Perder alrededor de un segundo de confirmaciones','Perder toda la base','Que cambien las contraseñas','Ninguno','Se ganó velocidad a cambio de durabilidad.'],
['En la prueba del libro, ¿qué pasó con el cambio sin confirmar?','Se deshizo al reiniciar','Se conservó','Quedó a la mitad','Bloqueó la tabla para siempre','El precio volvió a 220.00.']])]
] });
})(BD);
