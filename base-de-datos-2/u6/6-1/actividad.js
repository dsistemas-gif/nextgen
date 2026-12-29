/* Actividad 6.1 · Bola de cristal */
(({ actividad, calcular, clasificar, cuestionario, simular, barra }) => {
const srv=(t,nota,ini,cre,mes,pico,sol,e)=>({t,nota,e,sol:{d:String(sol[0]),c:String(sol[1])},g:[['d','Disco',[100,250,500,1000].map(x=>[String(x),x+' GB'])],['c','Operaciones por segundo que soporta',[200,1000,5000].map(x=>[String(x),String(x)])]],ver:s=>{const f=ini*Math.pow(1+cre,mes),d=+s.d,c=+s.c,p=f/d*100,D=[100,250,500,1000],C=[200,1000,5000],dm=D.find(x=>f/x<=.7),cm=C.find(x=>pico/x<=.75);return{html:barra('Disco al final del plazo',Math.min(f,d),d,Math.round(f)+' de '+d+' GB',p>70)+barra('Procesador en el pico',Math.min(pico,c),c,pico+' de '+c+' op/s',pico/c>.75),filas:[['Uso del disco',Math.round(p)+'%'],['¿Disco dentro del margen de 70%?',p<=70?'Sí':'No',p<=70,'Al final del plazo pasaría de 70%.'],['¿Soporta el pico?',pico/c<=.75?'Sí':'No',pico/c<=.75,'El pico usaría más de 75% de la capacidad.'],['¿Es la opción más económica que cumple?',d==dm&&c==cm?'Sí':'No',d==dm&&c==cm,'Cumple, pero sobra demasiado. Prueba la opción anterior.']]}}});
actividad({ id: "6.1", unidad: "Unidad VI. Administración y tuning de bases de datos", tema: "Planificación de la capacidad y dimensionamiento de la base de datos", titulo: "Bola de cristal",
  intro: "Mide lo que tienes, proyecta lo que viene y compra a tiempo, sin quedarte corto ni gastar de más.",
  logro: "Calculas tamaño, crecimiento y pico, y eliges capacidad con margen.",
  niveles: [
['Mide y proyecta','Vidente con calculadora','Resuelve cinco cálculos.','Para simplificar, 1 MB es un millón de bytes y 1 GB, mil MB.',calcular([
['Bytes por fila','<p>Una tabla de 2 000 000 de filas ocupa 300 MB, con índices.</p>','¿Cuántos bytes ocupa cada fila?',150,'Divide 300 millones de bytes entre las filas.','300 000 000 ÷ 2 000 000 = 150.'],
['Crecimiento lineal','<p>Hoy usa 80 GB y suma 5 GB cada mes.</p>','¿Cuántos GB usará en un año?',140,'Son 12 meses.','80 + 60 = 140 GB.'],
['¿Cuándo llega al margen?','<p>Disco de 200 GB. Usa 80 y suma 5 al mes. El margen es 70%.</p>','¿En cuántos meses llega al margen?',12,'El 70% de 200 son 140 GB.','(140 − 80) ÷ 5 = 12 meses.'],
['Fecha de compra','<p>Llega al margen en 12 meses. Comprar e instalar toma 3 meses.</p>','¿Dentro de cuántos meses debe iniciarse la compra?',9,'Resta el tiempo de espera.','12 − 3 = 9 meses.'],
['El pico','<p>Se hacen 144 000 operaciones al día y 40% ocurre en dos horas.</p>','¿Cuántas operaciones por segundo hay en esas dos horas?',8,'40% de 144 000 entre 7 200 segundos.','57 600 ÷ 7 200 = 8. El promedio del día es apenas 1.7.']])],
['Elige el servidor','Compradora inteligente','Dimensiona tres negocios.','Disco: máximo 70% al final del plazo. Procesador: máximo 75% en el pico. Elige la opción más económica que cumpla.',simular([
srv('Librería a dos años','Usa 30 GB y crece 5% mensual durante 24 meses. Pico: 120 operaciones por segundo.',30,.05,24,120,[250,200],'30 × 1.05²⁴ = 97 GB. En un disco de 100 quedaría al 97%.'),
srv('Colegio en reinscripciones','Usa 60 GB y crece 1% mensual durante 24 meses. En promedio atiende 4 operaciones por segundo; en reinscripciones, 700.',60,.01,24,700,[250,1000],'76 GB en 100 pasarían de 70%. El pico, no el promedio, decide el procesador.'),
srv('Paquetería en expansión','Usa 90 GB y crece 8% mensual durante 18 meses. Pico: 2 400 operaciones por segundo.',90,.08,18,2400,[1000,5000],'90 × 1.08¹⁸ = 360 GB: en 500 sería 72%.')])],
['¿Qué se agota?','Detective de recursos','Identifica el recurso en ocho señales.','El cuello de botella es el recurso que se agota primero.',clasificar(['Disco|Espacio o lecturas','Memoria|Datos que no caben','Procesador|Cálculo','Conexiones|Demasiadas a la vez'],[
['La tasa de aciertos bajó de 99% a 82%.',1,'Los datos usados ya no caben en el buffer pool.'],
['Uso sostenido de 95% durante el pico, sin leer del disco.',2,'El trabajo es de cálculo.'],
['«Too many connections» a las 8:00.',3,'Se alcanzó max_connections.'],
['Queda 6% libre y mañana se crean índices.',0,'El índice necesita espacio adicional.'],
['El sistema detuvo a MySQL por falta de RAM.',1,'La suma de buffer pool y conexiones fue excesiva.'],
['Los respaldos llenaron la unidad.',0,'También forman parte del cálculo.'],
['Cada visita abre 10 conexiones y no las cierra.',3,'Falta un grupo de conexiones.'],
['Muchas consultas ordenan y agrupan en memoria al mismo tiempo.',2,'Ocho núcleos avanzan unas ocho a la vez.']])],
['Reto final','Estratega de capacidad','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Se dimensiona pensando en:','El pico de demanda','El promedio del año','El día más tranquilo','El nombre del proveedor','El promedio esconde las horas críticas.'],
['Con 5% mensual, en un año el volumen se multiplica por cerca de:','1.8','1.05','5','12','1.05 a la 12 es aproximadamente 1.8.'],
['En venta_grande, el factor entre datos y total fue casi 3 porque:','Los índices ocupaban más que los datos','Había tres tablas','El disco estaba dañado','Se contó tres veces','47.6 MB de datos y 93.7 de índices.'],
['¿Por qué actuar al 70% y no al 100%?','Comprar, instalar y crear índices requiere tiempo y espacio','Porque el disco se borra','Es una ley','Para usar menos luz','El margen compra tiempo.'],
['Un colegio se cae solo el día de reinscripciones. Una solución sin tecnología:','Repartir horarios por generación','Comprar diez servidores','Quitar índices','Apagar los respaldos','A veces conviene mover la demanda.'],
['¿Qué columna de information_schema.tables es una estimación?','table_rows','table_name','table_schema','Ninguna','Mostró 997 335 para un millón exacto.']])]
] });
})(BD);
