/* Actividad 1.1 · Ordena la librería */
(({ actividad, clasificar, cuestionario, encontrar, ficha }) => {
actividad({ id: "1.1", unidad: "Unidad I. Introducción a las bases de datos y los SGBD", tema: "Definición y conceptos básicos de bases de datos", titulo: "Ordena la librería",
  intro: "Una librería guarda todo mezclado. Separa datos, información y metadatos, y descubre qué se repite.",
  logro: "Distingues datos de información y sabes repartir una lista en tablas.",
  niveles: [
['Dato, información o metadato','Ojo clínico','Clasifica nueve elementos de la librería.','Lee cada elemento y decide qué es. Un metadato describe a otro dato.',clasificar(['Dato|Hecho suelto, sin contexto','Información|Dato con contexto, útil para decidir','Metadato|Describe a otros datos'],[
['390',0,'Sin contexto no se sabe si es un precio, un folio o una cantidad.'],
['Redes para todos cuesta 390 pesos',1,'El número ya tiene título, unidad y sentido.'],
['La columna fecha solo admite fechas',2,'Describe el tipo de una columna.'],
['Saltillo',0,'Es un nombre suelto. Falta saber de qué o de quién.'],
['Dos de cada cinco clientes viven en Saltillo',1,'Resume varios datos y permite decidir dónde anunciarse.'],
['El título puede medir hasta 120 caracteres',2,'Es una regla sobre la columna, no un título.'],
['Quedan 3 ejemplares, y en una semana se venden 4',1,'Con ese contexto ya sabes que debes resurtir.'],
['2026-10-12',0,'Es una fecha sin hecho asociado.'],
['La tabla libro tiene cinco columnas',2,'Habla de la estructura, no de los libros.']])],
['Inspector de listas','Lupa roja','Encuentra ocho fallas en dos listas reales.','Toca las celdas con problemas: datos repetidos que se contradicen, valores imposibles o huecos.',encontrar([
{t:'Lista de ventas de la semana',html:ficha([['Folio','Cliente','Ciudad','Libro','Precio'],['1001','Ana Ruiz','Monterrey','Mareas de sal','220'],['1001','Ana Ruiz','a:Saltillo','SQL sin miedo','450'],['1002','Luis Soto','Saltillo','Átomos en casa','b:-310'],['1003','c:Ana R.','Monterrey','Redes para todos','390'],['d:','Marta Gil','Monterrey','Cielo profundo','275']]),fallas:{a:{n:'Inconsistencia',e:'En el mismo folio Ana vive en dos ciudades. Al menos una copia es falsa.'},b:{n:'Falta de integridad',e:'Ningún precio puede ser negativo. Una regla lo habría rechazado.'},c:{n:'Mismo cliente, otro nombre',e:'El sistema contaría a dos personas. Un identificador evita la duda.'},d:{n:'Sin identificador',e:'Una venta sin folio no puede localizarse ni corregirse.'}},bien:'Ese valor es válido y no contradice a otro.'},
{t:'Lista de existencias',html:ficha([['Clave','Título','Categoría','Existencia'],['101','Mareas de sal','Novela','12'],['104','La última estación','a:novelas','0'],['b:101','Cielo profundo','Ciencia','7'],['103','SQL sin miedo','Tecnología','c:ocho'],['105','Redes para todos','Tecnología','3'],['102','Átomos en casa','d:Ciencia, Física','5']]),fallas:{a:{n:'Dos formas de escribir lo mismo',e:'Novela y novelas aparecerían como categorías distintas en un reporte.'},b:{n:'Clave repetida',e:'101 ya identifica a Mareas de sal. Dos libros no pueden compartir clave.'},c:{n:'Tipo incorrecto',e:'La existencia debe ser un número. Con texto no se puede sumar.'},d:{n:'Dos valores en una celda',e:'Cada celda debe guardar un solo valor. Lo verás en la Unidad VI.'}},bien:'Ese valor cumple. Un cero también es una existencia válida.'}])],
['Cada columna a su tabla','Organización impecable','Reparte diez columnas en cuatro tablas.','Pregúntate a quién describe la columna: ¿al cliente, al libro, a la venta o a un renglón de la venta?',clasificar(['Cliente|La persona que compra','Libro|El producto','Venta|La operación completa','Renglón|Un libro dentro de una venta'],[
['Ciudad donde vive',0,'Describe a la persona y no cambia con cada compra.'],
['Título',1,'Es propio del libro, se venda o no.'],
['Fecha de la compra',2,'Toda la venta ocurre en una fecha.'],
['Cantidad de ejemplares de ese título',3,'Depende de la venta y del libro a la vez.'],
['Correo electrónico',0,'Es un medio para contactar a la persona.'],
['Precio de catálogo de hoy',1,'Es el precio vigente del libro.'],
['Precio que se cobró ese día',3,'Pertenece a ese libro en esa venta y no debe cambiar después.'],
['Folio',2,'Identifica la operación.'],
['Ejemplares en almacén',1,'Es una propiedad del libro.'],
['Nombre de quien compra',0,'Si se copiara en cada venta habría redundancia.']])],
['Reto final','Fundamentos firmes','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué convierte a un conjunto de archivos en una base de datos?','Datos relacionados, organizados para un propósito y compartidos','Que ocupe más de un gigabyte','Que esté en la nube','Que tenga contraseña','La definición exige relación, organización y uso compartido. Ni el tamaño ni el lugar la determinan.'],
['El teléfono de un cliente está en tres hojas y coincide en todas. ¿Qué problema hay?','Redundancia, con riesgo de inconsistencia','Inconsistencia','Ninguno, porque coinciden','Falta de concurrencia','Repetir es redundancia. La inconsistencia aparece cuando alguien corrige una copia y olvida las otras.'],
['¿Qué característica permite que dos cajas vendan al mismo tiempo sin estorbarse?','Concurrencia','Persistencia','Redundancia','Aislamiento de datos','La concurrencia coordina a varios usuarios simultáneos.'],
['En una tabla de ventas, ¿qué es la columna fecha?','Un campo','Un registro','Una base de datos','Un metadato con las ventas','Las columnas son campos. Cada fila es un registro.'],
['Una fila dice «107, Novela, Mareas de sal, Ana, 12». ¿Qué revela?','Que la tabla mezcla varios temas','Que faltan metadatos','Que la base es muy grande','Que hay concurrencia','Si la fila no se lee como una sola oración con sentido, la tabla habla de varios temas.'],
['¿Quién puede rechazar una venta con fecha 31 de febrero?','La base, porque conoce el tipo de la columna','Nadie, siempre se guarda','Solo el gerente','El cliente','El metadato indica que la columna es una fecha, y esa fecha no existe.']])]
] });
})(BD);
