/* Actividad 6.1 · Recepción del servidor */
(({ actividad, clasificar, cuestionario, ordenar, dos, encontrar, ficha, lineas }) => {
actividad({ id: "6.1", unidad: "Unidad VI. Despliegue y mantenimiento de aplicaciones web", tema: "Configuración de Servidores Web (Apache, Nginx).", titulo: "Recepción del servidor",
  intro: "Atiende la recepción: decide qué entrega el servidor web, qué pasa a la aplicación y quién tiene la culpa del 502.",
  logro: "Repartes tareas, revisas configuraciones y diagnosticas códigos del proxy.",
  niveles: [
['¿Quién lo atiende?','Recepcionista','Reparte nueve tareas.','El proxy recibe todo, pero no lo resuelve todo.',clasificar(['Nginx o Apache|Recibe, protege y entrega','Aplicación|Piensa','Base de datos|Guarda'],[
['Entregar logo.png',0,'Un archivo estático no necesita a tu programa.'],['Redirigir de HTTP a HTTPS',0,'Se resuelve en la puerta.'],['Calcular el costo por prospecto',1,'Es lógica del negocio.'],['Rechazar un correo repetido con UNIQUE',2,'La garantía está en la base.'],
['Comprimir respuestas de texto',0,'El proxy lo hace para todos.'],['Decidir si un rol puede borrar',1,'Es autorización.'],['Repartir entre dos copias',0,'Es un balanceador.'],['Buscar con un índice',2,'Tarea de la base.'],['Presentar el certificado TLS',0,'Ahí termina HTTPS.']])],
['Configuración con trampas','Revisora de Nginx','Encuentra seis errores.','Lee cada línea como si fueras a publicarla hoy.',encontrar([
{t:'colibri.conf',html:lineas(['server {','  listen 443 ssl;','a:  server_name localhost;','  ssl_certificate /etc/letsencrypt/live/colibri.example/fullchain.pem;','b:  root /home/ana/colibri-api;','  location /api/ {','c:    proxy_pass http://127.0.0.1:3306;','    proxy_set_header Host $host;','  }','}']),fallas:{a:{n:'Nombre equivocado',e:'Debe ser colibri.example, el dominio público.'},b:{n:'Publica el código',e:'Con esa raíz se podría descargar .env. Usa una carpeta pública aparte.'},c:{n:'Puerto de la base',e:'3306 es MySQL. La aplicación está en el 3000.'}},bien:'Esta línea es correcta.'},
{t:'Puertos abiertos a internet',html:ficha([['Puerto','Servicio','Abierto a'],['443','HTTPS','todos'],['80','redirección','todos'],['a:3000','a:Node.js','a:todos'],['b:3306','b:MySQL','b:todos'],['22','administración (SSH)','la red de la oficina'],['c:8081','c:panel de pruebas','c:todos']]),fallas:{a:{n:'Aplicación expuesta',e:'Se saltan el proxy, HTTPS y los límites.'},b:{n:'Base expuesta',e:'Nadie en internet debe llegar a ella.'},c:{n:'Panel olvidado',e:'Lo temporal también se cierra.'}},bien:'Es lo esperado.'}])],
['¿Quién se queja?','Diagnóstica de códigos','Resuelve seis averías.','El código te dice dónde mirar.',dos([['Causa',[['apa','La aplicación está apagada o en otro puerto'],['len','La aplicación tarda demasiado'],['tam','El cuerpo es muy grande'],['arc','El archivo no existe'],['cod','Un error dentro del programa']],'¿Quién respondió y qué le faltó?'],['Primera acción',[['enc','Comprobar el proceso y su puerto'],['con','Buscar la operación lenta'],['lim','Ajustar el límite o reducir el archivo'],['rut','Revisar root y el nombre'],['reg','Leer el registro de la aplicación']],'La acción revisa la causa.']],[
['502 justo después de reiniciar el servidor','apa','enc','Nginx arrancó y la aplicación no.'],
['504 al generar el reporte anual','len','con','Nginx se cansó de esperar.'],
['413 al subir una foto de 12 MB','tam','lim','Un límite sano: decide si conviene cambiarlo.'],
['404 en /css/estilo.css, pero la página abre','arc','rut','El archivo no está donde Nginx busca.'],
['500 solo al crear campañas con acento','cod','reg','La respuesta es genérica; el detalle está en el registro.'],
['502 desde que alguien cambió PORT a 4000','apa','enc','Nginx sigue llamando al 3000.']])],
['Puesta en marcha','Operadora de Nginx','Ordena la publicación de una configuración.','Un error de escritura no debe tirar los demás sitios.',ordenar([['De la edición al aire','Necesitas agregar un sitio a un servidor con otros diez','El sitio nuevo funciona y los demás nunca se cortaron','Comprobar siempre va antes de aplicar.',[['Guardar en Git la configuración actual','Es tu punto de regreso.'],['Escribir el archivo del sitio nuevo','Un archivo por sitio.'],['nginx -t','Si hay un error, aún no pasa nada.'],['systemctl reload nginx','Aplica sin cortar conexiones.'],['curl -i al sitio nuevo y a otro existente','Confirma que ambos responden.'],['Registrar el cambio en Git','Otra persona sabrá qué se hizo.']]]])],
['Reto final','Puerta bien atendida','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['502 Bad Gateway significa que:','El proxy no pudo hablar con la aplicación','La página no existe','Falta iniciar sesión','El navegador es viejo','Revisa si el proceso está vivo.'],
['reload se prefiere a restart porque:','No corta conexiones activas','Borra la configuración','Es más largo','Cambia el certificado','Aplica los cambios con suavidad.'],
['X-Forwarded-For lleva:','La dirección de la visita original','La contraseña','El nombre del archivo','El idioma','Sin él, la aplicación solo ve al proxy.'],
['Apache permite reglas por carpeta con:','.htaccess','package.json','.env','Dockerfile','Por eso es común en hospedajes compartidos.'],
['Varios sitios en un servidor se logran con:','Hosts virtuales','Varios teclados','Una base por color','Más memoria','Se distinguen por el nombre pedido.'],
['proxy_pass http://127.0.0.1:3000 envía la petición a:','La aplicación en el mismo servidor','Otro país','La base','El navegador','127.0.0.1 es el propio equipo.']])]
] });
})(PR);
