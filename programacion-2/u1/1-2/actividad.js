/* Actividad 1.2 · El viaje de una petición */
(({ actividad, consulta, clasificar, cuestionario, ordenar, simular, dos, cliente }) => {
actividad({ id: "1.2", unidad: "Unidad I. Introducción al back-end", tema: "Arquitectura Cliente-Servidor", titulo: "El viaje de una petición",
  intro: "Viaja con una petición: pasa por el DNS, toca la puerta correcta y vuelve con un número que lo explica todo.",
  logro: "Lees mensajes HTTP, interpretas códigos de estado y localizas en qué tramo falló una conversación.",
  niveles: [
['Ordena el viaje','Guía de ruta','Pon en orden dos recorridos.','Elige siempre el paso que sigue.',ordenar([
['De la dirección a la página','La persona escribe colibri.example','La página aparece en pantalla','¿Qué necesita saber o tener antes de dar ese paso?',[['Traducir el nombre a una dirección IP','El DNS responde a dónde ir.'],['Abrir la conexión y cifrarla','Se acuerda un canal seguro con TLS.'],['Enviar la petición','Viajan método, ruta y encabezados.'],['Aplicar reglas y consultar la base','Es el trabajo del back-end.'],['Devolver estado, encabezados y contenido','El navegador ya puede dibujar.']]],
['El carrito que te recuerda','Llegas por primera vez a la tienda','La tienda muestra tu carrito','HTTP no recuerda nada: alguien debe llevar el identificador.',[['El servidor crea un identificador','Guarda el carrito con ese número.'],['Lo envía en un encabezado Set-Cookie','Viaja con la primera respuesta.'],['El navegador guarda la cookie','Queda asociada a ese sitio.'],['El navegador la devuelve en la siguiente petición','Lo hace de manera automática.'],['El servidor busca el carrito de ese identificador','Así parece que te recuerda.']]]])],
['Habla el servidor','Traductora de estados','Interpreta nueve códigos.','El primer dígito dice qué pasó y a quién le toca resolverlo.',clasificar(['Salió bien|2xx','Ve a otro lugar|3xx','Corrige el cliente|4xx','Falló el servidor|5xx'],[
['200 al pedir la lista de campañas',0,'OK: la lista viene en el cuerpo.'],
['404 al pedir la campaña 9',2,'La petición se entendió, pero ese recurso no existe.'],
['301 al entrar con http://',1,'La dirección definitiva es otra, por ejemplo con https.'],
['500 al guardar un prospecto',3,'Un error del programa. El cliente no puede arreglarlo.'],
['201 después de registrar una campaña',0,'Created: se creó y suele decir dónde.'],
['401 al intentar borrar sin sesión',2,'Falta identificarse.'],
['502 con la página de Nginx',3,'El servidor web vive, pero la aplicación detrás no respondió bien.'],
['304 al recargar una imagen',1,'No cambió: usa la copia que ya tienes.'],
['429 después de cien intentos seguidos',2,'Demasiadas peticiones: hay que esperar.']])],
['Tu primera petición','Voz de la terminal','Pide datos a la API simulada de Colibrí.','La API vive en tu navegador y responde como la del libro. Lee siempre el código de estado.',cliente([
{t:'Una sola campaña',guia:'Obtén la campaña número 3.',sol:[{m:'GET',r:'/api/campanas/3'}],meta:(h,S,x,p)=>x.estado==200&&x.cuerpo.id===3||'Todavía no es la campaña 3. Su número va al final de la ruta.',pista:'La ruta es /api/campanas/ seguida del número.',e:'Un GET no cambia nada: puedes repetirlo cuantas veces quieras.'},
{t:'Provoca un 404',guia:'Pide una campaña que no exista y lee la respuesta.',sol:[{m:'GET',r:'/api/campanas/99'}],meta:(h,S,x,p)=>x.estado==404&&/campanas\/\d+/.test(p.r)||'Se busca un 404 de una campaña inexistente, con la ruta bien escrita.',pista:'Solo existen de la 1 a la 4.',e:'404 es una respuesta útil: dice que buscaste bien, pero no hay nada ahí.'}])],
['¿Dónde se rompió?','Detective de tramos','Diagnostica cuatro averías.','Usa las señales para elegir el tramo y la primera acción.',simular([
['El navegador dice que no encuentra la dirección colibri.example. Otros sitios sí abren.','dns','nom','El nombre no se tradujo a una IP.'],
['La página carga, pero los datos no. Nginx muestra 502.','app','reg','El servidor web funciona y la aplicación que tiene detrás está caída.'],
['La lista responde 200, pero tarda 9 segundos. En el registro, la consulta tarda 8.9.','bd','pla','El tiempo se va en la base.'],
['El formulario responde 422 y señala el campo correo.','cli','dat','El servidor entendió y rechazó datos no válidos.']].map(([t,a,b,e])=>({t,e,sol:{a,b},g:[['a','Tramo',[['dns','DNS'],['cli','Petición del cliente'],['app','Aplicación'],['bd','Base de datos']]],['b','Primera acción',[['nom','Revisar el registro del nombre'],['dat','Corregir los datos enviados'],['reg','Leer el registro de la aplicación'],['pla','Revisar la consulta lenta']]]],ver:s=>({filas:[['¿Tramo correcto?',s.a==a?'Sí':'No',s.a==a,'Sigue el recorrido: ¿hasta dónde llegó la petición?'],['¿Acción útil?',s.b==b?'Sí':'No',s.b==b,'La acción debe revisar el tramo que falló.']]})})))],
['Reto final','Experta en conversaciones','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['En tres capas, el navegador se comunica con:','El servidor de aplicación','La base de datos','El disco del servidor','Todas a la vez','La base queda detrás de la lógica.'],
['HTTP sin estado significa que:','Cada petición se entiende por sí sola','No hay códigos de estado','No se pueden guardar datos','El servidor se apaga','La continuidad se construye con identificadores.'],
['Serverless quiere decir que:','Otra empresa administra los servidores','No existen servidores','Todo corre en el celular','No hay base de datos','Alguien los opera por ti y cobra por uso.'],
['El texto "Feria del café" ocupa más bytes que letras porque:','La é usa dos bytes en UTF-8','Los espacios pesan doble','JSON agrega bytes ocultos','El servidor lo cifra','Por eso Content-Length cuenta bytes, no letras.'],
['¿Qué viaja en el cuerpo de una respuesta 204?','Nada','La lista completa','Una imagen','El error','204 No Content: salió bien y no hay contenido.'],
['Una ventaja de separar en capas es:','Cambiar una sin reescribir las demás','Escribir más código','Evitar las pruebas','No necesitar red','Cada capa conoce solo a su vecina.']])]
] });
})(PR);
