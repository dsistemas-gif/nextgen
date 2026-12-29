/* Actividad 2.2 · Quirófano de atributos */
(({ actividad, clasificar, cuestionario, ordenar, simular }) => {
const abrir=(t,nota,partes,nec,e)=>({t,nota,e,sol:{p:nec},g:[['p','¿Qué columnas creas?',partes.map(([k,n,d])=>[k,n,d]),true]],ver:s=>{const falta=nec.filter(k=>!s.p.includes(k)),sobra=s.p.filter(k=>!nec.includes(k)),nom=k=>partes.find(x=>x[0]==k)[1];return{html:'<p>Tu tabla: <b>'+s.p.map(nom).join(', ')+'</b></p>',filas:[['Columnas',s.p.length],['¿Permite todo lo que pide el negocio?',falta.length?'No':'Sí',!falta.length,'Falta una columna para: '+(falta[0]?partes.find(x=>x[0]==falta[0])[3]:'')+'.'],['¿Sobra o se repite algo?',sobra.length?'Sí':'No',!sobra.length,'Revisa «'+(sobra[0]?nom(sobra[0]):'')+'»: '+(sobra[0]?partes.find(x=>x[0]==sobra[0])[3]:'')+'.']]}}});
const clave=(t,nota,ops,k,e)=>({t,nota,e,sol:{i:k},g:[['i','Identificador',ops.map(o=>[o[0],o[1]])]],ver:s=>{const o=ops.find(x=>x[0]==s.i),r=['¿Es único?','¿Existe siempre?','¿Permanece igual?','¿Evita datos personales?'];return{filas:r.map((n,j)=>[n,o[2][j]?'Sí':'No',!!o[2][j],o[3]])}}});
actividad({ id: "2.2", unidad: "Unidad II. Modelo Entidad-Relación", tema: "Tipos de atributos: simples, compuestos, multivaluados", titulo: "Quirófano de atributos",
  intro: "Entra al quirófano: abre atributos compuestos, separa los multivaluados y elige identificadores sanos.",
  logro: "Reconoces cada tipo de atributo y sabes qué hacer con él.",
  niveles: [
['Diagnóstico','Diagnóstico certero','Clasifica diez atributos.','Elige el tipo de cada atributo según el uso que se indica.',clasificar(['Simple|No se divide','Compuesto|Tiene partes útiles','Multivaluado|Varios valores a la vez','Derivado|Se calcula'],[
['Peso de un paquete',0,'Es un número que no se divide.'],
['Domicilio, para ordenar entregas por colonia',1,'Se usará una parte: la colonia.'],
['Alergias de un paciente',2,'Puede tener varias al mismo tiempo.'],
['Días de atraso de un préstamo',3,'Se obtiene de restar dos fechas.'],
['Placa de un vehículo',0,'Se usa siempre completa.'],
['Autores de un libro',2,'Un libro puede tener varios.'],
['Promedio de un alumno',3,'Se calcula con sus calificaciones.'],
['Nombre completo, para listas ordenadas por apellido',1,'Se necesita separar el apellido.'],
['Idiomas que habla un guía',2,'Puede hablar más de uno.'],
['Importe de un renglón',3,'Es cantidad por precio.']])],
['Abre los compuestos','Cirugía fina','Decide las columnas de tres fichas.','Marca solo las columnas que el negocio necesita. Lo derivado se calcula y lo multivaluado va en otra tabla.',simular([
abrir('Mensajería que agrupa entregas por código postal','Imprime etiquetas con calle y número. Nunca busca por calle.',[['dom','domicilio completo','Todo en un texto','no permite agrupar por código postal'],['cn','calle_numero','','imprimir la etiqueta'],['cp','codigo_postal','','agrupar entregas'],['edad','edad del cliente','','una mensajería no la necesita']],['cn','cp'],'Calle y número van juntos porque nadie los usa por separado. El código postal se separa porque agrupa.'),
abrir('Academia que envía felicitaciones de cumpleaños','Saluda por el nombre de pila y ordena la lista por apellido.',[['nc','nombre_completo','','ya tendrías nombre y apellidos por separado'],['n','nombre','','saludar por el nombre de pila'],['a','apellidos','','ordenar la lista'],['f','fecha_nacimiento','','saber cuándo felicitar'],['e','edad','','se calcula con la fecha y cambia cada año']],['n','a','f'],'La edad sale de la fecha. Guardar las dos invita a que se contradigan.'),
abrir('Ferretería que registra productos con varios colores','Guarda clave, nombre y precio. Cada producto existe en uno o más colores.',[['c','clave','','identificar el producto'],['n','nombre','','mostrar el producto'],['p','precio','','cobrar'],['cs','colores separados por comas','','no se puede buscar ni contar por color'],['c1','color1, color2, color3','','falla con el cuarto color y deja huecos']],['c','n','p'],'Los colores van en otra tabla con la clave del producto y un color por fila.')])],
['Elige el identificador','Clave estable','Somete candidatos a cuatro pruebas.','Un buen identificador es único, existe siempre, no cambia y no revela datos personales.',simular([
clave('Clientes de una peluquería','Algunos no tienen correo. Dos hermanas comparten teléfono.',[['a','Teléfono',[0,1,0,0],'Dos hermanas lo comparten, puede cambiar y es un dato personal.'],['b','Correo electrónico',[1,0,0,0],'No todos tienen y suele cambiar.'],['c','id_cliente asignado por el sistema',[1,1,1,1],''],['d','Nombre completo',[0,1,1,0],'Hay personas con el mismo nombre.']],'c','Un número sin significado cumple las cuatro pruebas.'),
clave('Ejemplares de una biblioteca','Hay tres copias de la misma edición.',[['a','ISBN',[0,1,1,1],'Las tres copias de una edición comparten ISBN.'],['b','Título y autor',[0,1,1,1],'Las tres copias coinciden en ambos.'],['c','Número de estante',[0,1,0,1],'Varios libros comparten estante y se mueven.'],['d','Código de inventario pegado al libro',[1,1,1,1],'']],'d','El ISBN identifica la edición. El código de inventario identifica cada ejemplar.'),
clave('Habitaciones de una cadena con cuatro hoteles','La habitación 101 existe en los cuatro.',[['a','Número de habitación',[0,1,1,1],'Hay cuatro habitaciones 101.'],['b','Hotel y número de habitación',[1,1,1,1],''],['c','Hotel',[0,1,1,1],'Un hotel tiene muchas habitaciones.'],['d','Precio por noche',[0,1,0,1],'Se repite y cambia por temporada.']],'b','La combinación es única. La habitación es una entidad débil que depende del hotel.')])],
['Reto final','Alta médica','Responde seis preguntas.','Lee con calma. Al contestar verás la explicación.',cuestionario([
['Un correo nulo significa que:','El valor se desconoce o no aplica','El correo es cero','El correo es un espacio','La fila está dañada','Nulo es ausencia de valor. No equivale a cero ni a texto vacío.'],
['¿Cómo se dibuja un atributo derivado en la notación de Chen?','Óvalo punteado','Doble óvalo','Rectángulo','Rombo','El doble óvalo es para multivaluados y el subrayado para la clave.'],
['¿Cuándo conviene separar un atributo compuesto?','Cuando se buscará, ordenará o contará por una de sus partes','Siempre','Nunca','Cuando tiene más de diez letras','El uso decide. Separar de más también complica la captura.'],
['¿Qué es el dominio del atributo «talla»?','El conjunto de valores permitidos, como CH, M y G','La tabla donde se guarda','El nombre del sitio web','El promedio de tallas','El dominio limita qué valores son válidos.'],
['Guardar el saldo y también todos los movimientos puede provocar:','Que el saldo contradiga a los movimientos','Que se borren los clientes','Que no haya clave','Que el saldo sea multivaluado','El saldo es derivado. Si se guarda, debe existir un control que lo mantenga correcto.'],
['Un formulario pide religión y estado civil para vender zapatos. ¿Qué corresponde?','No pedirlos, porque la finalidad no los necesita','Guardarlos por si acaso','Hacerlos obligatorios','Usarlos como clave','Los datos personales se limitan a lo necesario para la finalidad informada.']])]
] });
})(BD);
