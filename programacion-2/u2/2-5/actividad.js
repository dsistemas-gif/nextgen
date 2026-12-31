/* Actividad 2.5 · Capas de protección */
(({ actividad, consulta, clasificar, cuestionario, simular, dos, encontrar, ficha, lineas, sql, barra }) => {
const cuenta=(t,sol,e)=>({t,e,sol:{p:sol},g:[['p','Permisos en la base colibri',[['sel','Leer campana'],['selp','Leer prospecto'],['ins','Agregar prospecto'],['upd','Cambiar campana'],['usu','Leer usuario (con hash)'],['drop','Borrar tablas']],true]],ver:s=>{const falta=sol.filter(x=>!s.p.includes(x)),sobra=s.p.filter(x=>!sol.includes(x));return{html:barra('Superficie de ataque',s.p.length,6,s.p.length+' de 6 permisos',sobra.length>0),filas:[['¿Puede trabajar?',falta.length?'Le falta algo':'Sí',!falta.length,'Con esos permisos no puede cumplir su tarea.'],['¿Tiene de más?',sobra.length?'Sí: '+sobra.length:'No',!sobra.length,'Un permiso sobra. Si roban esta cuenta, ese es el daño extra.']]}}});
actividad({ id: "2.5", unidad: "Unidad II. Bases de datos y SQL", tema: "Seguridad en Bases de Datos", titulo: "Capas de protección",
  intro: "Revisa cerraduras, reparte llaves y decide qué datos nunca debieron pedirse.",
  logro: "Aplicas mínimo privilegio, detectas cuentas peligrosas y compruebas respaldos.",
  niveles: [
['La llave justa','Cerrajera de bases','Otorga permisos a cuatro cuentas.','Marca solo lo que cada una necesita.',simular([
cuenta('Reporte semanal: lista de campañas y presupuesto',['sel'],'Una sola tabla, solo lectura.'),
cuenta('Formulario público: muestra la campaña y registra al prospecto',['sel','ins'],'Agrega sin poder leer a los demás prospectos.'),
cuenta('Panel del equipo de marketing: consulta y edita campañas, ve prospectos',['sel','selp','upd'],'Puede trabajar y no toca cuentas de usuario.'),
cuenta('Servicio de inicio de sesión: solo comprueba contraseñas',['usu'],'Está aislado: si falla otra parte, los hash no quedan expuestos.')])],
['Auditoría sorpresa','Auditora de accesos','Encuentra los riesgos.','Toca cada dato que exija una corrección.',encontrar([
{t:'Cuentas de una inmobiliaria',html:ficha([['Cuenta','Origen','Permisos','Contraseña'],['app_web','servidor interno','SELECT, INSERT en 3 tablas','aleatoria de 32'],['root','a:cualquiera','ALL','b:root2024'],['luis_ventas','oficina','c:ALL','larga y propia'],['pedro (salió en marzo)','oficina','d:SELECT','larga y propia'],['respaldo','servidor de copias','SELECT, LOCK TABLES','aleatoria de 32']]),fallas:{a:{n:'root desde cualquier lugar',e:'Solo debe entrar desde el propio servidor.'},b:{n:'Clave adivinable',e:'Aparece en cualquier lista de intentos.'},c:{n:'Todos los permisos para ventas',e:'Necesita leer y registrar, no borrar tablas.'},d:{n:'Cuenta de alguien que ya no trabaja ahí',e:'Se bloquea el día de la salida.'}},bien:'Esta parte es acorde con su tarea.'},
{t:'Plan de respaldo',html:lineas(['Cada noche a las 2:00 se ejecuta mysqldump','a:La copia se guarda en el mismo disco del servidor','Se conservan 14 días','b:El archivo se nombra respaldo.sql y se sobrescribe','c:Nunca se ha restaurado, pero el archivo existe']),fallas:{a:{n:'Mismo disco',e:'Una falla se lleva los datos y la copia.'},b:{n:'Se sobrescribe',e:'No puede haber 14 días si solo existe un archivo.'},c:{n:'Sin ensayo',e:'Un respaldo existe cuando ya se restauró.'}},bien:'Esta decisión es razonable.'}])],
['¿Lo necesitas?','Defensora de datos','Decide sobre ocho datos.','El formulario solo sirve para enviar un cupón de café por correo.',clasificar(['Pedir|Indispensable para el cupón','No pedir|No hace falta','Guardar protegido|Se necesita, con cuidado especial'],[
['Correo electrónico',0,'Sin él no se puede enviar el cupón.'],['Fecha de nacimiento',1,'No se usa para nada en esta campaña.'],['Aceptación del aviso de privacidad, con fecha',0,'Demuestra que la persona estuvo de acuerdo.'],['Número de identificación oficial',1,'Un riesgo enorme para un cupón.'],
['Contraseña de quien administra el panel',2,'Solo su hash. Nunca el texto.'],['Estado de salud',1,'Es un dato sensible sin relación con el café.'],['Llave del servicio de correo',2,'Va en la configuración del servidor.'],['Campaña de origen',0,'Permite medir qué anuncio funcionó. No identifica a nadie.']])],
['Reto final','Base blindada','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Con root, un error de tu programa permite:','Dañar todas las bases del servidor','Nada','Solo leer una tabla','Cambiar el color','Por eso ningún programa usa root.'],
['El error 1142 al probar la cuenta de lectura significa que:','El permiso está bien limitado','La base se dañó','Falta memoria','La tabla no existe','Un rechazo esperado es una prueba aprobada.'],
['¿Dónde se guarda el respaldo?','En otro lugar, separado del servidor','En el escritorio del servidor','En el repositorio público','En un chat','Debe sobrevivir a la pérdida del servidor.'],
['El caso de GitLab en 2017 enseña que:','Los respaldos deben probarse','No se debe usar Git','Las bases no fallan','Seis horas no importan','Varios de sus métodos no funcionaban y nadie lo sabía.'],
['¿Quién debe poder conectarse al puerto de la base?','Solo el servidor de la aplicación','Todo internet','Cualquier proveedor','Los navegadores','La base no se publica.'],
['La mejor forma de proteger un dato que no necesitas es:','No pedirlo','Cifrarlo dos veces','Guardarlo en otra tabla','Ponerle un nombre raro','Lo que no se guarda no se filtra.']])]
] });
})(PR);
