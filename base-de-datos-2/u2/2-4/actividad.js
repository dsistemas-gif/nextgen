/* Actividad 2.4 · Reparte las llaves */
(({ actividad, cuestionario, ordenar, simular, encontrar, sql }) => {
const PM=[['ll','Leer libros'],['ex','Cambiar existencia'],['pr','Cambiar precio'],['iv','Registrar ventas'],['lv','Leer ventas'],['vc','Ver clientes sin correo'],['bv','Borrar ventas']];const rol=(t,nota,s,e)=>({t,nota,e,sol:{p:s},g:[['p','Permisos',PM,true]],ver:x=>{const f=s.filter(k=>!x.p.includes(k)),d=x.p.filter(k=>!s.includes(k)),n=k=>PM.find(p=>p[0]==k)[1];return{filas:[['Permisos entregados',String(x.p.length)],['¿Puede hacer su trabajo?',f.length?'No':'Sí',!f.length,'Le falta algo para cumplir su tarea.'],['¿Tiene algo de más?',d.length?n(d[0]):'Nada',!d.length,'Su tarea no necesita: '+(d.length?n(d[0]).toLowerCase():'')+'.']]}}});
const B=`CREATE TABLE persona (id INT PRIMARY KEY, nombre VARCHAR(40), activa INT NOT NULL);
CREATE TABLE rol_persona (id INT NOT NULL, rol VARCHAR(20) NOT NULL, desde DATE NOT NULL, PRIMARY KEY (id, rol));
CREATE TABLE rol_permiso (rol VARCHAR(20) NOT NULL, permiso VARCHAR(40) NOT NULL, PRIMARY KEY (rol, permiso));
INSERT INTO persona VALUES (1,'Eva',1),(2,'Raúl',1),(3,'Nora',1),(4,'Iris',0),(5,'Hugo',1);
INSERT INTO rol_persona VALUES (1,'caja','2026-01-10'),(2,'almacen','2025-03-01'),(2,'caja','2026-09-15'),(3,'compras','2024-02-01'),(3,'pagos','2026-05-20'),(4,'caja','2025-06-01'),(5,'analista','2026-02-02');
INSERT INTO rol_permiso VALUES ('caja','leer libro'),('caja','agregar venta'),('almacen','leer libro'),('almacen','cambiar existencia'),('compras','agregar proveedor'),('pagos','autorizar pago'),('analista','leer venta');`;
actividad({ id: "2.4", unidad: "Unidad II. Recuperación y seguridad de bases de datos", tema: "Control de acceso basado en roles (RBAC)", titulo: "Reparte las llaves",
  intro: "Reparte las llaves de la librería: ni una de más, ni una de menos.",
  logro: "Diseñas roles por función, atiendes cambios de personal y detectas permisos acumulados con SQL.",
  niveles: [
['Arma los roles','Cerrajera de roles','Entrega permisos a cuatro puestos.','Lee la tarea y marca solo lo indispensable.',simular([
rol('Caja','Consulta el precio, registra la compra y elige al cliente en una lista.',['ll','iv','vc'],'No necesita leer las ventas pasadas ni cambiar precios.'),
rol('Almacén','Recibe cajas y corrige cuántos ejemplares hay.',['ll','ex'],'El permiso es por columna: existencia sí, precio no.'),
rol('Analista','Prepara gráficas de ventas por libro.',['ll','lv'],'Solo lee. Nunca necesita escribir.'),
rol('Gerencia','Decide los precios y revisa cómo van las ventas.',['ll','pr','lv'],'Nadie, ni gerencia, borra ventas. Una corrección se registra como devolución.')])],
['Se mueve el personal','Recursos en orden','Ordena un cambio de puesto y una baja.','Primero se quita lo que ya no corresponde.',ordenar([
['Raúl pasa de almacén a caja','Raúl en almacén','Raúl en caja','Retira, concede, activa y comprueba.',[["REVOKE 'rol_almacen' FROM 'raul'@'%';",'Sin este paso acumularía permisos.'],["GRANT 'rol_caja' TO 'raul'@'%';",'Recibe todo lo del puesto con una sola instrucción.'],["SET DEFAULT ROLE 'rol_caja' TO 'raul'@'%';",'Para que esté activo al conectarse.'],["SHOW GRANTS FOR 'raul'@'%' USING 'rol_caja';",'Se comprueba el resultado, incluidos los permisos heredados.']]],
['Iris deja la empresa','Último día','Acceso cerrado','Primero se cierra la puerta y después se investiga y se limpia.',[["ALTER USER 'iris'@'%' ACCOUNT LOCK;",'Ya no puede entrar, y su cuenta aún puede revisarse.'],['Cerrar las sesiones que siga teniendo abiertas','Bloquear la cuenta no expulsa a quien ya estaba dentro.'],['Revisar si algún proceso usa su cuenta','Es común encontrar reportes que se detendrían.'],["DROP USER 'iris'@'%';",'Se elimina cuando nada depende de ella.']]]])],
['Auditoría con SQL','Detective de permisos','Interroga tres tablas de accesos.','persona, rol_persona y rol_permiso describen quién tiene qué. Son datos ficticios.',sql([
{t:'Permisos reales de Raúl',guia:'Muestra, sin repetir, los permisos que Raúl (id 2) tiene por todos sus roles. Una columna.',base:B,ini:'SELECT \nFROM rol_persona r\nJOIN rol_permiso p ON p.rol = r.rol\n',sol:'SELECT DISTINCT p.permiso\nFROM rol_persona r\nJOIN rol_permiso p ON p.rol = r.rol\nWHERE r.id = 2;',pista:'DISTINCT evita repetir leer libro, que viene de dos roles.',e:'Cambió a caja en septiembre, pero conserva almacén: es privilegio acumulado.'},
{t:'Quien ya no está',guia:'Muestra nombre y rol de las personas que ya no están activas (activa = 0) y conservan algún rol.',base:B,ini:'',sol:'SELECT p.nombre, r.rol\nFROM persona p\nJOIN rol_persona r ON r.id = p.id\nWHERE p.activa = 0;',pista:'Une persona con rol_persona y filtra activa = 0.',e:'Iris se fue y su acceso a caja sigue abierto.'},
{t:'Combinación prohibida',guia:'Nadie debe tener compras y pagos a la vez. Muestra el nombre de quien tenga los dos.',base:B,ini:'',sol:"SELECT p.nombre\nFROM persona p\nJOIN rol_persona a ON a.id = p.id AND a.rol = 'compras'\nJOIN rol_persona b ON b.id = p.id AND b.rol = 'pagos';",pista:'Une rol_persona dos veces, una por cada rol. También puedes agrupar y contar 2.',e:'Nora podría registrar un proveedor inexistente y autorizar su pago.'}])],
['Reto final','Arquitecta de accesos','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cómo se nombra bien un rol?','Por la función, como rol_caja','Por la persona, como rol_eva','Por la fecha','Con un número','Las personas cambian; la función permanece.'],
['Un rol se asignó, pero la persona recibe access denied. ¿Qué falta revisar?','Que el rol esté activo o sea predeterminado','Que el disco tenga espacio','Que haya un índice','Que la tabla tenga datos','En MySQL asignar no es activar.'],
['Quien registra una compra no autoriza su pago. Es:','Separación de funciones','Jerarquía de roles','Bloqueo en dos fases','Seudonimización','Un fraude necesitaría el acuerdo de dos personas.'],
['Gerencia incluye todo lo de caja. Es:','Jerarquía de roles','Privilegio acumulado','DAC','Una inyección','Un rol hereda los permisos de otro.'],
['Permitir el acceso solo en horario laboral y desde la sucursal es:','ABAC, por atributos','DAC, por el dueño','k-anonimidad','ARIES','La decisión depende de condiciones.'],
['¿Con qué frecuencia conviene revisar accesos?','De forma periódica y en cada cambio de puesto','Solo cuando hay un robo','Una vez en la vida','Nunca, si hay roles','Los permisos viejos no se retiran solos.']])]
] });
})(BD);
