/* Actividad 5.5 · Candado en regla */
(({ actividad, calcular, consulta, clasificar, cuestionario, ordenar, dos, ficha }) => {
actividad({ id: "5.5", unidad: "Unidad V. Seguridad web back-end", tema: "HTTPS y certificados SSL.", titulo: "Candado en regla",
  intro: "Pon el candado y entiende qué promete. Después, asegúrate de que no se quede sin renovar.",
  logro: "Ordenas el acuerdo de TLS, diagnosticas certificados y planeas renovaciones.",
  niveles: [
['Un saludo en secreto','Coreógrafa de TLS','Ordena dos secuencias.','Piensa qué necesita saber cada lado antes de continuar.',ordenar([
['El acuerdo de TLS 1.3','El navegador conoce el dominio y su IP','Los datos viajan cifrados','Nadie puede verificar algo que aún no recibe.',[['El navegador propone métodos y envía su parte de la llave','Es el primer mensaje.'],['El servidor elige, envía su parte y su certificado','Desde aquí ya puede cifrar.'],['El navegador verifica dominio, fecha y firma','Si algo no cuadra, se detiene.'],['Ambos calculan la misma llave de sesión','Sin haberla enviado nunca.'],['El navegador envía la petición HTTP cifrada','Ya nadie más puede leerla.']]],
['Un certificado para tu dominio','Tienes un servidor con dominio propio','El sitio abre con HTTPS y se renueva solo','La autoridad necesita comprobar que el dominio es tuyo.',[['Apuntar el dominio a tu servidor','Sin eso no hay qué comprobar.'],['certbot pide el certificado','Usa el protocolo ACME.'],['La autoridad comprueba que controlas el dominio','Busca una respuesta en el puerto 80.'],['Se instala el certificado en Nginx','Con su llave privada, que no sale del servidor.'],['Se ensaya la renovación con --dry-run','Mejor descubrir hoy el problema.']]]])],
['Doctora de certificados','Diagnóstico de HTTPS','Resuelve cinco fallas.','Hoy es 5 de octubre de 2026.',dos([['Diagnóstico',[['cad','Caducado'],['nom','El nombre no coincide'],['aut','Autoridad no confiable'],['mix','Contenido mixto'],['ok','Todo está bien']],'Revisa fecha, nombres, autoridad y direcciones internas.'],['Remedio',[['ren','Renovar y vigilar la automatización'],['ped','Pedirlo con todos los nombres'],['pub','Usar una autoridad pública'],['dir','Cambiar las direcciones a https'],['nad','Ninguno']],'El remedio ataca la causa.']],[
['colibri.example','cad','ren','Venció hace cuatro días: falló la renovación.',ficha([['Dato','Valor'],['Nombres','colibri.example, www.colibri.example'],['Vence','1 oct 2026'],['Autoridad','Let’s Encrypt']])],
['www.panaderia.example','nom','ped','Falta la versión con www.',ficha([['Dato','Valor'],['Nombres','panaderia.example'],['Vence','20 dic 2026'],['Autoridad','Let’s Encrypt']])],
['intranet.escuela.example','aut','pub','Lo firmó la propia escuela: los navegadores no la conocen.',ficha([['Dato','Valor'],['Nombres','intranet.escuela.example'],['Vence','1 ene 2027'],['Autoridad','intranet.escuela.example']])],
['galeria.example','mix','dir','La página es segura, pero carga una imagen sin cifrar.',ficha([['Dato','Valor'],['Nombres','galeria.example'],['Vence','15 dic 2026'],['Autoridad','Let’s Encrypt'],['Imagen','http://…/foto.jpg']])],
['tienda.example','ok','nad','Nada que arreglar. Solo mantén la alerta.',ficha([['Dato','Valor'],['Nombres','tienda.example, www.tienda.example'],['Vence','12 dic 2026'],['Autoridad','Let’s Encrypt'],['Imagen','https://…/a.jpg']])]])],
['Calendario de renovaciones','Planeadora de certificados','Haz cuatro cálculos.','Los límites bajan con los años: automatizar ya no es opcional.',calcular([
['Límite de 2029',consulta('Vida máxima: 47 días'),'¿Cuántos certificados completos caben en 365 días?',7,'Divide 365 entre 47 y toma la parte entera.','Siete completos y un poco más: al menos ocho renovaciones.'],
['Renovar a tiempo',consulta('Vida de 90 días. Se renueva al consumir dos tercios.'),'¿En qué día se renueva?',60,'Dos tercios de 90.','Quedan 30 días para corregir si algo falla.'],
['A mano',consulta('24 sitios de clientes, 8 renovaciones al año, 20 minutos cada una'),'¿Cuántas horas al año?',64,'Multiplica todo y divide entre 60.','3 840 minutos son 64 horas. Un programa lo hace gratis.'],
['Alerta',consulta('Vence el 30 de noviembre. La alerta avisa 20 días antes.'),'¿Qué día de noviembre llega la alerta?',10,'30 menos 20.','El 10 de noviembre todavía hay tiempo.']])],
['¿Qué protege HTTPS?','Intérprete del candado','Clasifica ocho situaciones.','El candado protege el camino, no todo lo demás.',clasificar(['Sí protege|El camino','No protege|Otra defensa'],[
['Alguien escucha en la red de una cafetería',0,'Solo ve datos cifrados.'],['El sitio es una copia falsa de un banco',1,'La conexión es privada, con el estafador.'],['Un intermediario intenta cambiar el precio en el camino',0,'La integridad lo detecta.'],['La base guarda claves en texto simple',1,'Eso ocurre después de llegar.'],
['Inyección SQL en el formulario',1,'El ataque viaja cifrado también.'],['Alguien copia la cookie en una red abierta',0,'Con Secure, siempre va cifrada.'],['Un proveedor de internet quiere insertar anuncios en la página',0,'No puede modificar el contenido.'],['Una factura ajena visible al cambiar el número',1,'Es control de acceso.']])],
['Reto final','HTTPS sin sorpresas','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['SSL y TLS:','TLS sustituyó a SSL; el nombre viejo sobrevive','Son idénticos','SSL es más nuevo','Son bases de datos','Todavía se dice «certificado SSL».'],
['Desde marzo de 2026, un certificado público dura como máximo:','200 días','5 años','10 días','Para siempre','Bajará a 100 en 2027 y a 47 en 2029.'],
['trust proxy en Express evita que:','Todas las personas parezcan tener la misma dirección','Se use HTTPS','Se guarden registros','Nginx arranque','Importa para el límite de intentos.'],
['HSTS le dice al navegador:','Usa siempre HTTPS con este sitio','Guarda la contraseña','Bloquea imágenes','Cambia de idioma','Actívalo cuando todo funcione.'],
['Para confiar en tu certificado de práctica sin apagar la verificación:','curl --cacert c.pem','curl -k','Borrar el certificado','Usar http','Indicas exactamente en quién confiar.'],
['Se filtró la llave privada. Debes:','Revocar el certificado y generar otra llave','Cambiar el logotipo','Esperar a que venza','Reiniciar','Quien la tenga puede suplantar a tu servidor.']])]
] });
})(PR);
