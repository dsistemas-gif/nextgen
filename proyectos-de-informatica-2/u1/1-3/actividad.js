/* Actividad 1.3 · Un viaje, dos formas */
(({ actividad, consulta, clasificar, cuestionario, simular, encontrar, sql, consola }) => {
const V={viaje:[{_id:5004,usuario:{id:4,nombre:'Teo Mena'},bici:206,origen:'Plaza Central',minutos:18,costo:28,calificacion:5},{_id:5005,usuario:{id:3,nombre:'Lucía Vera'},bici:201,origen:'Mercado Viejo',minutos:35,costo:18,calificacion:3,incidencias:['cadena','asiento']},{_id:5006,usuario:{id:5,nombre:'Nora Paz'},bici:203,origen:'Plaza Central',minutos:60,costo:42,calificacion:4},{_id:5007,usuario:{id:2,nombre:'Omar Peña'},bici:202,origen:'Parque Norte',minutos:15,costo:12}]};
actividad({ id: "1.3", unidad: "Unidad I. Introducción a los sistemas de bases de datos", tema: "Modelos de datos: relacional y no relacional", titulo: "Un viaje, dos formas",
  intro: "Un mismo viaje cabe en filas o en un documento. Descubre qué gana y qué pierde en cada forma.",
  logro: "Conviertes filas en documentos y eliges un modelo a partir de la pregunta.",
  niveles: [
['Piezas de cada modelo','Traductora de modelos','Clasifica nueve conceptos.','Pregúntate dónde es natural encontrar cada pieza.',clasificar(['Relacional|Tablas que se reúnen al preguntar','Documental|Objetos que se leen completos','Ambos|Existe en los dos'],[
['Clave foránea que rechaza una bicicleta inexistente.',0,'El sistema comprueba la relación.'],
['Una lista de incidencias dentro del viaje.',1,'La lista vive en el objeto.'],
['Un identificador único por registro.',2,'Clave primaria o _id.'],
['JOIN como operación cotidiana.',0,'Los hechos están separados y se combinan.'],
['Dos registros del mismo grupo con campos distintos.',1,'Es el esquema flexible.'],
['Índices para acelerar búsquedas.',2,'Los dos modelos los necesitan.'],
['Cada fila tiene las mismas columnas.',0,'La estructura se declara antes.'],
['Un objeto dentro de otro objeto.',1,'Se le llama anidar o incrustar.'],
['Permisos para limitar quién lee.',2,'La seguridad no depende del modelo.']])],
['El modelo según la pregunta','Consejero de modelos','Decide en cuatro situaciones.','Elige la forma y la razón que la sostiene.',simular([
['Mostrar un artículo con secciones, fotos y citas','doc','jun','Se lee completo y su forma varía.'],
['Sumar un año de pagos por zona, plan y mes','rel','nue','Son cruces que cambian con cada junta.'],
['Impedir un préstamo de un libro que no existe','rel','reg','La clave foránea lo rechaza al guardar.'],
['Perfil con preferencias distintas para cada persona','doc','jun','El perfil se abre entero en cada visita.']].map(([t,m,r,e])=>({t,e,sol:{m,r},g:[['m','Forma de guardar',[['rel','Tablas relacionadas'],['doc','Un documento']]],['r','Razón',[['jun','Se lee junto y su forma varía'],['nue','Aparecerán preguntas nuevas con cruces'],['reg','Una regla debe cumplirse siempre'],['mod','Es lo más moderno']]]],ver:s=>({filas:[['¿Forma adecuada?',s.m==m?'Sí':'No',s.m==m,'Piensa si se lee completo o se cruza.'],['¿Buena razón?',s.r==r?'Sí':'No',s.r==r,s.r=='mod'?'La moda no es un requisito.':'La razón debe corresponder a esta situación.']]})})))],
['Consulta en dos idiomas','Bilingüe de datos','Responde con SQL y después con documentos.','Primero, tablas.',sql([
{t:'El viaje completo de Lucía',guia:'Muestra nombre de la persona, nombre de la estación de origen y costo del viaje 5005.',ini:'SELECT u.nombre, e.nombre, v.costo\nFROM viaje v\n',sol:'SELECT u.nombre, e.nombre, v.costo FROM viaje v JOIN usuario u ON u.id_usuario = v.id_usuario JOIN estacion e ON e.id_estacion = v.id_origen WHERE v.id_viaje = 5005;',pista:'Une usuario por id_usuario y estacion por id_origen.',e:'Tres tablas para reunir un solo viaje.'},
{t:'Una pregunta que nadie previó',guia:'Muestra la zona de origen y la suma de costo de los viajes terminados, por zona.',ini:'',sol:'SELECT e.zona, SUM(v.costo) FROM viaje v JOIN estacion e ON e.id_estacion = v.id_origen WHERE v.fin IS NOT NULL GROUP BY e.zona;',pista:'JOIN con estacion, WHERE fin IS NOT NULL y GROUP BY zona.',e:'Centro 100 y Norte 59. La tabla respondió sin haberse diseñado para eso.'}])],
['Ahora con documentos','Lectora de documentos','Escribe dos búsquedas.','La colección viaje ya tiene los datos reunidos. Escribe db.viaje.find({ … }).',consola([
{motor:'mongo',t:'Todo en una lectura',guia:'Encuentra el documento con _id 5005.',previo:V,ini:'db.viaje.find({ })',sol:'db.viaje.find({ _id: 5005 })',pista:'El filtro es { _id: 5005 }.',e:'Un filtro y ningún JOIN: el documento ya venía completo.'},
{motor:'mongo',t:'Dentro del objeto',guia:'Encuentra los viajes que salieron de Plaza Central con costo mayor que 30.',previo:V,ini:'db.viaje.find({ origen: "Plaza Central" })',sol:'db.viaje.find({ origen: "Plaza Central", costo: { $gt: 30 } })',pista:'Agrega costo: { $gt: 30 } dentro del mismo filtro.',e:'Solo el viaje de Nora cumple las dos condiciones.'}])],
['Reto final','Estratega de modelos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Qué propuso Codd en 1970?','Representar los datos como relaciones y separar qué se pide de cómo se obtiene','Guardar todo en documentos','La primera hoja de cálculo','Un buscador web','Es la base del modelo relacional.'],
['El nombre de Lucía aparece en 300 documentos. ¿Qué se gana?','Leer cada viaje sin otra búsqueda','Menos espacio','Corregirlo una sola vez','Mayor integridad','El costo aparece al corregirlo.'],
['Esquema al leer significa que:','El programa descubre la forma cuando consulta','La base rechaza lo mal formado','No hay datos','Todo es texto','El problema se detecta más tarde.'],
['¿Cuál es la diferencia central entre los modelos?','Qué se guarda junto','El color de la pantalla','El país de origen','El número de usuarios','Uno separa y reúne; el otro guarda reunido.'],
['Una tabla con 74 columnas casi vacías sugiere:','Atributos que varían mucho entre registros','Que falta memoria','Un respaldo dañado','Un índice sobrante','Un documento o una columna JSON podría ayudar.'],
['¿Para qué se escribe un registro de decisión?','Para recordar por qué se eligió y qué se aceptó','Para guardar contraseñas','Para sustituir el diseño','Para evitar pruebas','Incluye contexto, opciones y consecuencias.']])]
] });
})(BD);
