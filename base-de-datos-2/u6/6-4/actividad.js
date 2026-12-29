/* Actividad 6.4 · Copias que trabajan */
(({ actividad, svg, clasificar, cuestionario, ordenar, simular }) => {
const may=(t,n,l,sol,e)=>{const o=['A','B','n'];const q=Math.floor(n/2)+1;return{t,nota:`El clúster tiene ${n} nodos. La red los separó en un grupo A con ${l} y un grupo B con ${n-l}.`,e,sol:{q:String(q),g:sol},g:[['q','Nodos que forman mayoría',[...new Set([Math.floor(n/2),q,n])].map(x=>[String(x),String(x)])],['g','¿Quién acepta escrituras?',[['A','Solo el grupo A'],['B','Solo el grupo B'],['n','Ninguno'],['dos','Los dos']]]],ver:s=>({html:svg(360,70,Array.from({length:n},(_,i)=>{const a=i<l,x=22+i*36+(a?0:60);return`<circle cx="${x}" cy="35" r="15" fill="${s.g=='dos'||s.g==(a?'A':'B')?'#e30613':'#9a9ca1'}"/><text x="${x}" y="40" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${a?'A':'B'}</text>`}).join('')),filas:[['¿Mayoría correcta?',s.q==String(q)?'Sí':'No',s.q==String(q),'Es más de la mitad de todos los nodos, no de los que quedan.'],['¿Decisión correcta?',s.g==sol?'Sí':'No',s.g==sol,s.g=='dos'?'Habría dos historias distintas: división de cerebro.':'Solo continúa el grupo con mayoría.']]})}};
actividad({ id: "6.4", unidad: "Unidad VI. Administración y tuning de bases de datos", tema: "Replicación y clustering de bases de datos", titulo: "Copias que trabajan",
  intro: "Pon a trabajar tus copias, calcula mayorías y dirige un relevo sin que haya dos jefes al mismo tiempo.",
  logro: "Repartes lecturas entre fuente y réplicas, calculas quórum y ordenas una conmutación segura.",
  niveles: [
['¿Fuente o réplica?','Repartidor de lecturas','Dirige nueve solicitudes.','La réplica puede ir unos instantes atrás y no acepta escrituras.',clasificar(['Fuente|Escrituras y lecturas al día','Réplica|Lecturas que toleran atraso'],[
['Registrar una venta.',0,'Toda escritura va a la fuente.'],
['Reporte de ventas del mes pasado.',1,'El pasado no cambia y no estorba a la caja.'],
['Mostrar la compra que el cliente acaba de hacer.',0,'La réplica podría no tenerla todavía.'],
['Respaldo nocturno.',1,'Trabaja sin molestar a la tienda.'],
['Explorar el catálogo.',1,'Un segundo de atraso no importa.'],
['Comprobar el saldo antes de cobrar.',0,'La decisión exige el dato vigente.'],
['Tablero de tendencias para gerencia.',1,'Lectura pesada y tolerante.'],
['Cambiar la contraseña de un usuario.',0,'Es una escritura.'],
['Exportar datos para análisis.',1,'Justo para eso conviene una réplica.']])],
['Gana la mayoría','Contador de votos','Resuelve cuatro cortes de red.','Solo puede continuar el grupo que tenga más de la mitad del total.',simular([
may('Tres nodos',3,2,'A','2 de 3 es mayoría. El nodo aislado se detiene.'),
may('Cuatro nodos divididos a la mitad',4,2,'n','Ningún lado llega a 3. Por eso cuatro toleran lo mismo que tres.'),
may('Cinco nodos',5,2,'B','El grupo B tiene 3 de 5 y continúa.'),
may('Dos nodos',2,1,'n','Uno contra uno: no hay mayoría. Falta un tercero, aunque sea un testigo.')])],
['Dirige el relevo','Directora de relevos','Ordena un relevo planeado y una réplica nueva.','Nunca deben existir dos servidores que acepten escrituras.',ordenar([
['Relevo planeado para mantenimiento','Fuente antigua','Fuente nueva','Primero se detienen las escrituras y se espera a que la réplica alcance a la fuente.',[['Poner la fuente en solo lectura','Ya no entran cambios nuevos.'],['Esperar a que la réplica aplique todo','Seconds_Behind_Source llega a 0 y coinciden los GTID.'],['Detener la replicación en la réplica elegida','Deja de seguir a la anterior.'],['Quitar el modo de solo lectura en la nueva fuente','Desde ahora hay un solo servidor que escribe.'],['Dirigir la aplicación a la nueva fuente','Vuelven las ventas.'],['Convertir a la anterior en réplica','Se recupera la redundancia.']]],
['Crear una réplica','Servidor vacío','Réplica al día','Parte de una copia y después sigue los cambios.',[['Crear en la fuente un usuario para replicar','Con el privilegio REPLICATION SLAVE y nada más.'],['Restaurar en la réplica un respaldo completo','Así comienza desde un punto conocido.'],['CHANGE REPLICATION SOURCE TO …','Indica de dónde copiar.'],['START REPLICA;','Comienza a recibir y aplicar.'],['SET GLOBAL super_read_only = ON;','Evita que alguien escriba en ella.'],['SHOW REPLICA STATUS','Se comprueba que ambos procesos digan Yes.']]]])],
['Reto final','Capitán del clúster','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué riesgo tiene la replicación asíncrona?','Perder los últimos cambios si muere la fuente','Que no existan réplicas','Que la fuente sea más lenta','Que borre respaldos','La fuente no espera confirmación.'],
['Cinco nodos toleran la caída de:','Dos','Cuatro','Cinco','Ninguno','Quedan tres, que son mayoría.'],
['¿Por qué una réplica no sustituye al respaldo?','Repite también los borrados equivocados','Tiene otro color','No guarda datos','No usa disco','Son defensas distintas.'],
['Al escribir en una réplica con super_read_only aparece:','El error 1290','El error 1213','Nada','Un interbloqueo','Es la protección esperada.'],
['La división de cerebro es:','Dos servidores que actúan como principales a la vez','Una tabla partida','Una réplica atrasada','Un disco dividido','Se evita con quórum.'],
['En MySQL 8.4, para ver el estado de una réplica se usa:','SHOW REPLICA STATUS','SHOW SLAVE STATUS','SHOW MASTER','EXPLAIN REPLICA','El comando con la palabra slave ya no existe en 8.4.']])]
] });
})(BD);
