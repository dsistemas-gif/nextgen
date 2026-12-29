/* Actividad 6.2 · Signos vitales */
(({ actividad, calcular, consulta, clasificar, cuestionario, simular, rejilla, barra }) => {
const num=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ');const qx=(t,l,k,e)=>({t,nota:'Datos ilustrativos de un día.',previo:rejilla(['Consulta','Veces','Promedio (ms)'],l.map(x=>[x[0],num(x[1]),String(x[2])])),e,sol:{q:String(k)},g:[['q','Atiende primero',l.map((x,i)=>[String(i),x[0]])]],ver:s=>{const T=l.map(x=>x[1]*x[2]/1000),m=Math.max(...T);return{html:barra('Tiempo total de tu elección',T[+s.q],m,num(Math.round(T[+s.q]))+' s',T[+s.q]<m),filas:[['¿Es la que más tiempo consume?',+s.q==k?'Sí':'No',+s.q==k,'Multiplica veces por promedio en cada renglón.']]}}});
actividad({ id: "6.2", unidad: "Unidad VI. Administración y tuning de bases de datos", tema: "Monitoreo y diagnóstico del rendimiento de la base de datos", titulo: "Signos vitales",
  intro: "Toma el pulso de un servidor, encuentra la consulta que más pesa y apaga las alarmas inútiles.",
  logro: "Interpretas percentiles y tiempo total, eliges herramientas y diseñas alertas accionables.",
  niveles: [
['La que más pesa','Priorizadora','Elige qué optimizar en tres servidores.','Tiempo total es igual a veces por promedio.',simular([
qx('Librería',[['Reporte mensual',2,9000],['Buscar libro por título',90000,40],['Validar sesión',300000,0.5]],1,'3 600 segundos contra 18 y 150. La más lenta no era la más costosa.'),
qx('Clínica',[['Agenda del día',12000,15],['Historial completo',300,900],['Guardar cita',800,60]],1,'Historial: 270 s. Agenda: 180 s. Guardar cita: 48 s.'),
qx('Estacionamiento',[['Contar lugares libres',500000,3],['Corte de caja',3,20000],['Registrar entrada',9000,12]],0,'3 milisegundos repetidos medio millón de veces son 1 500 segundos.')])],
['Promedios que engañan','Lector de percentiles','Resuelve cuatro cálculos.','El percentil 95 deja por debajo a 95 de cada 100 mediciones.',calcular([
['El promedio no describe a nadie','<p>De 100 consultas, 95 tardan 10 ms y 5 tardan 2 000 ms.</p>','¿Cuál es el promedio en ms?',109.5,'Suma 95 × 10 y 5 × 2 000, y divide entre 100.','10 950 ÷ 100 = 109.5. Casi nadie esperó eso.'],
['Percentil a mano','<p>Diez tiempos ordenados: 8, 9, 9, 10, 11, 12, 14, 20, 35, 900 ms.</p>','¿Cuál es el percentil 90? Usa el noveno valor.',35,'Nueve de cada diez quedan en ese valor o por debajo.','El promedio sería 102.8 ms por culpa de un solo dato.'],
['Disponibilidad','<p>Objetivo: 99.9% en un mes de 30 días, que tiene 43 200 minutos.</p>','¿Cuántos minutos sin servicio se permiten?',43.2,'Es el 0.1%.','43.2 minutos al mes.'],
['Filas por fila','<p>Una consulta lee 50 000 filas para mostrar 4.</p>','¿Cuántas lee por cada una mostrada?',12500,'Divide.','Un valor así señala un índice faltante.']])],
['¿Alerta o ruido?','Afinadora de alarmas','Clasifica nueve avisos.','Una alerta útil exige una acción de alguien.',clasificar(['Despierta a alguien|Acción inmediata','Reporte semanal|Sirve para planear','Se elimina|Nadie hará nada'],[
['Disco al 95% y subiendo.',0,'En horas se detendrán las escrituras.'],
['El respaldo de anoche no se ejecutó.',0,'Hoy no hay red de seguridad.'],
['La base creció 4% este mes.',1,'Se usa para proyectar.'],
['El procesador llegó a 60% durante un segundo.',2,'Es normal.'],
['Percentil 95 de las compras: cinco veces lo habitual durante 10 minutos.',0,'La gente ya lo está sufriendo.'],
['Tres consultas nuevas aparecieron entre las más costosas.',1,'Se revisan con calma.'],
['«Todo está bien», cada cinco minutos.',2,'Enseña a ignorar los correos.'],
['La réplica lleva 15 minutos sin aplicar cambios.',0,'El relevo no está listo.'],
['Un índice no se ha usado en 60 días.',1,'Candidato a retirarse.']])],
['Reto final','Médico de guardia','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['El procesador está al 90%. ¿Es un problema?','Depende de la latencia y los errores','Siempre','Nunca','Solo los lunes','Puede ser un servidor bien aprovechado.'],
['¿Con qué ves quién trabaja en este momento?','SHOW PROCESSLIST','DROP TABLE','El respaldo','SHOW GRANTS','performance_schema da el acumulado.'],
['¿Contra qué se compara el lunes a las 10:00?','Otro lunes a las 10:00','El domingo de madrugada','El promedio del año','El servidor de otra empresa','Eso es una línea base.'],
['Recibir 400 alertas diarias provoca:','Que se ignore la importante','Mayor seguridad','Menos fallas','Consultas más rápidas','Es la fatiga de alertas.'],
['¿Qué son latencia, tráfico, errores y saturación?','Las cuatro señales básicas','Tipos de respaldo','Niveles de aislamiento','Modelos NoSQL','Resumen la salud de un servicio.'],
['¿Dónde ves el último interbloqueo de InnoDB?','SHOW ENGINE INNODB STATUS','SHOW TABLES','EXPLAIN','SELECT NOW()','Muestra las consultas que chocaron.']])]
] });
})(BD);
