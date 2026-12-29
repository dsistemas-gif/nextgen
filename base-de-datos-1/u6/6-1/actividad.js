/* Actividad 6.1 · Tres accidentes */
(({ actividad, calcular, clasificar, cuestionario, simular, rejilla }) => {
const T0=[[1001,'Ana Ruiz','Monterrey','Mareas de sal'],[1001,'Ana Ruiz','Monterrey','SQL sin miedo'],[1002,'Luis Soto','Saltillo','Átomos en casa'],[1003,'Ana Ruiz','Monterrey','Redes para todos'],[1005,'Sofía Lara','Saltillo','La última estación']],HT=['folio','cliente','ciudad','titulo'];
actividad({ id: "6.1", unidad: "Unidad VI. Introducción a la normalización", tema: "Introducción a la normalización: objetivos y beneficios", titulo: "Tres accidentes",
  intro: "Provoca accidentes a propósito en una tabla que lo guarda todo y descubre cuánto cuesta repetir.",
  logro: "Reconoces las tres anomalías y mides la redundancia.",
  niveles: [
['Provoca el accidente','Piloto de pruebas','Causa tres anomalías.','Elige una operación y observa la tabla. Las filas afectadas aparecen en rosa.',simular([
['Consigue que Ana viva en dos ciudades a la vez','act1','anomalía de actualización','Se corrigió una de tres filas. Ahora hay dos verdades.'],
['Consigue que desaparezca todo rastro de una clienta','bor5','anomalía de eliminación','Al borrar la venta 1005 se perdieron también Sofía y su libro.'],
['Consigue que un dato válido no pueda guardarse','ins','anomalía de inserción','El libro Haikus existe, pero sin venta no hay folio, y el folio forma parte de la clave.']
].map(([t,k,n,e])=>({t,nota:'La clave de la tabla es (folio, titulo).',e,sol:{o:k},g:[['o','Operación',[['act3','Cambiar la ciudad de Ana en sus tres filas'],['act1','Cambiar la ciudad de Ana solo en la venta 1003'],['bor1','Borrar la venta 1002 y volver a capturarla igual'],['bor5','Borrar la venta 1005'],['ins','Registrar el libro Haikus, que nadie ha comprado']]]],ver:s=>{let f=T0.map(x=>[...x]),m=[];if(s.o=='act3')f.forEach((x,i)=>{if(x[1]=='Ana Ruiz'){x[2]='Toluca';m.push(i)}});if(s.o=='act1'){f[3][2]='Toluca';m=[0,1,3]}if(s.o=='bor1')m=[2];if(s.o=='bor5')f.pop();if(s.o=='ins'){f.push([null,null,null,'Haikus']);m=[5]}const r={act3:'Quedó bien, con tres cambios',act1:'Ana tiene dos ciudades',bor1:'Sin cambios',bor5:'Sofía ya no existe en la base',ins:'Rechazada: el folio no puede ser nulo'}[s.o];return{html:rejilla(HT,f,i=>m.includes(i)),filas:[['Resultado',r],['¿Provocaste lo que pide el reto?',s.o==k?'Sí, es una '+n:'No',s.o==k,'Esa operación no produce el accidente que se busca.']]}}})))],
['¿Qué accidente fue?','Perito','Clasifica nueve reportes.','Pregúntate qué se intentaba: cambiar, agregar o quitar.',clasificar(['De actualización|Hay que cambiar muchas filas','De inserción|No se puede agregar','De eliminación|Se pierde de más','No es anomalía|Funciona como debe'],[
['Cambió el domicilio de un proveedor y sus pedidos muestran dos domicilios',0,'El domicilio estaba repetido en cada pedido.'],
['No se puede registrar un curso hasta que alguien se inscriba',1,'El curso no tiene tabla propia.'],
['Se canceló la única cita de un médico y se perdió su especialidad',2,'El médico solo existía dentro de la cita.'],
['El cliente 1 aparece en dos ventas con su clave',3,'Son dos hechos distintos. La clave conecta, no repite.'],
['Subió el precio de un estudio y hay que corregir 4 000 citas',0,'El precio vigente está copiado.'],
['Una sucursal nueva no puede capturarse porque aún no tiene empleados',1,'La sucursal vive dentro de la tabla de empleados.'],
['Al dar de baja al último alumno del taller, desapareció el taller',2,'El taller no existía por separado.'],
['El precio cobrado coincide con el de catálogo',3,'Son dos hechos que a veces tienen el mismo valor.'],
['El nombre de un producto está escrito de cuatro formas',0,'Se capturó muchas veces en lugar de una.']])],
['Mide la redundancia','Medidor','Resuelve cuatro cálculos.','Cuenta cuántas veces se escribe el mismo hecho y cuántas bastarían.',calcular([
['Un alumno y su carrera','<p>Un alumno cursa 7 materias por tetramestre durante 9 tetramestres. En cada fila se escribe el nombre de su carrera.</p>','¿Cuántas veces se escribe la carrera?',63,'Multiplica materias por tetramestres.','7 × 9 = 63.'],
['Repeticiones sobrantes','<p>Un proveedor aparece en 250 pedidos con su domicilio completo.</p>','¿Cuántas de esas copias sobran?',249,'Basta con una.','250 − 1 = 249.'],
['Riesgo de olvidar una','<p>Se corrigen 10 copias a mano y cada una queda bien 95 de cada 100 veces.</p>','¿Qué probabilidad, en porcentaje, hay de que las 10 queden bien? Redondea a enteros.',60,'Eleva 0.95 a la décima potencia.','0.95¹⁰ ≈ 0.599, es decir, 60%.',1],
['Celdas al normalizar','<p>500 filas repiten nombre y ciudad de 80 clientes. Se crea una tabla cliente con ambos datos.</p>','¿Cuántas celdas de nombre y ciudad se eliminan, sin contar claves?',840,'Compara 500 × 2 con 80 × 2.','1 000 − 160 = 840.']])],
['Reto final','Prevención total','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuál es el objetivo principal de normalizar?','Evitar contradicciones al guardar cada hecho una vez','Ahorrar disco','Tener más tablas','Acelerar todas las consultas','El disco es barato. Las contradicciones son caras.'],
['¿Qué es una descomposición sin pérdida?','La que permite reconstruir la tabla original con una reunión','La que no borra tablas','La que tiene respaldo','La que conserva los colores','Si al reunir aparecen filas nuevas o faltan, la división fue incorrecta.'],
['¿Qué idea debe expresar una tabla bien diseñada?','Un solo tema','Todo el negocio','Un solo registro','Una pantalla','Una tabla de clientes habla de clientes.'],
['Repetir id_cliente en varias ventas es:','Correcto, porque son hechos distintos','Redundancia','Una anomalía de inserción','Un error de dominio','La redundancia es repetir el mismo hecho, como la ciudad de Ana.'],
['Un reporte antiguo cambió después de subir los precios. ¿Qué se confundió?','El precio vigente con el precio cobrado','La clave con el índice','El cliente con la venta','La vista con la tabla','El precio cobrado es historia y no debe cambiar.'],
['¿Qué exige cumplir la 3FN?','También la 1FN y la 2FN','Solo la 3FN','La FNBC','Ninguna otra','Cada forma normal incluye las anteriores.']])]
] });
})(BD);
