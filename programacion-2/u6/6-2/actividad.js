/* Actividad 6.2 · Sala de despliegue */
(({ actividad, cuestionario, ordenar, dos, encontrar, lineas, cliente }) => {
actividad({ id: "6.2", unidad: "Unidad VI. Despliegue y mantenimiento de aplicaciones web", tema: "Despliegue de Aplicaciones (Heroku, AWS).", titulo: "Sala de despliegue",
  intro: "Publica sin sustos: ordena el recorrido, elige dónde alojar y practica la reversa.",
  logro: "Ordenas un despliegue, comparas opciones y actúas ante una falla.",
  niveles: [
['El recorrido','Coordinadora de despliegues','Ordena dos secuencias.','Cada etapa puede detener a la siguiente.',ordenar([
['Del cambio a producción','Terminaste una mejora en tu rama','Las personas la usan sin problemas','Las pruebas van antes que las personas.',[['Pruebas automáticas en la rama','La primera red.'],['Revisión de otra persona','Ve lo que tú ya no ves.'],['Unir a la rama principal','Ahora es candidata.'],['Publicar en el ambiente de pruebas','Se parece a producción.'],['Aplicar migraciones compatibles en producción','Antes que el código que las necesita.'],['Publicar en producción','El mismo paquete que ya probaste.'],['Comprobar /salud y una operación real','Publicar no es terminar.']]],
['Algo salió mal','Publicaste hace 5 minutos y los errores suben','El servicio funciona y la causa está corregida','Primero las personas, después la explicación.',[['Volver a la versión anterior','Recupera el servicio.'],['Comprobar que los errores bajaron','Confirma que esa era la causa.'],['Avisar a quien corresponda','Un mensaje breve y honesto.'],['Reproducir la falla en el ambiente de pruebas','Sin presión.'],['Corregir y agregar una prueba','Para que no regrese.'],['Publicar de nuevo','Con el recorrido completo.']]]])],
['¿Dónde publico?','Asesora de nube','Elige para cinco casos.','Compara tiempo, control, costo y personas disponibles.',dos([['Opción',[['paa','Plataforma (Heroku, Elastic Beanstalk)'],['vps','Servidor virtual'],['con','Contenedores (ECS)'],['est','Hospedaje de archivos estáticos']],'¿Necesita programa? ¿Quién lo mantendrá?'],['Razón',[['tie','Publicar pronto sin administrar servidores'],['var','Muchos sitios pequeños y alguien que administra'],['igu','El mismo entorno en todos los ambientes'],['nop','No hay lógica de servidor']],'La razón debe estar en el caso.']],[
['Dos personas lanzarán una API en una semana. Nadie sabe administrar Linux.','paa','tie','La plataforma se ocupa del sistema.'],
['Una agencia tiene 30 sitios pequeños y una administradora con experiencia.','vps','var','Reparte el costo entre todos.'],
['Cinco servicios, tres ambientes y diferencias de versión que causan fallas.','con','igu','La misma imagen viaja a todos lados.'],
['Página informativa de una fonda, sin formularios.','est','nop','No necesita Node.js ni base.'],
['Un prototipo para presentar el viernes.','paa','tie','Lo importante es el tiempo.']])],
['Lista para la nube','Preparadora de aplicaciones','Encuentra lo que impediría publicar.','La plataforma puede borrar el disco y ejecutar varias copias.',encontrar([
{t:'servidor.js',html:lineas(["import express from 'express';",'const app = express();','a:const LLAVE = "colibri-secreta-2026";','b:const sesiones = {};','c:const subir = multer({ dest: "./fotos" });',"app.get('/salud', (req, res) => res.json({ estado: 'ok' }));",'d:app.listen(3000);']),fallas:{a:{n:'Secreto en el código',e:'Va en una variable de entorno.'},b:{n:'Sesiones en memoria',e:'Con dos copias, media gente queda fuera. También se pierden al reiniciar.'},c:{n:'Archivos en el disco local',e:'Desaparecen al publicar. Usa un almacenamiento externo.'},d:{n:'Puerto fijo',e:'La plataforma asigna el suyo: process.env.PORT ?? 3000.'}},bien:'Esta línea está lista.'}])],
['Emergencia','Comandante de guardia','Decide en cuatro momentos.','Cada minuto cuenta, pero cada acción también.',dos([['Decisión',[['vol','Volver a la versión anterior'],['seg','Seguir adelante'],['det','Detener la publicación'],['apa','Eliminar el recurso']],'¿Hay personas afectadas? ¿Se puede revertir?'],['Porque',[['rec','Lo primero es recuperar el servicio'],['bie','Las señales son normales'],['ant','El problema aún no llega a producción'],['cos','Genera gasto sin beneficio']],'Relaciona la decisión con las señales.']],[
['Los errores pasaron de 0.1 a 9% después de publicar.','vol','rec','Primero se detiene el daño.'],
['Dos pruebas fallan en la rama antes de unir.','det','ant','Para eso están las pruebas.'],
['Quince minutos después, latencia y errores iguales que antes.','seg','bie','Continúa la vigilancia.'],
['Terminó la práctica y quedan dos servidores de AWS encendidos.','apa','cos','Los recursos olvidados cuestan dinero.']])],
['Reto final','Despliegue aburrido, equipo feliz','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Un tutorial recomienda App Runner para una cuenta nueva en 2026. ¿Qué haces?','Revisar la documentación: ya no acepta clientes nuevos','Seguirlo sin revisar','Pagar un curso','Usar otra computadora','Los servicios cambian; la fuente oficial manda.'],
['Las variables de entorno permiten:','El mismo código con distinta configuración','Más velocidad','Menos pruebas','Omitir la base','Y mantienen los secretos fuera del repositorio.'],
['El archivo Procfile de Heroku indica:','Cómo arrancar la aplicación','Quién es el dueño','El color del sitio','La contraseña','Por ejemplo, web: node servidor.js.'],
['¿Cuándo se ensaya la reversión?','Antes de necesitarla','Nunca','Durante la emergencia','Después de renunciar','Un plan sin ensayo es una esperanza.'],
['¿Quién conviene que sea dueño de la cuenta en la nube?','El cliente, con acceso limitado para la agencia','La persona más joven','Nadie','El proveedor de dominio','Así no pierde su sitio si cambia de proveedor.'],
['La plataforma envía SIGTERM para:','Avisar que va a apagar el proceso','Cobrar','Cambiar el puerto','Borrar la base','Aprovecha para terminar lo pendiente.']])]
] });
})(PR);
