/* Actividad 1.4 · Dentro del motor */
(({ actividad, consulta, clasificar, cuestionario, ordenar, simular, barra }) => {
actividad({ id: "1.4", unidad: "Unidad I. Introducción a las bases de datos y los SGBD", tema: "Arquitectura de un SGBD: componentes y funcionamiento", titulo: "Dentro del motor",
  intro: "Entra al motor de un SGBD y acompaña a una consulta desde que se escribe hasta que toca el disco.",
  logro: "Explicas qué hace cada componente y por qué la memoria acelera las consultas.",
  niveles: [
['El viaje de la consulta','Ruta completa','Ordena dos recorridos.','Elige qué ocurre primero. Si fallas, el elemento queda descartado y puedes intentar otro.',ordenar([
['Una consulta que lee','El usuario escribe SELECT','El usuario ve el resultado','Antes de buscar hay que entender, y antes de ejecutar hay que decidir el camino.',[['Revisar la escritura, los nombres y los permisos','Es el trabajo del analizador.'],['Comparar varios planes y elegir el más barato','Lo hace el optimizador.'],['Realizar el plan paso a paso','Lo hace el ejecutor.'],['Buscar el bloque en el búfer','Si ya está en memoria se evita el disco.'],['Leer del disco el bloque que falta','Lo hace el gestor de almacenamiento.']]],
['Un cambio que se confirma','El usuario escribe UPDATE','El cambio sobrevive a un apagón','El registro va antes que la tabla. Así se puede recuperar.',[['Abrir la transacción','Agrupa los cambios.'],['Anotar el cambio en el registro','Se escribe antes de modificar los archivos de datos.'],['Modificar el bloque en memoria','El búfer guarda la versión nueva.'],['Confirmar con COMMIT','Desde aquí el cambio es durable.'],['Escribir más tarde el bloque en los archivos de datos','Puede esperar, porque el registro ya lo protege.']]]])],
['Tres niveles','Vista de rayos X','Clasifica nueve elementos por nivel.','Pregúntate quién trabaja con ese elemento: un usuario, quien diseña o el propio motor.',clasificar(['Externo|Lo que ve cada usuario','Conceptual|Tablas, relaciones y reglas','Interno|Cómo se guarda'],[
['Pantalla de caja con título y precio',0,'Es la parte que le toca ver al cajero.'],
['Índice sobre la columna fecha',2,'Es una estructura física que acelera búsquedas.'],
['Regla: toda venta tiene un cliente',1,'Forma parte del diseño lógico.'],
['Tamaño de página de 16 KB',2,'Define cómo se guardan los bloques.'],
['Reporte mensual para la gerente',0,'Es una vista adaptada a una persona.'],
['Tabla detalle_venta y sus columnas',1,'Describe la estructura completa.'],
['Archivo donde InnoDB guarda la tabla',2,'Solo le interesa al motor.'],
['Portal donde el cliente ve sus propias compras',0,'Cada cliente ve una parte.'],
['Tipo DECIMAL(8,2) de la columna precio',1,'Es una regla del esquema.']])],
['Reparte la memoria','Afinación','Ajusta la memoria de tres servidores.','Reparte la memoria. Lo que no quepa en el búfer se leerá del disco. Se supone un acceso uniforme a los datos.',simular([
['Servidor solo para la base',32,24,'suelo',{b:'b24',w:'w0'},'Hay 32 GB y 24 GB de datos. Con todo en memoria casi no se lee el disco.'],
['Base y página web en el mismo equipo',16,24,'mixto',{b:'b8',w:'w4'},'Hay 16 GB para la base, la web y el sistema. La web necesita al menos 4 GB para funcionar.'],
['La web se muda a otro equipo',16,24,'libre',{b:'b12',w:'w0'},'Quedan 16 GB, ahora solo para la base y el sistema operativo.']
].map(([t,ram,datos,modo,sol,nota])=>({t,nota,sol,e:modo=='suelo'?'Todos los datos caben en el búfer y sobra memoria para el sistema.':modo=='mixto'?'Se atienden ambos servicios, pero solo un tercio de los datos cabe en memoria.':'Separar los equipos permitió crecer el búfer de 8 a 12 GB sin comprar memoria.',g:[['b','Memoria para el búfer',[['b4','4 GB'],['b8','8 GB'],['b12','12 GB'],['b16','16 GB'],['b24','24 GB']]],['w','Memoria para la página web',[['w0','0 GB','La web está en otro equipo'],['w4','4 GB'],['w8','8 GB']]]],ver:s=>{const b=+s.b.slice(1),w=+s.w.slice(1),so=ram-b-w,h=Math.min(1,b/datos),meta=modo=='suelo'?1:modo=='mixto'?1/3:.5;return{html:barra('Lecturas desde memoria',h,1,Math.round(h*100)+'%')+barra('Lecturas desde disco',1-h,1,Math.round((1-h)*100)+'%',h<meta-.001),filas:[['Queda para el sistema operativo',so+' GB',so>=4,'El sistema operativo necesita al menos 4 GB. Repartiste de más.'],['¿La página web funciona?',modo=='mixto'?(w>=4?'Sí':'No'):(w?'No está aquí':'En otro equipo'),modo=='mixto'?w>=4:w==0,modo=='mixto'?'La web necesita 4 GB en este equipo.':'La web no está en este equipo: esa memoria se desperdicia.'],['¿Aprovecha el búfer?',Math.round(h*100)+'% de los datos',h>=meta-.001,'Todavía puedes dar más memoria al búfer.']]}}})))],
['Reto final','Motor dominado','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['MySQL responde «columna desconocida». ¿En qué etapa se detuvo?','En el analizador','En el optimizador','En el búfer','En el disco','El analizador consulta el diccionario y descubre que el nombre no existe.'],
['¿Qué guarda el diccionario de datos?','Los metadatos: tablas, columnas y permisos','El significado de las palabras','Las copias de respaldo','Los resultados de ayer','El SGBD lo consulta para saber qué existe y quién puede verlo.'],
['Agregas una columna y los programas que no la usan siguen funcionando. ¿Qué es?','Independencia lógica','Independencia física','Una transacción','Un plan de ejecución','Cambió el nivel conceptual sin afectar a los externos.'],
['En una arquitectura de tres capas, ¿quién habla con la base?','La aplicación del servidor','El navegador del cliente','Cualquier teléfono','El buscador','El navegador habla con la aplicación, y solo ella conoce la contraseña de la base.'],
['¿Por qué el registro se escribe antes que los archivos de datos?','Para poder rehacer o deshacer tras una falla','Para ahorrar memoria','Para ordenar las filas','Para ocultar los cambios','Si se va la luz, el registro indica qué se confirmó y qué no.'],
['La base y la web comparten un equipo saturado. ¿Qué se intenta primero?','Medir y separar los servicios','Borrar el registro','Quitar las contraseñas','Reducir las tablas a una','Compiten por la memoria. Separarlas suele rendir más que comprar a ciegas.']])]
] });
})(BD);
