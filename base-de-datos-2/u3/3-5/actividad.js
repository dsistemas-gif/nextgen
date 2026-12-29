/* Actividad 3.5 · Sala de máquinas */
(({ actividad, calcular, consulta, clasificar, cuestionario, simular, barra }) => {
const mem=(t,ram,con,mb,ok,e)=>{const uso=b=>b+2+con*mb/1024;return{t,nota:`Servidor dedicado con ${ram} GB. Reserva 2 GB para el sistema. En el pico hay ${con} conexiones activas que usan ${mb} MB cada una.`,e,sol:{b:String(ok)},g:[['b','Tamaño del buffer pool',[Math.round(ram*.2),ok,Math.round(ram*.95)].filter((x,i,a)=>a.indexOf(x)==i).map(x=>[String(x),x+' GB'])]],ver:s=>{const b=+s.b,u=uso(b);return{html:barra('Memoria comprometida',Math.min(u,ram),ram,u.toFixed(1)+' de '+ram+' GB',u>ram),filas:[['Buffer pool',b+' GB ('+Math.round(b/ram*100)+'%)'],['¿Cabe en el pico?',u<=ram?'Sí':'No',u<=ram,'En el pico faltaría memoria y el sistema podría detener MySQL.'],['¿Aprovecha el equipo?',b/ram>=.5?'Sí':'No',b/ram>=.5,'Quedaría mucha memoria sin usar mientras se lee del disco.']]}}}};
actividad({ id: "3.5", unidad: "Unidad III. Optimización de consultas y rendimiento", tema: "Ajuste de parámetros del SGBD para mejorar el rendimiento", titulo: "Sala de máquinas",
  intro: "Ajusta las perillas de un servidor con cabeza fría: un cambio, una medición y un camino de regreso.",
  logro: "Repartes memoria, interpretas indicadores y evitas ajustes que ponen en riesgo los datos.",
  niveles: [
['Reparte la memoria','Maquinista de RAM','Configura tres servidores.','El buffer pool conserva datos e índices. Las conexiones también consumen memoria.',simular([
mem('Tienda mediana',16,200,16,10,'10 + 2 + 3.1 = 15.1 GB. Cabe con un margen pequeño.'),
mem('Universidad en reinscripciones',32,400,16,22,'22 + 2 + 6.3 = 30.3 GB. El pico decide, no el promedio.'),
mem('Papelería con equipo pequeño',8,60,16,5,'5 + 2 + 0.9 = 7.9 GB. Más de la mitad para datos.')])],
['Lee los medidores','Ingeniera de indicadores','Resuelve cuatro cálculos.','Usa dos decimales cuando haga falta.',calcular([
['Tasa de aciertos','<p>Solicitudes: 2 000 000. Lecturas de disco: 40 000.</p>','¿Qué porcentaje se resolvió en memoria?',98,'(1 − lecturas ÷ solicitudes) × 100.','1 − 0.02 = 0.98.'],
['Conexiones que caben','<p>Quedan 4 GB para conexiones. Cada una usa 16 MB. Un GB tiene 1 024 MB.</p>','¿Cuántas caben?',256,'Convierte 4 GB a MB y divide.','4 096 ÷ 16 = 256.'],
['Ahorro al agrupar','<p>2 000 inserciones, cada una con su COMMIT: 1.45 s. En una sola transacción: 0.29 s.</p>','¿Qué porcentaje de tiempo se ahorró?',80,'Resta y divide entre el tiempo original.','1.16 ÷ 1.45 = 0.80. Y sin perder durabilidad.'],
['Temporales en disco','<p>De 5 000 tablas temporales, 1 250 se escribieron en disco.</p>','¿Qué porcentaje fue a disco?',25,'Divide y multiplica por 100.','Conviene revisar qué consulta las crea antes de mover una perilla.']])],
['¿Lo aplicarías?','Freno de emergencia','Dictamina nueve propuestas.','Piensa en la evidencia, en la seguridad de los datos y en el camino de regreso.',clasificar(['Adelante|Seguro y con método','Primero mide|Falta evidencia','Peligro|Pone en riesgo datos o servicio'],[
['Activar el registro de consultas lentas con umbral de 1 segundo.',0,'Aporta evidencia a bajo costo.'],
['Copiar quince parámetros de un foro el viernes de ofertas.',2,'No sabrías cuál revertir.'],
['Duplicar la memoria porque «la página se siente lenta».',1,'La tasa de aciertos quizá ya es de 99%.'],
['Poner innodb_flush_log_at_trx_commit en 0 en el sistema de pagos.',2,'Una caída borraría pagos confirmados.'],
['Usar un grupo de conexiones en la aplicación.',0,'Evita abrir miles de conexiones.'],
['Lanzar sysbench contra el servidor de producción al mediodía.',2,'La prueba de estrés se hace en una copia.'],
['Subir max_connections a 5 000.',2,'Podría agotar la memoria. Ocho núcleos no atienden 5 000 trabajos a la vez.'],
['Cambiar un parámetro en la copia, medir y anotar cómo volver.',0,'Ese es el método.'],
['Aumentar la bitácora redo sin saber si se llena.',1,'Primero se revisa el indicador.']])],
['Reto final','Jefa de máquinas','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué se revisa antes de mover una perilla?','Consultas e índices','El color del tablero','La marca del equipo','El nombre de la base','Una reescritura suele ganar más que un parámetro.'],
['SET PERSIST se distingue de SET GLOBAL en que:','Conserva el valor después de reiniciar','Solo afecta a una sesión','Borra la configuración','Requiere root en Windows','SET GLOBAL se pierde al reiniciar.'],
['¿Qué valor inicial tiene el buffer pool de MySQL 8.4?','128 MB','16 GB','1 KB','La mitad de la RAM siempre','Suele ser insuficiente para un servidor dedicado.'],
['Aparece Too many connections. Primer remedio:','Un grupo de conexiones','Reiniciar cada hora','Quitar índices','Desactivar la bitácora','Varios usuarios comparten conexiones por turnos.'],
['¿Cuántos parámetros se cambian a la vez?','Uno','Quince','Todos los que se pueda','Los que diga un foro','De otro modo no se sabe qué produjo el efecto.'],
['¿Qué es una línea base?','La medición previa con que se compara','El primer renglón del archivo','El cable principal','Un índice','Sin ella no se demuestra una mejora.']])]
] });
})(BD);
