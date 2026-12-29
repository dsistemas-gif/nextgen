/* Actividad 3.5 · Máquina de operaciones */
(({ actividad, calcular, cuestionario, simular, rejilla, barra }) => {
const C=[[1,'Ana','Monterrey'],[2,'Luis','Saltillo'],[3,'Marta','Monterrey'],[4,'Iván','Puebla'],[5,'Sofía','Saltillo']],V=[[1001,1],[1002,2],[1003,1],[1004,3],[1005,5]];
const maq=(t,nota,meta,sol,e,extra)=>({t,nota,e,sol,g:[['f','1. Selección σ sobre cliente',[['todo','Sin filtro'],['mty','ciudad = Monterrey'],['sal','ciudad = Saltillo']]],['r','2. Combinar con venta',[['nada','No combinar'],['prod','Producto ×'],['join','Reunión ⋈ por id_cliente'],['dif','Diferencia: quienes no están en venta']]],['p','3. Proyección π',[['todas','Todas las columnas'],['nom','Solo nombre'],['ciu','Solo ciudad']]]],ver:s=>{let a=C.filter(c=>s.f=='todo'||c[2]==(s.f=='mty'?'Monterrey':'Saltillo')),h=['id_cliente','nombre','ciudad'];if(s.r=='prod'){a=a.flatMap(c=>V.map(v=>[...c,...v]));h=[...h,'id_venta','v.id_cliente']}if(s.r=='join'){a=a.flatMap(c=>V.filter(v=>v[1]==c[0]).map(v=>[...c,v[0]]));h=[...h,'id_venta']}if(s.r=='dif')a=a.filter(c=>!V.some(v=>v[1]==c[0]));if(s.p!='todas'){const i=s.p=='nom'?1:2;h=[h[i]];a=[...new Set(a.map(x=>x[i]))].map(x=>[x])}const k=JSON.stringify([h,a]),ok=k==meta();return{html:rejilla(h,a.slice(0,8))+(a.length>8?'<p class="nota">Se muestran 8 de '+a.length+' filas.</p>':''),filas:[['Filas',a.length],['¿Contesta la pregunta?',ok?'Sí':'No',ok,'El resultado contesta otra pregunta. Revisa el filtro, la combinación y las columnas.']]}}});
const J=(h,a)=>()=>JSON.stringify([h,a]);
actividad({ id: "3.5", unidad: "Unidad III. Modelo relacional", tema: "Álgebra relacional: operaciones básicas", titulo: "Máquina de operaciones",
  intro: "Maneja la máquina del álgebra: filtra, recorta y une tablas, y predice cuántas filas saldrán.",
  logro: "Encadenas operaciones y detectas un producto cartesiano por su tamaño.",
  niveles: [
['Opera la máquina','Operador','Contesta cuatro preguntas con tres palancas.','Elige una opción en cada paso. El resultado cambia al instante.',simular([
maq('¿Cómo se llaman los clientes de Saltillo?','Solo interesan los nombres, hayan comprado o no.',J(['nombre'],[['Luis'],['Sofía']]),{f:'sal',r:'nada',p:'nom'},'π nombre (σ ciudad = Saltillo (cliente)).'),
maq('¿De qué ciudades son los clientes que han comprado?','Cada ciudad debe aparecer una vez.',J(['ciudad'],[['Monterrey'],['Saltillo']]),{f:'todo',r:'join',p:'ciu'},'La reunión deja fuera a Iván, y la proyección elimina ciudades repetidas.'),
maq('¿Quién no ha comprado?','Muestra solo el nombre.',J(['nombre'],[['Iván']]),{f:'todo',r:'dif',p:'nom'},'La diferencia conserva a quienes no aparecen en venta.'),
maq('¿Qué ventas hicieron los clientes de Monterrey?','Muestra todas las columnas, con su folio.',J(['id_cliente','nombre','ciudad','id_venta'],[[1,'Ana','Monterrey',1001],[1,'Ana','Monterrey',1003],[3,'Marta','Monterrey',1004]]),{f:'mty',r:'join',p:'todas'},'Dos clientes y tres ventas: Ana compró dos veces.')])],
['Predice las filas','Pronóstico exacto','Resuelve cinco cálculos.','Calcula antes de ejecutar. Un número inesperado delata un error.',calcular([
['Producto cartesiano','<p>R tiene 8 filas y S tiene 15.</p>','¿Cuántas filas tiene R × S?',120,'Cada fila de R se combina con cada una de S.','8 × 15 = 120.'],
['Reunión por clave','<p>Hay 30 alumnos y 90 pagos. Cada pago pertenece a un alumno existente.</p>','¿Cuántas filas tiene alumno ⋈ pago?',90,'Cada pago encuentra exactamente un alumno.','Una fila por pago: 90.'],
['Proyección','<p>Una columna guarda: norte, sur, norte, norte, oeste, sur.</p>','¿Cuántas filas deja la proyección de esa columna?',3,'La proyección elimina repetidos.','Quedan norte, sur y oeste.'],
['Unión','<p>Taller A: Eva, Raúl, Nora. Taller B: Nora, Hugo.</p>','¿Cuántas filas tiene A ∪ B?',4,'Quien está en ambos aparece una vez.','Eva, Raúl, Nora y Hugo: 3 + 2 − 1 = 4.'],
['Filtrar antes','<p>Hay 200 socios y 1 500 entregas. Solo interesan 20 socios.</p>','Si filtras primero, ¿cuántas parejas revisa un producto completo?',30000,'Multiplica los socios que quedan por las entregas.','20 × 1 500 = 30 000, en lugar de 300 000.']])],
['Repara la reunión','Cartesiano detenido','Corrige tres reportes que devuelven filas de más.','Elige la condición correcta y observa cuántas filas salen.',simular([
['Ventas con el nombre del cliente','5 clientes y 5 ventas. Salieron 25 filas.',5,25,[['a','Ninguna',25],['b','venta.id_cliente = cliente.id_cliente',5],['c','venta.id_venta = cliente.id_cliente',0]],'b','Cada venta tiene un cliente: 5 filas.'],
['Libros con su categoría','6 libros y 4 categorías. Salieron 24 filas.',6,24,[['a','libro.id_libro = categoria.id_categoria',0],['b','Ninguna',24],['c','libro.id_categoria = categoria.id_categoria',6]],'c','Cada libro tiene una categoría: 6 filas. Poesía no aparece porque no tiene libros.'],
['Renglones con su título','8 renglones y 6 libros. Salieron 48 filas.',8,48,[['a','detalle.id_libro = libro.id_libro',8],['b','detalle.cantidad = libro.existencia',1],['c','Ninguna',48]],'a','Cada renglón encuentra un libro: 8 filas.']
].map(([t,nota,n,mx,o,k,e])=>({t,nota,e,sol:{c:k},g:[['c','Condición de la reunión',o.map(x=>[x[0],x[1]])]],ver:s=>{const x=o.find(y=>y[0]==s.c);return{html:barra('Filas del resultado',x[2],mx,x[2]+' filas',s.c!=k),filas:[['Filas esperadas','A lo sumo '+n],['¿Une lo que se corresponde?',s.c==k?'Sí':'No',s.c==k,x[2]==mx?'Sin condición se obtienen todas las parejas posibles.':'Esa condición compara datos que no significan lo mismo.']]}}})))],
['Reto final','Maestro del álgebra','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué operación elige filas?','Selección σ','Proyección π','Unión ∪','Producto ×','La selección filtra filas. La proyección elige columnas.'],
['¿Qué permite encadenar operaciones?','Que todo resultado es una tabla','Que las tablas sean pequeñas','Que usen el mismo color','Que haya índices','Es la propiedad de cierre.'],
['¿Qué se exige para unir dos tablas con ∪?','El mismo número de columnas y dominios equivalentes','Que tengan las mismas filas','Que tengan clave foránea','Que una esté vacía','Deben ser compatibles.'],
['A − B contiene:','Las filas de A que no están en B','Las de B que no están en A','Las de ambas','Ninguna','El orden importa: B − A daría otro resultado.'],
['¿A qué equivale una reunión?','A un producto seguido de una selección','A dos proyecciones','A una unión sin repetidos','A una diferencia','Se combinan todas las filas y se conservan las parejas con sentido.'],
['¿Por qué el optimizador prefiere filtrar primero?','Porque reduce las filas que debe combinar','Porque cambia el resultado','Porque ordena los datos','Porque evita usar claves','El resultado es el mismo con menos trabajo.']])]
] });
})(BD);
