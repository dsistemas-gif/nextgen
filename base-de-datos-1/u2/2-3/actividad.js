/* Actividad 2.3 · Teje la red */
(({ actividad, svg, clasificar, cuestionario, simular }) => {
const red=(t,nota,A,B,sol,prueba,e)=>({t,nota,e,sol:{h:sol},g:[['h','Toca los hilos que existen',A.flatMap((a,i)=>B.map((b,j)=>[i+'-'+j,a+' con '+b])),true]],ver:s=>{const p=s.h.map(x=>x.split('-').map(Number)),ma=Math.max(0,...A.map((_,i)=>p.filter(x=>x[0]==i).length)),mb=Math.max(0,...B.map((_,j)=>p.filter(x=>x[1]==j).length));const tipo=ma>1&&mb>1?'N:M':ma>1?'1:N':mb>1?'N:1':'1:1';const y=(i)=>30+i*56;const r=prueba(p);return{html:svg(420,30+A.length*56,p.map(([i,j])=>`<line x1="120" y1="${y(i)}" x2="300" y2="${y(j)}" stroke="#5f6166" stroke-width="3"/>`).join('')+A.map((a,i)=>`<circle cx="120" cy="${y(i)}" r="11" fill="#2b2b2e"/><text x="100" y="${y(i)+5}" text-anchor="end" font-size="16">${a}</text>`).join('')+B.map((b,i)=>`<circle cx="300" cy="${y(i)}" r="11" fill="#e30613"/><text x="320" y="${y(i)+5}" font-size="16">${b}</text>`).join('')),filas:[['Tipo que muestran tus hilos',tipo],['¿Coincide con los hechos?',r?'No':'Sí',!r,r]]}}});
const igual=sol=>p=>{const a=p.map(x=>x.join('-'));const f=sol.filter(x=>!a.includes(x)).length,s=a.filter(x=>!sol.includes(x)).length;return s?'Hay hilos que los hechos no mencionan.':f?'Falta algún hilo. Vuelve a leer los hechos.':''};
actividad({ id: "2.3", unidad: "Unidad II. Modelo Entidad-Relación", tema: "Tipos de relaciones: uno a uno, uno a muchos, muchos a muchos", titulo: "Teje la red",
  intro: "Une con hilos a clientes, ventas y libros. El dibujo que resulte te dirá el tipo de relación.",
  logro: "Descubres el tipo de cualquier relación con dos preguntas.",
  niveles: [
['Une las instancias','Tejido fino','Dibuja tres relaciones a partir de hechos.','Lee los hechos y marca solo las parejas que existen. Observa qué tipo aparece.',simular([
['Clientes y ventas de El Faro','Ana hizo las ventas 1001 y 1003. Luis hizo la 1002. Iván no ha comprado.',['Ana','Luis','Iván'],['1001','1002','1003'],['0-0','0-2','1-1'],'De un lado salen varios hilos y del otro llega uno solo: es 1:N. Iván queda sin hilos, y eso también es válido.'],
['Ventas y libros de El Faro','La venta 1001 incluyó Mareas y SQL. La 1004 incluyó Mareas, SQL y Cielo.',['1001','1004'],['Mareas','SQL','Cielo'],['0-0','0-1','1-0','1-1','1-2'],'Hay varios hilos en ambos sentidos: es N:M y necesita una entidad asociativa.'],
['Empleados y credencial vigente','Eva tiene la credencial C2. Raúl tiene la C1. Nora tiene la C3.',['Eva','Raúl','Nora'],['C1','C2','C3'],['0-1','1-0','2-2'],'Un hilo por lado: es 1:1.']
].map(([t,n,a,b,s,e])=>red(t,n,a,b,s,igual(s),e)))],
['Las dos preguntas','Doble sentido','Clasifica diez relaciones.','Pregunta en ambos sentidos: ¿uno de aquí con cuántos de allá?, ¿y al revés?',clasificar(['1:1|Uno en ambos sentidos','1:N|Muchos en un solo sentido','N:M|Muchos en ambos sentidos'],[
['País y su capital oficial vigente',0,'Con esta regla, cada país registra una capital y cada capital pertenece a un país.'],
['Autobús y sus asientos',1,'Un autobús tiene muchos asientos y cada asiento es de un autobús.'],
['Receta y medicamentos',2,'Una receta tiene varios y un medicamento está en muchas recetas.'],
['Actor y películas',2,'Un actor hace varias y una película tiene varios.'],
['Madre biológica y sus hijos',1,'Cada persona tiene una y ella puede tener varios.'],
['Paciente y su expediente único',0,'Un expediente por paciente y viceversa.'],
['Playlist y canciones',2,'Una canción aparece en muchas listas.'],
['Categoría y libro en El Faro',1,'El dueño decidió una categoría por libro.'],
['Empleado y las personas a su cargo directo',1,'Es recursiva: cada persona tiene un jefe directo.'],
['Alumno y talleres del semestre',2,'Un alumno toma varios y cada taller tiene muchos alumnos.']])],
['Arma la asociativa','Puente sólido','Decide qué guarda la tabla puente.','Marca las columnas que dependen de la pareja, además de las dos claves que la forman.',simular([
['Alumno y materia','Se necesita saber qué calificación obtuvo cada quien en cada periodo.',[['ia','id_alumno',1],['im','id_materia',1],['pe','periodo',1],['ca','calificación',1],['no','nombre del alumno',0,'depende solo del alumno'],['cr','créditos de la materia',0,'dependen solo de la materia']],'Las dos claves, el periodo y la calificación. El periodo permite recursar.'],
['Actor y película','El reparto debe mostrar qué personaje hizo cada quien y cuánto cobró.',[['ac','id_actor',1],['pe','id_pelicula',1],['du','duración de la película',0,'depende solo de la película'],['pj','personaje',1],['su','sueldo por esa película',1],['fn','fecha de nacimiento del actor',0,'depende solo del actor']],'El personaje y el sueldo pertenecen a esa participación.'],
['Jugador y equipo a lo largo del tiempo','Los goles antiguos no deben cambiar de equipo cuando el jugador se va.',[['ju','id_jugador',1],['eq','id_equipo',1],['fi','fecha de inicio',1],['ff','fecha de fin',1],['es','estadio del equipo',0,'depende solo del equipo'],['ap','apellido del jugador',0,'depende solo del jugador']],'Cada fila es un contrato. Las fechas indican en qué equipo jugaba cada día.']
].map(([t,nota,c,e])=>({t,nota,e,sol:{c:c.filter(x=>x[2]).map(x=>x[0])},g:[['c','Columnas de la tabla puente',c.map(x=>[x[0],x[1]]),true]],ver:s=>{const m=c.find(x=>!x[2]&&s.c.includes(x[0])),f=c.filter(x=>x[2]&&!s.c.includes(x[0]));return{html:'<p>Columnas: <b>'+c.filter(x=>s.c.includes(x[0])).map(x=>x[1]).join(', ')+'</b></p>',filas:[['¿Todo depende de la pareja?',m?'No':'Sí',!m,m?'«'+m[1]+'» '+m[3]+'.':''],['¿Contesta lo que se pide?',f.length?'No':'Sí',!f.length,'Falta información para identificar la pareja o contestar la pregunta.']]}}})))],
['Reto final','Red completa','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En una relación 1:N, ¿dónde se guarda la conexión?','En la tabla del lado muchos','En la tabla del lado uno','En una celda con lista','En ninguna','Cada caso del lado muchos anota a cuál del lado uno pertenece.'],
['¿Cuándo se justifica una relación 1:1?','Cuando una parte es opcional, confidencial o cambia por separado','Siempre que haya dos tablas','Cuando hay muchos casos','Nunca','Si nada de eso ocurre, quizá se trata de una sola entidad.'],
['Una relación N:M se convierte en:','Dos relaciones 1:N con una entidad en medio','Una relación 1:1','Una lista separada por comas','Un atributo derivado','La entidad asociativa guarda cada pareja.'],
['¿Qué es una relación recursiva?','La que une a una entidad consigo misma','La que se repite por error','La que une tres entidades','La que no tiene nombre','Un curso que es requisito de otro curso es un ejemplo.'],
['Hoy cada empleado trabaja en una sucursal. Se quiere guardar el historial. ¿Qué cambia?','La relación pasa a ser N:M, con fechas','Nada','Se borra la sucursal anterior','La relación pasa a 1:1','A lo largo del tiempo, un empleado pasa por varias sucursales.'],
['Un renglón de venta guarda el precio aunque el libro ya tenga precio. ¿Es redundancia?','No, uno es el precio de hoy y otro el que se cobró','Sí, siempre','Sí, porque ambos son números','No, porque está en otra base','Son dos hechos distintos que a veces coinciden.']])]
] });
})(BD);
