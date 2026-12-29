/* Actividad 3.1 · Taller de tablas */
(({ actividad, calcular, clasificar, cuestionario, ordenar, encontrar, ficha, rejilla }) => {
const L=['id_libro','titulo','precio','existencia','id_categoria'],F=[[101,'Mareas de sal',220,12,1],[102,'Átomos en casa',310,5,2],[103,'SQL sin miedo',450,8,3],[104,'La última estación',180,0,1]];
actividad({ id: "3.1", unidad: "Unidad III. Modelo relacional", tema: "Conceptos básicos del modelo relacional: tablas, tuplas, atributos", titulo: "Taller de tablas",
  intro: "Entra al taller donde las hojas desordenadas se convierten en relaciones correctas.",
  logro: "Hablas el idioma del modelo relacional y detectas tablas defectuosas.",
  niveles: [
['Dos vocabularios','Traductor','Relaciona diez expresiones con su término formal.','Unas son definiciones y otras ejemplos de la tabla libro.',clasificar(['Relación|La tabla','Tupla|Una fila','Atributo|Una columna','Dominio|Valores permitidos'],[
['La tabla cliente completa',0,'Una relación se representa como tabla.'],
['(2, Luis Soto, luis@faro.example, Saltillo)',1,'Es un cliente con todos sus valores.'],
['ciudad',2,'Es una característica de cada cliente.'],
['Números enteros iguales o mayores que cero',3,'Es el dominio de existencia.'],
['Un registro de venta',1,'Registro, fila y tupla nombran lo mismo.'],
['Una columna',2,'Columna y campo equivalen a atributo.'],
['Fechas válidas del calendario',3,'Es el dominio de la columna fecha.'],
['El hecho de que la venta 1002 ocurrió el 5 de octubre',1,'Cada tupla afirma un hecho.'],
['Conjunto de filas con los mismos atributos',0,'Es la definición de relación.'],
['Solo los textos Sí o No',3,'Limita los valores posibles.']])],
['Control de calidad','Lupa relacional','Encuentra nueve defectos en dos hojas.','Toca lo que impide que cada hoja sea una relación: valores múltiples, filas que dependen de otras o datos fuera del dominio.',encontrar([
{t:'Hoja de socios',html:ficha([['id','Nombre','Teléfonos','Alta'],['1','Nora Paz','a:81 5555 0101 / 81 5555 0102','2026-02-01'],['2','Raúl Mora','81 5555 0133','b:ayer'],['3','c:(igual que arriba)','81 5555 0140','2026-03-11'],['d:3','Eva Luna','81 5555 0155','2026-03-12'],['e:TOTAL','3 socios','','']]),fallas:{a:{n:'Dos valores en una celda',e:'Cada celda admite uno. Los teléfonos van en otra tabla.'},b:{n:'Fuera del dominio',e:'La columna espera una fecha. Mañana, «ayer» significará otra cosa.'},c:{n:'Fila que depende de otra',e:'El orden no tiene significado. Al ordenar, se pierde a quién se refiere.'},d:{n:'Clave repetida',e:'El 3 ya identifica a otra persona.'},e:{n:'El total no es un socio',e:'Cada tupla debe ser un hecho del mismo tipo. El total se calcula aparte.'}},bien:'Ese valor cumple las propiedades de una relación.'},
{t:'Hoja de productos',html:ficha([['clave','producto','a:producto','precio','b:nota'],['A1','Martillo','Martillo','180','en rojo: urgente'],['A2','Pinza','Pinza','c:$ ciento veinte','sin color'],['d:','Serrucho','Serrucho','210','sin color']]),fallas:{a:{n:'Atributo repetido',e:'Cada atributo necesita un nombre distinto. Aquí además se duplica el dato.'},b:{n:'El color no es un dato',e:'Lo urgente debe escribirse como valor, por ejemplo prioridad = alta.'},c:{n:'Fuera del dominio',e:'El precio debe ser numérico para poder sumar.'},d:{n:'Fila sin identidad',e:'Sin clave no se puede localizar ni relacionar.'}},bien:'Ese valor cumple las propiedades de una relación.'}])],
['Grado y cardinalidad','Medición exacta','Resuelve cuatro cálculos.','El grado cuenta columnas y la cardinalidad cuenta filas.',calcular([
['Mide esta tabla',rejilla(L,F),'¿Cuál es su grado?',5,'Cuenta las columnas del encabezado.','Tiene cinco atributos: id_libro, titulo, precio, existencia e id_categoria.'],
['Llega mercancía',rejilla(L,F)+'<p>Se registran dos libros nuevos y se vende un ejemplar de Mareas de sal.</p>','¿Cuál es la cardinalidad ahora?',6,'Vender un ejemplar cambia un valor, no borra la fila.','4 + 2 = 6 tuplas. La venta solo cambia existencia de 12 a 11.'],
['Cambia el esquema',rejilla(L,F)+'<p>Se agregan las columnas isbn y editorial, y se elimina existencia.</p>','¿Cuál es el nuevo grado?',6,'Parte de cinco, suma dos y resta una.','5 + 2 − 1 = 6. Cambió el esquema, no el número de filas.'],
['Separa los valores múltiples','<p>Una hoja tiene 3 personas. La primera guarda 2 teléfonos en una celda, la segunda 1 y la tercera 4.</p>','¿Cuántas filas tendrá la tabla telefono, con un valor por celda?',7,'Escribe una fila por cada teléfono.','2 + 1 + 4 = 7.']])],
['Reto final','Relación correcta','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Revuelves las filas de una relación. ¿Qué información se pierde?','Ninguna','La clave','El dominio','La primera fila','El orden no tiene significado. Si se pierde algo, no era una relación.'],
['¿Cuál es el esquema de una tabla?','Su nombre y sus columnas','Sus filas de hoy','Su tamaño en disco','La lista de usuarios','La instancia es el contenido. El esquema es la estructura.'],
['«Cardinalidad» en el modelo relacional significa:','El número de filas','Cuántos se relacionan','El número de columnas','El tipo de dato','En el modelo Entidad-Relación tenía otro sentido: con cuántos se asocia cada caso.'],
['¿Qué cambia con más frecuencia?','La instancia','El esquema','El grado','El dominio','Cada venta cambia el contenido. La estructura cambia rara vez.'],
['Una hoja marca en amarillo a los deudores. ¿Cómo se hace relacional?','Con una columna que guarde el saldo','Con una nota al pie','Con otra pestaña amarilla','Imprimiéndola a color','Todo hecho se escribe como valor.'],
['En una columna «edad» aparece el texto «mayor». ¿Qué se incumple?','El dominio','El grado','La cardinalidad','El orden','Los valores de una columna deben pertenecer al mismo dominio.']])]
] });
})(BD);
