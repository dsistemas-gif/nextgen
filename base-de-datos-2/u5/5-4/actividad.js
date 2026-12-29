/* Actividad 5.4 · Duelo de modelos */
(({ actividad, FARO, consulta, clasificar, cuestionario, simular, ficha, sql, consola, barra }) => {
const CR=['Relaciones y reglas','Preguntas nuevas','Campos variables','Escala de escritura'],RE=[5,5,3,2],DO=[2,2,5,4];const pes=(t,nota,sol,win,e)=>({t,nota,e,sol,g:CR.map((c,i)=>['c'+i,'Importancia: '+c,[['0','Nada'],['1','Poca'],['3','Mucha']]]),ver:s=>{const p=CR.map((c,i)=>+s['c'+i]),a=p.reduce((t,x,i)=>t+x*RE[i],0),b=p.reduce((t,x,i)=>t+x*DO[i],0),bien=CR.every((c,i)=>(s['c'+i]=='3')==(sol['c'+i]=='3'));return{html:barra('Relacional',a,45,String(a),a<b)+barra('Documentos',b,45,String(b),b<a),filas:[['Recomendación',a==b?'Empate':a>b?'Relacional':'Documentos'],['¿Lo importante recibió peso alto?',bien?'Sí':'No',bien,'Lee otra vez el caso: marca «Mucha» solo en lo que decide el negocio.'],['¿Coincide con el caso?',(win=='r'?a>b:b>a)?'Sí':'No',win=='r'?a>b:b>a,'Los pesos no reflejan lo que cuenta el caso.']]}}});
const X=FARO+`ALTER TABLE libro ADD COLUMN extra TEXT;
UPDATE libro SET extra = '{"formato": "digital", "mb": 14}' WHERE id_libro = 103;
UPDATE libro SET extra = '{"formato": "tapa dura", "firmado": true}' WHERE id_libro = 101;
UPDATE libro SET extra = '{"formato": "digital", "mb": 22}' WHERE id_libro = 106;`;
actividad({ id: "5.4", unidad: "Unidad V. Bases de datos NoSQL", tema: "Comparación de bases de datos relacionales y NoSQL", titulo: "Duelo de modelos",
  intro: "Enfrenta dos modelos con números y evita una migración que nadie necesitaba.",
  logro: "Ponderas criterios, consultas JSON dentro de una base relacional y justificas una elección.",
  niveles: [
['Pesa los criterios','Juez de modelos','Pondera tres casos.','Marca «Mucha» en los criterios que el caso subraya. Las calificaciones de cada modelo son orientativas.',simular([
pes('Control escolar','Inscripciones, materias y pagos relacionados, con reglas estrictas. Dirección pide reportes distintos cada mes. Todos los registros tienen los mismos campos.',{c0:'3',c1:'3',c2:'0',c3:'0'},'r','Reglas y preguntas nuevas favorecen al modelo relacional.'),
pes('Catálogo de un bazar en línea','Un millón de productos: cada categoría tiene atributos distintos y las tiendas cargan artículos sin pausa. Casi siempre se muestra la ficha completa.',{c0:'1',c1:'1',c2:'3',c3:'3'},'d','Campos variables y mucha escritura favorecen los documentos.'),
pes('Clínica','Citas, pacientes y recetas con reglas y auditoría. La investigación hace preguntas nuevas. Solo 5% de los estudios tiene campos especiales.',{c0:'3',c1:'3',c2:'1',c3:'0'},'r','Relacional, con una columna JSON para ese 5%.')])],
['Lo mejor de dos mundos','Políglota de SQL','Consulta JSON con SQL.','La tabla libro tiene la columna extra con un JSON. El operador ->> extrae un campo como texto.',sql([
{t:'Extrae el formato',guia:'Muestra titulo y formato de los libros que tienen datos en extra.',base:X,ini:'SELECT titulo, extra\nFROM libro\nWHERE extra IS NOT NULL;',sol:"SELECT titulo, extra->>'$.formato' AS formato\nFROM libro\nWHERE extra IS NOT NULL;",pista:"extra->>'$.formato'",e:'Lo variable vive en el JSON y lo común, en columnas normales.'},
{t:'Filtra por dentro',guia:'Muestra id_libro y titulo de los libros digitales de más de 20 MB.',base:X,ini:'',sol:"SELECT id_libro, titulo\nFROM libro\nWHERE extra->>'$.formato' = 'digital' AND extra->>'$.mb' > 20;",pista:"Dos condiciones con extra->>'$.formato' y extra->>'$.mb'.",e:'Solo Cielo profundo. Se combinan datos fijos y variables sin otro motor.'},
{t:'Cuando el campo ya es de todos',guia:'Si se filtra por formato cada día, merece columna. Agrega la columna formato (VARCHAR(20)) y llénala desde el JSON.',base:X,ini:'ALTER TABLE libro ADD COLUMN \n',sol:"ALTER TABLE libro ADD COLUMN formato VARCHAR(20);\nUPDATE libro SET formato = extra->>'$.formato';",pista:"ALTER TABLE … ADD COLUMN y después UPDATE … SET formato = extra->>'$.formato'.",e:'Ahora puede indexarse y llevar un CHECK.',ver:'SELECT id_libro, formato FROM libro'}])],
['¿Migrar o no?','Freno a la moda','Dictamina ocho argumentos.','Separa las razones medidas de los deseos.',clasificar(['Buena razón|Límite medido','Mala razón|Deseo o moda'],[
['Las escrituras alcanzan el máximo del servidor aun con índices y equipo mayor.',0,'Es un límite comprobado.'],
['«Es más moderno.»',1,'No resuelve ningún problema.'],
['5% de los productos tiene campos especiales.',1,'Una columna JSON es suficiente.'],
['La consulta es lenta y nadie ha revisado su plan.',1,'Quizá falta un índice.'],
['La tabla recibe 40 000 mediciones por segundo y se leen por tramos.',0,'Es el terreno de las columnas anchas.'],
['El equipo quiere aprender algo nuevo con el sistema de pagos.',1,'Se aprende en un proyecto de bajo riesgo.'],
['Se necesita seguir aceptando escrituras cuando falla una región.',0,'Es un requisito de disponibilidad.'],
['Un proveedor ofrece descuento por mudarse esta semana.',1,'El costo de cambio dura años.']])],
['Reto final','Magistrada de datos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Si no hay una razón concreta, conviene empezar con:','El modelo relacional','Cinco motores','Grafos','Una hoja de cálculo compartida','Las demás opciones exigen un motivo.'],
['¿Qué contesta mejor SQL?','Preguntas que nadie previó','Solo claves exactas','Únicamente textos','Nada con fechas','Las tablas pueden combinarse de muchas formas.'],
['MySQL rechaza una columna JSON cuando:','El JSON está mal escrito','Falta un campo','El formato no te gusta','Tiene más de dos campos','No sabe si el contenido es correcto: agrega CHECK.'],
['Señal de abuso de JSON:','Todos filtran por el mismo campo interno','Hay dos campos distintos','Está vacío en muchas filas','Contiene números','Ese campo merece una columna propia.'],
['¿Qué costo se olvida al migrar?','Sostener dos sistemas mientras se cambia','El nombre del proyecto','El color de la consola','Nada','También rediseñar, verificar y capacitar.'],
['¿Qué contiene un registro de decisión?','Contexto, opciones, elección, consecuencias y fecha','Solo el nombre del ganador','Las contraseñas','Las facturas','Explica el porqué a quien llegue después.']])]
] });
})(BD);
