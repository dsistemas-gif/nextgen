/* Actividad 5.3 · Ventanas a los datos */
(({ actividad, consulta, clasificar, cuestionario, simular, sql }) => {
actividad({ id: "5.3", unidad: "Unidad V. Diseño básico de bases de datos relacionales", tema: "Vistas: creación y uso básico", titulo: "Ventanas a los datos",
  intro: "Crea ventanas a la medida de cada persona, sin copiar datos ni mostrar de más.",
  logro: "Creas vistas, ocultas columnas y sabes cuáles pueden modificarse.",
  niveles: [
['Abre ventanas','Vidriero de datos','Crea tres vistas en una base real.','Escribe CREATE VIEW. La base se reinicia en cada intento y tu vista se prueba al ejecutarla.',sql([
{t:'Libros disponibles',guia:'Crea la vista v_disponible con id_libro, titulo y precio de los libros con existencia mayor que cero.',ini:'CREATE VIEW v_disponible AS\n',sol:'CREATE VIEW v_disponible AS\nSELECT id_libro, titulo, precio\nFROM libro\nWHERE existencia > 0;',pista:'Después de AS va un SELECT normal.',e:'Es una consulta guardada con nombre. No copia los libros.',ver:'SELECT * FROM v_disponible'},
{t:'Una vista para el mostrador',guia:'Crea v_cliente_publico con id_cliente y nombre. No debe mostrar correo ni ciudad.',ini:'',sol:'CREATE VIEW v_cliente_publico AS\nSELECT id_cliente, nombre FROM cliente;',pista:'Elige solo las dos columnas permitidas.',e:'Con permisos sobre la vista, y no sobre la tabla, el correo queda protegido.',ver:'SELECT * FROM v_cliente_publico'},
{t:'Ventas por categoría',guia:'Crea v_venta_categoria con dos columnas: categoria (el nombre) y vendido (la suma de cantidad por precio unitario). Solo categorías con ventas.',ini:'CREATE VIEW v_venta_categoria AS\nSELECT c.nombre AS categoria, ',sol:'CREATE VIEW v_venta_categoria AS\nSELECT c.nombre AS categoria, SUM(d.cantidad * d.precio_unitario) AS vendido\nFROM categoria c\nJOIN libro l ON l.id_categoria = c.id_categoria\nJOIN detalle_venta d ON d.id_libro = l.id_libro\nGROUP BY c.id_categoria, c.nombre;',pista:'Une categoria con libro y libro con detalle_venta. Después agrupa.',e:'Novela 980, Ciencia 1 170 y Tecnología 1 290. Suman 3 440, igual que la caja.',ver:'SELECT categoria, vendido FROM v_venta_categoria'}])],
['¿Se puede escribir en ella?','Ventana o pared','Clasifica nueve vistas.','Pregunta si cada fila de la vista corresponde a una sola fila de la tabla y si el valor existe como celda.',clasificar(['Admite cambios|Cada fila es una fila real','Solo lectura|Resume o calcula'],[
['Nombre y teléfono de los clientes activos',0,'Cada fila es un cliente.'],
['Total vendido por mes',1,'Un total reúne muchas filas.'],
['Ciudades sin repetir, con DISTINCT',1,'Una ciudad puede venir de muchas filas.'],
['Libros con existencia menor que cinco',0,'Solo filtra filas.'],
['Promedio de calificaciones por alumno',1,'El promedio no existe como celda.'],
['Empleados sin la columna sueldo',0,'Oculta una columna, pero cada fila es un empleado.'],
['Número de citas por médico',1,'Usa GROUP BY.'],
['Productos de una sola marca',0,'Cada fila es un producto.'],
['Precio máximo de cada categoría',1,'Es el resultado de una función.']])],
['Elige la herramienta','Definición única','Resuelve tres casos.','Decide si conviene una vista, una tabla nueva o una vista materializada.',simular([
['Tres departamentos calculan distinto a los alumnos activos','Los datos cambian a diario y el cálculo tarda milésimas.','v','Una vista publica una sola definición y siempre está al día.',{t:'Una copia se quedaría vieja al día siguiente.',m:'El cálculo ya es rápido. No hace falta guardar el resultado.'},[1,1,0]],
['Resumen de 10 años de ventas para un tablero en PostgreSQL','El cálculo tarda 4 minutos. Se acepta un retraso de un día.','m','La vista materializada guarda el resultado y se refresca cada noche.',{v:'Calcularía 4 minutos cada vez que alguien abra el tablero.',t:'Habría que programar y vigilar la copia a mano, si el sistema ya lo ofrece.'},[1,0,1]],
['Guardar el precio cobrado en cada venta','El precio de catálogo cambia y el cobrado debe conservarse.','t','Es un dato propio, no un cálculo. Se guarda en su tabla.',{v:'La vista mostraría el precio de hoy, no el que se cobró.',m:'En el siguiente refresco cambiaría la historia.'},[0,0,1]]
].map(([t,nota,k,e,m])=>({t,nota,e,sol:{h:k},g:[['h','Herramienta',[['v','Vista','Se calcula en cada consulta'],['m','Vista materializada','Guarda el resultado y se refresca'],['t','Tabla','Guarda datos propios']]]],ver:s=>({filas:[['¿Guarda filas?',s.h=='v'?'No':'Sí'],['¿Está siempre al día?',{v:'Sí',m:'Hasta el último refresco',t:'Lo que tú guardes'}[s.h]],['¿Conviene aquí?',s.h==k?'Sí':'No',s.h==k,m[s.h]]]})})))],
['Reto final','Maestro de vistas','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Creaste una vista ayer y hoy se registraron ventas. ¿Aparecen?','Sí, porque se calcula al consultarla','No, hay que crearla otra vez','Solo mañana','Solo si hay índice','La vista guarda la consulta, no las filas.'],
['¿Qué ocurre con los datos al ejecutar DROP VIEW?','Nada, permanecen en sus tablas','Se borran','Se copian','Se bloquean','Solo desaparece la consulta guardada.'],
['Una consulta tarda 30 segundos y la guardas como vista normal. ¿Cuánto tardará?','Alrededor de lo mismo','Cero','La mitad','Un segundo','La vista no acelera por sí misma.'],
['¿Para qué sirve WITH CHECK OPTION?','Impide guardar por la vista filas que ella no mostraría','Revisa la ortografía','Crea un índice','Cuenta las filas','Evita que un registro desaparezca de la vista justo al guardarlo.'],
['¿Cómo ayuda una vista a proteger datos personales?','Se da permiso sobre la vista y no sobre la tabla','Cifra la tabla','Borra los correos','Cambia los nombres','La persona solo alcanza las columnas que la vista muestra.'],
['¿Qué instrucción corrige una vista existente?','CREATE OR REPLACE VIEW','UPDATE VIEW','INSERT VIEW','SELECT VIEW','Sustituye la definición sin tocar los datos.']])]
] });
})(BD);
