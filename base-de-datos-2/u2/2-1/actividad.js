/* Actividad 2.1 · Central de emergencias */
(({ actividad, calcular, consulta, clasificar, cuestionario, simular }) => {
actividad({ id: "2.1", unidad: "Unidad II. Recuperación y seguridad de bases de datos", tema: "Tipos de fallos en bases de datos: hardware, software, desastres", titulo: "Central de emergencias",
  intro: "Suena el teléfono de emergencias. Averigua qué se rompió, cuánto se perdió y cómo se recupera.",
  logro: "Clasificas fallas, calculas RPO y RTO y eliges el remedio adecuado.",
  niveles: [
['Atiende las llamadas','Operador de guardia','Clasifica nueve emergencias.','Piensa qué se perdió: una operación, la memoria, el disco, el sitio o nada, porque alguien dio una orden equivocada.',clasificar(['De transacción|Se pierde una operación','Del sistema|Se pierde la memoria','De medio|Se pierde el disco','Humana|La orden fue el error','Desastre|Se pierde el sitio'],[
['«Se fue la luz y el servidor se reinició. El disco está bien.»',1,'La recuperación es automática al encender.'],
['«La venta fue rechazada porque no había existencia suficiente.»',0,'Basta con ROLLBACK.'],
['«El disco hace ruido y ya no se puede leer.»',2,'Hace falta un respaldo y la bitácora.'],
['«Ejecuté DELETE sin WHERE y se vació la tabla de clientes.»',3,'El servidor hizo justo lo que se le pidió.'],
['«Se inundó el local con todo y los discos de respaldo.»',4,'Solo sirve lo guardado en otro lugar.'],
['«Un interbloqueo canceló mi pedido.»',0,'Se repite la transacción completa.'],
['«El proceso de MySQL se cerró de golpe por falta de memoria.»',1,'Los archivos siguen en el disco.'],
['«Cargué los precios del mes pasado sobre los de hoy.»',3,'Una réplica también copiaría ese cambio.'],
['«Robaron los equipos de la sucursal.»',4,'Desapareció el sitio completo.']])],
['Mide la pérdida','Analista de riesgo','Resuelve cinco cálculos de RPO y RTO.','RPO mira hacia atrás: datos perdidos. RTO mira hacia adelante: tiempo sin servicio.',calcular([
['Último respaldo','<p>Respaldo a las 3:00. Falla a las 11:30. No hay bitácora aparte.</p>','¿Cuántas horas de datos se pierden?',8.5,'Resta las dos horas.','De 3:00 a 11:30 hay 8.5 horas.'],
['Ventas en riesgo','<p>La tienda abre a las 9:00, registra 24 ventas por hora y falla a las 11:30. El último respaldo es de las 3:00.</p>','¿Cuántas ventas se pierden?',60,'Cuenta solo las horas en que hubo ventas.','2.5 horas por 24 son 60 ventas.'],
['Con bitácora','<p>Ahora la bitácora se copia a otro sitio cada 5 minutos. Ritmo: 24 ventas por hora.</p>','¿Cuántas ventas se pierden como máximo?',2,'Cinco minutos es una doceava parte de la hora.','24 ÷ 12 = 2 ventas.'],
['Tiempo sin servicio','<p>Falla a las 17:30. A las 17:45 alguien se da cuenta, tarda 20 minutos en decidir y la restauración dura 35 minutos.</p>','¿Cuántos minutos estuvo la tienda sin servicio?',70,'Empieza a contar desde la falla, no desde que se notó.','15 + 20 + 35 = 70 minutos. Detectar y decidir también cuentan.'],
['¿Cumple el acuerdo?','<p>El objetivo de tiempo es de 60 minutos. En el simulacro se tardaron 84.</p>','¿Cuántos minutos hay que recortar?',24,'Resta el objetivo.','84 − 60 = 24. El objetivo se cumple practicando, no escribiéndolo.']])],
['Elige el remedio','Rescate certero','Atiende cuatro casos completos.','Elige el remedio y lo que se conserva. Un remedio puede traer de vuelta el error.',simular([
['Un empleado borró todas las ventas a las 13:10. Hay respaldo de las 2:00 y bitácora completa.','pit','reciente','Se restaura y se reaplica hasta las 13:09. Si se reaplica todo, se repite el borrado.',{rep:'La réplica también copió el borrado.',ini:'Reiniciar no recupera lo borrado y confirmado.',res:'Perderías las ventas de la mañana, y la bitácora puede evitarlo.',rol:'La transacción ya se confirmó.'}],
['Apagón. El disco está intacto y MySQL vuelve a encender.','ini','reciente','La recuperación automática rehace y deshace con la bitácora.',{pit:'No hace falta restaurar: los archivos están bien.',res:'Restaurar un respaldo viejo haría perder datos.',rep:'No es necesario cambiar de servidor si este ya encendió.',rol:'Las transacciones pendientes ya se deshacen solas.'}],
['Se dañó el disco. Hay una réplica al día en otro equipo.','rep','reciente','La réplica toma el lugar en minutos.',{ini:'El disco no se puede leer.',res:'Funciona, pero tarda más y pierde datos.',pit:'Funciona, pero la réplica es mucho más rápida.',rol:'No hay base donde ejecutarlo.'}],
['Incendio en el local. El respaldo externo es de anoche y la bitácora se quemó.','res','anoche','Se recupera lo de anoche. La próxima vez, la bitácora también debe salir del local.',{ini:'El servidor ya no existe.',pit:'La bitácora se perdió en el incendio.',rep:'No había réplica en otro sitio.',rol:'No hay base donde ejecutarlo.'}]].map(([t,a,b,e,x])=>({t,e,sol:{a,b},g:[['a','Remedio',[['ini','Reiniciar y dejar que se recupere'],['rol','Ejecutar ROLLBACK'],['res','Restaurar solo el respaldo'],['pit','Restaurar y reaplicar hasta un instante'],['rep','Cambiar a la réplica']]],['b','Se recupera',[['reciente','Casi todo lo reciente'],['anoche','Solo hasta el último respaldo'],['nada','Nada']]]],ver:s=>({filas:[['¿Remedio adecuado?',s.a==a?'Sí':'No',s.a==a,x[s.a]],['¿Alcance correcto?',s.b==b?'Sí':'No',s.b==b,'Piensa en la copia más reciente que sobrevivió.']]})})))],
['Reto final','Jefe de emergencias','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué se pierde en una falla del sistema?','La memoria, no el disco','El sitio completo','El disco y los respaldos','Una sola fila','Por eso basta con la bitácora al reiniciar.'],
['¿Por qué una réplica no protege de un DELETE equivocado?','Porque copia el borrado en segundos','Porque no guarda clientes','Porque solo tiene índices','Porque está apagada','Réplica y respaldo resuelven problemas distintos.'],
['RPO de 5 minutos significa:','Se acepta perder hasta 5 minutos de datos','El servicio vuelve en 5 minutos','Se respalda 5 veces al día','La consulta tarda 5 minutos','El tiempo de regreso es el RTO.'],
['¿Quién decide el RPO y el RTO?','El negocio, según el costo de cada opción','Solo el proveedor','El fabricante del disco','La persona que programa','Cada reducción cuesta dinero.'],
['En el caso de GitLab de 2017, los respaldos:','Fallaban y los avisos no llegaban','Eran perfectos','No existía bitácora de nada','Se vendieron','Nadie había comprobado que funcionaran.'],
['Todo depende de un solo servidor. Eso es:','Un punto único de falla','Una ventaja','Un punto de control','Un cuasi identificador','Si se avería, todo se detiene.']])]
] });
})(BD);
