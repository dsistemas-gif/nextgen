/* Actividad 2.5 · Datos irreconocibles */
(({ actividad, clasificar, cuestionario, simular, sql, rejilla }) => {
const F=[[21,'64010','F','Asma'],[24,'64018','F','Migraña'],[27,'64015','F','Anemia'],[33,'64120','M','Gastritis'],[36,'64127','M','Asma'],[39,'64121','M','Diabetes']];const eE={x:v=>String(v),d:v=>Math.floor(v/10)*10+' a '+(Math.floor(v/10)*10+9),q:()=>'*'},eC={x:v=>v,d:v=>v.slice(0,3)+'**',q:()=>'*'};const tabF=s=>F.map(([e,c,x,d])=>[eE[s.e](e),eC[s.c](c),x,d]);const kde=f=>{const m={};f.forEach(r=>{const k=r.slice(0,3).join('|');m[k]=(m[k]||0)+1});return Math.min(...Object.values(m))};
const PAC=`CREATE TABLE paciente (id INT PRIMARY KEY, nombre VARCHAR(40), telefono VARCHAR(10), edad INT, cp CHAR(5), diagnostico VARCHAR(30));
INSERT INTO paciente VALUES (1,'Alma Paz','8110002211',21,'64010','Asma'),(2,'Rita Sol','8110003344',24,'64018','Migraña'),(3,'Inés Mar','8110005566',27,'64015','Anemia'),(4,'Juan Luz','8110007788',33,'64120','Gastritis'),(5,'Beto Ríos','8110009900',36,'64127','Asma'),(6,'Saúl Vera','8110001122',39,'64121','Diabetes');`;
actividad({ id: "2.5", unidad: "Unidad II. Recuperación y seguridad de bases de datos", tema: "Técnicas de cifrado y anonimización de datos", titulo: "Datos irreconocibles",
  intro: "Convierte una lista delicada en datos útiles sin revelar a nadie.",
  logro: "Eliges la técnica de protección correcta y mides la k-anonimidad de una tabla.",
  niveles: [
['La técnica precisa','Selector de escudos','Elige cómo proteger nueve datos.','Pregunta si alguien necesitará recuperar el dato original.',clasificar(['Cifrado|Se revierte con la llave','Hash con sal|Solo se comprueba','Enmascarar|Se muestra una parte','Seudonimizar|Una clave en lugar del nombre','Anonimizar|Nadie vuelve a la persona'],[
['La contraseña de acceso de los clientes.',1,'Nadie necesita leerla, solo comprobarla.'],
['El teléfono que la paquetería deberá marcar.',0,'Se necesita el dato original.'],
['El recibo impreso muestra **** 1111.',2,'Permite reconocer la tarjeta sin revelarla.'],
['Una encuesta de salud que se publicará en internet.',4,'No debe existir camino de regreso.'],
['Un estudio interno que seguirá a las mismas personas por tres años.',3,'La clave permite dar seguimiento; los datos siguen siendo personales.'],
['La copia de respaldo que viaja a otro edificio.',0,'Quien la robe no podrá leerla sin la llave.'],
['El correo en pantalla: an***@faro.example.',2,'El dato completo sigue en la base.'],
['El NIP para autorizar una cancelación.',1,'Se guarda el resultado de una función lenta con sal.'],
['Datos abiertos de viajes en transporte público.',4,'Se agrupan zonas y horarios.']])],
['Oculta con SQL','Tejedora de máscaras','Transforma tres columnas en una base real.','La tabla paciente tiene seis personas ficticias.',sql([
{t:'Máscara de teléfono',guia:'Muestra id y el teléfono con seis asteriscos y sus cuatro últimos dígitos, por ejemplo ******2211.',base:PAC,ini:'SELECT id, \nFROM paciente;',sol:"SELECT id, CONCAT('******', SUBSTR(telefono, 7, 4)) AS telefono\nFROM paciente;",pista:"Une '******' con SUBSTR(telefono, 7, 4).",e:'El dato original sigue en la tabla. Enmascarar no es borrar.'},
{t:'Edad en rango',guia:'Muestra id y la decena de la edad: 20 para 21, 24 y 27; 30 para 33, 36 y 39.',base:PAC,ini:'SELECT id, edad\nFROM paciente;',sol:'SELECT id, FLOOR(edad / 10.0) * 10 AS decena\nFROM paciente;',pista:'FLOOR(edad / 10) * 10 quita las unidades.',e:'Generalizar conserva utilidad para la estadística.'},
{t:'Calcula k',guia:'Agrupa por decena y por los tres primeros dígitos del código postal. Muestra solo cuántas personas hay en cada grupo.',base:PAC,ini:'SELECT COUNT(*)\nFROM paciente\n',sol:'SELECT COUNT(*) AS personas\nFROM paciente\nGROUP BY FLOOR(edad / 10.0) * 10, SUBSTR(cp, 1, 3);',pista:'GROUP BY admite dos expresiones: la decena y SUBSTR(cp, 1, 3).',e:'El grupo más pequeño tiene 3 personas: k = 3.',usa:[[/group\s+by/i,'Agrupa con GROUP BY.']]}])],
['Justo lo necesario','Equilibrista de datos','Protege la tabla sin volverla inútil.','Elige cuánto detalle conservar. El simulador calcula k con las seis filas.',simular([
['Consigue k = 3 y conserva todo lo que puedas','Un investigador necesita rangos de edad y zona.',{e:'d',c:'d'},s=>kde(tabF(s))>=3&&s.e!='q'&&s.c!='q',s=>kde(tabF(s))<3?'Todavía hay combinaciones con menos de tres personas.':'Cumple k, pero borraste una columna que servía.','Rango de edad y zona sin los dos últimos dígitos: k = 3 con utilidad.'],
['Muestra el error común','Quitaron los nombres y publicaron la edad exacta. Generaliza solo el código postal y comprueba cuánto vale k.',{e:'x',c:'d'},s=>s.e=='x'&&s.c=='d',()=>'Deja la edad exacta y el código a tres dígitos.','k sigue en 1: la edad exacta basta para señalar a una persona.']].map(([t,nota,sol,ok,m,e])=>({t,nota,e,sol,g:[['e','Edad',[['x','Exacta'],['d','Por decenas'],['q','Eliminar']]],['c','Código postal',[['x','Completo'],['d','Tres dígitos'],['q','Eliminar']]]],ver:s=>{const f=tabF(s),k=kde(f);return{html:rejilla(['Edad','CP','Sexo','Diagnóstico'],f,(i,r)=>f.filter(q=>q.slice(0,3).join()==r.slice(0,3).join()).length==1),filas:[['Valor de k',String(k)],['¿Objetivo cumplido?',ok(s)?'Sí':'No',ok(s),m(s)]]}}})))],
['Reto final','Custodio de la privacidad','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Por qué no basta quitar el nombre?','La combinación de otros datos puede ser única','El nombre no importa','La base se vuelve lenta','Los datos se borran solos','Edad, código postal y sexo son cuasi identificadores.'],
['Para guardar contraseñas conviene:','Argon2id con sal','MD5','SHA-256 sin sal','Cifrado con la llave en la misma tabla','Una función lenta frena los intentos masivos.'],
['¿Dónde debe vivir la llave de cifrado?','En un gestor de secretos, separada de los datos','En la misma tabla','En el nombre del archivo','En un comentario del código','Junto a los datos equivale a dejarla puesta en la puerta.'],
['Un grupo de cinco personas cumple k = 5 y todas tienen la misma enfermedad. Entonces:','Se conoce el diagnóstico de todas','Nadie corre riesgo','k vale 1','Se debe usar ECB','k no protege cuando el dato sensible es igual en todo el grupo.'],
['Los datos seudonimizados son:','Datos personales todavía','Datos anónimos','Datos públicos','Basura','Existe una tabla que permite regresar.'],
['¿Qué problema tiene el modo ECB?','Textos iguales producen cifrados iguales','No se puede descifrar','Solo acepta números','Borra la llave','Por eso se usa CBC con un vector distinto por fila.']])]
] });
})(BD);
