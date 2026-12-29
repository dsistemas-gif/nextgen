/* Actividad 1.3 · Todo o nada */
(({ actividad, clasificar, cuestionario, simular, barra }) => {
const caso=(t,nota,meta,sol,e)=>({t,nota,e,sol,g:[['m','¿Cómo se ejecuta?',[['suelto','Dos instrucciones sueltas'],['trans','Dentro de una transacción']]],['f','¿Cuándo se va la luz?',[['no','Nunca'],['mitad','Después de restar, antes de sumar'],['fin','Un segundo después de COMMIT']]]],ver:s=>{let a=2000,b=300;const tr=s.m=='trans';if(s.f=='mitad'){if(!tr)a=1500}else{a=1500;b=800}const tot=a+b,r=meta({a,b,tot,tr,f:s.f});return{html:barra('Cuenta de Ana',a,2300,a+' pesos')+barra('Cuenta de Luis',b,2300,b+' pesos'),filas:[['Suma de las dos cuentas',tot+' pesos'],['Dinero perdido',(2300-tot)+' pesos'],['¿Cumple el reto?',r[0]?'Sí':'No',r[0],r[1]]]}}});
actividad({ id: "1.3", unidad: "Unidad I. Introducción a las bases de datos y los SGBD", tema: "Sistemas de Gestión de Bases de Datos (SGBD): definición y funciones", titulo: "Todo o nada",
  intro: "Provoca apagones a mitad de una transferencia y descubre cómo un SGBD evita que el dinero desaparezca.",
  logro: "Explicas ACID con ejemplos y eliges un SGBD con criterios.",
  niveles: [
['Apaga la luz','Todo o nada','Provoca y evita la pérdida de 500 pesos.','Ana tiene 2 000 pesos y Luis 300. Ana transfiere 500. Elige cómo se ejecuta y cuándo falla.',simular([
caso('Provoca el desastre: haz que desaparezcan 500 pesos','Primero hay que saber qué puede salir mal.',x=>[x.tot<2300,'Aún no se pierde dinero. ¿Qué pasa si nadie protege el paso intermedio?'],{m:'suelto',f:'mitad'},'La resta quedó guardada y la suma nunca ocurrió. Nadie agrupó las dos operaciones.'),
caso('Conserva el dinero aunque la luz se vaya a la mitad','La falla ocurrirá después de restar. No puedes evitarla, solo prepararte.',x=>[x.f=='mitad'&&x.tot==2300,x.f!='mitad'?'El reto pide que la falla ocurra a la mitad.':'Se perdieron 500 pesos. Falta agrupar las operaciones.'],{m:'trans',f:'mitad'},'Al reiniciar, el SGBD deshace la resta. Es la atomicidad: todo o nada.'),
caso('Comprueba la durabilidad','La transferencia debe llegar completa y sobrevivir a un apagón posterior.',x=>[x.tr&&x.f=='fin','Usa una transacción confirmada y provoca la falla después de COMMIT.'],{m:'trans',f:'fin'},'Lo confirmado permanece. Es la durabilidad, y se apoya en el registro de transacciones.')])],
['¿Qué función lo resuelve?','Seis funciones','Relaciona diez problemas con su función.','Lee el problema y elige la función del SGBD que lo atiende.',clasificar(['Integridad|Rechaza lo que rompe una regla','Concurrencia|Coordina usuarios simultáneos','Seguridad|Cuentas y permisos','Recuperación|Vuelve de una falla','Definición|Crea la estructura'],[
['Dos cajas venden el último ejemplar al mismo tiempo',1,'El sistema ordena los cambios para que no se pisen.'],
['Alguien captura un libro de una categoría inexistente',0,'La clave foránea impide relaciones con algo que no existe.'],
['Un practicante no debe ver los correos',2,'Se resuelve con permisos.'],
['Se dañó el disco el martes a mediodía',3,'Se restaura el respaldo y se aplica el registro de cambios.'],
['Se necesita una tabla nueva para autores',4,'Crear tablas y tipos es definir.'],
['Una persona escribe 13 en el mes de una fecha',0,'El tipo de dato lo rechaza.'],
['Un empleado que renunció todavía entra al sistema',2,'Hay que retirar su cuenta.'],
['Un reporte lee precios mientras otro usuario los cambia',1,'El aislamiento evita leer cambios a medias.'],
['La luz se fue durante una importación',3,'Al reiniciar se deshace lo que no se confirmó.'],
['La columna precio debe admitir dos decimales',4,'Es una decisión de estructura.']])],
['Elige el SGBD','Criterio técnico','Recomienda uno para tres casos.','Compara MySQL, PostgreSQL y SQLite. Elige también la medida que no puede faltar.',simular([
['Aplicación de celular para anotar gastos, sin internet','k2','SQLite vive dentro de la aplicación y no necesita servidor.','Una sola persona usa la aplicación en su teléfono.','un servidor no puede vivir dentro de cada teléfono'],
['Sitio web de noticias en un alojamiento que solo ofrece MySQL','k0','MySQL está muy difundido en alojamientos web y es suficiente para este caso.','El proveedor de alojamiento incluye MySQL. No hay dinero para otro servidor.','el alojamiento contratado no lo ofrece o no admite tantas escrituras'],
['Sistema de catastro con mapas y tipos de datos especiales','k1','PostgreSQL destaca por sus extensiones, como las geográficas.','Cinco oficinas escriben a la vez y se guardarán polígonos de terrenos.','se necesita un servidor con extensiones para mapas']
].map(([t,k,e,nota,porque])=>({t,nota,e,sol:{s:k,m:'resp'},g:[['s','SGBD',[['k0','MySQL','Servidor muy difundido en la web'],['k1','PostgreSQL','Servidor con muchas extensiones'],['k2','SQLite','Biblioteca en un archivo']]],['m','Medida indispensable',[['root','Que todos usen la cuenta root'],['resp','Respaldo probado en otro lugar'],['ver','Instalar una versión sin soporte']]]],ver:s=>({filas:[['¿El sistema se ajusta al caso?',s.s==k?'Sí':'No',s.s==k,'Ese SGBD no conviene: '+porque+'.'],['¿La medida protege los datos?',s.m=='resp'?'Sí':'No',s.m=='resp',s.m=='root'?'Con una sola cuenta no se sabe quién hizo cada cambio.':'Sin soporte no hay correcciones de seguridad.']]})})))],
['Reto final','Gestión segura','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['¿Cuál es la relación entre MySQL y la base faro?','MySQL administra a faro y a otras bases','Son lo mismo','faro es un programa que administra MySQL','faro reemplaza a MySQL','El SGBD es el programa. La base es el conjunto de datos que administra.'],
['Dos transacciones simultáneas no ven los cambios a medias de la otra. ¿Qué propiedad es?','Aislamiento','Durabilidad','Redundancia','Portabilidad','El aislamiento hace que cada una trabaje como si estuviera sola.'],
['Escribiste tres cambios y detectas un error antes de COMMIT. ¿Qué haces?','ROLLBACK','COMMIT y luego corregir','Apagar el servidor','DROP DATABASE','ROLLBACK deshace todo lo que hizo la transacción abierta.'],
['¿Qué significa que una versión sea LTS?','Que tendrá soporte por un periodo largo','Que es la más rápida','Que es de prueba','Que es solo para Linux','Para un negocio conviene una versión con correcciones durante años.'],
['Que un SGBD sea gratuito significa que:','No se paga licencia, pero sí servidor, respaldos y capacitación','No tiene ningún costo','No tiene soporte','No puede usarse en negocios','La licencia es solo una parte del costo total.'],
['¿Cuándo conviene evitar SQLite?','Cuando muchos equipos escriben a la vez por red','Cuando la aplicación es pequeña','Cuando no hay internet','Cuando se quiere un solo archivo','Admite una escritura a la vez. Con muchos equipos conviene un servidor.']])]
] });
})(BD);
