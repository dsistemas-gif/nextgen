/* Actividad 4.5 · Tablero de El Faro */
(({ actividad, calcular, cuestionario, simular, sql, rejilla, barra }) => {
actividad({ id: "4.5", unidad: "Unidad IV. Introducción al lenguaje SQL", tema: "Funciones de agregación", titulo: "Tablero de El Faro",
  intro: "Construye el tablero de la librería y aprende a desconfiar de los promedios bonitos.",
  logro: "Eliges la función adecuada y explicas qué mide cada indicador.",
  niveles: [
['Cuenta con cuidado','Conteo exacto','Resuelve cinco cálculos.','Usa esta regla: las funciones ignoran los nulos, excepto COUNT(*).',calcular([
['Encuesta de lectores',rejilla(['persona','estrellas'],[['Eva',5],['Raúl',null],['Nora',4],['Hugo',null],['Iris',3]]),'¿Cuánto da COUNT(estrellas)?',3,'Cuenta solo valores que existen.','Eva, Nora e Iris contestaron: 3.'],
['La misma encuesta',rejilla(['persona','estrellas'],[['Eva',5],['Raúl',null],['Nora',4],['Hugo',null],['Iris',3]]),'¿Cuánto da AVG(estrellas)?',4,'Divide entre quienes contestaron.','(5 + 4 + 3) ÷ 3 = 4.'],
['Si el nulo valiera cero',rejilla(['persona','estrellas'],[['Eva',5],['Raúl',null],['Nora',4],['Hugo',null],['Iris',3]]),'¿Cuánto da AVG(COALESCE(estrellas, 0))?',2.4,'Ahora hay cinco valores: dos son cero.','12 ÷ 5 = 2.4. Cambió la definición, no los datos.'],
['Valores diferentes',rejilla(['venta','ciudad'],[[1,'Monterrey'],[2,'Saltillo'],[3,'Monterrey'],[4,'Monterrey'],[5,'Puebla']]),'¿Cuánto da COUNT(DISTINCT ciudad)?',3,'Cada ciudad se cuenta una vez.','Monterrey, Saltillo y Puebla.'],
['Porcentaje de respuesta','<p>COUNT(*) da 250 y COUNT(telefono) da 215.</p>','¿Qué porcentaje de clientes tiene teléfono?',86,'Divide los que tienen entre el total y multiplica por 100.','215 ÷ 250 × 100 = 86%.']])],
['Arma el tablero','Tablero listo','Calcula cinco indicadores en una base real.','Cada indicador debe contestar exactamente la pregunta.',sql([
{t:'Inventario total',guia:'Número total de ejemplares en existencia.',ini:'SELECT ',sol:'SELECT SUM(existencia) FROM libro;',pista:'Suma la columna existencia.',e:'35 ejemplares. COUNT habría contado 6 títulos.'},
{t:'Valor del inventario',guia:'Cuánto valen todos los ejemplares a precio de catálogo.',ini:'SELECT ',sol:'SELECT SUM(precio * existencia) FROM libro;',pista:'Multiplica precio por existencia dentro de SUM.',e:'10 885 pesos. La multiplicación ocurre fila por fila y después se suma.'},
{t:'Primera y última venta',guia:'Fecha de la primera venta y fecha de la última, en ese orden.',ini:'SELECT ',sol:'SELECT MIN(fecha), MAX(fecha) FROM venta;',pista:'MIN y MAX también funcionan con fechas.',e:'Del 3 al 20 de octubre.'},
{t:'Precio promedio por categoría',guia:'id_categoria y precio promedio de sus libros.',ini:'',sol:'SELECT id_categoria, AVG(precio)\nFROM libro\nGROUP BY id_categoria;',pista:'AVG con GROUP BY.',e:'200, 292.50 y 420 pesos.'},
{t:'Ticket de cada venta',guia:'id_venta e importe total de cada venta que supere 500 pesos.',ini:'',sol:'SELECT id_venta, SUM(cantidad * precio_unitario)\nFROM detalle_venta\nGROUP BY id_venta\nHAVING SUM(cantidad * precio_unitario) > 500;',pista:'Agrupa por venta y filtra el grupo con HAVING.',e:'Cuatro ventas: 1001, 1002, 1004 y 1005.'}])],
['Promedios engañosos','Mirada crítica','Decide qué publicar en tres casos.','Elige la medida que describe mejor la situación y el dato que debe acompañarla.',simular([
['Sueldos de una empresa','Nueve personas ganan 10 000 y una gana 110 000.',[10,10,10,10,10,10,10,10,10,110],'med','max','El promedio es 20 000 y nadie gana eso. La mitad gana 10 000 o menos.'],
['Satisfacción de un hotel','De 900 huéspedes contestaron 40. Promedio: 9.4.',[9.4,9.4,9.4,9.4],'pro','n','El promedio es válido solo para quienes contestaron. Sin el 40 de 900, confunde.'],
['Días de entrega','Ocho pedidos llegaron en 2 días y dos tardaron 27.',[2,2,2,2,2,2,2,2,27,27],'med','max','El promedio es 7 días, pero casi todos llegan en 2. Los dos retrasos deben verse.']
].map(([t,nota,d,m,a,e])=>{const s0=[...d].sort((x,y)=>x-y),pro=d.reduce((x,y)=>x+y,0)/d.length,med=(s0[(d.length-1)>>1]+s0[d.length>>1])/2,mx=Math.max(...d);const n=x=>x.toLocaleString('es-MX',{maximumFractionDigits:1});return{t,nota,e,sol:{m,a},g:[['m','Medida principal',[['pro','Promedio'],['med','Mediana','El valor de en medio'],['max','Máximo']]],['a','Dato que la acompaña',[['max','El valor más alto y cuántos casos hay'],['n','Cuántos contestaron y cuántos no'],['nada','Ninguno']]]],ver:s=>({html:d.map((x,i)=>barra('Caso '+(i+1),x,mx,n(x),x>pro*2)).join(''),filas:[['Promedio',n(pro)],['Mediana',n(med)],['¿La medida describe a la mayoría?',s.m==m?'Sí':'No',s.m==m,a=='n'?'Aquí las respuestas se parecen: el problema no es la medida.':'Un valor atípico la arrastra lejos de la mayoría.'],['¿El dato adicional evita la confusión?',s.a==a?'Sí':'No',s.a==a,a=='n'?'Lo grave es cuántos no contestaron.':'Falta mostrar el caso atípico.']]})}}))],
['Reto final','Tablero confiable','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Una tabla no tiene filas. ¿Qué devuelve SUM(precio)?','Nulo','Cero','Un error','Uno','Sin filas, SUM y AVG dan nulo. COUNT da cero.'],
['¿Cuándo es correcto usar COALESCE(calificacion, 0)?','Cuando el negocio define que no entregar vale cero','Siempre','Cuando hay muchos nulos','Para que el promedio suba','Es una decisión de negocio, no un truco técnico.'],
['El ticket promedio debe dividir entre:','El número de ventas','El número de renglones','El número de libros','El número de clientes registrados','Antes de promediar, pregunta: ¿promedio de qué, por cada qué?'],
['¿Qué función da el cliente que aparece primero en orden alfabético?','MIN(nombre)','MAX(nombre)','COUNT(nombre)','AVG(nombre)','MIN también funciona con textos.'],
['COUNT(*) da 80 y COUNT(correo) da 65. ¿Qué sabes?','Faltan 15 correos','Hay 15 clientes repetidos','Hay 65 clientes','Hay 15 correos iguales','La diferencia son los nulos.'],
['«Las ventas promedio crecieron 40%». ¿Qué preguntas primero?','¿Cuántas ventas hay y qué valores extremos?','¿Quién hizo la gráfica?','¿De qué color es?','Nada','Una sola venta grande puede explicar todo el aumento.']])]
] });
})(BD);
