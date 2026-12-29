/* Actividad 3.1 · Del SQL al árbol */
(({ actividad, calcular, svg, consulta, cuestionario, ordenar, simular }) => {
const n3=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,' ');const cj=(x,y,w,t,f)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="34" rx="8" fill="${f||'#f4f4f5'}"/><text x="${x}" y="${y+23}" text-anchor="middle" font-size="15" font-weight="700" fill="${f?'#fff':'#2b2b2e'}">${t}</text>`;
const arb=(d,A,B,cond)=>`<div style="max-width:440px;margin:0 auto">${svg(400,240,'<g stroke="#9a9ca1" stroke-width="2.5"><path d="M200 40V56M200 90V106M200 140L95 166M200 140L300 166M95 200V206M300 200V206"/></g>'+cj(200,6,150,'π nombre')+(d=='arriba'?cj(200,56,230,'σ '+cond,'#e30613'):cj(200,56,60,'·'))+cj(200,106,70,'⋈')+(d=='hoja'?cj(95,166,185,'σ '+cond,'#e30613'):cj(95,166,60,'·'))+cj(300,166,60,'·')+cj(95,206,180,A,'#2b2b2e')+cj(300,206,170,B,'#2b2b2e'))}</div>`;
const mv=(t,A,na,B,cond,k,por,malo,e)=>({t,nota:`${A} tiene ${n3(na)} filas; ${k==1?'1 cumple':n3(k)+' cumplen'} la condición. Cada una se une con ${por} de ${B} en promedio.`,e,sol:{d:'hoja',m:'idx'},g:[['d','¿Dónde va el filtro?',[['arriba','Después de reunir'],['hoja','Junto a la tabla '+A]]],['m','¿Cómo se buscan las parejas?',[['todo','Recorrer '+B+' completa'],['idx','Usar el índice de la reunión']]]],ver:s=>{const f=s.d=='hoja'?k*por:na*por;return{html:arb(s.d,A,B,cond),filas:[['Filas que salen de la reunión',n3(f)],['Filas leídas de '+B,n3(s.m=='todo'||s.d=='arriba'?na*por:k*por)],['¿Es el árbol más ligero?',s.d=='hoja'&&s.m=='idx'?'Sí':'No',s.d=='hoja'&&s.m=='idx',s.d=='arriba'?'La reunión produce filas que después se tiran. Baja la selección.':'Ya filtraste. Con pocas filas de un lado, el índice evita recorrer todo el otro.']]}}});
actividad({ id: "3.1", unidad: "Unidad III. Optimización de consultas y rendimiento", tema: "Procesamiento de consultas: evaluación de expresiones relacionales", titulo: "Del SQL al árbol",
  intro: "Sigue a una consulta por dentro y consigue la misma respuesta moviendo muchas menos filas.",
  logro: "Ordenas las etapas de una consulta y aplicas equivalencias para reducir filas intermedias.",
  niveles: [
['Del texto a las filas','Ruta de una consulta','Ordena dos secuencias.','La primera es el trabajo del servidor. La segunda, el orden en que se interpreta un SELECT.',ordenar([
['Las cuatro etapas del servidor','Texto SQL','Filas','Primero entender, después elegir y al final hacer.',[['Análisis: revisa sintaxis, nombres y permisos','Aquí aparece «no existe la columna».'],['Traducción: convierte el texto en álgebra relacional','Selección, proyección, reunión y agrupación.'],['Optimización: compara planes y elige el de menor costo','El costo no son segundos.'],['Ejecución: recorre el plan y entrega filas','Aquí se leen los datos.']]],
['Orden lógico de un SELECT','Tablas','Resultado','No es el orden en que se escribe.',[['FROM y JOIN','Primero se decide de dónde salen las filas.'],['WHERE','Filtra filas; todavía no existen los alias de SELECT.'],['GROUP BY','Forma los grupos.'],['HAVING','Filtra grupos.'],['SELECT','Calcula columnas y nace el alias.'],['ORDER BY','Ya puede usar el alias.'],['LIMIT','Corta al final.']]]])],
['Baja los filtros','Jardinero de árboles','Aligera tres árboles.','El árbol se lee de abajo hacia arriba. El resultado siempre es el mismo; cambia el trabajo.',simular([
mv('Compras de clientes de Puebla','cliente',20000,'venta','ciudad = Puebla',400,50,1,'De 1 000 000 a 20 000 filas: 50 veces menos.'),
mv('Renglones de un solo libro','libro',5000,'detalle','id_libro = 103',1,300,1,'Una fila del libro y 300 renglones. Sin bajar el filtro serían 1 500 000.'),
mv('Citas de una especialidad','médico',200,'cita','área = pediatría',10,900,1,'9 000 filas en lugar de 180 000.')])],
['Cuenta las filas','Contadora de trabajo','Resuelve cuatro cálculos.','Filas intermedias son las que se producen y todavía no son el resultado.',calcular([
['Reunión completa','<p>cliente tiene 8 000 filas. Cada cliente tiene 25 ventas en promedio.</p>','¿Cuántas filas produce la reunión sin filtrar?',200000,'Multiplica.','8 000 × 25 = 200 000.'],
['Filtro primero','<p>De los 8 000 clientes, 2% vive en Colima. Cada uno tiene 25 ventas.</p>','¿Cuántas filas produce la reunión si filtras antes?',4000,'Primero calcula cuántos clientes son el 2%.','160 clientes por 25 son 4 000.'],
['La mejora','<p>Un plan produce 200 000 filas intermedias y otro, 4 000.</p>','¿Cuántas veces menos trabajo hace el segundo?',50,'Divide.','200 000 ÷ 4 000 = 50.'],
['Lejos de la base','<p>Un programa descarga 3 000 000 de préstamos para mostrar los 900 de hoy.</p>','¿Cuántas filas viajan sin necesidad?',2999100,'Resta las útiles.','La selección quedó en el punto más alto posible: fuera del servidor.']])],
['Reto final','Experta en álgebra','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué significa bajar la selección?','Filtrar antes de reunir','Ordenar al final','Pedir menos columnas','Borrar filas','Es la equivalencia que más filas ahorra.'],
['¿Por qué un alias de SELECT no funciona en WHERE?','WHERE se interpreta antes que SELECT','Porque lleva acento','Porque WHERE solo acepta números','Por un error de MySQL','El alias todavía no existe.'],
['Dos tablas grandes, sin índice y unidas por igualdad. Método adecuado:','Hash','Bucle anidado','Ordenar a mano','Ninguno puede unirlas','Construye una tabla en memoria con la menor.'],
['Pocas filas de un lado e índice del otro:','Bucle anidado','Recorrido completo','Hash sobre las dos','Mezcla obligatoria','Unas cuantas búsquedas directas bastan.'],
['El costo que calcula el optimizador es:','Un número para comparar planes','Segundos exactos','Pesos por consulta','Filas del resultado','Sirve para elegir, no para predecir el tiempo.'],
['El símbolo π representa:','Proyección: qué columnas se conservan','Selección de filas','Reunión','Agrupación','σ es selección y ⋈ es reunión.']])]
] });
})(BD);
